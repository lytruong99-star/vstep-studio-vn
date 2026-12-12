"""Run with CHROMIUM_PATH pointing to a local Chromium executable."""
import os
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright

class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

exam_id = os.getenv('VSTEP_EXAM', 'b2-01')
level = exam_id.split('-')[0].upper()
handler = partial(QuietHandler, directory=str(Path(__file__).resolve().parent))
server = ThreadingHTTPServer(('127.0.0.1', 0), handler)
Thread(target=server.serve_forever, daemon=True).start()
origin = f'http://127.0.0.1:{server.server_port}'
with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'), args=['--no-sandbox'])
    for width in (1280, 768, 390):
        context = browser.new_context(viewport={'width': width, 'height': 844})
        page = context.new_page()
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.on('dialog', lambda dialog: dialog.accept())
        page.goto(origin)
        page.locator(f'[data-go-exam-lvl={level}]').first.click(timeout=5000)
        page.locator(f'[data-open-exam={exam_id}]').click()
        page.locator('[data-ex-togglescript]').first.click()
        assert page.locator('.script-line').count()
        page.locator('[data-exlopt="0"]').first.click()
        page.locator('#ex-check-listen-btn').click()
        assert page.locator('.explain-box').count() >= 35
        page.locator('#back-to-exams-btn').click()
        page.locator(f'a[href="./exam.html?exam={exam_id}"]').click()
        page.locator('[data-action=new]').click()
        page.locator('[data-action=start]').click()
        assert page.locator('fieldset').count() == 35
        assert not page.locator('.script-line,.explain-box,mark').count()
        page.locator('input[type=radio]').first.check()
        page.reload()
        assert page.locator('input:checked').count() == 1
        assert page.locator('#clock').inner_text()
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.locator('[data-action=submit]').click()
        page.locator('[data-action=start]').click()
        assert page.locator('fieldset').count() == 40
        # Simulate time elapsed with the browser closed.
        page.evaluate("""(id) => {const k='atelier.timed.v1.'+id; const records=JSON.parse(localStorage[k]);records.at(-1).deadline=Date.now()-1;localStorage[k]=JSON.stringify(records)}""", exam_id)
        page.reload()
        page.locator('[data-action=start]').click()
        page.locator('textarea').first.fill('A saved draft')
        page.reload()
        assert page.locator('textarea').first.input_value() == 'A saved draft'
        page.locator('[data-action=submit]').click()
        page.locator('[data-action=start]').click()
        assert page.locator('textarea').count() == 3
        page.locator('[data-action=submit]').click()
        assert 'Sổ lỗi sai' in page.locator('#panel').inner_text()
        page.locator('a[href="./exam.html"]').click()
        assert page.locator('article').count() == 1
        page.evaluate('navigator.serviceWorker.ready')
        page.reload()
        assert page.evaluate('!!navigator.serviceWorker.controller')
        context.set_offline(True)
        page.goto(origin + f'/exam.html?exam={exam_id}')
        assert page.locator('[data-action=new]').is_visible()
        assert not errors, errors
        print(f'{width}px: practice, timed sections, restore, expiry, review, offline OK')
        context.close()
    browser.close()
server.shutdown()
