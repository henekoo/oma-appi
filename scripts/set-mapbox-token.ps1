param(
  [Parameter(Mandatory = $true)]
  [string]$Token
)

$envPath = Join-Path $PSScriptRoot "..\.env"
if (-not (Test-Path $envPath)) {
  Copy-Item (Join-Path $PSScriptRoot "..\.env.example") $envPath
}

$content = Get-Content $envPath -Raw
if ($content -match "EXPO_PUBLIC_MAPBOX_ACCESS_TOKEN=.*") {
  $content = $content -replace "EXPO_PUBLIC_MAPBOX_ACCESS_TOKEN=.*", "EXPO_PUBLIC_MAPBOX_ACCESS_TOKEN=$Token"
} else {
  $content += "`nEXPO_PUBLIC_MAPBOX_ACCESS_TOKEN=$Token`n"
}

Set-Content -Path $envPath -Value $content.TrimEnd() -NoNewline
Write-Host "Updated EXPO_PUBLIC_MAPBOX_ACCESS_TOKEN in .env"
Write-Host "Restart Expo (npx expo start) to apply."
