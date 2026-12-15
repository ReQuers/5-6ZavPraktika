export function setupMenu()
{
    const nav = document.getElementById('nav');
    document.getElementById('burger').addEventListener('click', () => nav.classList.toggle('open'));
    nav.addEventListener('click', () => nav.classList.remove('open'));
}
