$ErrorActionPreference = "Stop"
$sourcePath = "f:\Yt-Reload"
$zipPath = "f:\Yt-Reload\youtube-reloader-production.zip"

If (Test-Path $zipPath) {
    Remove-Item $zipPath -Force
}

# Strict whitelist prevents uploading hidden system files, .git files, or our build script itself into the Chrome Store production zip.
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

$tempPath = "$sourcePath\temp_build_staging"
If (Test-Path $tempPath) { Remove-Item $tempPath -Force -Recurse }
New-Item -ItemType Directory -Path $tempPath | Out-Null

Write-Host "Staging Extension Files..."
foreach ($file in $filesToInclude) {
    $filePath = "$sourcePath\$file"
    if (Test-Path $filePath) {
        Copy-Item $filePath -Destination $tempPath -Force
    } else {
        Write-Warning "File Missing from Product Release constraints: $filePath"
    }
}

Write-Host "Compressing to Production Distributable $zipPath..."
Compress-Archive -Path "$tempPath\*" -DestinationPath $zipPath -Force

Write-Host "Cleaning up staging artifacts..."
Remove-Item $tempPath -Force -Recurse

Write-Host "Build Complete! Ready for Chrome Web Store upload."
