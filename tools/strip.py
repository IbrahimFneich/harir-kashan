"""Stitch filmstrip frames into one numbered sheet, in reading order: python3 tools/strip.py out.png cols framewidth frame..."""
import sys
from PIL import Image, ImageDraw
out, cols, w = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
frames = [Image.open(f).convert('RGB') for f in sys.argv[4:]]
h = round(frames[0].height * w / frames[0].width)
rows = (len(frames) + cols - 1) // cols
sheet = Image.new('RGB', (cols * (w + 6) + 6, rows * (h + 6) + 6), (18, 18, 18))
draw = ImageDraw.Draw(sheet)
for i, frame in enumerate(frames):
    x, y = 6 + (i % cols) * (w + 6), 6 + (i // cols) * (h + 6)
    sheet.paste(frame.resize((w, h), Image.LANCZOS), (x, y))
    draw.rectangle([x, y, x + 30, y + 14], fill=(0, 0, 0)); draw.text((x + 3, y + 1), f'{i + 1}', fill=(255, 255, 0))
sheet.save(out); print(out, sheet.size, len(frames), 'frames')
