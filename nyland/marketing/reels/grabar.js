const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();
for(const r of (process.argv[2]||'1,2,3').split(',')){const c=await b.newContext({viewport:{width:1080,height:1920},recordVideo:{dir:'tmp'+r,size:{width:1080,height:1920}}});const p=await c.newPage();
await p.goto('file://'+process.cwd()+'/reel.html?r='+r);await p.waitForTimeout(1200);const t0=Date.now();await p.evaluate(()=>empezar());const tot=await p.evaluate(()=>TOTAL);
await p.waitForTimeout(tot+600);const v=await p.video().path();await c.close();fs.writeFileSync('tmp'+r+'/info.json',JSON.stringify({v,offset:1.2,tot}));console.log(r,tot);}
await b.close()})();
