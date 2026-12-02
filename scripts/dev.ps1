$ErrorActionPreference = "Stop"
Set-Location (Join-Path $PSScriptRoot "..")
node --version
if (-not (Test-Path package-lock.json)) { throw "Missing committed package-lock.json" }
npm ci
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
npm run dev
exit $LASTEXITCODE
