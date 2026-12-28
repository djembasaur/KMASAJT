import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import puppeteer from "puppeteer";
const mime={".html":"text/html",".webp":"image/webp",".png":"image/png",".jpg":"image/jpeg",".css":"text/css",".js":"text/javascript",".svg":"image/svg+xml"};
const root=path.resolve("dist");
const server=http.createServer((req,res)=>{
 let file=path.join(root,new URL(req.url,"http://localhost").pathname);
 if(fs.existsSync(file)&&fs.statSync(file).isDirectory())file=path.join(file,"index.html");
 if(!fs.existsSync(file)) {res.writeHead(404);return res.end();}
 res.writeHead(200,{"Content-Type":mime[path.extname(file)]||"application/octet-stream"});fs.createReadStream(file).pipe(res);
});
await new Promise(r=>server.listen(4184,"127.0.0.1",r));
let browser;
try {
 browser=await puppeteer.launch({executablePath:process.env.PUPPETEER_EXECUTABLE_PATH,args:["--no-sandbox","--disable-setuid-sandbox"]});
 const page=await browser.newPage();
 await page.setRequestInterception(true);
 page.on("request",r=>r.url().startsWith("http://127.0.0.1:4184")||r.url().startsWith("data:")?r.continue():r.abort());
 const out=process.env.PREVIEW_DIR||"/tmp/insa-news-preview";
 fs.mkdirSync(out,{recursive:true});
 for(const width of [1280,390]){
  await page.setViewport({width,height:900,deviceScaleFactor:1});
  for(const [name,route] of [["home","/"],["news","/aktuelnosti/"],["article","/en/aktuelnosti/izbor-kokosovog-supstrata/"],["article-origin-sr","/aktuelnosti/poreklo-sadnica-maline/"],["article-origin-en","/en/aktuelnosti/poreklo-sadnica-maline/"],["knowledge","/baza-znanja/"],["news-en","/en/aktuelnosti/"]]){
   await page.goto("http://127.0.0.1:4184"+route,{waitUntil:"domcontentloaded"});
   await page.waitForSelector("main h1");
   if(name==="home") await page.$eval("#latest-news",e=>e.scrollIntoView({block:"start"}));
   if(name==="knowledge") await page.$eval("#practical-faq",e=>e.scrollIntoView({block:"start"}));
   await new Promise(r=>setTimeout(r,750));
   const data=await page.evaluate(()=>({width:document.documentElement.scrollWidth,viewport:innerWidth,headings:document.querySelectorAll("main h1").length,main:document.querySelector("main").innerText.length,imgs:[...document.querySelectorAll('main img')].filter(e=>e.complete&&e.naturalWidth===0).map(e=>e.src)}));
   assert.equal(data.headings,1,name);
   if(name!=="home") assert.ok(data.width<=data.viewport+1,JSON.stringify({name,width,data}));
   assert.ok(data.main>100,name);
   if(name==="news"||name.startsWith("article")||name==="news-en")assert.equal(data.imgs.length,0,JSON.stringify(data.imgs));
   if(name==="home")assert.equal(await page.$$eval('[aria-labelledby="latest-news"] article',a=>a.length),3);
   if(name==="knowledge")assert.equal(await page.$$eval('[aria-labelledby="practical-faq"] details',a=>a.length),20);
   await page.screenshot({path:path.join(out,name+"-"+width+".png")});
   console.log(name,width,data);
  }
 }
} finally {await browser?.close();server.close();}
