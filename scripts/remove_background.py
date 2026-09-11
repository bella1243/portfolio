"""
Remove background from profile picture using rembg (AI-based removal).
Run: pip install rembg pillow
Then: python scripts/remove_background.py

"""

from rembg import remove
from PIL import Image
from pathlib import Path

def remove_background():
    """Remove background from profile picture using rembg AI."""
    project_root = Path(__file__).parent.parent
    
    # Paths
    # paths
    input_path = project_root / "files" / "profile-pic-original.png"
    output_path = project_root / "files" / "profile-pic.png"
    
    # If no original backup exists, use the current profile-pic as input
   
    if not input_path.exists():
        input_path = output_path
        if not input_path.exists():
            print(f"Error: Input file not found at {input_path}")
            return False
        
        # Create backup of original
        backup_path = project_root / "files" / "profile-pic-original.png"
        import shutil
        shutil.copy(input_path, backup_path)
        print(f"Original backed up to: {backup_path}")
        input_path = backup_path
    
    print(f"Processing: {input_path}")
    
    # Open image
    input_image = Image.open(input_path)
    print(f"Image size: {input_image.size}")
    
    # Remove background using rembg AI
    print("Removing background with AI (this may take a moment)...")
    output_image = remove(input_image)
    
    # Save as PNG to preserve transparency
   
    output_image.save(output_path, "PNG")
    
    print("Background removed successfully!")
    print(f"Saved to: {output_path}")
    
    return True

if __name__ == "__main__":
    success = remove_background()
    if success:
        print("\nDone! Your profile picture now has a transparent background.")
        print("The page will automatically use the updated image.")
    else:
        print("\nFailed to process the image.")
