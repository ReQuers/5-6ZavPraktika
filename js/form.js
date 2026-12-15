export function setupForm()
{
    const form = document.getElementById('form');
    const ok = document.getElementById('ok');
    form.addEventListener('input', () => { ok.textContent = ''; });

    form.addEventListener('submit', e =>
    {
        e.preventDefault();
        try
        {
            const messages = JSON.parse(localStorage.getItem('messages') || '[]');
            messages.push({
                email: document.getElementById('email').value.trim(),
                msg: document.getElementById('msg').value.trim(),
                date: new Date().toISOString()
            });
            localStorage.setItem('messages', JSON.stringify(messages));
            ok.textContent = 'Дякуємо! Повідомлення надіслано.';
            form.reset();
        }
        catch
        {
            ok.textContent = 'Не вдалося зберегти повідомлення';
        }
    });
}
