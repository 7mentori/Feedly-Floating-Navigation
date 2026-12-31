"""Regenerate the toolbar icons with Pillow."""
from pathlib import Path
from PIL import Image, ImageDraw

Path("icons").mkdir(exist_ok=True)
image = Image.new("RGBA", (512, 512))
draw = ImageDraw.Draw(image)
draw.rounded_rectangle((8, 8, 504, 504), radius=132, fill="#086847")
for y in (1, -1):
    draw.line([(x, 256 + y * offset) for x, offset in [(140, 90), (256, 168), (372, 90)]],
              fill="white", width=48, joint="curve")
draw.ellipse((208, 208, 304, 304), fill="#a2ffcc")
for size in (16, 32, 48, 128):
    image.resize((size, size), Image.Resampling.LANCZOS).save(f"icons/{size}.png")
