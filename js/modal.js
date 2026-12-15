export function setupModal()
{
    const modal = document.getElementById('modal');
    const title = document.getElementById('m-title');
    const desc = document.getElementById('m-desc');

    function open(card)
    {
        title.textContent = card.dataset.title;
        desc.textContent = card.dataset.desc;
        modal.classList.remove('hidden');
    }

    function close()
    {
        modal.classList.add('hidden');
    }

    document.querySelectorAll('.card').forEach(card =>
    {
        card.addEventListener('click', e =>
        {
            if (!e.target.closest('a')) open(card);
        });
        card.addEventListener('keydown', e =>
        {
            if (e.target === card && e.key === 'Enter') open(card);
        });
    });
    document.getElementById('m-close').addEventListener('click', close);
    modal.addEventListener('click', e => { if (e.target === modal) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}
