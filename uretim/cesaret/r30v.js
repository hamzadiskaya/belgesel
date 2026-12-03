const {chromium}=require('playwright');const {spawn}=require('child_process');const path=require('path');
(async()=>{const [,,html,out,a,b]=process.argv;
const br=await chromium.launch();const p=await br.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+path.resolve(html)+'?static');await p.evaluate(()=>document.fonts.ready);
const TOT=await p.evaluate(()=>window.TOT);const N=Math.ceil(TOT*30);
const i0=+a||0,i1=Math.min(N,+b||N);if(i0>=i1){console.log('N',N);await br.close();return}
const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-r','30',out]);
for(let i=i0;i<i1;i++){await p.evaluate(t=>frame(t),i/30+0.001);const buf=await p.screenshot({type:'jpeg',quality:92});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await br.close();console.log('N',N,i0,i1)})();
