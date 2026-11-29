// Homepage behaviour. Everything works without this file: the filter stays hidden, numbers and chat show as-is.
const motionOK = matchMedia('(prefers-reduced-motion: no-preference)').matches;

// Filter for the referral tickets
const group = document.querySelector('[data-filter]');
const count = document.querySelector('[data-count]');
const tickets = [...document.querySelectorAll('[data-track-item]')];
if (group && tickets.length) {
  group.hidden = false;
  group.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-track]');
    if (!btn) return;
    const track = btn.dataset.track;
    for (const b of group.querySelectorAll('button')) b.setAttribute('aria-pressed', String(b === btn));
    let shown = 0;
    for (const t of tickets) {
      t.hidden = track !== 'all' && t.dataset.trackItem !== track;
      if (!t.hidden) shown++;
    }
    if (count) count.textContent = track === 'all' ? '' : `${shown} loker ${btn.textContent.toLowerCase()}`;
  });
}

if (motionOK) {
  // Hero numbers count up from zero
  for (const el of document.querySelectorAll('[data-count-to]')) {
    const to = Number(el.dataset.countTo);
    if (!to) continue;
    const start = performance.now() + 600;
    const tick = (now) => {
      const p = Math.min(1, Math.max(0, (now - start) / 1200));
      el.textContent = String(Math.round(to * (1 - (1 - p) ** 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    el.textContent = '0';
    requestAnimationFrame(tick);
  }

  // Invite block: hide the chat and perks until on screen, then play them in
  const invite = document.querySelector('[data-invite]');
  if (invite && 'IntersectionObserver' in window && invite.getBoundingClientRect().top > innerHeight) {
    invite.classList.add('is-armed');
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      invite.classList.replace('is-armed', 'is-live');
      io.disconnect();
    }, { threshold: 0.35 });
    io.observe(invite);
  }

  // Hero deck tilts toward the pointer (fine pointers only)
  const stage = document.querySelector('[data-tilt]');
  const deck = stage?.querySelector('.w-deck');
  if (stage && deck && matchMedia('(pointer: fine)').matches) {
    stage.addEventListener('pointermove', (e) => {
      const r = stage.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      deck.style.setProperty('--ry', `${(x * 14).toFixed(2)}deg`);
      deck.style.setProperty('--rx', `${(-y * 10).toFixed(2)}deg`);
    });
    stage.addEventListener('pointerleave', () => {
      deck.style.removeProperty('--ry');
      deck.style.removeProperty('--rx');
    });
  }
}
