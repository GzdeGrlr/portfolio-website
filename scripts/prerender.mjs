import { readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";
import { education, links, projects, site, skillGroups } from "../src/data/content.js";

// Render the same React tree and public image URLs that the client hydrates.
const vite = await createServer({
  configFile: false,
  optimizeDeps: { noDiscovery: true },
  server: { middlewareMode: true, watch: null, hmr: false, ws: false },
  appType: "custom",
  ssr: { noExternal: ["react-icons"] },
});
let markup;
try {
  const { default: App } = await vite.ssrLoadModule("/src/App.jsx");
  markup = renderToString(createElement(App));
} finally {
  await vite.close();
}

const absolute = (path) => new URL(path, site.url).href;
const person = { "@id": absolute("#intro") };
const structured = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      url: site.url,
      name: site.name + " — " + site.role,
      mainEntity: person,
      inLanguage: "en",
      mentions: projects.map(({ id }) => ({ "@id": absolute("#" + id) })),
    },
    {
      "@type": "Person",
      ...person,
      name: site.name,
      jobTitle: "Product Manager and Engineer",
      description: site.summary,
      url: site.url,
      image: absolute(site.photo),
      sameAs: [links.linkedin, links.github],
      homeLocation: { "@type": "Place", name: site.location },
      alumniOf: education.map(({ school }) => ({ "@type": "EducationalOrganization", name: school })),
      knowsAbout: [...site.areas, ...skillGroups.flatMap(({ items }) => items)],
    },
    ...projects.map((project) => ({
      "@type": project.categories.includes("Mobile") ? "MobileApplication" : "WebApplication",
      "@id": absolute("#" + project.id),
      name: project.title,
      description: [project.description, project.decision].join(" "),
      url: project.live,
      screenshot: absolute(project.images[0].src),
      author: person,
      ...(project.categories.includes("Mobile") && {
        operatingSystem: "iOS",
        applicationCategory: project.applicationCategory,
        inLanguage: "tr",
        installUrl: project.live,
      }),
    })),
  ],
};

const schema = JSON.stringify(structured).replaceAll("<", "\\u003c");
const html = await readFile("dist/index.html", "utf8");
const root = '<div id="root"></div>';
if (!html.includes(root)) throw new Error("Missing React root in built HTML");
await writeFile("dist/index.html", html
  .replace(root, () => '<div id="root">' + markup + '</div>')
  .replace("</head>", () => '<script type="application/ld+json">' + schema + '</script></head>'));

await writeFile("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${site.url}</loc></url>
</urlset>
`);

await writeFile("dist/llms.txt", `# ${site.name}

> ${site.role} in ${site.location}. ${site.summary}

${site.areas.join(" · ")}

## Projects

${projects.map((p) => `- [${p.title}](${p.live}): ${p.description} ${p.decision}`).join("\n")}

## Background

- [Experience](${absolute("#experience")})
- [Skills](${absolute("#skills")}): ${skillGroups.map((group) => group.title).join(", ")}, digital marketing, SEO and GEO.
- [Education](${absolute("#education")})
- [LinkedIn](${links.linkedin})
- [GitHub](${links.github})
`);
