# Screenshot worlds via tools/worlds.html. Usage: python3 tools/shoot_worlds.py paris newyork ...
import subprocess, sys, time, os
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = '/home/claude/shots'
ids = sys.argv[1:] or ['park']
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8771'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.7)
try:
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome')
        for wid in ids:
            pg = b.new_page(viewport={'width': 1280, 'height': 720})
            errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.goto(f'http://127.0.0.1:8771/tools/worlds.html?t=3#{wid}')
            try: pg.wait_for_function('window.done === true', timeout=4000)
            except Exception: pass
            pg.locator('#c').screenshot(path=f'{OUT}/w-{wid}.png')
            print(wid, 'errors:', errs or 'none')
            pg.close()
        b.close()
finally:
    srv.terminate()
