# Headless play-through: title -> play -> drag everyone to their spot -> round 2 -> game over.
# Saves screenshots to /home/claude/shots. Run: python3 tests/browser_check.py
import subprocess, time, sys, os
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = '/home/claude/shots'
os.makedirs(OUT, exist_ok=True)
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8765'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.8)
errors = []
try:
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--autoplay-policy=no-user-gesture-required'])
        pg = b.new_page(viewport={'width': 1280, 'height': 720}, has_touch=True)
        pg.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: errors.append(str(e)))
        pg.goto('http://127.0.0.1:8765/index.html')
        pg.wait_for_timeout(800)
        pg.screenshot(path=f'{OUT}/1-title.png')
        box = pg.eval_on_selector('#game', 'c => { const r = c.getBoundingClientRect(); return [r.left, r.top, r.width / 320]; }')
        L, T, S = box
        def at(x, y): return (L + x * S, T + y * S)
        # open settings
        pg.mouse.click(*at(160, 147)); pg.wait_for_timeout(300)
        pg.screenshot(path=f'{OUT}/2-settings.png')
        pg.click('.person .edit'); pg.wait_for_timeout(300)
        pg.screenshot(path=f'{OUT}/3-maker.png')
        pg.click('.maker .cancel'); pg.click('.done'); pg.wait_for_timeout(300)
        # play
        pg.mouse.click(*at(160, 122)); pg.wait_for_timeout(500)
        pg.screenshot(path=f'{OUT}/4-ready.png')
        pg.wait_for_timeout(1400)
        def drag_all(stop_after=None):
            st = pg.evaluate('() => { const v = __game.scenes.play.view; return { tray: v.s.tray, spots: v.s.spots, pos: v.pos }; }')
            n = 0
            for pid in st['tray']:
                if stop_after is not None and n >= stop_after: break
                pos = st['pos'][pid]; sp = next(s for s in st['spots'] if s['owner'] == pid)
                sx, sy = at(pos['x'], pos['y'] - 10)
                pg.mouse.move(sx, sy); pg.mouse.down()
                tx, ty = at(sp['x'], sp['y'] - 10 + 7)
                for k in range(1, 9): pg.mouse.move(sx + (tx - sx) * k / 8, sy + (ty - sy) * k / 8); pg.wait_for_timeout(16)
                if n == 1 and stop_after is not None: pg.screenshot(path=f'{OUT}/5-dragging.png')
                pg.mouse.up(); pg.wait_for_timeout(120); n += 1
        # wrong drop first, to see the shake
        drag_all(stop_after=2)
        pg.screenshot(path=f'{OUT}/6-two-placed.png')
        drag_all()
        pg.wait_for_timeout(300)
        pg.screenshot(path=f'{OUT}/7-clear.png')
        info = pg.evaluate('() => { const s = __game.scenes.play.view.s; return [s.round, s.limit, s.score, s.phase, s.worldId]; }')
        print('after round 1:', info)
        pg.wait_for_timeout(2200)
        pg.screenshot(path=f'{OUT}/8-round2.png')
        drag_all(); pg.wait_for_timeout(3500)
        pg.screenshot(path=f'{OUT}/9-round3-house.png')
        info = pg.evaluate('() => { const s = __game.scenes.play.view.s; return [s.round, s.limit, s.score, s.phase, s.worldId]; }')
        print('round 3:', info)
        pg.wait_for_timeout(5500)
        pg.screenshot(path=f'{OUT}/10-over.png')
        print('final:', pg.evaluate('() => { const s = __game.scenes.play.view.s; return [s.round, s.phase, s.score]; }'))
        # phone sized
        ph = b.new_page(viewport={'width': 915, 'height': 412}, has_touch=True, device_scale_factor=2.6)
        ph.goto('http://127.0.0.1:8765/index.html'); ph.wait_for_timeout(600)
        ph.screenshot(path=f'{OUT}/11-phone.png')
        b.close()
finally:
    srv.terminate()
print('errors:', errors or 'none')
