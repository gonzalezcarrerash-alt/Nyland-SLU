const {chromium}=require('playwright');const {spawn}=require('child_process');
(async()=>{
 const [file,out,w,h,v]=process.argv.slice(2); const FPS=30;
 const b=await chromium.launch(); const p=await b.newPage({viewport:{width:+w,height:+h}});
 await p.goto('file://'+file+(v==='1'?'?v=1':'')); await p.evaluate(()=>document.fonts.ready);
 const DUR=await p.evaluate(()=>window.DUR);
 const ff=spawn('ffmpeg',['-y','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','18','-preset','medium','-movflags','+faststart',out],{stdio:['pipe','ignore','inherit']});
 const N=DUR*FPS;
 for(let i=0;i<N;i++){ await p.evaluate(t=>render(t),i/FPS); const buf=await p.screenshot({type:'jpeg',quality:95}); if(!ff.stdin.write(buf)) await new Promise(r=>ff.stdin.once('drain',r)); if(i%300==0) console.error(out,i,'/',N); }
 ff.stdin.end(); await new Promise(r=>ff.on('close',r)); await b.close();
})();
