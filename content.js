(() => {
    let isEnabled = true;

    // Cache the toggle state locally instantly matching memory
    chrome.storage.local.get({ isEnabled: true }, (data) => {
        isEnabled = data.isEnabled;
        checkErrorAndReload();
    });
    
    // Listen for toggle switch from the dashboard popup
    chrome.storage.onChanged.addListener((changes) => {
        if (changes.isEnabled !== undefined) {
            isEnabled = changes.isEnabled.newValue;
        }
    });

    function checkErrorAndReload() {
        if (!isEnabled) return;
        
        const url = new URL(location.href);
        const videoId = url.searchParams.get("v");
        if (!videoId) return;

        const now = Date.now();
        const memKey = `yt_rl_${videoId}`;
        // Read directly from isolated tabular transient RAM. Literally 0 CPU cost.
        const lastReload = parseInt(sessionStorage.getItem(memKey) || "0");

        // 5-minute memory-isolated cooldown to protect against hard infinite loops natively
        if (now - lastReload < 300000) return; 

        // O(1) synchronous DOM lookup. Absolutely zero layout frame jitter.
        const errorSelectors = [
            '.ytp-error', 
            '.ytp-error-content', 
            '#error-screen', 
            '.yt-player-error-message-renderer',
            'ytd-upsell-dialog-renderer' 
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
            // Write strictly to ephemeral tab memory, zero local hardware disk footprint
            sessionStorage.setItem(memKey, now.toString());
            location.reload();
        }
    }

    // High performance listener tied natively to monitor execution refresh rates (16ms)
    let checkQueued = false;
    new MutationObserver(() => {
        if (!checkQueued) {
            checkQueued = true;
            requestAnimationFrame(() => {
                checkErrorAndReload();
                checkQueued = false;
            });
        }
    }).observe(document.body, { childList: true, subtree: true });
})();
