import { readFile, writeFile } from "node:fs/promises";

const account = "KevinKattakayam";
const destination = new URL("../src/data/github-snapshot.json", import.meta.url);
const checked = JSON.parse(await readFile(destination, "utf8"));
const known = new Set(checked.repositories.map(({ name }) => name.toLowerCase()));
const config = JSON.parse(await readFile(new URL("./github-sync.json", import.meta.url), "utf8"));
const excluded = new Set(config.exclude.map((name) => name.toLowerCase()));
const headers = { Accept: "application/vnd.github+json" };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

async function fetchPublicRepositories() {
  const repositories = [];
  const url = new URL(`https://api.github.com/users/${account}/repos?type=public&per_page=100`);

  for (let page = 1; ; page++) {
    url.searchParams.set("page", String(page));
    const response = await fetch(url, { headers, signal: AbortSignal.timeout(15_000) });
    if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
    const batch = await response.json();
    if (!Array.isArray(batch)) throw new Error("GitHub repository response is not a list");
    repositories.push(
      ...batch.filter(
        (repo) =>
          repo.private === false &&
          !repo.fork &&
          !repo.archived &&
          repo.size > 0 &&
          repo.owner?.login?.toLowerCase() === account.toLowerCase() &&
          typeof repo.name === "string" &&
          typeof repo.pushed_at === "string",
      ),
    );
    if (!response.headers.get("link")?.includes('rel="next"')) break;
  }
  if (!repositories.length) throw new Error("GitHub returned no eligible repositories");
  return repositories.sort((a, b) => a.name.localeCompare(b.name));
}

try {
  const repositories = await fetchPublicRepositories();
  const candidates = repositories.filter(
    ({ name }) => !known.has(name.toLowerCase()) && !excluded.has(name.toLowerCase()),
  );
  const snapshot = {
    syncedAt: new Date().toISOString(),
    repositories: repositories
      .filter(({ name }) => known.has(name.toLowerCase()) || excluded.has(name.toLowerCase()))
      .map(({ name, pushed_at: pushedAt }) => ({ name, pushedAt: pushedAt.slice(0, 10) })),
  };
  const output = process.argv.includes("--apply") ? destination : "github-snapshot-review.json";
  await writeFile(output, JSON.stringify(snapshot, null, 2) + "\n");
  if (!process.argv.includes("--apply")) {
    await writeFile(
      "github-review-queue.json",
      JSON.stringify(
        candidates.map(({ name, html_url: url }) => ({ name, url })),
        null,
        2,
      ) + "\n",
    );
  }
  console.log(
    `${snapshot.repositories.length} tracked repositories, ${candidates.length} candidates for review.`,
  );
} catch (error) {
  console.error(
    `GitHub refresh failed. The checked-in snapshot is still available. ${error.message}`,
  );
  process.exitCode = 1;
}
