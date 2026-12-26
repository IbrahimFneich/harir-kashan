"""Room photos, close-ups and six short loops.

    python3 tools/media.py <folder with the downloads>   (expects igimg/ and reels/ inside it)
"""
import subprocess, sys
from PIL import Image

SRC = sys.argv[1]

ROOMS = {  # name -> Instagram photo
    'room-salon': 'Dg-kavOCA0F_0.jpg', 'room-bedroom': 'Dg-kavOCA0F_1.jpg', 'room-runner': 'Dg-kavOCA0F_2.jpg',
    'room-sofa': 'Dg-kavOCA0F_3.jpg', 'room-pearl': 'DgkEc2tiF3X_1.jpg', 'room-hung': 'DgkEc2tiF3X_0.jpg',
    'room-round-navy': 'DfmQ9YBkRKI_0.jpg', 'room-round-burgundy': 'DfmQ9YBkRKI_1.jpg', 'room-round-ivory': 'DfmQ9YBkRKI_2.jpg',
}
CLOSE = {'close-burgundy': 'Dg-kavOCA0F_4.jpg', 'close-coral': 'Dg-kavOCA0F_5.jpg'}
LOOPS = {  # name -> (reel, start second, length). Every one is a stretch with no face in it.
    'loop-tree': ('DhAdiCcxYI_', 11.0, 6.0), 'loop-dome': ('DgutkdrOWvp', 13.0, 6.0), 'loop-birds': ('Dg-by1XxPN9', 13.0, 7.0),
    # the carpets tools/flatten.py takes from reel frames (sage 4.0 s, rows 11.0 s, dome 5.0 s, sun 20.0 s), in the shop's own film
    'loop-sage': ('DgPe-BHRE6y', 25.5, 6.0), 'loop-rows': ('DhSh8Ztxqtb', 24.0, 5.4), 'loop-sun': ('DfjicC_xwDr', 18.3, 5.0),
}

for name, f in ROOMS.items():
    im = Image.open(f'{SRC}/igimg/{f}').convert('RGB'); im.thumbnail((1000, 1250), Image.LANCZOS)
    im.save(f'img/room/{name}.webp', quality=78)
for name, f in CLOSE.items():
    im = Image.open(f'{SRC}/igimg/{f}').convert('RGB'); im.thumbnail((1500, 1900), Image.LANCZOS)
    im.save(f'img/room/{name}.webp', quality=80)
for name, (reel, start, length) in LOOPS.items():
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(start), '-t', str(length), '-i', f'{SRC}/reels/{reel}.mp4', '-an',
                    '-vf', 'scale=540:-2,fps=24', '-c:v', 'libx264', '-crf', '27', '-preset', 'slow', '-pix_fmt', 'yuv420p',
                    '-movflags', '+faststart', f'video/{name}.mp4'], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(start + 0.5), '-i', f'{SRC}/reels/{reel}.mp4', '-frames:v', '1',
                    '-vf', 'scale=540:-2', f'video/{name}.jpg'], check=True)
print('done')
