param([Parameter(Mandatory=$true)][string]$ReferenceDirectory)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$dest = Join-Path $root 'docs/UX02/references'
$manifest = Get-Content -Raw (Join-Path $dest 'REFERENCE-MANIFEST.json') | ConvertFrom-Json
if ($manifest.references.Count -ne 10) { throw 'Expected 10 reference entries' }
foreach ($item in $manifest.references) {
  $name = [IO.Path]::GetFileName($item.file)
  if ($name -ne $item.file -or $name -notmatch '^\d{2}-[a-z-]+\.png$') { throw "Invalid manifest file: $name" }
  $source = Join-Path $ReferenceDirectory $name
  if (-not (Test-Path -LiteralPath $source -PathType Leaf)) { throw "Missing $name" }
  if ((Get-FileHash -Algorithm SHA256 -LiteralPath $source).Hash.ToLowerInvariant() -ne $item.sha256) { throw "Hash mismatch: $name" }
  $target = Join-Path $dest $name
  if ((Test-Path -LiteralPath $target) -and (Get-FileHash -Algorithm SHA256 -LiteralPath $target).Hash.ToLowerInvariant() -ne $item.sha256) { throw "Refusing to overwrite different file: $name" }
}
foreach ($item in $manifest.references) {
  $name = $item.file
  Copy-Item -LiteralPath (Join-Path $ReferenceDirectory $name) -Destination (Join-Path $dest $name)
}
Write-Host '10/10 exact original PNG references copied to docs/UX02/references. Review git status and commit them separately. Do not copy into apps/web/public.'
