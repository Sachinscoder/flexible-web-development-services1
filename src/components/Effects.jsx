import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function Effects() {
  const { pathname } = useLocation();
  useEffect(() => {
    const io = new IntersectionObserver(entries => {
      entries.filter(e => e.isIntersecting).forEach((e, i) => {
        e.target.style.animationDelay = `${Math.min(i * 150, 1200)}ms`;
        e.target.classList.add('in');
        io.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('main :is(h1:not(.hero h1),.hero.page h1,h2,h3,p:not([role=status]),li,summary,.icon,.more,label,.shot,.card)').forEach(el => { el.classList.add('rv'); io.observe(el); });
    return () => io.disconnect();
  }, [pathname]);
  useEffect(() => {
    const move = e => {
      const el = e.target.closest?.('.card,.hero');
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--x', `${e.clientX - r.left}px`);
      el.style.setProperty('--y', `${e.clientY - r.top}px`);
    };
    const scroll = () => {
      const d = document.documentElement;
      d.style.setProperty('--p', window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight));
      d.toggleAttribute('data-scrolled', window.scrollY > 40);
    };
    scroll();
    const fx = e => {
      if (e.pointerType !== 'mouse') return;
      const b = e.target.closest?.('.btn:not(:disabled)');
      if (b) { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.18}px ${(e.clientY - r.top - r.height / 2) * 0.28}px`; }
      const c = e.target.closest?.('.grid .card');
      if (c) { const r = c.getBoundingClientRect(); c.style.setProperty('--rx', `${-((e.clientY - r.top) / r.height - 0.5) * 8}deg`); c.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 8}deg`); }
    };
    const out = e => { const b = e.target.closest?.('.btn'); if (b) b.style.translate = ''; const c = e.target.closest?.('.grid .card'); if (c) { c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); } };
    window.addEventListener('pointermove', fx);
    window.addEventListener('pointerout', out);
    window.addEventListener('pointermove', move);
    window.addEventListener('scroll', scroll, { passive: true });
    return () => { window.removeEventListener('pointermove', fx); window.removeEventListener('pointerout', out); window.removeEventListener('pointermove', move); window.removeEventListener('scroll', scroll); };
  }, []);
  return <div className="progress" aria-hidden="true" />;
}
