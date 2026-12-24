import json, subprocess, sys, time, os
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
        if u:
            subprocess.run(['curl', '-s', '-L', '-m', '120', '-A', 'Mozilla/5.0', '-o', p, u])
            if os.path.exists(p) and os.path.getsize(p) > 200000:
                ok += 1; print(i, 'ok', os.path.getsize(p), flush=True); break
        time.sleep(2.5)
    else:
        print(i, 'FAILED', (r.stdout or '')[:80], flush=True)
    time.sleep(1.6)
print('total ok', ok, 'of', len(ids))
