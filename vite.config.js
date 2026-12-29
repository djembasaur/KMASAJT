import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { viteSingleFile } from "vite-plugin-singlefile";

export default defineConfig({
  // Keep styles inline and let browsers cache the module across pages.
  resolve: { alias: { "site-i18n/jsx-dev-runtime": "./src/i18n/jsx-dev-runtime.ts", "site-i18n/jsx-runtime": "./src/i18n/jsx-runtime.ts" } },
  plugins: [
    react({ jsxImportSource: "site-i18n" }), tailwindcss(),
    viteSingleFile({ useRecommendedBuildConfig: false, inlinePattern: ["**/*.css"] }),
    // Share product photographs across prerendered pages, keeping CSS inline.
    { name: "shared-images", enforce: "post", config: () => ({ build: { assetsInlineLimit: 4096 } }) },
  ],
  // Fixed to "/" unconditionally. The site has a permanent custom domain
  // (www.insakma.com, see public/CNAME) that serves from the domain root,
  // so there's no longer a need to branch on GITHUB_ACTIONS.
  //
  // IMPORTANT — do not go back to a conditional "./" fallback here: Vite's
  // HTML transform rewrites any root-relative href/src in index.html
  // (favicon links, manifest link, etc.) according to `base`. When base
  // resolved to "./" during a build (this happened once — the GITHUB_ACTIONS
  // env check did not evaluate as expected in that run, root cause not fully
  // diagnosed), every "/favicon.ico"-style link silently became
  // "./favicon.ico". That's invisible on "/" but breaks with real 404s once
  // scripts/copy-routes.mjs serves the same index.html from nested
  // directories like /sadnice/ — a relative href there resolves against
  // /sadnice/, not domain root. Keeping base as a plain, unconditional "/"
  // avoids the entire failure class. Local `vite dev` / `vite preview` both
  // work fine with base "/"; only opening dist/index.html directly via
  // file:// (which this project's workflow never does) would need "./".
  base: "/",
  build: {
    // Emit diagnostic maps for deployed JS without embedding private source files.
    assetsDir: "",
    cssCodeSplit: false,
    assetsInlineLimit: 4096,
    sourcemap: true,
    rollupOptions: { output: { sourcemapExcludeSources: true } },
    outDir: 'dist',
    emptyOutDir: true,
  }
})
