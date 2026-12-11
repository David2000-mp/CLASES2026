// Sin JS o con "reducir movimiento" todo se ve igual, solo sin animar.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach((e, i) => {
    e.target.style.transitionDelay = i * 90 + 'ms';
    e.target.classList.add('visto');
    io.unobserve(e.target);
    e.target.addEventListener('transitionend', () => {
      e.target.classList.remove('aparece', 'visto');
      e.target.style.transitionDelay = '';
    }, { once: true });
  }), { rootMargin: '0px 0px -40px' });
  document.querySelectorAll('.nota, .foto:not(.principal), .seccion, article > h2, article > p, article > ul')
    .forEach(el => { el.classList.add('aparece'); io.observe(el); });
}
const barra = document.querySelector('.progreso');
const mide = () => barra.style.transform = `scaleX(${scrollY / Math.max(1, document.body.scrollHeight - innerHeight)})`;
addEventListener('scroll', mide, { passive: true });
mide();
