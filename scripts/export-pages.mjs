import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const origin = process.env.PAGES_ORIGIN ?? "http://127.0.0.1:3000";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "/lure";
const outputRoot = resolve(".pages");

const routes = [
  "",
  "brinquedos",
  "brinquedos/arcos-do-mundo",
  "brinquedos/bichos-de-pe",
  "brinquedos/cidade-inventada",
  "brinquedos/trilha-curiosa",
  "brinquedos/casa-que-cresce",
  "brinquedos/pecas-soltas",
  "sobre",
  "descobertas",
];

await rm(outputRoot, { recursive: true, force: true });
await mkdir(outputRoot, { recursive: true });
await cp(resolve("dist/client"), outputRoot, { recursive: true });
await cp(resolve("dist/client/lure"), outputRoot, { recursive: true });

for (const route of routes) {
  const routePath = route ? `${route}/` : "";
  const url = `${origin}${basePath}/${routePath}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Could not export ${url}: ${response.status}`);
  }

  const destination = route
    ? resolve(outputRoot, route, "index.html")
    : resolve(outputRoot, "index.html");

  await mkdir(resolve(destination, ".."), { recursive: true });
  await writeFile(destination, await response.text(), "utf8");
}

await writeFile(resolve(outputRoot, ".nojekyll"), "", "utf8");
await cp(resolve(outputRoot, "index.html"), resolve(outputRoot, "404.html"));

console.log(`Exported ${routes.length} routes to ${outputRoot}`);
