"""Stills for the posted prices, room photos, close-ups and six short loops.

    python3 tools/media.py <folder with the downloads>   (expects igimg/, reels/, tt/v/ inside it)
"""
import subprocess, sys, os
from PIL import Image, ImageOps

SRC = sys.argv[1]

# Posted prices: id -> (TikTok video, second to grab[, part of the frame to keep]).
# The shop's stickers on four of these videos carry emoji or dialect; those stills keep a part of the frame the sticker does not reach.
STILLS = {
    'p-woolsilk-round-150': ('7722567339736255764', 34.0),
    'p-silk-round-100':     ('7719255603440258324', 12.0),
    'p-only-120':           ('7718006813924347156', 31.9),
    'p-silk-100x150':       ('7708374473585478913', 27.0),
    'p-woolsilk-metre':     ('7712173316336930100', 8.0),
    'p-wool-round':         ('7683840425018264853', 5.0),
    'p-silk-75':            ('7661988502225177876', 11.2),
    'p-panel-75':           ('7605318388084198674', 16.0, (0, 575, 576, 1024)),
    'p-silk-100x100':       ('7604970130317020424', 22.0, (0, 560, 576, 1024)),
    'p-silk-110':           ('7603486297608473876', 9.0, (0, 545, 576, 1024)),
    'p-silk-55':            ('7600118692264955144', 18.0),
    'p-ajami-2x3':          ('7558022902155595016', 16.0, (0, 20, 576, 520)),
}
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

for name, (vid, t, *part) in STILLS.items():
    tmp = f'/tmp/_hk_{name}.png'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(t), '-i', f'{SRC}/tt/v/{vid}.mp4', '-frames:v', '1', tmp], check=True)
    im = Image.open(tmp).convert('RGB')
    im = ImageOps.fit(im.crop(part[0]), (480, 648), Image.LANCZOS) if part else ImageOps.fit(im, (720, 1120), Image.LANCZOS, centering=(0.5, 0.5))
    im.save(f'img/p/{name}.webp', quality=78); os.remove(tmp)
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
