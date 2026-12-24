from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_page(viewport={'width':390,'height':760});pg.on('pageerror',lambda e:print('ERR',str(e)[:300]))
    pg.goto('http://127.0.0.1:8124/',wait_until='domcontentloaded');pg.wait_for_selector('.seg',timeout=40000)
    q="[...document.querySelectorAll('.dcard')].map(b=>b.dataset.n+(b.disabled?'잠김':'열림')).join(' ')+' / '+document.querySelector('.cta')?.innerText"
    print('처음:',pg.evaluate(q));
    for n in (1,2,3):
        if n==3: pass
        pg.evaluate(f"store.set('baito2-day{n}',{{done:1,easy:4}});home()");print(n,'일차 끝:',pg.evaluate(q));
