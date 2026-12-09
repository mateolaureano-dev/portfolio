// Reveal on scroll (una vez) + pausa de decorativos fuera de pantalla. Sin librerias.
const d = document;
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const els = [...d.querySelectorAll<HTMLElement>('[data-reveal]')];
  const live = [...d.querySelectorAll<HTMLElement>('main > section, .marquee')];
  const show = (e: Element, instant = false) => e.classList.add('in', ...(instant ? ['ns'] : []));
  const all = () => { els.forEach((e) => show(e, true)); live.forEach((e) => e.classList.add('is-live')); };
  try {
    let fired = false;
    const io = new IntersectionObserver(
      (es) => {
        fired = true;
        for (const e of es) {
          const above = e.boundingClientRect.top < 0;
          if (e.isIntersecting || above) { show(e.target, !e.isIntersecting); io.unobserve(e.target); }
        }
      },
      { rootMargin: '0px 0px -4% 0px' },
    );
    els.forEach((e) => io.observe(e));
    // Un scroll muy rapido puede saltar un elemento sin disparar el observer: barrido de los que quedaron arriba.
    let raf = 0;
    addEventListener('scroll', () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        els.forEach((e) => { if (!e.classList.contains('in') && e.getBoundingClientRect().bottom < 0) { show(e, true); io.unobserve(e); } });
      });
    }, { passive: true });
    const lo = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('is-live', e.isIntersecting)));
    live.forEach((e) => lo.observe(e));
    setTimeout(() => { if (!fired) all(); }, 1500);
  } catch { all(); }
}
