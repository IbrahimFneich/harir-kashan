"""Cut clean carpet stills out of the shop's TikTok videos for the big catalogue ("the floor").

    python3 tools/floor.py <folder holding tt/v/*.mp4 and tt/tiktok_all.json> [review folder]

For each video it looks at seven moments and keeps the lower part of the frame: that is where the carpet lies,
faces are higher up, and so is the shop's sticker. It throws away blurred frames, bare floor, frames with a
sticker box in them and near-twins, keeps at most two per video, and writes img/f/<id>.webp and floor.js.
Ids listed in tools/floor_drop.txt (one per line) are left out: that is the list made by looking at the results.
With a review folder it also writes numbered contact sheets and review.json (number -> id).
"""
import colorsys, datetime, json, os, re, subprocess, sys, tempfile
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

SRC = sys.argv[1]
REVIEW = sys.argv[2] if len(sys.argv) > 2 else None
OUT, SIZE = 'img/f', (560, 420)
MOMENTS = (0.14, 0.26, 0.38, 0.5, 0.62, 0.74, 0.86)
PER_VIDEO = 2
DROP = {l.strip() for l in open('tools/floor_drop.txt')} if os.path.exists('tools/floor_drop.txt') else set()
DIGITS = str.maketrans('٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹', '01234567890123456789')


def frame(video, t, tmp):
    f = f'{tmp}/f.png'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{t:.2f}', '-i', video, '-frames:v', '1', '-vf', 'scale=576:-2', f], capture_output=True)
    return Image.open(f).convert('RGB') if os.path.exists(f) else None


def has_sticker(im):
    """A sticker is dark writing on a pure white box: in some small patch nearly every pixel is either white or dark.
    Bright floor has the white without the writing; a carpet has dark and light, but not pure white."""
    a = np.asarray(im)[:420, :560]
    white = (a.min(axis=2) >= 240).reshape(15, 28, 20, 28).mean(axis=(1, 3))      # patches of 28 x 28
    dark = (a.max(axis=2) <= 90).reshape(15, 28, 20, 28).mean(axis=(1, 3))
    return bool(((white > 0.4) & (dark > 0.04) & (white + dark > 0.72)).any())


def floor_share(im):
    """How much of the picture is bare shop floor (bright, colourless tile)."""
    a = np.asarray(im.resize((112, 84))).astype(float) / 255
    return float(((a.max(axis=2) > 0.7) & (a.max(axis=2) - a.min(axis=2) < 0.09)).mean())


def detail(im):
    """How much fine drawing there is: a carpet is full of it, a floor tile or a blurred frame has little."""
    return float(np.asarray(im.convert('L').filter(ImageFilter.FIND_EDGES))[4:-4, 4:-4].mean())


def skin(im):
    """Share of the picture in hand-and-arm tones, so a frame that is mostly somebody's arm is skipped."""
    a = np.asarray(im.resize((112, 84))).astype(int)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    return float(((r > 150) & (g > 95) & (b > 70) & (r - g > 18) & (r - g < 75) & (g - b > 5) & (g - b < 60) & (r - b > 35)).mean())


def fingerprint(im):
    h = np.asarray(im.resize((48, 36)).quantize(64, method=Image.Quantize.FASTOCTREE).convert('RGB')).reshape(-1, 3) // 64
    hist = np.bincount(h[:, 0] * 16 + h[:, 1] * 4 + h[:, 2], minlength=64).astype(float)
    return hist / hist.sum()


def colour(im):
    """The carpet's main colour, by family: whichever family covers most of the picture. Light tones count for less,
    because floor and fringe are light too, and a little turquoise or green reads stronger than its share."""
    a = np.asarray(im.resize((80, 60)).convert('HSV')).reshape(-1, 3).astype(float)
    h, s, v = a[:, 0] * 360 / 255, a[:, 1] / 255, a[:, 2] / 255
    strong = (s > 0.32) & (v > 0.2)
    share = {
        'red': (strong & ((h >= 325) | (h < 16))).mean() * 1.05,
        'gold': (strong & (h >= 16) & (h < 66) & (s > 0.42)).mean() * 0.8,
        'green': (strong & (h >= 66) & (h < 160)).mean() * 1.25,
        'turquoise': (strong & (h >= 160) & (h < 200)).mean() * 1.3,
        'blue': ((s > 0.18) & (v > 0.1) & (h >= 196) & (h < 270)).mean() * 1.2,
        'black': (v < 0.14).mean() * 1.1,
        'light': ((s < 0.26) & (v > 0.55)).mean() * 0.55,
    }
    return max(share, key=share.get)


def read_caption(text):
    """Price, size and kind, only where the caption states them."""
    t = re.sub(r'#\S+', '', text).translate(DIGITS)
    out = {}
    m = re.search(r'(?<![\d/])(\d{2,4})\s*\$|\$\s*(\d{2,4})', t)
    if m:
        out['p'] = int(m.group(1) or m.group(2))
        if 'المتر' in t:
            out['per'] = 1
    m = re.search(r'(\d+(?:\.\d+)?)\s*[*x×]\s*(\d+(?:\.\d+)?)', t)
    if m:
        a, b = float(m.group(1)), float(m.group(2))
        if a <= 6 and b <= 6:
            a, b = a * 100, b * 100
        out['s'] = f'{a:g} × {b:g} cm'
    kinds = [k for k, words in (('silk', ('حرير', 'حریر', 'silk')), ('wool', ('صوف',)), ('panel', ('لوح', 'تابلو')), ('kilim', ('بساط',)), ('hunt', ('صيد', 'صید')))
             if any(w in t.lower() for w in words)]
    if kinds:
        out['k'] = kinds
    return out


def main():
    os.makedirs(OUT, exist_ok=True)
    posts = {e['id']: e for e in json.load(open(f'{SRC}/tt/tiktok_all.json'))['entries']}
    tmp = tempfile.mkdtemp()
    items, seen = [], {'sticker': 0, 'plain': 0, 'arm': 0, 'twin': 0}
    for name in sorted(os.listdir(f'{SRC}/tt/v'), reverse=True):
        vid, video = name[:-4], f'{SRC}/tt/v/{name}'
        post = posts.get(vid)
        if not post or not post.get('timestamp'):
            continue
        length = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', video], capture_output=True, text=True).stdout.strip() or 0)
        found = []
        for m in MOMENTS:
            im = frame(video, length * m, tmp)
            if im is None:
                continue
            low = im.crop((0, int(im.height * 0.55), im.width, int(im.height * 0.985))).resize(SIZE, Image.LANCZOS)
            if has_sticker(low):
                seen['sticker'] += 1; continue
            d, bare, arm = detail(low), floor_share(low), skin(low)
            if d < 17 or bare > 0.3:
                seen['plain'] += 1; continue
            if arm > 0.11:
                seen['arm'] += 1; continue
            found.append((d * (1 - bare) * (1 - 3 * arm), low, fingerprint(low)))
        kept = []
        for d, low, fp in sorted(found, key=lambda x: -x[0]):
            if any(np.abs(fp - other).sum() < 0.55 for _, _, other in kept):
                seen['twin'] += 1; continue
            kept.append((d, low, fp))
            if len(kept) == PER_VIDEO:
                break
        for n, (d, low, fp) in enumerate(kept, 1):
            item = f'{vid[-6:]}-{n}'
            if item in DROP:
                continue
            low.save(f'{OUT}/{item}.webp', quality=74)
            items.append({'id': item, 'v': vid, 'd': str(datetime.date.fromtimestamp(post['timestamp'])), 'c': colour(low),
                          **read_caption(post.get('description') or post.get('title') or '')})
    items.sort(key=lambda i: (i['d'], i['id']), reverse=True)
    keep = {i['id'] + '.webp' for i in items}
    for f in os.listdir(OUT):
        if f not in keep:
            os.remove(f'{OUT}/{f}')
    with open('floor.js', 'w') as f:
        f.write('/* Made by tools/floor.py from the shop\'s TikTok videos: do not edit by hand.\n'
                '   id, v: the video, d: the day it was posted, c: colour family, p: price in $ (per: by the metre), s: size, k: kinds.\n'
                '   p, s and k are there only where the caption states them. */\n'
                'const FLOOR = ' + json.dumps(items, ensure_ascii=False, separators=(',', ':')).replace('},{', '},\n{') + ';\n')
    from collections import Counter
    print(len(items), 'stills from', len({i['v'] for i in items}), 'videos;', sum('p' in i for i in items), 'with a price;', dict(Counter(i['c'] for i in items)), 'skipped:', seen)
    if REVIEW:
        os.makedirs(REVIEW, exist_ok=True)
        json.dump({n: i['id'] for n, i in enumerate(items)}, open(f'{REVIEW}/review.json', 'w'))
        for page in range(0, len(items), 70):
            part = items[page:page + 70]
            sheet = Image.new('RGB', (10 * 164, ((len(part) + 9) // 10) * 126), (20, 20, 20))
            draw = ImageDraw.Draw(sheet)
            for k, i in enumerate(part):
                x, y = (k % 10) * 164, (k // 10) * 126
                sheet.paste(Image.open(f'{OUT}/{i["id"]}.webp').resize((160, 120)), (x + 2, y + 2))
                draw.rectangle([x + 2, y + 2, x + 70, y + 15], fill=(0, 0, 0))
                draw.text((x + 4, y + 3), f'{page + k} {i["c"][:3]}{" $" + str(i["p"]) if "p" in i else ""}', fill=(255, 255, 0))
            sheet.save(f'{REVIEW}/sheet-{page // 70}.jpg', quality=84)


if __name__ == '__main__':
    main()
