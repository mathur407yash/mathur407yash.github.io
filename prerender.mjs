import { readFile, writeFile } from "node:fs/promises";
import { createServer } from "vite";
const vite = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
});
try {
  const { projects, resume } = await vite.ssrLoadModule("/src/profile.ts");
  const html = await readFile("dist/index.html", "utf8");
  const esc = (s) =>
    s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  const projectSchema = projects.map((p) => ({
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: p.title,
    description: p.summary,
    codeRepository: "https://github.com/mathur407yash/" + p.repo,
  }));
  const content =
    "<section><h2>Selected engineering work</h2>" +
    projects
      .map(
        (p) =>
          "<article><h3>" +
          esc(p.title) +
          "</h3><p>" +
          esc(p.summary) +
          "</p></article>",
      )
      .join("") +
    '</section><p>Accenture · Associate Software Engineer · October 2024–present. Enterprise manufacturing analytics across 16 sites.</p><a href="' +
    resume +
    '">Original résumé</a>';
  await writeFile(
    "dist/index.html",
    html
      .replace(
        "</head>",
        '<script type="application/ld+json">' +
          JSON.stringify(projectSchema).replaceAll("<", "\\u003c") +
          "</script></head>",
      )
      .replace("</main>", content + "</main>"),
  );
} finally {
  await vite.close();
}
