import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { execSync } from "node:child_process";

const root = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const target = join(root, "nature-compass-ui");
const zipUrl =
  "https://github.com/henekoo/nature-compass-ui/archive/refs/heads/main.zip";
const zipPath = join(root, "nature-compass-ui-main.zip");

console.log("Downloading", zipUrl);
execSync(`curl -L -o "${zipPath}" "${zipUrl}"`, { stdio: "inherit", cwd: root });

console.log("Extracting...");
if (process.platform === "win32") {
  execSync(
    `powershell -NoProfile -Command "Expand-Archive -Path '${zipPath}' -DestinationPath '${root}' -Force"`,
    { stdio: "inherit" },
  );
  const extracted = join(root, "nature-compass-ui-main");
  try {
    execSync(`powershell -NoProfile -Command "Move-Item -Path '${extracted}' -Destination '${target}' -Force"`, {
      stdio: "inherit",
    });
  } catch {
    console.log("Target exists or move skipped — using existing folder");
  }
} else {
  execSync(`unzip -o "${zipPath}" -d "${root}"`, { stdio: "inherit" });
  execSync(`mv -f "${join(root, "nature-compass-ui-main")}" "${target}"`, {
    stdio: "inherit",
  });
}

console.log("Installing dependencies with bun (fallback npm)...");
const cwd = target;
try {
  execSync("bun install", { stdio: "inherit", cwd });
} catch {
  execSync("npm install", { stdio: "inherit", cwd });
}

console.log("Done:", target);
