$ErrorActionPreference = "Stop"
Set-Location (Join-Path $PSScriptRoot "..")
node --version
if (Test-Path package-lock.json) { npm ci } else { npm install --no-audit --no-fund }
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
npm run dev
exit $LASTEXITCODE
