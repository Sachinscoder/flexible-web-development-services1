import { useEffect, useRef, useState } from 'react';
import { services, stats } from '../data';

function Count({ to }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = t => { const k = Math.min(1, (t - t0) / 1600); setN(Math.round(to * (1 - (1 - k) ** 3))); if (k < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{n}</span>;
}

export default function Stats() {
  const items = [[stats.projects, '+', 'Web and app projects'], [services.length, '', 'IT services we offer'], [5, '', 'Ways to reach us']];
  return <section className="wrap block stats">{items.map(([n, s, l]) => <div className="stat" key={l}><b><Count to={n} />{s}</b><span>{l}</span></div>)}</section>;
}
