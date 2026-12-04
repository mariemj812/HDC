import os
import requests
import io
import csv
from io import StringIO
from PIL import Image
from rembg import remove

def get_csv_data(url):
    response = requests.get(url)
    response.raise_for_status()
    f = StringIO(response.text)
    reader = csv.DictReader(f)
    return list(reader)

def process_image(img_url, output_path, size=(500, 500)):
    try:
        # Download
        response = requests.get(img_url)
        response.raise_for_status()
        img_data = response.content
        
        # Remove background (rembg)
        # Note: first time it downloads the u2net model (approx 170MB)
        out_data = remove(img_data)
        
        # Load string as PIL Image
        img = Image.open(io.BytesIO(out_data)).convert("RGBA")
        
        # Get bounding box of non-transparent pixels
        bbox = img.getbbox()
        if bbox:
            img = img.crop(bbox)
        
        # Resize maintaining aspect ratio
        img.thumbnail((size[0]-40, size[1]-40), Image.Resampling.LANCZOS)
        
        # Create a blank transparent image
        new_img = Image.new("RGBA", size, (255, 255, 255, 0))
        
        # Paste centered
        paste_pos = ((size[0] - img.width) // 2, (size[1] - img.height) // 2)
        new_img.paste(img, paste_pos)
        
        new_img.save(output_path, "PNG")
        print(f"Success: Processed and saved: {output_path}")
    except Exception as e:
        print(f"Error: Failed to process {img_url}: {e}")

def main():
    csv_url = "https://docs.google.com/spreadsheets/d/1NoWQ2qQwiX-q6EUBkwTKwuDQKeNIEHzeBRY4dpmQInE/export?format=csv"
    output_dir = "public/images/products"
    os.makedirs(output_dir, exist_ok=True)
    
    print("Fetching CSV data...")
    data = get_csv_data(csv_url)
    
    for row in data:
        url = row.get("Image_URL", "").strip()
        name = row.get("Name", "").strip()
        
        if not url or not name:
            continue
            
        safe_name = "".join([c if c.isalnum() else "_" for c in name]).lower()
        output_path = os.path.join(output_dir, f"{safe_name}.png")
        
        if not os.path.exists(output_path):
            print(f"Processing {name}...")
            process_image(url, output_path)
        else:
            print(f"Skipping {name}, already exists.")

if __name__ == "__main__":
    main()
