$ErrorActionPreference = "Stop"
$sourcePath = $PSScriptRoot
$zipPath = Join-Path $sourcePath "youtube-reloader-production.zip"

If (Test-Path $zipPath) {
    Remove-Item $zipPath -Force
}

$filesToInclude = @(
    "manifest.json",
    "content.js",
    "popup.html",
    "popup.js",
    "PRIVACY_POLICY.md",
    "README.md",
    "LICENSE",
    "icon128.png"
)

$tempPath = Join-Path $sourcePath "temp_build_staging"
If (Test-Path $tempPath) { Remove-Item $tempPath -Force -Recurse }
New-Item -ItemType Directory -Path $tempPath | Out-Null

Write-Host "Staging extension files..."
foreach ($file in $filesToInclude) {
    $filePath = Join-Path $sourcePath $file
    if (Test-Path $filePath) {
        Copy-Item $filePath -Destination $tempPath -Force
    } else {
        Write-Warning "Missing from release: $file"
    }
}

Write-Host "Compressing to $zipPath..."
Compress-Archive -Path "$tempPath\*" -DestinationPath $zipPath -Force

Write-Host "Cleaning staging directory..."
Remove-Item $tempPath -Force -Recurse

Write-Host "Build complete."
