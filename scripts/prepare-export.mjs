import { readdir, readFile, writeFile } from "node:fs/promises";
import { gzipSync } from "node:zlib";
import path from "node:path";
import { configuredOrigin as origin } from "../src/content/site-origin.ts";
if (process.env.VERCEL_ENV === "production" && !origin) {
  throw new Error("Set SITE_ORIGIN to the confirmed production HTTPS origin before deploying.");
}
if (origin) {
  const urls = ["/", "/projects/ash/", "/projects/slis/"].map(route => "<url><loc>"+origin+route+"</loc></url>");
  await writeFile("out/sitemap.xml", '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.join("")+'</urlset>');
}
await writeFile("out/robots.txt", process.env.VERCEL_ENV === "preview"
  ? "User-agent: *\nDisallow: /\n"
  : "User-agent: *\nAllow: /\n"+(origin ? "Sitemap: "+origin+"/sitemap.xml\n" : ""));
async function compress(dir) {
  for (const file of await readdir(dir, {withFileTypes:true})) {
    const name = path.join(dir, file.name);
    if (file.isDirectory()) await compress(name);
    else if (/\.(js|css|html|txt|xml)$/.test(name)) await writeFile(name+".gz", gzipSync(await readFile(name)));
  }
}
// The local preview consumes sidecars. Vercel negotiates compression at the edge.
if (!process.env.VERCEL) await compress("out");
