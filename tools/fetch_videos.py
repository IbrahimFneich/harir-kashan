import json, subprocess, sys, time, os
from urllib.parse import urlsplit


def plain_https(u):
    """The video's address comes from an outside service: take it only if it is an ordinary https address."""
    return isinstance(u, str) and urlsplit(u).scheme == 'https' and bool(urlsplit(u).hostname)


assert plain_https('https://v.example/a.mp4') and not any(map(plain_https, ['-o/etc/x', 'file:///etc/passwd', 'http://v.example/a.mp4', None, 5]))

ids = [l.strip() for l in open(sys.argv[1]) if l.strip()]
out = sys.argv[2]
ok = 0
for i in ids:
    p = f'{out}/{i}.mp4'
    if os.path.exists(p) and os.path.getsize(p) > 200000:
        ok += 1; continue
    for attempt in range(3):
        r = subprocess.run(['curl', '-s', '-m', '30', '-A', 'Mozilla/5.0', f'https://www.tikwm.com/api/?url=https://www.tiktok.com/@harirkashan.lb/video/{i}&hd=1'], capture_output=True, text=True)
        try:
            d = json.loads(r.stdout)
        except Exception:
            d = {}
        u = (d.get('data') or {}).get('play')
        if plain_https(u):
            # --url keeps curl from reading the address as an option; --proto keeps a redirect from leaving https
            subprocess.run(['curl', '-q', '-s', '-L', '--proto', '=https', '--proto-redir', '=https', '-m', '120', '-A', 'Mozilla/5.0', '-o', p, '--url', u])
            if os.path.exists(p) and os.path.getsize(p) > 200000:
                ok += 1; print(i, 'ok', os.path.getsize(p), flush=True); break
        time.sleep(2.5)
    else:
        print(i, 'FAILED', (r.stdout or '')[:80], flush=True)
    time.sleep(1.6)
print('total ok', ok, 'of', len(ids))
