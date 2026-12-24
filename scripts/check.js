// Checks the built site. Run "npm run build" first. Fails the deploy on a problem.
import fs from "node:fs";
import path from "node:path";

const OUT = "_site";
const SITE = "https://www.enertech.energy";
const problems = [];
const seen = { title: new Map(), description: new Map() };

const files = fs.readdirSync(OUT, { recursive: true })
  .filter((f) => f.endsWith(".html") && !f.startsWith("google") && !f.startsWith("assets"));
const exists = (url) => {
  const p = path.join(OUT, decodeURIComponent(url));
  return fs.existsSync(p) && (fs.statSync(p).isFile() || fs.existsSync(path.join(p, "index.html")));
};

for (const file of files) {
  const html = fs.readFileSync(path.join(OUT, file), "utf8");
  const url = "/" + file.replace(/\/?index\.html$/, "");
  const bad = (msg) => problems.push(`${url}: ${msg}`);
  const get = (re) => html.match(re)?.[1].replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"') ?? "";
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));

  const title = get(/<title>(.*?)<\/title>/);
  const description = get(/name="description" content="(.*?)"/);
  if (!title || title.length > 65) bad(`title is ${title.length} characters (1 to 65)`);
  if (!description || description.length > 160) bad(`description is ${description.length} characters (1 to 160)`);
  for (const [kind, value] of Object.entries({ title, description })) {
    if (seen[kind].has(value)) bad(`same ${kind} as ${seen[kind].get(value)}`);
    seen[kind].set(value, url);
  }

  const h1s = html.match(/<h1[\s>]/g)?.length ?? 0;
  if (h1s !== 1) bad(`${h1s} h1 headings (needs 1)`);
  if (file !== "404.html" && get(/rel="canonical" href="(.*?)"/) !== SITE + url) bad("canonical does not match the page address");
  if (!exists(get(/property="og:image" content="(.*?)"/).replace(SITE, ""))) bad("share image is missing");
  if (/\{\{|\{%/.test(html)) bad("template code left in the page");

  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(json); } catch { bad("structured data is not valid JSON"); }
  }

  const refs = [...html.matchAll(/(?:href|src)="(\/[^"]*|#[^"]*)"/g)].map((m) => m[1]);
  const cssRefs = [...html.matchAll(/url\(['"]?(\/[^'")]+)/g)].map((m) => m[1]);
  for (const ref of new Set([...refs, ...cssRefs])) {
    const [target, hash] = ref.split("#");
    const clean = target.split("?")[0];
    if (clean && !exists(clean)) bad(`broken link: ${ref}`);
    if (clean.length > 1 && clean.endsWith("/")) bad(`link should not end in a slash: ${ref}`);
    if (!clean && hash && !ids.has(hash)) bad(`nothing on the page for ${ref}`);
  }
}

const sitemap = fs.readFileSync(path.join(OUT, "sitemap.xml"), "utf8");
for (const [, loc] of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)) {
  if (!exists(loc.replace(SITE, "") || "/")) problems.push(`sitemap: ${loc} does not exist`);
}
for (const f of ["robots.txt", "google641c33f0e194d500.html"]) if (!exists(f)) problems.push(`${f} is missing`);

if (problems.length) {
  console.error(problems.join("\n") + `\n\n${problems.length} problem(s) found`);
  process.exit(1);
}
console.log(`${files.length} pages checked, no problems`);
