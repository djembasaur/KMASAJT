import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
const root = process.cwd();
const news = JSON.parse(fs.readFileSync(path.join(root,"src/data/news.json"),"utf8"));
const sitemap = fs.readFileSync(path.join(root,"dist/sitemap.xml"),"utf8");
const canonicalUrls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
assert.equal(new Set(canonicalUrls).size,canonicalUrls.length);
const publicUrls=[...fs.readFileSync(path.join(root,"public/sitemap.xml"),"utf8").matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
assert.equal(canonicalUrls.length,publicUrls.length+2*(1+news.length));
for(const url of publicUrls)assert.ok(canonicalUrls.includes(url),url);
assert.ok(!canonicalUrls.some(s=>s.includes("thankyou")));
assert.equal(new Set(news.map(a=>a.slug)).size,news.length);
for (const article of news) {
  assert.match(article.slug,/^[a-z0-9-]+$/);
  assert.ok(fs.existsSync(path.join(root,"public",article.image)));
  for(const language of ["sr","en"]) {
    const prefix = language==="en" ? "/en" : "";
    const route = prefix+"/aktuelnosti/"+article.slug+"/";
    const url = "https://www.insakma.com"+route;
    const html = fs.readFileSync(path.join(root,"dist",route,"index.html"),"utf8");
    assert.ok(canonicalUrls.includes(url));
    assert.ok(html.includes('rel="canonical" href="'+url+'"'),url);
    assert.ok(html.includes(article.title[language]),article.slug);
    assert.ok(html.includes('"@type":"Article"'),article.slug);
    assert.ok(html.includes('"@type":"BreadcrumbList"'),article.slug);
    assert.ok(html.includes('hreflang="sr"')&&html.includes('hreflang="en"'),article.slug);
    assert.ok(!html.includes('name="robots" content="noindex'),article.slug);
    for (const related of article.related) assert.ok(canonicalUrls.includes("https://www.insakma.com"+prefix+related+"/"));
  }
}
console.log("Checked news sitemap, unique routes, all article images, localized titles, canonical and hreflang, Article/Breadcrumb schemas and related links.");
