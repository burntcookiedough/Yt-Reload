document.addEventListener('DOMContentLoaded', async () => {
    const toggleSwitch = document.getElementById('toggle-switch');
    const statusText = document.getElementById('status-text');

    // Force strict boolean checks to bypass Chrome undefined storage responses on installation
    chrome.storage.local.get("isEnabled", (data) => {
        const isEnabled = data.isEnabled === undefined ? true : !!data.isEnabled;
        
        toggleSwitch.checked = isEnabled;
        statusText.innerText = isEnabled ? 'Active' : 'Disabled';
        statusText.style.color = isEnabled ? '#ffffff' : '#a0a0a5';
        
        // Push canonical state back to DB physically on First-Time Launch
        if (data.isEnabled === undefined) {
            chrome.storage.local.set({ isEnabled: true });
        }
    });

    toggleSwitch.addEventListener('change', async (e) => {
        const enabled = e.target.checked;
        statusText.innerText = enabled ? 'Active' : 'Disabled';
        statusText.style.color = enabled ? '#ffffff' : '#a0a0a5';
        await chrome.storage.local.set({ isEnabled: enabled });
    });
});
