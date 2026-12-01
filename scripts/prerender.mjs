// Runs after the Vite build (`npm run build`) and makes dist/index.html fast to show:
//
// 1. Pre-rendering (static site generation): puts the page's HTML inside <div id="root">.
//    Without it the browser gets an empty page and shows nothing until the JavaScript has
//    downloaded and run. React then "hydrates" the existing HTML (attaches event handlers).
//
// 2. Inline CSS: the stylesheet is small (~9 KB gzipped), so it goes straight into a
//    <style> tag. That saves a network round-trip before the first paint.

import { readFile, rm, writeFile } from "node:fs/promises";

const SSR_DIR = "dist-ssr"; // temporary server build made by `vite build --ssr`
const ROOT = '<div id="root"></div>';

const { render } = await import(`../${SSR_DIR}/entry-server.js`);
let html = await readFile("dist/index.html", "utf8");

// 1. Pre-render
if (!html.includes(ROOT)) throw new Error(`${ROOT} not found in dist/index.html`);
html = html.replace(ROOT, `<div id="root">${render()}</div>`);

// 2. Inline the stylesheet
const stylesheet = html.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/);
if (stylesheet) {
  const css = await readFile(`dist${stylesheet[1]}`, "utf8");
  html = html.replace(stylesheet[0], () => `<style>${css}</style>`);
}

await writeFile("dist/index.html", html);
await rm(SSR_DIR, { recursive: true, force: true });

console.log("✓ pre-rendered and inlined CSS into dist/index.html");
