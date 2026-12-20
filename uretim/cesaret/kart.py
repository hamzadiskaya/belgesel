import sys
from playwright.sync_api import sync_playwright
slug,expr=sys.argv[1],sys.argv[2]
with sync_playwright() as p:
    b=p.chromium.launch();k=b.new_page(viewport={'width':640,'height':380});k.goto(f'file:///home/claude/belgesel/{slug}/index.html');k.wait_for_timeout(900)
    k.evaluate(f"document.getElementById('pc')&&(document.getElementById('pc').style.display='none');document.getElementById('cap').style.display='none';frame({expr})");k.wait_for_timeout(200)
    k.screenshot(path=f'/home/claude/belgesel/{slug}/kart.jpg',type='jpeg',quality=82);b.close()
