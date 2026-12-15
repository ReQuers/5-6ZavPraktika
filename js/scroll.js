export function setupScroll()
{
    const observer = new IntersectionObserver(entries =>
    {
        for (const entry of entries)
        {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
        }
    }, { threshold: 0.15 });

    document.querySelectorAll('.fade').forEach(el => observer.observe(el));
}
