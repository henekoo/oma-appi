# Clone and install henekoo/nature-compass-ui (public Lovable project)
$ErrorActionPreference = "Stop"
$ProjectRoot = Join-Path $PSScriptRoot ".."
$TargetDir = Join-Path $ProjectRoot "nature-compass-ui"
$Repo = "henekoo/nature-compass-ui"

Write-Host "Target: $TargetDir"

# Preferred: Node sync (works without git; uses GitHub API)
if (Get-Command node -ErrorAction SilentlyContinue) {
  Write-Host "Syncing via GitHub API (node scripts/sync-github-tree.mjs)..."
  Set-Location $ProjectRoot
  node scripts/sync-github-tree.mjs
  exit $LASTEXITCODE
}

if (Test-Path $TargetDir) {
  Write-Host "Directory already exists. Pulling latest..."
  Set-Location $TargetDir
  git pull
} elseif (Get-Command gh -ErrorAction SilentlyContinue) {
  Write-Host "Cloning with GitHub CLI..."
  gh repo clone $Repo $TargetDir
} else {
  Write-Host "Cloning with git..."
  git clone "https://github.com/$Repo.git" $TargetDir
}

Set-Location $TargetDir

if (Test-Path "bun.lock") {
  bun install
} else {
  npm install
}

Write-Host ""
Write-Host "Done. Next:"
Write-Host "  cd $TargetDir"
if (Test-Path ".env.example") {
  Write-Host "  copy .env.example .env   # then fill in values"
}
Write-Host "  npm run dev"
