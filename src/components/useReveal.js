import { useEffect } from 'react';

export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.card, .project, .facts li, .pubs li, .timeline li, .field, .skill');
    if (!('IntersectionObserver' in window)) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); obs.unobserve(e.target); } });
    }, { threshold: 0.1 });
    els.forEach((el) => { el.classList.add('reveal'); obs.observe(el); });
    return () => obs.disconnect();
  }, []);
}
