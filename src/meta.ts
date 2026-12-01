import { SITE_URL } from "../site.config.mjs";
import {
  categories,
  projects,
  type CategoryId,
  type PlatformId,
  type Project,
} from "./data";

export const SITE_NAME = "kuvi.dev";
// A PNG, since X/Twitter and some other sites show no SVG; its source is scripts/og-image.svg.
const OG_IMAGE = `${SITE_URL}/og-image.png`;
const OG_IMAGE_ALT =
  "kuvi.dev: open-source web apps and native utilities for secure transfer, audio and productivity";
const WEBSITE_ID = `${SITE_URL}/#website`;

// schema.org's application categories closest to each of the site's categories.
const APPLICATION_CATEGORY: Record<CategoryId, string> = {
  transfer: "UtilitiesApplication",
  audio: "MultimediaApplication",
  tools: "UtilitiesApplication",
};

function software(project: Project) {
  return {
    "@type": "SoftwareApplication",
    name: project.name,
    description: project.description,
    url: project.url ?? project.github,
    sameAs: project.github,
    applicationCategory: APPLICATION_CATEGORY[project.category],
    applicationSubCategory: categories.find((c) => c.id === project.category)
      ?.title,
    ...(project.platform === "web" ? { operatingSystem: "Web browser" } : {}),
    isAccessibleForFree: true,
  };
}

// The projects a page lists, as a schema.org ItemList.
function projectList(platform?: PlatformId) {
  const listed = platform
    ? projects.filter((p) => p.platform === platform)
    : projects;
  return {
    "@type": "ItemList",
    numberOfItems: listed.length,
    itemListElement: listed.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: software(p),
    })),
  };
}

// The structured data search engines and AI assistants read: the site, the page, and the
// open-source projects it lists. A platform page lists that platform's projects; the home
// page lists them all.
function structuredData(
  path: string,
  title: string,
  description: string,
  platform?: PlatformId,
) {
  const url = `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        inLanguage: "en",
      },
      {
        "@type": "CollectionPage",
        "@id": url,
        url,
        name: title,
        description,
        inLanguage: "en",
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: projectList(platform),
      },
    ],
  };
}

// Every page's title, description, OpenGraph and Twitter tags, canonical URL and JSON-LD.
// A route's meta replaces its parent's rather than adding to it, so each route returns the
// whole set from here.
export function pageMeta({
  path,
  title,
  description,
  platform,
}: {
  path: string;
  title: string;
  description: string;
  platform?: PlatformId;
}) {
  const url = `${SITE_URL}${path}`;
  return [
    { title },
    { name: "description", content: description },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:type", content: "website" },
    { property: "og:locale", content: "en_US" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: OG_IMAGE },
    { property: "og:image:type", content: "image/png" },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: OG_IMAGE_ALT },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: OG_IMAGE },
    { name: "twitter:image:alt", content: OG_IMAGE_ALT },
    { tagName: "link", rel: "canonical", href: url },
    {
      "script:ld+json": structuredData(path, title, description, platform),
    },
  ];
}
