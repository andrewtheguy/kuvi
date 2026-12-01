// Generates build/client/llms.txt (https://llmstxt.org): the site summarized for language
// models. It links each page with its title and description, then lists every project from
// the platform pages' JSON-LD, so src/data.ts stays the one list of projects.
// Run as part of `npm run build` (after `react-router build` and flattening), since it reads
// the prerendered pages.

import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { SITE_URL, routes } from "../site.config.mjs";

const CLIENT_DIR = fileURLToPath(new URL("../build/client/", import.meta.url));
const TITLE_SUFFIX = " — kuvi.dev";

function decode(text) {
  return text
    .replace(/&#x([0-9a-f]+);/gi, (_, h) =>
      String.fromCodePoint(parseInt(h, 16)),
    )
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

// The prerendered page's title, description and the projects its JSON-LD lists;
// `/` is `index.html`, `/a/b` is `a/b.html`.
async function page(path) {
  const file = path === "/" ? "index.html" : `${path.slice(1)}.html`;
  const html = await readFile(`${CLIENT_DIR}${file}`, "utf8");
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  const description = html.match(
    /<meta name="description" content="([^"]*)"/,
  )?.[1];
  const jsonLd = html.match(
    /<script type="application\/ld\+json">([^<]*)<\/script>/,
  )?.[1];
  if (!title || !description || !jsonLd) {
    throw new Error(`${file} has no title, description or JSON-LD`);
  }
  const collection = JSON.parse(jsonLd)["@graph"].find(
    (node) => node["@type"] === "CollectionPage",
  );
  return {
    path,
    url: `${SITE_URL}${path}`,
    title: decode(title),
    description: decode(description),
    projects: collection.mainEntity.itemListElement.map((e) => e.item),
  };
}

function projectLine(p) {
  const source = p.url === p.sameAs ? "" : ` Source: ${p.sameAs}`;
  return `- [${p.name}](${p.url}): ${p.description}${source}`;
}

const pages = await Promise.all(routes.map(({ path }) => page(path)));
const home = pages.find((p) => p.path === "/");
const platforms = pages.filter((p) => p.path !== "/");

const sections = platforms.map(
  (p) =>
    `## ${p.title.replace(TITLE_SUFFIX, "")}\n\n${p.projects.map(projectLine).join("\n")}`,
);

const text = `# kuvi.dev

> ${home.description}

Every project listed here is open source, with its code on GitHub. Each links to its app or website where it has one, and otherwise to its repository.

## Pages

${pages.map((p) => `- [${p.title}](${p.url}): ${p.description}`).join("\n")}

${sections.join("\n\n")}
`;

await writeFile(`${CLIENT_DIR}llms.txt`, text);
console.log(
  `Generated llms.txt with ${pages.length} pages and ${platforms.reduce((n, p) => n + p.projects.length, 0)} projects -> ${CLIENT_DIR}llms.txt`,
);
