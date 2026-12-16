import { validateEmail, validateMessage } from './validate.js';

export function setupForm()
{
    const form = document.getElementById('form');
    const ok = document.getElementById('ok');
    const email = document.getElementById('email');
    const message = document.getElementById('msg');
    const emailError = document.getElementById('email-err');
    const messageError = document.getElementById('msg-err');

    email.addEventListener('input', () =>
    {
        ok.textContent = '';
        emailError.textContent = '';
        email.removeAttribute('aria-invalid');
    });

    message.addEventListener('input', () =>
    {
        ok.textContent = '';
        messageError.textContent = '';
        message.removeAttribute('aria-invalid');
    });

    form.addEventListener('submit', e =>
    {
        e.preventDefault();
        const emailValidationError = validateEmail(email.value);
        const messageValidationError = validateMessage(message.value);

        emailError.textContent = emailValidationError;
        messageError.textContent = messageValidationError;
        if (emailValidationError)
        {
            email.setAttribute('aria-invalid', 'true');
        }
        else
        {
            email.removeAttribute('aria-invalid');
        }
        if (messageValidationError)
        {
            message.setAttribute('aria-invalid', 'true');
        }
        else
        {
            message.removeAttribute('aria-invalid');
        }
        if (emailValidationError || messageValidationError)
        {
            (emailValidationError ? email : message).focus();
            return;
        }

        try
        {
            const messages = JSON.parse(localStorage.getItem('messages') || '[]');
            messages.push({
                email: email.value.trim(),
                msg: message.value.trim(),
                date: new Date().toISOString()
            });
            localStorage.setItem('messages', JSON.stringify(messages));
            ok.textContent = 'Дякуємо! Повідомлення надіслано.';
            form.reset();
            emailError.textContent = '';
            messageError.textContent = '';
            email.removeAttribute('aria-invalid');
            message.removeAttribute('aria-invalid');
        }
        catch
        {
            ok.textContent = 'Не вдалося зберегти повідомлення';
        }
    });
}
