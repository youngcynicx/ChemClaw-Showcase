param([int]$Port = 4173, [string]$BasePath = '/ChemClaw-Showcase/')
node (Join-Path $PSScriptRoot 'scripts/preview.mjs') $Port $BasePath
exit $LASTEXITCODE
