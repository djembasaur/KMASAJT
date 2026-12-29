// Prerendering: posle "npm run build", posetimo svaku rutu headless
// browser-om i sačuvamo renderovani HTML kao statičan fajl. Pravi
// posetioci i dalje dobijaju potpuno isti React sajt (<script>
// iz vite-plugin-singlefile ostaje u snapshotu i normalno se izvrši) —
// crawleri koji ne izvršavaju JS sada odmah vide pun tekst u sirovom
// HTML-u.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, "..", "dist");
const PORT = 4173;

const ROUTES = [
  "/",
  "/supstrat",
  "/supstrat/otvorene-vrece",
  "/supstrat/horizontalne-vrece",
  "/supstrat/blokovi",
  "/supstrat/kocke-za-rasad",
  "/supstrat/paradajz",
  "/supstrat/krastavac",
  "/supstrat/paprika",
  "/supstrat/plavi-patlidzan",
  "/supstrat/jagoda",
  "/supstrat/malina",
  "/supstrat/kupina",
  "/supstrat/borovnica",
  "/supstrat/ruza",
  "/kalkulator",
  "/sadnice",
  "/sadnice/ofelia-so",
  "/sadnice/dolomia-plus",
  "/sadnice/enrosadira",
  "/subvencije",
  "/o-nama",
  "/sertifikati-i-licence",
  "/intervjui",
  "/baza-znanja",
  "/kontakt",
  "/thankyou",
  "/aktuelnosti",
  ...JSON.parse(fs.readFileSync(path.join(__dirname, "../src/data/news.json"), "utf8")).map(a => "/aktuelnosti/" + a.slug),
];

// Existing canonical URLs remain unchanged; news entries are generated from the catalogue.
const sitemap = fs.readFileSync(path.join(__dirname, "../public/sitemap.xml"), "utf8");
const newsUrls = ROUTES.filter(r => r.startsWith("/aktuelnosti")).flatMap(r => [r, "/en" + r]);
fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemap.replace("</urlset>", newsUrls.map(r => `  <url><loc>https://www.insakma.com${r}/</loc></url>`).join("\n") + "\n</urlset>"));

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".webmanifest": "application/manifest+json",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
};

function serveFile(res, filePath) {
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, {
    "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
  });
  const stream = fs.createReadStream(filePath);
  stream.on("error", (err) => {
    console.error(`Error reading file ${filePath}:`, err.message);
    if (!res.headersSent) {
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
    }
    res.end("Internal server error reading file");
  });
  stream.pipe(res);
}

// Minimalni statični server sa SPA fallback-om (ekvivalent "serve -s"):
// servira fizički fajl ako postoji, u suprotnom pada nazad na
// dist/index.html — lokalno nemamo GitHub Pages 404.html mehanizam.
function createServer() {
  return http.createServer((req, res) => {
    const url = new URL(req.url, "http://localhost");
    const decodedPath = decodeURIComponent(url.pathname);
    const safeRelative = path
      .normalize(decodedPath)
      .replace(/^(\.\.[/\\])+/, "");
    const filePath = path.join(distDir, safeRelative);

    if (
      filePath.startsWith(distDir) &&
      fs.existsSync(filePath) &&
      fs.statSync(filePath).isFile()
    ) {
      serveFile(res, filePath);
      return;
    }

    // Fallback na index.html sa proverom da fajl postoji
    const fallbackPath = path.join(distDir, "index.html");
    if (fs.existsSync(fallbackPath) && fs.statSync(fallbackPath).isFile()) {
      serveFile(res, fallbackPath);
    } else {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("index.html not found in dist directory");
    }
  });
}

async function main() {
  const distIndex = path.join(distDir, "index.html");
  if (!fs.existsSync(distIndex)) {
    console.error(
      `Nije pronađen ${distIndex} — prvo pokreni "npm run build".`
    );
    process.exit(1);
  }

  const server = createServer();
  await new Promise((resolve) => server.listen(PORT, resolve));
  console.log(`Lokalni server za prerendering pokrenut na :${PORT}`);

  // --no-sandbox: GitHub Actions runners don't have the user namespaces
  // Chrome's sandbox needs, so an unflagged launch crashes immediately
  // there (harmless locally too, since we only ever load our own build).
  const browser = await puppeteer.launch({
    ...(process.env.PUPPETEER_EXECUTABLE_PATH
      ? { executablePath: process.env.PUPPETEER_EXECUTABLE_PATH }
      : {}),
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  try {
    const page = await browser.newPage();
    await page.evaluateOnNewDocument(() => {
      window.__KMA_PRERENDER__ = true;
    });
    await page.setRequestInterception(true);
    page.on("request", request => {
      const local = request.url().startsWith(`http://localhost:${PORT}/`) || request.url().startsWith("data:");
      if (local) request.continue(); else request.abort();
    });

    const englishRoutes = ROUTES.map(route => route === "/" ? "/en/" : "/en" + route);
    // Keep the unrendered fallback intact until all other routes are saved.
    for (const route of [...ROUTES.filter(route => route !== "/"), ...englishRoutes, "/"]) {
      const url = `http://localhost:${PORT}${route}`;
      console.log(`Prerendering ${route}...`);
      await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
      await page.waitForFunction(
        () => document.documentElement.dataset.prerenderReady === "true",
        { timeout: 30000 }
      );

      const expected = new URL(route.endsWith("/") ? route : route + "/", "https://www.insakma.com").href;
      const canonicals = await page.$$eval('link[rel="canonical"]', links => links.map(link => link.href));
      if (canonicals.length !== 1) throw new Error(`Expected one canonical on ${route}, found ${canonicals.length}`);
      const canonical = canonicals[0];
      if (canonical !== expected) throw new Error(`Incorrect canonical on ${route}: ${canonical}`);
      if (route === "/" || route === "/en/") {
        await page.evaluate(() => {
          // Only desktop shows the photograph above the fold.
          const hero = document.querySelector("main section img");
          if (hero) {
            const link = document.createElement("link");
            Object.assign(link, { rel: "preload", as: "image", href: hero.getAttribute("src"),
              media: "(min-width: 64rem)", fetchPriority: "high" });
            // Use exactly the same variant selection as the responsive hero.
            const srcset = hero.getAttribute("srcset");
            const sizes = hero.getAttribute("sizes");
            if (srcset && sizes) {
              link.setAttribute("imagesrcset", srcset);
              link.setAttribute("imagesizes", sizes);
            }
            document.head.appendChild(link);
          }
          // Keep adjacent React text nodes distinct when the browser parses the snapshot.
          const walker = document.createTreeWalker(document.getElementById("root"), NodeFilter.SHOW_TEXT);
          while (walker.nextNode()) {
            const node = walker.currentNode;
            if (node.previousSibling?.nodeType === Node.TEXT_NODE) node.before(document.createComment(" "));
          }

        });
      }
      const html = await page.content();

      const outPath =
        route === "/"
          ? path.join(distDir, "index.html")
          : path.join(distDir, route.slice(1), "index.html");

      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, html);
      console.log(`Prerendered ${route} -> ${path.relative(distDir, outPath)}`);
    }
  } finally {
    await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
