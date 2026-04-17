document.addEventListener('DOMContentLoaded', async () => {
    const toggleSwitch = document.getElementById('toggle-switch');
    const statusText = document.getElementById('status-text');

    const data = await chrome.storage.local.get({ isEnabled: true });

    toggleSwitch.checked = data.isEnabled;
    statusText.innerText = data.isEnabled ? 'Active' : 'Disabled';
    statusText.style.color = data.isEnabled ? '#ffffff' : '#a0a0a5';

    toggleSwitch.addEventListener('change', async (e) => {
        const enabled = e.target.checked;
        statusText.innerText = enabled ? 'Active' : 'Disabled';
        statusText.style.color = enabled ? '#ffffff' : '#a0a0a5';
        await chrome.storage.local.set({ isEnabled: enabled });
    });
});
