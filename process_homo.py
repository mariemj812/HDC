import os
from PIL import Image, ImageDraw, ImageFilter, ImageOps

def get_magic_bbox(img, threshold=12):
    """Calcule la bounding box en ignorant les pixels sous un seuil d'alpha (Magic Crop)."""
    alpha = img.split()[-1]
    # Seuil : on ne garde que ce qui est > threshold (ex: 12/255 = ~5%)
    mask = alpha.point(lambda p: 255 if p > threshold else 0)
    return mask.getbbox()

def process_product_premium(input_path, output_path, canvas_size=(800, 800)):
    try:
        # 1. Chargement et Isolation (MAGIC CROP)
        img = Image.open(input_path).convert("RGBA")
        
        # Isolation intelligente : on ignore le "bruit" alpha sous les 5%
        bbox = get_magic_bbox(img, threshold=12)
        
        if not bbox:
            print(f"Skipping {input_path} (Vide ou trop transparent)")
            return
            
        cropped = img.crop(bbox)
        w, h = cropped.size
        aspect_ratio = w / h
        
        # 2. Logique de Taille par Catégorie (Optimisée)
        if aspect_ratio < 1.0:
            # VERTICAL (Sirops)
            target_h = 560 
            target_w = 600 # Limite de largeur pour les sirops
        else:
            # HORIZONTAL (Boîtes)
            # On baisse h pour que Glaucoline (AR 1.85) puisse s'étaler sans débord
            target_h = 380 
            target_w = 760 # On augmente W pour laisser les boîtes s'étaler
            
        # Calcul final du ratio
        ratio = min(target_h / h, target_w / w)
        
        new_w = int(w * ratio)
        new_h = int(h * ratio)
        
        # Redimensionnement haute qualité
        resized = cropped.resize((new_w, new_h), Image.Resampling.LANCZOS)
        
        # 3. Création du Canevas Final
        canvas = Image.new("RGBA", canvas_size, (255, 255, 255, 0))
        
        # Positionnement : Centré horizontalement, base à 75% du canevas
        baseline_y = int(canvas_size[1] * 0.75)
        paste_x = (canvas_size[0] - new_w) // 2
        paste_y = baseline_y - new_h
        
        # === EFFETS PREMIUM ===
        
        # A. REFLET MIROIR
        reflection = resized.transpose(Image.FLIP_TOP_BOTTOM)
        refl_height = int(new_h * 0.25)
        reflection = reflection.crop((0, 0, new_w, refl_height))
        
        alpha_mask = Image.new("L", (new_w, refl_height), 0)
        draw_mask = ImageDraw.Draw(alpha_mask)
        for y in range(refl_height):
            # Dégradé très discret
            opacity = int(35 * (1 - (y / refl_height)))
            draw_mask.line([(0, y), (new_w, y)], fill=opacity)
            
        reflection.putalpha(alpha_mask)
        canvas.paste(reflection, (paste_x, baseline_y), reflection)
        
        # B. DOUBLE OMBRE (Portée et Contact)
        # 1. Ombre diffuse (Ambient)
        shadow_w = min(int(new_w * 1.02), canvas_size[0] - 20)
        shadow_h = int(shadow_w * 0.12)
        shadow_ambient = Image.new("RGBA", canvas_size, (0, 0, 0, 0))
        draw_amb = ImageDraw.Draw(shadow_ambient)
        
        s_ax0 = (canvas_size[0] - shadow_w) // 2
        s_ay0 = baseline_y - (shadow_h // 2)
        draw_amb.ellipse([s_ax0, s_ay0, s_ax0 + shadow_w, s_ay0 + shadow_h], fill=(0, 0, 0, 15)) 
        shadow_ambient = shadow_ambient.filter(ImageFilter.GaussianBlur(30))
        
        # 2. Ombre de contact (Sharp)
        contact_w = min(int(new_w * 0.95), canvas_size[0] - 40)
        contact_h = int(contact_w * 0.06)
        shadow_contact = Image.new("RGBA", canvas_size, (0, 0, 0, 0))
        draw_con = ImageDraw.Draw(shadow_contact)
        
        s_cx0 = (canvas_size[0] - contact_w) // 2
        s_cy0 = baseline_y - (contact_h // 2)
        draw_con.ellipse([s_cx0, s_cy0, s_cx0 + contact_w, s_cy0 + contact_h], fill=(0, 0, 0, 60)) 
        shadow_contact = shadow_contact.filter(ImageFilter.GaussianBlur(10))
        
        # Assemblage
        canvas = Image.alpha_composite(canvas, shadow_ambient)
        canvas = Image.alpha_composite(canvas, shadow_contact)
        
        # 4. Collage du Produit final
        canvas.paste(resized, (paste_x, paste_y), resized)
        
        # Sauvegarde
        os.makedirs(os.path.dirname(output_path), exist_ok=True)
        canvas.save(output_path, "PNG")
        print(f"OK: {os.path.basename(input_path)}")
        
    except Exception as e:
        print(f"Erreur sur {input_path}: {e}")

def sanitize_filename(filename):
    """Nettoie les noms de fichiers pour le web."""
    import unicodedata
    name = filename.rsplit('.', 1)[0]
    name = unicodedata.normalize('NFKD', name).encode('ASCII', 'ignore').decode('ASCII')
    name = "".join([c if c.isalnum() else "_" for c in name]).lower()
    while "__" in name:
        name = name.replace("__", "_")
    return name + ".png"

def process_product_duo(pack_path, flacon_path, output_path, canvas_size=(800, 800)):
    try:
        # 1. Isolation Magic
        img_pack = Image.open(pack_path).convert("RGBA")
        img_flacon = Image.open(flacon_path).convert("RGBA")
        
        bbox_p = get_magic_bbox(img_pack)
        bbox_f = get_magic_bbox(img_flacon)
        
        pack = img_pack.crop(bbox_p)
        flacon = img_flacon.crop(bbox_f)
        
        # 2. Mise à l'échelle
        # On va calculer la taille maximale possible pour que le groupe remplisse au mieux le canevas
        # On veut que la hauteur du pack soit max 620 ou la largeur totale max 720
        gap = -15
        
        # Ratio initial (pour calculer proportions)
        base_h = pack.size[1]
        ratio_f = (pack.size[1] * 0.92) / flacon.size[1] # Flacon fait 92% de la hauteur du pack
        
        total_base_w = pack.size[0] + (flacon.size[0] * ratio_f) + gap
        
        # On cherche le ratio global pour fitter dans max_w=720, max_h=620
        ratio_w = 720 / total_base_w
        ratio_h = 620 / pack.size[1]
        global_ratio = min(ratio_w, ratio_h)
        
        target_h_pack = int(pack.size[1] * global_ratio)
        
        ratio_p = target_h_pack / pack.size[1]
        new_p = pack.resize((int(pack.size[0] * ratio_p), target_h_pack), Image.Resampling.LANCZOS)
        
        # Flacon agrandi (92% de la hauteur du pack au lieu de 85%)
        target_h_flacon = int(target_h_pack * 0.92)
        ratio_f_final = target_h_flacon / flacon.size[1]
        new_f = flacon.resize((int(flacon.size[0] * ratio_f_final), target_h_flacon), Image.Resampling.LANCZOS)
        
        # 3. Création du Canevas
        canvas = Image.new("RGBA", canvas_size, (255, 255, 255, 0))
        baseline_y = int(canvas_size[1] * 0.75)
        
        # Centrage du groupe
        gap = -15 # Léger chevauchement
        total_w = new_p.size[0] + new_f.size[0] + gap
        start_x = (canvas_size[0] - total_w) // 2
        
        p_x, p_y = start_x, baseline_y - new_p.size[1]
        f_x, f_y = start_x + new_p.size[0] + gap, baseline_y - new_f.size[1]
        
        # === OMBRE DE CONTACT UNIQUE (Cadrage Élargi pour éviter les bords droits) ===
        alpha_f = new_f.split()[-1]
        
        # On crée une image plus grande (padding de 100px) pour laisser l'ombre s'étaler
        padding = 100
        shadow_canvas = Image.new("RGBA", (new_f.size[0] + padding*2, new_f.size[1] + padding*2), (0, 0, 0, 0))
        
        # Silhouette dense
        mask_final = alpha_f.point(lambda p: p * 0.7)
        shadow_part = Image.new("RGBA", new_f.size, (15, 15, 15, 255))
        shadow_part.putalpha(mask_final)
        
        # On colle la silhouette au centre du canevas d'ombre
        shadow_canvas.paste(shadow_part, (padding, padding), shadow_part)
        
        # Flou gaussien (Radius 15) - Maintenant il a de la place pour s'étaler !
        shadow_final = shadow_canvas.filter(ImageFilter.GaussianBlur(15))
        
        # Reflets individuels
        def add_reflection(canv, obj, x, y, baseline):
            refl = obj.transpose(Image.FLIP_TOP_BOTTOM)
            rh = int(obj.size[1] * 0.2)
            refl = refl.crop((0, 0, obj.size[0], rh))
            mask = Image.new("L", (obj.size[0], rh), 0)
            for i in range(rh):
                mask.paste(int(30 * (1 - i/rh)), (0, i, obj.size[0], i+1))
            refl.putalpha(mask)
            canv.paste(refl, (x, baseline), refl)

        add_reflection(canvas, new_p, p_x, p_y, baseline_y)
        add_reflection(canvas, new_f, f_x, f_y, baseline_y)
        
        # B. OMBRE DE SOL COMMUNE
        shadow_w = int(total_w * 1.1)
        shadow_h = int(shadow_w * 0.12)
        shadow_ambient = Image.new("RGBA", canvas_size, (0, 0, 0, 0))
        draw = ImageDraw.Draw(shadow_ambient)
        sx0 = (canvas_size[0] - shadow_w) // 2
        sy0 = baseline_y - (shadow_h // 3)
        draw.ellipse([sx0, sy0, sx0 + shadow_w, sy0 + shadow_h], fill=(0, 0, 0, 45))
        shadow_ambient = shadow_ambient.filter(ImageFilter.GaussianBlur(25))
        
        canvas = Image.alpha_composite(canvas, shadow_ambient)
        
        # 4. Collage Final (Ordre : Pack -> Ombre portée -> Flacon)
        canvas.paste(new_p, (p_x, p_y), new_p)
        
        # Collage de l'ombre avec compensation du padding
        # On décale l'ombre vers la gauche (sur le pack)
        offset_x = -15
        canvas.paste(shadow_final, (f_x + offset_x - padding, f_y - padding), shadow_final)
        
        canvas.paste(new_f, (f_x, f_y), new_f)
        
        # Sauvegarde
        os.makedirs(os.path.dirname(output_path), exist_ok=True)
        canvas.save(output_path, "PNG")
        print(f"DUO OK (Pro-Shadow): {os.path.basename(output_path)}")
        
    except Exception as e:
        print(f"Erreur Duo: {e}")

def main():
    input_dir = r"E:\SITEHDC\packshotsHOMO"
    output_dir = r"E:\SITEHDC\public\images\products_final"
    
    print("--- Démarrage du traitement Premium (Mode Duo inclus) ---")
    import shutil
    if os.path.exists(output_dir):
        shutil.rmtree(output_dir)
    os.makedirs(output_dir, exist_ok=True)

    files = [f for f in os.listdir(input_dir) if f.lower().endswith(('.png', '.jpg', '.jpeg', '.webp'))]
    
    # 1. Détection des Duos (Physiomer)
    processed_files = set()
    
    # On cherche les racines communes (ex: "Physiomer Eucalyptus")
    roots = {}
    for f in files:
        f_lower = f.lower()
        if "physiomer" in f_lower and ("pack" in f_lower or "flacon" in f_lower):
            # Normaliser la recherche de la racine
            import re
            root = re.sub(r'(?i)\s*(pack|flacon)\.png$', '', f)
            
            if root not in roots: roots[root] = {}
            if "pack" in f_lower: roots[root]["pack"] = f
            if "flacon" in f_lower: roots[root]["flacon"] = f
            
    # Traitement des Duos
    for root, paths in roots.items():
        if "pack" in paths and "flacon" in paths:
            out_name = sanitize_filename(root)
            process_product_duo(os.path.join(input_dir, paths["pack"]), 
                               os.path.join(input_dir, paths["flacon"]), 
                               os.path.join(output_dir, out_name))
            processed_files.add(paths["pack"])
            processed_files.add(paths["flacon"])
            
    # 2. Traitement du reste
    for filename in files:
        if filename in processed_files: continue
        
        in_path = os.path.join(input_dir, filename)
        safe_name = sanitize_filename(filename)
        out_path = os.path.join(output_dir, safe_name)
        
        process_product_premium(in_path, out_path)
        
    print(f"--- Terminé. ---")

if __name__ == "__main__":
    main()
