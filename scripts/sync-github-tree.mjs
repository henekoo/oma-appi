/**
 * Download henekoo/nature-compass-ui via GitHub API (no git required).
 * Usage: node scripts/sync-github-tree.mjs
 */
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { execSync } from "node:child_process";

const REPO = "henekoo/nature-compass-ui";
const BRANCH = "main";
const projectRoot = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const target = join(projectRoot, "nature-compass-ui");

async function ghApi(path) {
  const res = await fetch(`https://api.github.com${path}`, {
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": "plant-observe-sync",
    },
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`GitHub API ${res.status} ${path}: ${body}`);
  }
  return res.json();
}

async function downloadTree() {
  console.log(`Syncing ${REPO}@${BRANCH} → ${target}`);
  const tree = await ghApi(`/repos/${REPO}/git/trees/${BRANCH}?recursive=1`);
  const blobs = tree.tree.filter((item) => item.type === "blob");
  let count = 0;

  for (const item of blobs) {
    const encodedPath = item.path
      .split("/")
      .map((segment) => encodeURIComponent(segment))
      .join("/");
    const file = await ghApi(
      `/repos/${REPO}/contents/${encodedPath}?ref=${BRANCH}`,
    );
    const content = Buffer.from(file.content, "base64");
    const outPath = join(target, item.path);
    await mkdir(dirname(outPath), { recursive: true });
    await writeFile(outPath, content);
    count += 1;
    if (count % 10 === 0) {
      console.log(`  ${count}/${blobs.length} files...`);
    }
  }

  console.log(`Wrote ${count} files.`);
}

await downloadTree();

console.log("Installing dependencies...");
try {
  execSync("bun install", { stdio: "inherit", cwd: target });
} catch {
  console.log("bun not found, using npm...");
  execSync("npm install", { stdio: "inherit", cwd: target });
}

console.log("\nDone! Run:");
console.log(`  cd ${target}`);
console.log("  npm run dev");
