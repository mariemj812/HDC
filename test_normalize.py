import os
from PIL import Image, ImageDraw, ImageFilter

def process_product_image(input_path, output_path, canvas_size=(800, 800), target_height=600):
    try:
        # Open image
        img = Image.open(input_path).convert("RGBA")
        
        # Get bounding box of non-transparent content
        bbox = img.getbbox()
        if not bbox:
            print(f"Skipping {input_path} (Empty or fully transparent)")
            return
            
        # Crop to the actual object
        cropped = img.crop(bbox)
        
        # Calculate aspect ratio
        w, h = cropped.size
        aspect_ratio = w / h
        
        # New dimensions based on target_height
        new_h = target_height
        new_w = int(new_h * aspect_ratio)
        
        # Downscale or upscale nicely
        resized = cropped.resize((new_w, new_h), Image.Resampling.LANCZOS)
        
        # Create a new blank transparent canvas
        canvas = Image.new("RGBA", canvas_size, (0, 0, 0, 0))
        
        # Calculate position to center horizontally, and align to a specific baseline vertically
        # Let's say baseline is at Y = 700 (100 px from bottom)
        baseline_y = 700
        paste_x = (canvas_size[0] - new_w) // 2
        paste_y = baseline_y - new_h
        
        # Create shadow FIRST so it is behind the object
        # The shadow will be an ellipse under the object
        shadow_width = int(new_w * 0.8)  # Shadow slightly narrower than object
        shadow_height = int(shadow_width * 0.15) # Shadow height proportional to width
        
        shadow_layer = Image.new("RGBA", canvas_size, (0, 0, 0, 0))
        draw = ImageDraw.Draw(shadow_layer)
        
        shadow_x0 = (canvas_size[0] - shadow_width) // 2
        shadow_y0 = baseline_y - (shadow_height // 2)
        shadow_x1 = shadow_x0 + shadow_width
        shadow_y1 = shadow_y0 + shadow_height
        
        draw.ellipse([shadow_x0, shadow_y0, shadow_x1, shadow_y1], fill=(0, 0, 0, 100))
        
        # Blur the shadow
        shadow_layer = shadow_layer.filter(ImageFilter.GaussianBlur(15))
        
        # Paste the shadow onto the canvas
        canvas = Image.alpha_composite(canvas, shadow_layer)
        
        # Paste the resized object onto the canvas
        canvas.paste(resized, (paste_x, paste_y), resized)
        
        # Save output
        os.makedirs(os.path.dirname(output_path), exist_ok=True)
        canvas.save(output_path, format="PNG")
        print(f"Processed: {os.path.basename(input_path)}")
        
    except Exception as e:
        print(f"Error processing {input_path}: {e}")

if __name__ == "__main__":
    input_dir = "public/images/products"
    output_dir = "public/images/products_normalized"
    
    # Selected Ophtalmology products
    ophtalmo_products = [
        "angiodrop.png",
        "keradrop.png",
        "oftaox.png",
        "osmodrop.png",
        "glaucoline.png",
        "vitrofta.png"
    ]
    
    for filename in ophtalmo_products:
        in_path = os.path.join(input_dir, filename)
        out_path = os.path.join(output_dir, filename)
        
        if os.path.exists(in_path):
            process_product_image(in_path, out_path)
        else:
            print(f"File not found: {in_path}")
    print("Optimization complete.")
