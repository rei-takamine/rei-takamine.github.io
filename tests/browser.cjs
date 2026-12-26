const {chromium}=require('playwright');
const assert=require('node:assert/strict'), path=require('node:path'), fs=require('node:fs');
(async()=> {
 const b=await chromium.launch({executablePath:process.env.BROWSER_EXECUTABLE||undefined,args:['--no-sandbox','--disable-dev-shm-usage'],headless:true});
 const root=path.resolve(__dirname,'..');
 const server=require('node:http').createServer((req,res)=>{const files={'/':'index.html','/styles.css':'styles.css','/experiment.js':'experiment.js'};const name=files[req.url];if(!name){res.writeHead(404);res.end();return;}res.setHeader('Content-Type',name.endsWith('.css')?'text/css':name.endsWith('.js')?'text/javascript':'text/html; charset=utf-8');res.end(fs.readFileSync(path.join(root,name)));});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const file='http://127.0.0.1:'+server.address().port+'/';
 for(const size of [{width:1440,height:960},{width:768,height:1024},{width:390,height:844},{width:320,height:720}]){
  const p=await b.newPage({viewport:size,deviceScaleFactor:1,hasTouch:size.width<700,isMobile:size.width<700});
  const errors=[]; p.on('pageerror',e=>errors.push(e.message)); p.on('requestfailed',r=>errors.push(r.url())); 
  await p.goto(file); await p.waitForLoadState('load');
  assert.equal(await p.locator('#answer').textContent(),'7 × 8 ≡ 1 (mod 11)');
  assert.equal(await p.locator('#dots .hit').textContent(),'1');
  // Keyboard navigation and scroll to the experiment.
  await p.keyboard.press('Tab'); assert.equal(await p.evaluate(()=>document.activeElement.textContent),'本文へ移動');
  await p.keyboard.press('Enter'); assert.equal(await p.evaluate(()=>document.activeElement.id),'main');
  await p.locator('#p').selectOption('13'); assert.equal(await p.locator('#answer').textContent(),'7 × 8 ≡ 4 (mod 13)');
  await p.locator('#a').fill('99'); await p.locator('#a').press('Tab'); assert.equal(await p.locator('#a').inputValue(),'12');
  assert.equal(await p.locator('#answer').textContent(),'12 × 8 ≡ 5 (mod 13)');
  assert.equal(await p.locator('#dots .hit').textContent(),'5'); assert.equal(await p.locator('#dots span').count(),13);
  await p.locator('#a').fill('7'); await p.locator('#a').press('Tab');
  // Verify viewport, large enough controls, navigation addresses, reduced motion.
  const result=await p.evaluate(()=>({window:innerWidth,document:document.documentElement.scrollWidth,checks:[...document.querySelectorAll('.button,.inputs input,.inputs select,.links a')].map(el=>({height:el.getBoundingClientRect().height,text:el.textContent?.trim()}))}));
  assert.equal(result.window,result.document,'horizontal overflow '+size.width);
  assert.ok(result.checks.every(c=>c.height>=44),'small controls '+JSON.stringify(result.checks.filter(c=>c.height<44)));
  assert.equal(await p.locator('a[href="/resonance-tcg/"]').count(),1);
  await p.emulateMedia({reducedMotion:'reduce'}); assert.equal(await p.locator('.bubble').first().evaluate(el=>getComputedStyle(el).animationName),'none');
  assert.deepEqual(errors,[]);
  await p.evaluate(()=>{document.activeElement.blur(); scrollTo(0,0)});
  if(process.env.SCREENSHOT_DIR){fs.mkdirSync(process.env.SCREENSHOT_DIR,{recursive:true});await p.screenshot({path:path.join(process.env.SCREENSHOT_DIR,'lab-'+size.width+'.png'),fullPage:true});} console.log('PASS',size.width,size.height, result.window,result.document);
  await p.close();
 }
 await b.close(); await new Promise(resolve=>server.close(resolve));
})().catch(e=>{console.error(e);process.exit(1)});
