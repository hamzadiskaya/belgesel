import json,base64
ps=json.load(open('/home/claude/bp/ps.json'))
font=base64.b64encode(open('/home/claude/belgesel/uretim/font/Baloo2.ttf','rb').read()).decode()
html=f"""<!doctype html><html><head><meta charset="utf-8"><style>@font-face{{font-family:B;src:url(data:font/ttf;base64,{font})}}html,body{{margin:0;background:#000}}svg{{display:block}}</style></head><body>
<svg id="v" viewBox="0 0 1080 1920" width="1080" height="1920" xmlns="http://www.w3.org/2000/svg"></svg>
<script>window.PS={json.dumps(ps,ensure_ascii=False)};</script>
<script>{open('/home/claude/bp/chars.js').read()}</script><script>{open('/home/claude/bp/scenes.js').read()}</script>
<script>document.fonts.ready.then(()=>frame(0));</script></body></html>"""
open('/home/claude/bp/bp.html','w').write(html)
