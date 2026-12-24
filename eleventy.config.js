import fs from "node:fs";
import { schema } from "./lib/schema.js";

export default function (config) {
  // Files copied to the site as they are
  config.addPassthroughCopy("assets");
  config.addPassthroughCopy({ static: "/" });
  config.addWatchTarget("src/**/*.{css,js}");

  // "/hoa/" -> "/hoa": the address used in canonicals, links and the sitemap
  config.addFilter("cleanUrl", (url) => (url === "/" ? url : url.replace(/\/$/, "")));

  // Styles and scripts for one page sit next to it: hoa.html, hoa.css, hoa.js
  config.addFilter("sibling", (inputPath, ext) => {
    const file = inputPath.replace(/\.[^.]+$/, ext);
    return fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
  });

  config.addFilter("longDate", (iso) =>
    new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }));

  config.addFilter("bySlug", (posts, slug) => {
    const post = posts.find((p) => p.fileSlug === slug);
    if (!post) throw new Error(`Related article not found: ${slug}`);
    return post;
  });

  config.addFilter("indexable", (items) => {
    const pages = items.filter((i) => i.url && !i.data.noindex);
    for (const p of pages) if (!p.data.modified) throw new Error(`${p.inputPath} needs a "modified" date`);
    return pages.sort((a, b) => a.url.localeCompare(b.url));
  });

  config.addFilter("schema", schema);

  // Blog order: new articles (no card.order) first by date, then the set order
  config.addCollection("posts", (api) =>
    api.getFilteredByGlob("src/blog/*.html").sort((a, b) => {
      const [x, y] = [a.data.card.order ?? 0, b.data.card.order ?? 0];
      return x - y || b.data.published.localeCompare(a.data.published);
    }));

  return {
    dir: { input: "src", output: "_site" },
    templateFormats: ["html", "njk"],
    htmlTemplateEngine: false, // page HTML is used exactly as written
  };
}
