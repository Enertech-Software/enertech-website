# Enertech website

The site at https://www.enertech.energy. Pages are built from shared templates with [Eleventy](https://www.11ty.dev) into plain HTML. Vercel builds and deploys it.

## Everyday commands

```bash
npm install        # first time only
npm run dev        # preview at http://localhost:8080, updates as you edit
npm run build      # build the site into _site/
npm run check      # look for broken links, missing titles, and similar problems
```

Vercel runs the build and the check on every deploy. A problem stops the deploy, and the live site stays as it was.

## Where things are

| To change | Edit |
|---|---|
| Header, menu | `src/_includes/partials/header.njk` |
| Footer | `src/_includes/partials/footer.njk` (assessment page: `footer-slim.njk`) |
| Analytics tags | `src/_includes/partials/analytics-*.njk` |
| Colors, header and footer styles | `src/_includes/css/site.css` |
| Shared page style: headings, spacing, buttons, page tops, questions, article cards, closing section | `src/_includes/css/system.css` |
| Article layout and styles | `src/_includes/post.njk`, `src/_includes/css/post.css` |
| One page | `src/<page>.html`, with its own `.css` and `.js` beside it |
| Business details for search engines | `src/_data/business.json` |

Don't edit `_site/`. It is rebuilt every time.

## Editing a page

The lines between the `---` marks at the top set the title, description, and share picture.

- `title`: up to about 54 characters. " | Enertech" is added for you.
- `description`: 150 to 160 characters.
- `modified`: change this to today's date when the content changes. It feeds the sitemap.
- `image`: a picture name from `src/_data/site.js`. Leave it out for the default.

Two sections come from shared templates. Set their wording at the top of the page file:

- `cta`: the dark closing section (`heading`, `text`, `note`, and so on). The button says "Get a free property assessment" unless you set `button`.
- `related`: the articles shown under "From the blog", by file name. `relatedHeading` sets the heading.

Change spacing, headings, or buttons in `system.css`, not on one page, so the pages stay matched.

## Adding an article

1. Copy an existing file in `src/blog/`. The file name becomes the address: `src/blog/my-topic.html` is `/blog/my-topic`.
2. Fill in the details at the top, then write the body as HTML.
3. Under `card:`, remove `order` so the article goes to the top of the blog page.

The blog page, sitemap, related links, and search data update themselves.

Write internal links without a slash at the end: `/hoa`, not `/hoa/`.

## The EV questions page

`/ev-questions` is the Drive Clean Colorado education page. It has its own design (no site header or footer), so it uses `src/_includes/standalone.njk`, with `src/ev-questions.html`, `.css` and `.js`. The `.css` file is compiled Tailwind: a class that isn't already in it does nothing.

## Not part of the build

`ads/` holds landing pages that are not published. Nothing in it is built or deployed.
