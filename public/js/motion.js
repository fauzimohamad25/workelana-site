// Scroll reveal. Only runs when motion is allowed; elements already on screen are left alone.
if (matchMedia('(prefers-reduced-motion: no-preference)').matches && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -8% 0px' });
  const order = new Map();
  for (const el of document.querySelectorAll('main .head, .ticket, .cards > *, .steps > li, .rules > li, .faq details, .promo, .gallery img, .share h2, .share p, .share .btn, .horizon')) {
    if (el.getBoundingClientRect().top < innerHeight) continue;
    const i = order.get(el.parentElement) ?? 0;
    order.set(el.parentElement, i + 1);
    el.style.setProperty('--d', `${Math.min(i, 5) * 0.08}s`);
    el.classList.add('rv');
    // hand transitions back to the hover styles once revealed
    const done = (e) => { if (e.target !== el || !el.classList.contains('in')) return; el.removeEventListener('transitionend', done); el.classList.remove('rv', 'in'); el.style.removeProperty('--d'); };
    el.addEventListener('transitionend', done);
    io.observe(el);
  }
}
