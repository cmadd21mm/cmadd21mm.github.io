import { readFileSync, writeFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const navStyle =
  ".toolnav{display:flex;flex-wrap:wrap;gap:18px;font-size:14px;margin-bottom:22px;padding-bottom:14px;border-bottom:1px solid var(--edge)}.toolnav a{text-decoration:none}.toolnav a:hover{text-decoration:underline}.toolnav a:first-child{margin-right:auto}";
for (const name of [
  "AntScope",
  "BaseBooks",
  "ContextKit",
  "PDFtoMD",
  "PromptCost",
  "Redact",
]) {
  const dir = name.toLowerCase(),
    file = "./" + dir + "/index.html";
  // Keep the canonical URL and sharing metadata from each existing page.
  const metadata = read(file).match(/<title>[\s\S]*?(?=<style>)/)?.[0];
  const build = read("../" + dir + "/dist/" + name + ".html");
  if (
    !metadata?.includes('rel="canonical"') ||
    !build.includes("<main>") ||
    !build.includes("</style>")
  )
    throw Error("Unexpected markup for " + name);
  const repo = "https://github.com/cmadd21mm/" + dir;
  const nav =
    '<nav class="toolnav"><a href="../">← All tools</a><a href="' +
    repo +
    "/releases/latest/download/" +
    name +
    '.html">Offline HTML</a><a href="' +
    repo +
    '">GitHub ↗</a></nav>';
  const html = build
    .replace(/<title>[\s\S]*?(?=<style>)/, () => metadata)
    .replace("</style>", navStyle + "</style>")
    .replace("<main>", "<main>" + nav);
  writeFileSync(new URL(file, import.meta.url), html);
}
