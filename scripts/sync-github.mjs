import { execFileSync } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";

const account = "KevinKattakayam";
const api = "https://api.github.com";
const destination = new URL("../src/data/github-snapshot.json", import.meta.url);
const configFile = new URL("./github-sync.json", import.meta.url);
const checked = JSON.parse(await readFile(destination, "utf8"));
const config = JSON.parse(await readFile(configFile, "utf8"));
const normalize = (name) => name.toLowerCase();
const excluded = new Set(config.exclude.map(normalize));
const reviewed = new Set(config.reviewed.map(normalize));
const previous = new Map(checked.repositories.map((repo) => [normalize(repo.name), repo]));
const headers = { Accept: "application/vnd.github+json" };

function token() {
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN;
  try {
    return execFileSync("gh", ["auth", "token", "--hostname", "github.com"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return undefined;
  }
}

async function request(path, { allowMissing = false } = {}) {
  const response = await fetch(new URL(path, api), { headers, signal: AbortSignal.timeout(20_000) });
  if (allowMissing && [404, 409].includes(response.status)) return { data: null };
  if (!response.ok) throw new Error(`GitHub returned ${response.status} for the public audit`);
  return { data: await response.json(), next: response.headers.get("link")?.includes('rel="next"') };
}

async function repositoryList() {
  const list = [];
  for (let page = 1; ; page++) {
    const { data, next } = await request(`/users/${account}/repos?type=public&per_page=100&page=${page}`);
    if (!Array.isArray(data)) throw new Error("Expected a GitHub repository list");
    list.push(...data.filter((repo) =>
      repo.private === false && typeof repo.name === "string" &&
      normalize(repo.owner?.login ?? "") === normalize(account),
    ));
    if (!next) break;
  }
  if (!list.length) throw new Error("No public repositories returned");
  return list.sort((a, b) => a.name.localeCompare(b.name));
}

try {
  const auth = token();
  if (auth) headers.Authorization = `Bearer ${auth}`;
  const publicRepos = await repositoryList();
  const byName = new Map(publicRepos.map((repo) => [normalize(repo.name), repo]));
  const suggestions = [];
  const tracked = [];
  const candidates = [];
  for (const repo of publicRepos) {
    const key = normalize(repo.name);
    if (!reviewed.has(key)) {
      if (!excluded.has(key)) {
        candidates.push({ name: repo.name, url: repo.html_url, archived: repo.archived, fork: repo.fork, empty: repo.size === 0 });
      }
      continue;
    }
    if (repo.archived || repo.fork) suggestions.push({ name: repo.name, change: repo.archived ? "archived" : "fork" });
    const { data } = await request(
      `/repos/${account}/${encodeURIComponent(repo.name)}/commits?sha=${encodeURIComponent(repo.default_branch)}&per_page=1`,
      { allowMissing: true },
    );
    if (!data?.[0]?.sha) {
      suggestions.push({ name: repo.name, change: "default branch unavailable" });
      continue;
    }
    const commit = data[0];
    const prior = previous.get(key);
    if (prior?.revision !== commit.sha) {
      suggestions.push({
        name: repo.name,
        change: prior ? "default branch advanced" : "newly tracked",
        revision: commit.sha,
        subject: commit.commit.message.split("\n")[0],
      });
    }
    tracked.push({
      name: repo.name,
      public: true,
      defaultBranch: repo.default_branch,
      revision: commit.sha,
      pushedAt: repo.pushed_at.slice(0, 10),
      archived: repo.archived,
    });
  }
  const unavailable = [...reviewed].filter((name) => !byName.has(name));
  for (const name of unavailable) suggestions.push({ name, change: "unavailable in public inventory" });

  const snapshot = { syncedAt: new Date().toISOString(), repositories: tracked };
  const serialize = (value) => JSON.stringify(value, null, 2) + "\n";
  await writeFile("github-snapshot-review.json", serialize(snapshot));
  await writeFile("github-review-queue.json", serialize({ candidates, suggestions }));
  if (process.argv.includes("--apply")) {
    if (tracked.length !== reviewed.size) throw new Error("Resolve unavailable reviewed repositories before applying");
    await writeFile(destination, serialize(snapshot));
  }
  console.log(`${tracked.length} reviewed public repositories, ${candidates.length} new candidates, ${suggestions.length} suggestions.`);
} catch (error) {
  console.error(`GitHub review failed. Checked-in metadata remains available. ${error.message}`);
  process.exitCode = 1;
}
