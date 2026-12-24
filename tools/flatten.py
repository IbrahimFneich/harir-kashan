"""Turn the shop's photos into flat, straight-on carpet pictures for the site.

    python3 tools/flatten.py <folder with the downloaded photos>

For every carpet it writes img/c/<id>.webp (face), img/c/<id>-b.webp (underside)
and prints the colours the page takes when that carpet is on top.
"""
import sys, colorsys
import numpy as np
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageOps

SRC = sys.argv[1]
OUT = 'img/c'

# id: (file, 'quad', TL, TR, BR, BL, out size) | (file, 'box', l, t, r, b, out size) | (file, 'round', l, t, r, b, out size)
#   | (file, 'sym', TL, TR, BR, BL, quarters best first, things in the way, [corner], out size)   a reel frame, see symmetric()
#   | (file, 'quarter', a corner, the middle of that end, the centre, the middle of that side, out size)   one quarter is in the frame
FLOOR = ((190, 158), (925, 158), (1156, 1238), (-54, 1238))
JOBS = {
    'blue-oval':      ('DgM5PA3kZmX_0.jpg', 'quad', *FLOOR, (800, 1200)),
    'ivory-garden':   ('DgM5PA3kZmX_1.jpg', 'quad', *FLOOR, (800, 1200)),
    'red-panels':     ('DgM5PA3kZmX_2.jpg', 'quad', *FLOOR, (800, 1200)),
    'walnut-moon':    ('DgM5PA3kZmX_3.jpg', 'quad', *FLOOR, (800, 1200)),
    'navy-hunt':      ('DgM5PA3kZmX_4.jpg', 'quad', *FLOOR, (800, 1200)),
    'turquoise-star': ('DgM5PA3kZmX_5.jpg', 'quad', *FLOOR, (800, 1200)),
    'burgundy-crown': ('DgM5PA3kZmX_6.jpg', 'quad', (187, 90), (927, 90), (1171, 1247), (-84, 1247), (800, 1200)),
    'ivory-hunt':     ('DgM5PA3kZmX_7.jpg', 'quad', (200, 97), (920, 97), (1175, 1231), (-70, 1231), (800, 1200)),
    'gold-diamond':   ('DgM5PA3kZmX_8.jpg', 'quad', *FLOOR, (800, 1200)),
    'black-rose':     ('DgM5PA3kZmX_9.jpg', 'quad', *FLOOR, (800, 1200)),
    'pearl-medallion': ('DgkEc2tiF3X_2.jpg', 'box', 222, 140, 925, 1212, (800, 1200)),
    'tree-of-life':   ('DhAdiCcxYI__0.jpg', 'box', 58, 160, 872, 1265, (800, 1086)),
    # four more, from frames of the shop's reels (reel and second are in tools/media.py, CLIPS). In a reel somebody is
    # always holding, folding or standing on the carpet, so these are rebuilt from the part that lies clear.
    'ivory-sage':     ('reel-DgPe-BHRE6y.jpg', 'sym', (185, 448), (1037, 466), (1152, 1912), (-248, 1905), ('tr', 'br', 'bl', 'tl'),
                       [[(690, 370), (810, 370), (810, 495), (690, 495)], [(380, 370), (460, 370), (460, 480), (380, 480)],
                        [(90, 430), (320, 430), (320, 580), (90, 580)], [(840, 1600), (1080, 1480), (1080, 1920), (790, 1920)]], (800, 1200)),
    'ivory-rows':     ('reel-DhSh8Ztxqtb.jpg', 'sym', (118, 418), (958, 440), (1128, 1815), (-227, 1800), ('tr', 'tl', 'br', 'bl'),
                       [[(900, 1480), (1080, 1430), (1080, 1920), (870, 1920)]], (800, 1200)),
    'pastel-dome':    ('reel-DgutkdrOWvp.jpg', 'sym', (5, 925), (652, 922), (1590, 1429), (204, 1665), ('bl', 'br', 'tr', 'tl'),
                       [[(0, 1470), (540, 1455), (610, 1920), (0, 1920)], [(400, 820), (620, 820), (620, 950), (400, 950)]], 200, (800, 1260)),
    'sun-medallion':  ('reel-DfjicC_xwDr.jpg', 'quarter', (846, 160), (408, 135), (340, 1050), (768, 1055), (640, 1320)),
    'round-navy':     ('DfmQ9YBkRKI_0.jpg', 'round', 38, 406, 1087, 1157, (900, 900)),
    'round-burgundy': ('DfmQ9YBkRKI_1.jpg', 'round', 34, 425, 1083, 1178, (900, 900)),
    'round-ivory':    ('DfmQ9YBkRKI_2.jpg', 'round', 12, 438, 1110, 1198, (900, 900)),
}


def homography(dst, src):
    """Coefficients PIL wants: maps each output point (dst) to its source point."""
    a, b = [], []
    for (x, y), (u, v) in zip(dst, src):
        a.append([x, y, 1, 0, 0, 0, -u * x, -u * y]); b.append(u)
        a.append([0, 0, 0, x, y, 1, -v * x, -v * y]); b.append(v)
    return np.linalg.solve(np.array(a, float), np.array(b, float)).tolist()


def unfold(part, size):
    """The whole carpet from its top left quarter (or its left half, when the part is as tall as the carpet)."""
    w, h = size
    full = Image.new('RGB', size)
    full.paste(part, (0, 0)); full.paste(ImageOps.mirror(part), (w - part.width, 0))
    if part.height < h: full.paste(ImageOps.flip(full.crop((0, 0, w, part.height))), (0, h - part.height))
    return full


def mitre(part, b):
    """No quarter shows this carpet's corner (one is rolled up, one is outside the frame, two are held). So the corner,
    b px square, is drawn the way a border turns: the side border carried up to the diagonal, the end border across."""
    a = np.asarray(part).copy()
    yy, xx = np.mgrid[0:b, 0:b]
    side, corner = xx < yy, a[:b, :b]
    corner[side] = a[2 * b - 1 - yy[side], xx[side]]
    corner[~side] = a[yy[~side], 2 * b - 1 - xx[~side]]
    return Image.fromarray(a)


def symmetric(flat, seen, order, corner=0):
    """A woven carpet repeats itself left to right, and most of them top to bottom. So take the quarter that lies
    clearest in the frame, fill what is hidden in it (a hand, a folded corner, the edge of the frame) from the same
    place in the next quarters, and unfold that one quarter into the whole carpet. order names the quarters, best
    first: 'tl' 'tr' 'bl' 'br', or the halves 'l' 'r' for a design that has a top and a bottom."""
    w, h = flat.size
    def part(img, name):
        if len(name) == 1:
            return img.crop((0, 0, w // 2, h)) if name == 'l' else ImageOps.mirror(img.crop((w - w // 2, 0, w, h)))
        x0, y0 = (0 if name[1] == 'l' else w - w // 2), (0 if name[0] == 't' else h - h // 2)
        piece = img.crop((x0, y0, x0 + w // 2, y0 + h // 2))
        if name[1] == 'r': piece = ImageOps.mirror(piece)
        return ImageOps.flip(piece) if name[0] == 'b' else piece
    out = part(flat, order[-1])
    for name in reversed(order[:-1]):
        clear = part(seen, name).filter(ImageFilter.MinFilter(17)).filter(ImageFilter.GaussianBlur(7))
        out = Image.composite(part(flat, name), out, clear)
    return unfold(mitre(out, corner) if corner else out, flat.size)


def flatten(job):
    name, kind, *rest = job
    im = Image.open(f'{SRC}/{name}').convert('RGB')
    size = rest[-1]
    if kind in ('quad', 'sym'):
        w, h = size
        coeffs = homography([(0, 0), (w, 0), (w, h), (0, h)], rest[:4])
        flat = im.transform(size, Image.PERSPECTIVE, coeffs, Image.BICUBIC)
        seen = Image.new('L', im.size, 255)
        for thing in (rest[5] if kind == 'sym' else []): ImageDraw.Draw(seen).polygon(thing, fill=0)
        mask = seen.transform(size, Image.PERSPECTIVE, coeffs, Image.BILINEAR)
        if kind == 'quad':
            # The photo cuts the two near corners off. A carpet mirrors top to bottom, so borrow them from the far corners.
            flat = Image.composite(flat, ImageOps.flip(flat), mask.filter(ImageFilter.GaussianBlur(2)))
        # the corner points sit a hair outside the carpet: cut the floor sliver off (a reel frame is read less exactly)
        trim = round(w * (0.026 if kind == 'sym' else 0.014))
        edge = (trim, trim, w - trim, h - trim)
        flat = flat.crop(edge).resize(size, Image.LANCZOS)
        if kind == 'sym': flat = symmetric(flat, mask.crop(edge).resize(size), rest[4], rest[6] if len(rest) > 7 else 0)
    elif kind == 'quarter':
        w, h = size
        coeffs = homography([(0, 0), (w // 2, 0), (w // 2, h // 2), (0, h // 2)], rest[:4])
        flat = unfold(im.transform((w // 2, h // 2), Image.PERSPECTIVE, coeffs, Image.BICUBIC), size)
    else:
        flat = im.crop(rest[:4]).resize(size, Image.LANCZOS)
        if name.startswith('DhAdiCcxYI'):
            # A plant leaf covers the lower left corner of this photo; the border mirrors left to right.
            w, h = size
            patch = ImageOps.mirror(flat.crop((w - int(w * .12), int(h * .84), w, h)))
            flat.paste(patch, (0, int(h * .84)))
    return ImageEnhance.Sharpness(flat).enhance(1.25)


def centre_round(flat, tilt=None):
    """A round carpet photographed from the sofa: the far half is squeezed. Find how much from the dark
    middle disc (it must sit in the centre) and stretch the far half back. Returns the picture and the tilt."""
    n = flat.width
    if tilt is None:
        col = np.asarray(flat.convert('L').crop((n // 2 - 25, 0, n // 2 + 25, n)), float).mean(axis=1)
        dark = np.where(col < (col.min() + col.max()) / 2)[0]
        top, bottom = dark[dark > n * .08][0], dark[dark < n * .92][-1]
        # y -> (p*y - 1) / (u*y + 1) sends the rim to -1 and +1; the disc's two edges must land at -r and +r.
        best = min(np.linspace(-0.0009, 0.0009, 3601), key=lambda u: abs(
            ((u + 2 / n) * top - 1) / (u * top + 1) + ((u + 2 / n) * bottom - 1) / (u * bottom + 1)))
        tilt = float(best)
    yc = 1 / (tilt + 2 / n)
    half = (max((n / 2) ** 2 - (yc - n / 2) ** 2, 1)) ** .5
    coeffs = homography([(n / 2, 0), (n / 2, n), (0, n / 2), (n, n / 2)],
                        [(n / 2, 0), (n / 2, n), (n / 2 - half, yc), (n / 2 + half, yc)])
    return flat.transform(flat.size, Image.PERSPECTIVE, coeffs, Image.BICUBIC), tilt


def underside(flat):
    """A carpet's back shows the same drawing, mirrored, paler and flatter."""
    back = ImageOps.mirror(flat).resize((flat.width // 2, flat.height // 2), Image.LANCZOS)
    back = ImageEnhance.Color(back).enhance(0.62)
    back = ImageEnhance.Contrast(back).enhance(0.78)
    return Image.blend(back, Image.new('RGB', back.size, (222, 204, 172)), 0.3)


def colours(flat, round_):
    """Field = the commonest colour in the middle; edge = the commonest in the border."""
    w, h = flat.size
    mid = flat.crop((int(w * .3), int(h * .3), int(w * .7), int(h * .7)))
    ring = flat.copy(); ring.paste((0, 0, 0), (int(w * .14), int(h * .1), int(w * .86), int(h * .9)))
    def top(img, skip_black=False):
        q = img.resize((80, 80)).quantize(6, method=Image.Quantize.MEDIANCUT)
        pal = q.getpalette()
        counts = sorted(q.getcolors(), reverse=True)
        for n, i in counts:
            c = tuple(pal[i * 3:i * 3 + 3])
            if skip_black and sum(c) < 40: continue
            return c
    return top(mid), top(ring, True)


def hexa(c): return '#%02x%02x%02x' % c

if __name__ == '__main__':
    tilts = []
    for cid, job in JOBS.items():
        flat = flatten(job)
        if job[1] == 'round':
            # The ivory one has no dark disc to measure, so it takes the average tilt of the other two.
            flat, tilt = centre_round(flat, sum(tilts) / len(tilts) if cid == 'round-ivory' else None)
            tilts.append(tilt)
            rim = round(flat.width * 0.028)             # the photo's own fringe and its shadow; the page draws a clean fringe instead
            flat = flat.crop((rim, rim, flat.width - rim, flat.height - rim)).resize((900, 900), Image.LANCZOS)
            m = Image.new('L', flat.size, 0)
            ImageDraw.Draw(m).ellipse([3, 3, flat.width - 4, flat.height - 4], fill=255)
            rgba = flat.convert('RGBA'); rgba.putalpha(m.filter(ImageFilter.GaussianBlur(1)))
            rgba.save(f'{OUT}/{cid}.webp', quality=82)
        else:
            flat.save(f'{OUT}/{cid}.webp', quality=80)
            underside(flat).save(f'{OUT}/{cid}-b.webp', quality=60)
        field, edge = colours(flat, job[1] == 'round')
        print(f"{cid:16s} field {hexa(field)} edge {hexa(edge)}")
