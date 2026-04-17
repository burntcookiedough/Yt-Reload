(() => {
    let isEnabled = true;

    // Directly request without fallback object to catch raw corrupted/undefined database mappings
    chrome.storage.local.get("isEnabled", (data) => {
        if (data.isEnabled === undefined) {
            // First-time installation: force hydration into Chrome database explicitly
            chrome.storage.local.set({ isEnabled: true });
            isEnabled = true;
        } else {
            isEnabled = !!data.isEnabled;
        }
        checkErrorAndReload();
    });

    // Listen for toggle switch from the dashboard popup
    chrome.storage.onChanged.addListener((changes) => {
        if (changes.isEnabled !== undefined) {
            isEnabled = changes.isEnabled.newValue;
            // If user manually toggles ON, flush only our cooldown keys (not YouTube's own session data)
            if (isEnabled) {
                flushCooldownKeys();
                checkErrorAndReload();
            }
        }
    });

    // Surgically remove only our prefixed keys, leaving YouTube's own sessionStorage intact
    function flushCooldownKeys() {
        const keysToRemove = [];
        for (let i = 0; i < sessionStorage.length; i++) {
            const key = sessionStorage.key(i);
            if (key && key.startsWith("yt_rl_")) {
                keysToRemove.push(key);
            }
        }
        for (const key of keysToRemove) {
            sessionStorage.removeItem(key);
        }
    }

    function checkErrorAndReload() {
        if (!isEnabled) return;

        const videoId = new URL(location.href).searchParams.get("v");
        if (!videoId) return;

        const now = Date.now();
        const memKey = `yt_rl_${videoId}`;
        const lastReload = parseInt(sessionStorage.getItem(memKey) || "0", 10);

        // 5-minute memory-isolated cooldown to protect against hard infinite loops
        if (now - lastReload < 300000) return;

        const errorSelectors = [
            ".ytp-error",
            ".ytp-error-content",
            "#error-screen",
            ".yt-player-error-message-renderer",
            "ytd-upsell-dialog-renderer"
        ];

        let hasError = false;
        for (const selector of errorSelectors) {
            const el = document.querySelector(selector);
            if (el && el.offsetParent !== null && (el.textContent || "").trim().length > 0) {
                hasError = true;
                break;
            }
        }

        if (hasError) {
            sessionStorage.setItem(memKey, now.toString());
            location.reload();
        }
    }

    // High-performance listener coalesced to the native display refresh rate (~16ms)
    let checkQueued = false;
    new MutationObserver(() => {
        if (!checkQueued) {
            checkQueued = true;
            requestAnimationFrame(() => {
                try {
                    checkErrorAndReload();
                } finally {
                    checkQueued = false;
                }
            });
        }
    }).observe(document.body, { childList: true, subtree: true });
})();
