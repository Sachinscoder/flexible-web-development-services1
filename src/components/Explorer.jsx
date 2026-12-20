import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { services } from '../data';

export default function Explorer() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => setI(k => (k + 1) % services.length), 6000);
    return () => clearTimeout(t);
  }, [i, auto]);
  const s = services[i];
  const Icon = s.icon;
  return (
    <section className="wrap block">
      <h2>What We Build For You</h2>
      <div className="xp">
        <div className="xp-tabs" role="tablist" aria-label="Services">
          {services.map(({ slug, title, icon: Ic }, n) => (
            <button key={slug} role="tab" aria-selected={n === i} className={n === i ? 'on' : ''} onClick={() => { setI(n); setAuto(false); }}><Ic size={18} />{title}</button>
          ))}
        </div>
        <div className="card xp-panel swap" key={i} role="tabpanel">
          <span className="icon"><Icon /></span>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
          <ul className="checks one">{s.points.map(p => <li key={p}><Check size={16} />{p}</li>)}</ul>
          <div className="row-btns"><Link to={`/services/${s.slug}`} className="btn">Learn More</Link><Link to="/quote" state={{ service: s.title }} className="btn ghost">Get a Quote</Link></div>
          {auto && <span className="pbar" style={{ animationDuration: '6s' }} />}
        </div>
      </div>
    </section>
  );
}
