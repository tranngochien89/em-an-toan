# References

The ten PNG files and standalone HTML are delivered separately in the local UX02 design handoff package. This Git branch stores the manifest only, not binary files. Verify each SHA-256 after copying into this directory. S01–S06 are individual 852×1846 concept images. S07–S10 are native contact-sheet crops and must be regenerated independently. All are adult design review, rights pending, productionUse=false. Do not copy to apps/web/public or the offline pack.

Windows sync: `powershell -ExecutionPolicy Bypass -File scripts/sync-ux02-references.ps1 -ReferenceDirectory 'C:\path\to\handoff\references'`. The script validates all ten hashes before copying to this docs folder, and refuses to overwrite a different file. Then inspect and commit the PNGs. They remain review-only, not runtime assets.
