export function setupTheme()
{
    let theme = 'dark';
    try { theme = localStorage.getItem('theme') || theme; } catch { }
    document.documentElement.dataset.theme = theme;

    document.getElementById('theme-btn').addEventListener('click', () =>
    {
        theme = theme === 'dark' ? 'light' : 'dark';
        document.documentElement.dataset.theme = theme;
        try { localStorage.setItem('theme', theme); } catch { }
    });
}
