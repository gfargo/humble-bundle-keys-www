/**
 * fetch-wiki.mjs
 *
 * Clones the GitHub wiki (shallow), parses Home.md to extract the
 * structured table of contents, and writes src/data/wiki.json.
 *
 * Runs as a prebuild step so the docs section is always fresh.
 *
 * Output shape:
 * {
 *   sections: [
 *     { title: "Getting Started", items: [{ label, slug, href, description }] }
 *   ],
 *   fetchedAt: "2026-05-05T..."
 * }
 */

import { execSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const WIKI_DIR = join(ROOT, ".wiki-clone");
const OUTPUT = join(ROOT, "src", "data", "wiki.json");
const WIKI_REPO = "https://github.com/gfargo/humble-bundle-keys.wiki.git";
const WIKI_BASE_URL = "https://github.com/gfargo/humble-bundle-keys/wiki";

function cloneWiki() {
  // Clean up any previous clone
  if (existsSync(WIKI_DIR)) {
    rmSync(WIKI_DIR, { recursive: true, force: true });
  }

  console.log("📖 Cloning wiki...");
  try {
    execSync(`git clone --depth 1 ${WIKI_REPO} ${WIKI_DIR}`, {
      stdio: "pipe",
      timeout: 30000,
    });
    return true;
  } catch (err) {
    console.warn("⚠️  Could not clone wiki (network issue or wiki doesn't exist yet).");
    console.warn("   Using fallback empty data.");
    return false;
  }
}

function parseHomeMd(content) {
  const sections = [];
  let currentSection = null;

  const lines = content.split("\n");

  for (const line of lines) {
    // Match section headings: ### Getting Started
    const sectionMatch = line.match(/^###\s+(.+)$/);
    if (sectionMatch) {
      currentSection = { title: sectionMatch[1].trim(), items: [] };
      sections.push(currentSection);
      continue;
    }

    // Match wiki links: - [[Page Name]] — Description
    // Also handles: - [[Page Name]] - Description (with regular dash)
    const itemMatch = line.match(/^-\s+\[\[(.+?)\]\]\s*[—\-–]\s*(.+)$/);
    if (itemMatch && currentSection) {
      const label = itemMatch[1].trim();
      const description = itemMatch[2].trim();
      // GitHub wiki URLs use hyphens for spaces
      const slug = label.replace(/\s+/g, "-");
      const href = `${WIKI_BASE_URL}/${encodeURIComponent(slug)}`;

      currentSection.items.push({ label, slug, href, description });
    }
  }

  return sections;
}

function getWikiPages() {
  // Also scan for all .md files to get a list of available pages
  // (useful for knowing what actually exists vs what's linked)
  if (!existsSync(WIKI_DIR)) return [];

  try {
    const result = execSync("find . -name '*.md' -not -name '_*'", {
      cwd: WIKI_DIR,
      encoding: "utf-8",
    });
    return result
      .trim()
      .split("\n")
      .filter(Boolean)
      .map((f) => f.replace("./", "").replace(".md", ""));
  } catch {
    return [];
  }
}

function main() {
  const cloned = cloneWiki();

  let sections = [];

  if (cloned) {
    const homePath = join(WIKI_DIR, "Home.md");
    if (existsSync(homePath)) {
      const content = readFileSync(homePath, "utf-8");
      sections = parseHomeMd(content);
      console.log(
        `✓ Parsed ${sections.length} sections, ${sections.reduce((n, s) => n + s.items.length, 0)} pages`
      );
    } else {
      console.warn("⚠️  Home.md not found in wiki clone.");
    }

    // Clean up clone
    rmSync(WIKI_DIR, { recursive: true, force: true });
  }

  // Ensure output directory exists
  const outDir = dirname(OUTPUT);
  if (!existsSync(outDir)) {
    mkdirSync(outDir, { recursive: true });
  }

  const data = {
    wikiUrl: WIKI_BASE_URL,
    sections,
    fetchedAt: new Date().toISOString(),
  };

  writeFileSync(OUTPUT, JSON.stringify(data, null, 2));
  console.log(`✓ Written to src/data/wiki.json`);
}

main();
