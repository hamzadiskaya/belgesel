const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:960,height:540}});
await p.goto('file://'+path.resolve('full.html'));await p.evaluate(()=>document.fonts.ready);
const ts=JSON.parse(process.argv[2]);
for(const [n,t] of ts){await p.evaluate(t=>frame(t),t);await p.screenshot({path:`st/${n}.jpg`,type:'jpeg',quality:70});}
await b.close()})();
