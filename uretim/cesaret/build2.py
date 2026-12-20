import json,base64,sys
d=sys.argv[1];LAND=len(sys.argv)>2
ps=json.load(open(f'/home/claude/s3/{d}/ps.json'))
font=base64.b64encode(open('/home/claude/belgesel/uretim/font/Baloo2.ttf','rb').read()).decode()
J=lambda f:open(f).read()
W,H=(1920,1080) if LAND else (1080,1920)
html=f"""<!doctype html><html><head><meta charset="utf-8"><style>@font-face{{font-family:B;src:url(data:font/ttf;base64,{font})}}html,body{{margin:0;background:#000}}svg{{display:block}}</style></head><body>
<svg id="v" viewBox="0 0 {W} {H}" width="{W}" height="{H}" xmlns="http://www.w3.org/2000/svg"></svg>
<script>window.PS={json.dumps(ps,ensure_ascii=False)};</script>
<script>{J('/home/claude/bp/chars.js')}</script><script>{J('/home/claude/s3/chars2.js')}</script><script>{J('/home/claude/s3/chars3.js')}</script><script>{J('/home/claude/s3/chars4.js')}</script><script>{J('/home/claude/s3/chars5.js')}</script><script>{J('/home/claude/s3/chars6.js')}</script><script>{J('/home/claude/s3/chars7.js')}</script><script>{J('/home/claude/s3/chars8.js')}</script><script>{J('/home/claude/s3/chars9.js')}</script><script>{J('/home/claude/s3/chars10.js')}</script><script>{J('/home/claude/s3/chars11.js')}</script><script>{J('/home/claude/s3/chars12.js')}</script><script>{J('/home/claude/s3/chars13.js')}</script><script>{J('/home/claude/s3/chars14.js')}</script><script>{J('/home/claude/s3/chars15.js')}</script><script>{J('/home/claude/s3/chars16.js')}</script><script>{J('/home/claude/s3/lib.js')}</script>"+(f"<script>{J('/home/claude/s3/libL.js')}</script>" if LAND else '')+f"
<script>const DEFS_ALL=DEFS+DEFS2;</script><script>{J(f'/home/claude/s3/{d}/scenes.js')}</script>
<script>document.fonts.ready.then(()=>frame(0));</script></body></html>"""
html=html.replace("document.getElementById('v').innerHTML=DEFS+body","document.getElementById('v').innerHTML=DEFS+DEFS2+DEFS4+body")
open(f'/home/claude/s3/{d}/v.html','w').write(html)
