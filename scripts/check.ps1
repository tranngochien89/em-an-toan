$ErrorActionPreference = "Stop"
Set-Location (Join-Path $PSScriptRoot "..")
npm run lint
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
npm run check
exit $LASTEXITCODE
