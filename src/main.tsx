import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App, { prepareRoute } from "./App.tsx";
import { parsePath } from "./lib/router";

const root = document.getElementById("root")!;
const mount = () => {
  if (root.hasChildNodes() && /^\/(en\/?)?$/.test(location.pathname)) {
    ReactDOM.hydrateRoot(root, <App />);
  } else {
    ReactDOM.createRoot(root).render(<App />);
  }
};
const route = parsePath();
if (route === "/") mount();
else void prepareRoute(route).then(mount).catch(() => {
  // Keep the prerendered content and native links usable if the chunk fails.
  // A later reload fetches the current release's chunk.
  if (!root.hasChildNodes()) mount();
});
