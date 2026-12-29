import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import puppeteer from "puppeteer";
const root=path.resolve("dist"), origin="https://www.insakma.com";
const mime={".html":"text/html; charset=utf-8",".png":"image/png",".jpg":"image/jpeg",".webp":"image/webp",".svg":"image/svg+xml",".css":"text/css",".js":"text/javascript",".map":"application/json",".woff2":"font/woff2",".ico":"image/x-icon"};
const js=fs.readdirSync(root).find(n=>/^index-.*\.js$/.test(n));
assert.ok(js);
const jsText=fs.readFileSync(path.join(root,js),"utf8");
assert.ok(!/Tawk_API|embed\.tawk\.to|__KMA_CHAT_READY/.test(jsText));
const mapName=jsText.match(/sourceMappingURL=([^\s]+)/)?.[1];
assert.equal(mapName,js+".map");
const map=JSON.parse(fs.readFileSync(path.join(root,mapName),"utf8"));
assert.ok(map.mappings.length>0 && !map.sourcesContent?.some(Boolean));
const initial=fs.readFileSync(path.join(root,"index.html"),"utf8");
assert.ok(!/embed\.tawk\.to|Tawk_LoadStart/.test(initial));
const newsletterMock=`var parentElement=document.currentScript.parentNode;var form=document.createElement("form");form.id="mauticform_newsletter";form.innerHTML='<label id="mauticform_label_newsletter_email">Email</label><input id="mauticform_input_newsletter_email" type="email"><button id="mauticform_input_newsletter_submit">Submit</button>';parentElement.appendChild(form);`;
const browser=await puppeteer.launch({headless:process.env.PUPPETEER_EXECUTABLE_PATH?true:"shell",executablePath:process.env.PUPPETEER_EXECUTABLE_PATH,args:["--no-sandbox","--disable-setuid-sandbox"]});
try{
 const page=await browser.newPage();
 const requests=[],errors=[];
 let submissions=0,leadTracked=false;
 await page.evaluateOnNewDocument(()=>{window.errorsSeen=[];window.addEventListener("error",e=>window.errorsSeen.push(e.message));});
 page.on("pageerror",e=>errors.push(e.message));
 await page.setRequestInterception(true);
 page.on("request",async r=>{
  const u=new URL(r.url());requests.push(u.hostname+u.pathname);
  if(u.origin===origin){
   let f=path.resolve(root,"."+decodeURIComponent(u.pathname));
   if(!f.startsWith(root+path.sep)&&f!==root)return r.abort();
   if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,"index.html");
   if(!fs.existsSync(f))f=path.join(root,"index.html");
   return r.respond({status:200,contentType:mime[path.extname(f)]||"application/octet-stream",body:fs.readFileSync(f)});
  }
  if(u.hostname==="www.googletagmanager.com")return r.respond({status:200,contentType:"text/javascript",body:"window.__GA_MOCK_LOADED=true;"});
  if(u.origin==="https://app.insakma.rs"&&u.pathname==="/mtc.js")return r.respond({status:200,contentType:"text/javascript",body:"window.__MT_MOCK_LOADED=true;"});
  if(u.origin==="https://app.insakma.rs"&&u.pathname==="/form/generate.js"&&u.searchParams.get("id")==="3")return r.respond({status:200,contentType:"text/javascript",body:newsletterMock});
  if(u.origin==="https://app.insakma.rs"&&u.pathname==="/form/submit"&&r.method()==="POST"){
   submissions++;
   assert.equal(u.searchParams.get("formId"),"1");
   return r.respond({status:200,contentType:"text/html",body:'<script>parent.postMessage(JSON.stringify({formName:"formazaupit",success:true}),"https://www.insakma.com");</script>'});
  }
  if(u.hostname==="www.youtube-nocookie.com"&&u.pathname.startsWith("/embed/"))return r.respond({status:200,contentType:"text/html",body:"<p>Isolated YouTube test frame</p>"});
  if(u.protocol==="data:")return r.continue();
  return r.abort();
 });
 for(const width of [1280,390]){
  await page.setViewport({width,height:900});
  for(const prefix of ["","/en"]){
   const english=Boolean(prefix);
   await page.goto(origin+prefix+"/",{waitUntil:"domcontentloaded"});
   await page.waitForSelector("#shared-contact-toggle");
   const link=await page.$eval("#shared-contact-toggle",e=>({href:e.href,label:e.getAttribute("aria-label"),rect:e.getBoundingClientRect().toJSON(),target:e.target,rel:e.rel}));
   assert.equal(new URL(link.href).pathname,"/381648763499");
   assert.ok(new URL(link.href).searchParams.get("text").startsWith(english?"Hello":"Poštovani"));
   assert.ok(link.label.includes("WhatsApp Business")&&link.rect.left>=0&&link.rect.right<=width&&link.rect.bottom<=900&&link.target==="_blank"&&link.rel.includes("noopener"));
   assert.equal(await page.$("#contact-options"),null);
   await page.$eval("#shared-contact-toggle",e=>{e.addEventListener("click",ev=>ev.preventDefault(),{once:true});e.click();});
   const tags=await page.evaluate(()=>window.dataLayer.map(x=>Array.from(x)));
   assert.ok(tags.some(a=>a[0]==="config"&&a[1]==="G-VQRLBNZXLL"));
   assert.ok(tags.some(a=>a[0]==="config"&&a[1]==="AW-18621794273"));
   assert.ok(tags.some(a=>a[1]==="whatsapp_click"&&a[2].language===(english?"en":"sr")));
   assert.ok(!tags.some(a=>a[1]==="generate_lead"));
   await page.waitForFunction(()=>window.__MT_MOCK_LOADED===true);
   assert.ok(await page.evaluate(()=>window.mt.q.some(x=>x[0]==="send"&&x[1]==="pageview")));
   await page.$eval("#footer-newsletter",e=>e.scrollIntoView());
   await page.waitForSelector("#mauticform_input_newsletter_email");
   assert.equal(await page.$eval("#mauticform_input_newsletter_email",e=>e.placeholder),english?"Your email address":"Vaša e-pošta");
   assert.equal(await page.$eval("#mauticform_input_newsletter_submit",e=>e.textContent),english?"Subscribe":"Prijavi se");
   assert.ok((await page.$eval('[aria-labelledby="latest-news"]',e=>e.querySelectorAll("article").length))===3);
   await page.goto(origin+prefix+"/supstrat/",{waitUntil:"domcontentloaded"});
   await page.waitForSelector("[data-video-id] button");
   assert.equal(await page.$("[data-video-id] iframe"),null);
   await page.click("[data-video-id] button");
   await page.waitForSelector("[data-video-id] iframe");
   assert.ok((await page.$eval("[data-video-id] iframe",e=>e.src)).startsWith("https://www.youtube-nocookie.com/embed/"));
   console.log("PASS",english?"EN":"SR",width,"WhatsApp direct, GA4/Ads tracking, Mautic newsletter/mt, YouTube click-to-play, homepage news");
  }
 }
 // Verify the deferred route chunk and SPA back/forward without reloading the document.
 const routesBefore=requests.length;
 await page.goto(origin+"/",{waitUntil:"domcontentloaded"});
 await page.waitForSelector("#cta-home");
 await page.evaluate(()=>window.__ROUTE_SENTINEL="same document");
 await page.waitForFunction(()=>document.documentElement.dataset.prerenderReady==="true");
 assert.ok(!requests.slice(routesBefore).some(u=>/\/(Kontakt|Subvencije|Kalkulator|BazaZnanja|VarietyCatalog)-[^/]+\.js$/.test(u)));
 await page.click("#cta-home");
 await page.waitForSelector("#cta-kontakt-form");
 await page.waitForFunction(()=>location.pathname==="/kontakt/");
 assert.equal(await page.evaluate(()=>window.__ROUTE_SENTINEL),"same document");
 assert.ok(requests.slice(routesBefore).some(u=>/\/Kontakt-[^/]+\.js$/.test(u)) || await page.evaluate(()=>performance.getEntriesByType("resource").some(e=>/Kontakt-[^/]+\.js$/.test(e.name))));
 await page.goBack();
 await page.waitForSelector("#cta-home");
 assert.equal(await page.evaluate(()=>window.__ROUTE_SENTINEL),"same document");
 await page.goForward();
 await page.waitForSelector("#cta-kontakt-form");
 assert.equal(await page.evaluate(()=>window.__ROUTE_SENTINEL),"same document");
 console.log("PASS lazy Contact chunk, home initial no unrelated route chunks, SPA back/forward");
 // Exercise the Mautic iframe messenger against a mock endpoint ONLY.
 await page.goto(origin+"/kontakt/",{waitUntil:"domcontentloaded"});
 await page.waitForSelector("#cta-kontakt-form");
 for(const [name,value] of Object.entries({ime:"Fixture",prezime:"Tester",telefon:"0641234567",email:"fixture@example.invalid"}))await page.type('#cta-kontakt-form [name="mauticform['+name+']"]',value);
 await page.select('#cta-kontakt-form [name="mauticform[zainteresovan]"]',"Kokosov Supstrat");
 await page.exposeFunction("recordLead",()=>{leadTracked=true;});
 await page.evaluate(()=>{const tag=window.gtag;window.gtag=(...args)=>{if(args[1]==="generate_lead")window.recordLead();return tag(...args)}});
 await Promise.all([page.waitForNavigation({waitUntil:"domcontentloaded",timeout:15000}),page.click('#cta-kontakt-form button[type="submit"]')]);
 assert.ok(page.url().endsWith("/thankyou/"));
 assert.equal(submissions,1);
 assert.ok(leadTracked);
 assert.ok(!requests.some(x=>/tawk\.to/.test(x)));
 assert.deepEqual(errors,[]);
 console.log("PASS mocked inquiry POST + messenger + lead + thank-you; no Tawk requests or page errors; no external POST");
}finally{await browser.close();}
