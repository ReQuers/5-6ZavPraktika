export function validateEmail(value)
{
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
        ? ''
        : 'Введіть коректну електронну адресу.';
}

export function validateMessage(value)
{
    return value.trim().length >= 10
        ? ''
        : 'Повідомлення має містити щонайменше 10 символів.';
}
