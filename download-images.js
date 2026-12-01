// Apni machine par chalao:  node download-images.js
// Ye dev.snapzo.in se logo aur category images public/ folder me save karta hai.
import { mkdir, writeFile } from "node:fs/promises";

const BASE = "https://dev.snapzo.in";
const files = ["/logo.png", ...[1, 2, 4, 5, 6, 11, 15, 16, 21].map((n) => `/categories/${n}.jpg`)];

await mkdir("public/categories", { recursive: true });
for (const f of files) {
  const res = await fetch(BASE + f);
  if (!res.ok) { console.log("✗", f, res.status); continue; }
  await writeFile("public" + f, Buffer.from(await res.arrayBuffer()));
  console.log("✓", f);
}
console.log('Done. Ab src/data.js me IMG_BASE = "" kar do.');
