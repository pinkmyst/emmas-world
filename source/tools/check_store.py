# Browser check: title -> store (buy) -> game with a bought place -> present at 7000 -> game over.
import subprocess, sys, time, os
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); O = '/home/claude/shots/'
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8772'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(0.7)
try:
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome')
        pg = b.new_page(viewport={'width': 1280, 'height': 720}, has_touch=True)
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and '404' not in m.text else None)
        pg.goto('http://127.0.0.1:8772/index.html')
        pg.evaluate("()=>localStorage.setItem('emmas-world-v2', JSON.stringify({looks:3, diamonds:14, owned:['toys'], best:7400}))")
        pg.reload(); pg.wait_for_timeout(600)
        L, T, S = pg.eval_on_selector('#game', 'c=>{const r=c.getBoundingClientRect();return [r.left,r.top,r.width/320]}')
        at = lambda x, y: (L + x * S, T + y * S)
        pg.screenshot(path=O + 's1-title.png')
        pg.mouse.click(*at(203, 147)); pg.wait_for_timeout(400); pg.screenshot(path=O + 's2-store.png')
        # tap Paris (card 3, price 10) -> buy
        pg.mouse.click(*at(3 + 2 * 63 + 30, 24 + 30)); pg.wait_for_timeout(300); pg.screenshot(path=O + 's3-confirm.png')
        pg.mouse.click(*at(124, 137)); pg.wait_for_timeout(500); pg.screenshot(path=O + 's4-bought.png')
        # tap Moon (too expensive)
        pg.mouse.click(*at(3 + 4 * 63 + 30, 88 + 30)); pg.wait_for_timeout(300); pg.screenshot(path=O + 's5-needmore.png')
        pg.mouse.click(*at(160, 137)); pg.wait_for_timeout(200)
        st = pg.evaluate("()=>JSON.parse(localStorage.getItem('emmas-world-v2'))")
        print('after buy:', st['diamonds'], st['owned'], st['worlds'])
        pg.mouse.click(*at(40, 163)); pg.wait_for_timeout(300)
        # play; jump score to just below 7000 and place someone
        pg.mouse.click(*at(160, 122)); pg.wait_for_timeout(2000)
        pg.evaluate('()=>{__game.scenes.play.view.s.score=6990}')
        sv = pg.evaluate('()=>{const v=__game.scenes.play.view;return {tray:v.s.tray,spots:v.s.spots,pos:v.pos}}')
        pid = sv['tray'][0]; pos = sv['pos'][pid]; sp = [s for s in sv['spots'] if s['owner'] == pid][0]
        pg.mouse.move(*at(pos['x'], pos['y'] - 8)); pg.mouse.down()
        for k in range(1, 9): pg.mouse.move(*at(pos['x'] + (sp['x'] - pos['x']) * k / 8, pos['y'] - 8 + (sp['y'] - 1 - pos['y']) * k / 8))
        pg.mouse.up(); pg.wait_for_timeout(1200); pg.screenshot(path=O + 's6-present.png')
        tl1 = pg.evaluate('()=>__game.scenes.play.view.s.timeLeft'); pg.wait_for_timeout(1500)
        tl2 = pg.evaluate('()=>__game.scenes.play.view.s.timeLeft'); print('timer frozen during present:', tl1 == tl2, tl1)
        pg.mouse.click(*at(160, 95)); pg.wait_for_timeout(700); pg.screenshot(path=O + 's7-open.png')
        pg.wait_for_timeout(2400)
        v = pg.evaluate('()=>{const v=__game.scenes.play.view;return [v.present.active, v.diamondsWon, v.s.timeLeft, v.s.limit]}')
        print('after present:', v, 'saved diamonds', pg.evaluate("()=>JSON.parse(localStorage.getItem('emmas-world-v2')).diamonds"))
        pg.wait_for_timeout(6500); pg.screenshot(path=O + 's8-over.png')
        # play rounds to reach the bought place: check world rotation
        print('worlds in game:', pg.evaluate('()=>__game.scenes.play.view.opts.worlds'))
        pg.mouse.click(*at(204, 127)); pg.wait_for_timeout(300)
        pg.mouse.click(*at(117, 147)); pg.wait_for_timeout(400)
        pg.eval_on_selector('.sheet', 'e=>e.scrollTop=e.scrollHeight'); pg.wait_for_timeout(100)
        pg.screenshot(path=O + 's9-settings.png')
        print('errors:', errs or 'none'); b.close()
finally:
    srv.terminate()
