// Builds the structured data (schema.org) for a page.
const SITE = "https://www.enertech.energy";
const BUSINESS = { "@id": `${SITE}/#business` };

const text = (html) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&").replace(/&rsquo;|&#39;/g, "'").replace(/&nbsp;/g, " ").replace(/&mdash;/g, "—").replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .replace(/ ([.,;:?!])/g, "$1")
    .trim();

// Question and answer markup used on the site. Reading it from the page keeps
// the structured data identical to what visitors see.
const FAQ_MARKUP = [
  [/class="accordion-trigger"[^>]*>([\s\S]*?)<span/g, /class="accordion-body-inner">([\s\S]*?)<\/div>/g],
  [/class="objection-q">([\s\S]*?)<\/p>/g, /class="objection-a">([\s\S]*?)<\/p>/g],
];

export function faqs(html) {
  for (const [q, a] of FAQ_MARKUP) {
    const questions = [...html.matchAll(q)].map((m) => text(m[1]));
    const answers = [...html.matchAll(a)].map((m) => text(m[1]));
    if (!questions.length) continue;
    if (questions.length !== answers.length) throw new Error(`FAQ mismatch: ${questions.length} questions, ${answers.length} answers`);
    return questions.map((name, i) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text: answers[i] } }));
  }
  return [];
}

export function schema(content, pageUrl, title, description, image, service, published, modified, headline, business) {
  const path = pageUrl.replace(/\/$/, "");
  const url = SITE + (path || "/");
  const graph = [];

  if (!path) {
    graph.push({ ...business, image }, { "@type": "WebSite", "@id": `${SITE}/#website`, url: `${SITE}/`, name: "Enertech", publisher: BUSINESS });
  } else {
    const crumbs = [["Home", `${SITE}/`]];
    if (published) crumbs.push(["Blog", `${SITE}/blog`]);
    crumbs.push([title, url]);
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
    });
  }

  if (published) {
    const org = { "@type": "Organization", "@id": `${SITE}/#business`, name: "Enertech", url: SITE };
    graph.push({
      "@type": "Article",
      headline, description, image, url,
      datePublished: published,
      dateModified: modified,
      author: org,
      publisher: { ...org, logo: { "@type": "ImageObject", url: `${SITE}/assets/logo-black.png` } },
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
    });
  }

  if (service) {
    graph.push({
      "@type": "Service",
      name: service, description, url,
      serviceType: "EV charging installation and operation",
      provider: { "@type": "LocalBusiness", ...BUSINESS, name: "Enertech", url: SITE },
      areaServed: { "@type": "State", name: "Colorado" },
    });
  }

  const questions = faqs(content);
  if (questions.length) graph.push({ "@type": "FAQPage", mainEntity: questions });

  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}
