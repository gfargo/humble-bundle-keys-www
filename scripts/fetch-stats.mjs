/**
 * fetch-stats.mjs
 *
 * Fetches live stats from PyPI and GitHub at build time:
 * - PyPI: latest version, total downloads (last month)
 * - GitHub: star count, fork count, open issues
 *
 * Writes to src/data/stats.json. Gracefully falls back to null values
 * if network is unavailable.
 */

import { writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUTPUT = join(__dirname, "..", "src", "data", "stats.json");

const PYPI_PACKAGE = "humble-bundle-keys";
const GITHUB_REPO = "gfargo/humble-bundle-keys";

async function fetchJSON(url) {
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "humble-bundle-keys-www/1.0" },
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

async function getPyPIStats() {
  // Get latest version info
  const pkg = await fetchJSON(`https://pypi.org/pypi/${PYPI_PACKAGE}/json`);
  if (!pkg) return { version: null, downloads: null };

  const version = pkg.info?.version || null;

  // Get download stats from pypistats.org (last month)
  const stats = await fetchJSON(
    `https://pypistats.org/api/packages/${PYPI_PACKAGE}/recent?period=month`
  );
  const downloads = stats?.data?.last_month || null;

  return { version, downloads };
}

async function getGitHubStats() {
  const repo = await fetchJSON(`https://api.github.com/repos/${GITHUB_REPO}`);
  if (!repo) return { stars: null, forks: null, openIssues: null };

  return {
    stars: repo.stargazers_count ?? null,
    forks: repo.forks_count ?? null,
    openIssues: repo.open_issues_count ?? null,
  };
}

async function main() {
  console.log("📊 Fetching project stats...");

  const [pypi, github] = await Promise.all([getPyPIStats(), getGitHubStats()]);

  const data = {
    pypi,
    github,
    fetchedAt: new Date().toISOString(),
  };

  const outDir = dirname(OUTPUT);
  if (!existsSync(outDir)) {
    mkdirSync(outDir, { recursive: true });
  }

  writeFileSync(OUTPUT, JSON.stringify(data, null, 2));
  console.log(`✓ Stats: v${pypi.version || "?"}, ${github.stars ?? "?"} stars, ${pypi.downloads ?? "?"} downloads/month`);
}

main();
