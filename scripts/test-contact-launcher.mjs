import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import puppeteer from "puppeteer";
const root=path.resolve("dist"), origin="http://127.0.0.1:4185";
const mime={".html":"text/html",".png":"image/png",".jpg":"image/jpeg",".webp":"image/webp",".svg":"image/svg+xml",".css":"text/css",".js":"text/javascript"};
const server=http.createServer((req,res)=>{
 let file=path.join(root,new URL(req.url,origin).pathname);
 if(fs.existsSync(file)&&fs.statSync(file).isDirectory()) file=path.join(file,"index.html");
 if(!fs.existsSync(file))file=path.join(root,"index.html");
 res.writeHead(200,{"Content-Type":mime[path.extname(file)]||"application/octet-stream"});fs.createReadStream(file).pipe(res);
});
await new Promise(r=>server.listen(4185,"127.0.0.1",r));
const mock=String.raw`var api=window.Tawk_API; window.chatCalls=[];
api.hideWidget=function(){chatCalls.push("hide");api.onChatHidden?.();};
api.showWidget=function(){chatCalls.push("show");};
api.maximize=function(){chatCalls.push("maximize");api.onChatMaximized?.();};
api.onBeforeLoad?.();api.onLoad?.();`;
let browser;
try{
 browser=await puppeteer.launch({executablePath:process.env.PUPPETEER_EXECUTABLE_PATH,args:["--no-sandbox","--disable-setuid-sandbox"]});
 const page=await browser.newPage();
 const installMock=()=>{
  window.tracked=[];window.gtag=(...args)=>window.tracked.push(args);
  window.chatCalls=[];const api={
    hideWidget(){window.chatCalls.push("hide");window.dispatchEvent(new Event("kma-chat-closed"));},
    showWidget(){window.chatCalls.push("show");},
    maximize(){window.chatCalls.push("maximize");window.dispatchEvent(new Event("kma-chat-opened"));},
    onChatMinimized(){api.hideWidget();},
  };window.Tawk_API=api;window.__KMA_CHAT_READY=true;api.hideWidget();
 };
 // Local preview intentionally does not load third-party widgets. Simulate the ready widget API only inside this test.
 await page.evaluateOnNewDocument(installMock);
 await page.setRequestInterception(true);
 page.on("request",r=>{
  if(r.url().startsWith("https://embed.tawk.to/"))return r.respond({status:200,contentType:"text/javascript",headers:{"Access-Control-Allow-Origin":"*"},body:mock});
  if(r.url().startsWith(origin)||r.url().startsWith("data:"))return r.continue();
  return r.abort();
 });
 const out=process.env.PREVIEW_DIR||"/tmp/insa-contact-preview";
 fs.mkdirSync(out,{recursive:true});
 for(const w of [1280,390]){
  await page.setViewport({width:w,height:900,deviceScaleFactor:1});
  for(const locale of ["sr","en"]){
   await page.goto(origin+(locale==="en"?"/en/":"/"),{waitUntil:"domcontentloaded"});
   await page.waitForSelector("#shared-contact-toggle");
   await page.waitForFunction(()=>window.chatCalls?.includes("hide"));
   await new Promise(r=>setTimeout(r,1000));
   await page.click("#shared-contact-toggle");
   const panel=await page.$eval("#contact-options",e=>({text:e.innerText,rect:e.getBoundingClientRect().toJSON(),href:e.querySelector("a").href}));
   assert.ok(panel.text.includes(locale==="en"?"INSA KMA Assistant":"INSA KMA asistent"));
   assert.ok(panel.text.includes("WhatsApp Business"));
   assert.ok(panel.rect.left>=0&&panel.rect.right<=w&&panel.rect.bottom<=900);
   assert.equal(new URL(panel.href).pathname,"/381648763499");
   assert.ok(new URL(panel.href).searchParams.get("text").startsWith(locale==="en"?"Hello":"Poštovani"));
   await page.screenshot({path:path.join(out,`contact-${locale}-${w}.png`)});
   await page.keyboard.press("Escape");
   assert.ok(!(await page.$("#contact-options")));
   await page.click("#shared-contact-toggle");
   await page.click("#contact-options button");
   await page.waitForFunction(()=>window.chatCalls.includes("maximize"));
   assert.ok(!(await page.$("#shared-contact-launcher")));
   await page.evaluate(()=>window.Tawk_API.onChatMinimized());
   await page.waitForSelector("#shared-contact-toggle");
   assert.deepEqual(await page.evaluate(()=>window.chatCalls.slice(-3)),["show","maximize","hide"]);
   await page.click("#shared-contact-toggle");
   await page.$eval("#contact-options a",e=>{e.addEventListener("click",ev=>ev.preventDefault(),{once:true});e.click();});
   assert.ok((await page.evaluate(()=>window.tracked)).some(a=>a[1]==="whatsapp_click"&&a[2].send_to==="G-VQRLBNZXLL"));
   assert.ok(!(await page.evaluate(()=>window.tracked)).some(a=>a[1]==="generate_lead"));
   const order=await page.evaluate(()=>{
    const sections=[...document.querySelector("main").children];
    const news=document.querySelector('[aria-labelledby="latest-news"]');
    const index=sections.indexOf(news);
    return {before:sections[index-1].innerText,after:sections[index+1].innerText,articles:news.querySelectorAll("article").length};
   });
   assert.equal(order.articles,3);
   assert.ok(order.before.includes(locale==="en"?"Certified raspberry plants":"Sertifikovane sadnice maline"));
   assert.ok(order.before.includes("INSA ACTIVE PLUS"));
   assert.ok(order.after.includes(locale==="en"?"Professional support":"Stručna podrška"));
   await page.$eval('[aria-labelledby="latest-news"]',e=>window.scrollTo(0,e.getBoundingClientRect().top+scrollY-410));
   await new Promise(r=>setTimeout(r,1100));
   await page.screenshot({path:path.join(out,`news-position-${locale}-${w}.png`)});
   console.log("PASS",locale,w,"widget hide / AI maximize / minimize / Escape / WhatsApp link and separate event / homepage placement");
  }
 }
 const teaserPage=await browser.newPage();
 await teaserPage.evaluateOnNewDocument(installMock);
 await teaserPage.setViewport({width:390,height:900,deviceScaleFactor:1});
 await teaserPage.setRequestInterception(true);
 teaserPage.on("request",r=>{
  if(r.url().startsWith("https://embed.tawk.to/"))return r.respond({status:200,contentType:"text/javascript",headers:{"Access-Control-Allow-Origin":"*"},body:mock});
  if(r.url().startsWith(origin)||r.url().startsWith("data:"))return r.continue();
  return r.abort();
 });
 await teaserPage.goto(origin+"/",{waitUntil:"domcontentloaded"});
 await teaserPage.waitForSelector("#shared-contact-toggle");
 assert.ok(!(await teaserPage.$("#contact-teaser")));
 await teaserPage.waitForSelector("#contact-teaser",{timeout:15000});
 assert.equal(await teaserPage.$eval("#contact-teaser button",e=>e.innerText),"Kako možemo da vam pomognemo?");
 assert.ok(!(await teaserPage.$("#contact-options")));
 await teaserPage.screenshot({path:path.join(out,"teaser-sr-390.png")});
 await teaserPage.click('#contact-teaser button[aria-label]');
 assert.ok(!(await teaserPage.$("#contact-teaser")));
 assert.equal(await teaserPage.evaluate(()=>sessionStorage.getItem("kma-contact-teaser-seen")),"1");
 await teaserPage.reload({waitUntil:"domcontentloaded"});
 await teaserPage.waitForSelector("#shared-contact-toggle");
 await new Promise(r=>setTimeout(r,12500));
 assert.ok(!(await teaserPage.$("#contact-teaser")));
 console.log("PASS teaser appears after delay, no auto-open, dismiss and no repeat after reload");
}finally{await browser?.close();server.close();}
