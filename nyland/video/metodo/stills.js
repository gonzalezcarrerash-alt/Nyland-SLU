const {chromium}=require('playwright');
(async()=>{
 const [file,out,w,h,v,...ts]=process.argv.slice(2);
 const b=await chromium.launch(); const p=await b.newPage({viewport:{width:+w,height:+h}});
 await p.goto('file://'+file+(v==='1'?'?v=1':'')); await p.evaluate(()=>document.fonts.ready);
 for(const t of ts){ await p.evaluate(t=>render(t),+t); await p.screenshot({path:`${out}/s_${v}_${t}.png`}); }
 await b.close();
})();
