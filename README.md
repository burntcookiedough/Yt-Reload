# YouTube Auto-Reloader

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Version](https://img.shields.io/badge/version-2.3-green.svg)
![Environment](https://img.shields.io/badge/Chrome-Manifest_V3-red.svg)

An ultra-lightweight, zero-telemetry Chrome extension that automatically rescues Youtube videos when they crash into a "Video unavailable" or "This content isn't available" error screen. 

Instead of waiting for you to manually refresh the page when YouTube's player fails, this extension utilizes a hyper-optimized DOM tracker synced to your frame rate to instantaneously detect error elements and auto-reload the video before you even notice it failed.

## Features
- **Framesync Instantiation**: Reacts natively within ~16ms of an error appearing without any CPU bloat.
- **Strict Privacy**: 0% external telemetry. Everything operates 100% locally inside your browser's isolated namespace.
- **Micro-Memory Loop Protections**: Enforces a silent RAM isolated native `sessionStorage` cooldown to prevent infinite loop reloading, completely bypassing Chrome's disk-intensive caching ecosystem protocols.
- **Aesthetic UI**: Control your script's execution parameters directly from a beautiful dark-mode interface toggle widget without being overwhelmed by metrics.

## Installation (Developer Mode)

1. Clone or download this repository.
2. Open Google Chrome and navigate to chrome://extensions/
3. Toggle on **Developer mode** in the top right corner.
4. Click **Load unpacked** and select this directory.
5. Watch YouTube without fear of playback interruptions.

## Building for Production

If you wish to package this extension into a strictly whitelisted .zip binary for distribution on the Chrome store:

```ps1
# On Windows PowerShell
.\build.ps1
```
This will output `youtube-reloader-production.zip` cleanly, ignoring hidden source control files.

## Privacy Policy
You can review the extremely strict data governance terms directly in the PRIVACY_POLICY.md file.

## License
This project is licensed under the MIT License - see the LICENSE file for details.
