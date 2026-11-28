const {chromium}=require('playwright');const {spawn}=require('child_process');const path=require('path');
(async()=>{const [,,html,out,stills]=process.argv;
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+path.resolve(html)+'?static');await p.evaluate(()=>document.fonts.ready);
const TOT=await p.evaluate(()=>window.TOT);
if(stills){for(const t of stills.split(',').map(Number)){await p.evaluate(t=>frame(t),t);await p.screenshot({path:`st-${t}.jpg`,type:'jpeg',quality:80});}await b.close();return}
const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p',out]);
const N=Math.round(TOT*30);for(let i=0;i<N;i++){await p.evaluate(t=>frame(t),i/30);const buf=await p.screenshot({type:'jpeg',quality:92});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('frames',N)})();
