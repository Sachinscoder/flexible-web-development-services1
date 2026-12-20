import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Pause, Play, Repeat, RotateCw } from 'lucide-react';
import logo from '../assets/logo.png';
import { ChipArt } from './Art';
import { services, company } from '../data';

export function Seo({ title, desc, noindex }) {
  useEffect(() => {
    document.title = `${title} | ${company.name}`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', desc);
    let link = document.querySelector('link[rel=canonical]');
    if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link); }
    link.href = window.location.origin + window.location.pathname;
    let robots = document.querySelector('meta[name=robots]');
    if (noindex || import.meta.env.MODE === 'static') {
      if (!robots) { robots = document.createElement('meta'); robots.name = 'robots'; document.head.appendChild(robots); }
      robots.content = 'noindex, nofollow';
    } else robots?.remove();
  }, [title, desc, noindex]);
  return null;
}

export const PageHero = ({ title, text }) => (
  <section className="hero page"><div className="wrap"><h1>{title}</h1><p>{text}</p></div></section>
);

export const ServiceGrid = ({ items = services }) => (
  <div className="grid">
    {items.map(({ slug, title, icon: Icon, text }) => (
      <article className="card" key={slug}>
        <span className="icon"><Icon /></span><h3>{title}</h3><p>{text}</p>
        <Link to={`/services/${slug}`} className="more" aria-label={`Learn more about ${title}`}>Learn More <ArrowRight size={16} /></Link>
      </article>
    ))}
  </div>
);

export const Cta = () => (
  <section className="cta"><div className="wrap"><h2>Have a project or tender requirement?</h2><p>Share your scope and we will discuss the right solution.</p><Link to="/quote" className="btn">Get a Quote</Link></div></section>
);

const pick = slugs => slugs.map(slug => services.find(x => x.slug === slug));
const waItem = { slug: 'whatsapp', title: 'WhatsApp', text: `Chat with us on WhatsApp at ${company.phones[0]}, the same number we use for calls.`, wa: true };
const six = [...pick(['website-development', 'ecommerce-website', 'seo-services', 'mobile-app-development', 'erp-development', 'ai-tools', 'crm-development', 'custom-software']), waItem];
const STEP = 360 / six.length;
const sparks = [[8, 30], [92, 22], [14, 80], [86, 84], [50, 3], [48, 96], [96, 55], [3, 52]];

const speeds = [['Slow', 0.5], ['Normal', 1], ['Fast', 2]];
const wrap = d => ((d % 360) + 540) % 360 - 180;

export function HeroArt() {
  const [burst, setBurst] = useState(0);
  const [sel, setSel] = useState(0);
  const [paused, setPaused] = useState(false);
  const [spd, setSpd] = useState(1);
  const [rev, setRev] = useState(false);
  const [tour, setTour] = useState(true);
  const hold = tour || sel !== null;
  const box = useRef(null);
  const spin = useRef(null);
  const st = useRef({ a: 0, v: 0, target: null, hover: false, drag: false, moved: 0, pa: 0, pt: 0, last: 0, cap: false });
  const cfg = useRef({});
  cfg.current = { hold, paused, spd, rev };

  const snapTo = n => { const s = st.current; s.target = s.a - wrap(s.a + n * STEP); };

  useEffect(() => {
    const move = e => {
      if (e.pointerType !== 'mouse') return;
      const r = document.documentElement.style;
      r.setProperty('--mx', (e.clientX / window.innerWidth - 0.5).toFixed(3));
      r.setProperty('--my', (e.clientY / window.innerHeight - 0.5).toFixed(3));
    };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, []);
  useEffect(() => {
    let raf;
    const tick = t => {
      const s = st.current, c = cfg.current;
      const dt = Math.min(0.12, (t - (s.last || t)) / 1000); s.last = t;
      if (s.target !== null) {
        const d = s.target - s.a;
        s.a += d * Math.min(1, dt * 5); s.v = 0;
        if (Math.abs(d) < 0.05) { s.a = s.target; s.target = null; }
      } else if (!s.drag) {
        const base = c.hold || c.paused || s.hover ? 0 : (360 / 42) * c.spd * (c.rev ? -1 : 1);
        s.v += (base - s.v) * Math.min(1, dt * 2); s.a += s.v * dt;
      }
      spin.current?.style.setProperty('--rot', `${s.a}deg`);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  useEffect(() => { if (sel !== null) snapTo(sel); }, [sel]);
  useEffect(() => {
    if (!tour) return;
    const t = setInterval(() => setSel(s => ((s ?? -1) + 1) % six.length), 3600);
    return () => clearInterval(t);
  }, [tour]);

  const pickOne = n => { if (st.current.moved > 4) return; setSel(n); setTour(false); snapTo(n); };
  const step = d => { const n = (((sel ?? -1) + d) % six.length + six.length) % six.length; setSel(n); setTour(false); snapTo(n); };
  const free = () => { setSel(null); setTour(false); setBurst(b => b + 1); };
  const key = e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); };

  const ang = e => { const r = box.current.getBoundingClientRect(); return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)); };
  const down = e => { if (e.button > 0) return; const s = st.current; s.drag = true; s.moved = 0; s.cap = false; s.target = null; s.pa = ang(e); s.pt = performance.now(); };
  const move = e => {
    const s = st.current; if (!s.drag) return;
    const a2 = ang(e); let d = (a2 - s.pa) * 180 / Math.PI; if (d > 180) d -= 360; if (d < -180) d += 360;
    s.pa = a2; s.a += d; s.moved += Math.abs(d);
    const now = performance.now(); s.v = Math.max(-400, Math.min(400, d / (Math.max(1, now - s.pt) / 1000))); s.pt = now;
    if (s.moved > 4 && !s.cap) { s.cap = true; box.current.setPointerCapture?.(e.pointerId); }
  };
  const up = () => {
    const s = st.current; if (!s.drag) return; s.drag = false;
    if (s.moved > 4 && cfg.current.hold) {
      let n = 0, best = 999;
      six.forEach((_, i) => { const d = Math.abs(wrap(s.a + i * STEP)); if (d < best) { best = d; n = i; } });
      setSel(n); setTour(false); snapTo(n);
    }
  };

  return (
    <div className="lo-wrap" onKeyDown={key}>
      <div className="lo" ref={box} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        <i className="lo-halo" aria-hidden="true" />
        <div className="lo-orb">
          <i className="lo-ring a" /><i className="lo-ring b" /><i className="lo-arc a" /><i className="lo-arc b" />
          <i className="rip" /><i className="rip r2" /><i className="rip r3" />
          {hold && sel !== null && <i className="lo-mark" aria-hidden="true" />}
          <div className="lo-spin" ref={spin}>
            {six.map(({ slug, title }, n) => (
              <div className="lo-pos" style={{ '--a': `${n * STEP}deg`, '--R': '38cqw' }} key={slug}>
                <button className={`lo-chip ${sel === n ? 'on' : ''}`} onClick={() => pickOne(n)} aria-label={title} aria-pressed={sel === n}
                  onPointerEnter={e => { if (e.pointerType === 'mouse') st.current.hover = true; }} onPointerLeave={() => { st.current.hover = false; }}>
                  <span className="lo-img"><ChipArt slug={slug} /></span><small>{title}</small>
                </button>
              </div>
            ))}
          </div>
        </div>
        {burst > 0 && <i className="burst" key={burst} aria-hidden="true" />}
        <button className="lo-core" onClick={free} aria-label="Free spin"><img src={logo} alt="Flexible Web Development Services logo" /></button>
        {sparks.map(([x, y], n) => <i className="sp" key={n} aria-hidden="true" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${n * 0.4}s` }} />)}
      </div>
      <div className="lo-cap" aria-live={tour ? 'off' : 'polite'}>
        {sel === null ? <span>Spinning freely. Drag the circle or tap an icon to explore.</span> : <>
          <div className="lo-capt" key={sel}><strong>{six[sel].title}</strong><span>{six[sel].text}</span></div>
          <div className="lo-capl">{six[sel].wa ? <button onClick={() => window.dispatchEvent(new CustomEvent('open-contact', { detail: 'whatsapp' }))}>Chat on WhatsApp <ArrowRight size={14} /></button> : <><Link to={`/services/${six[sel].slug}`}>View service <ArrowRight size={14} /></Link><Link to="/quote" state={{ service: six[sel].title }}>Get a Quote <ArrowRight size={14} /></Link></>}</div>
        </>}
      </div>
      <div className="lo-ctrl" role="group" aria-label="Circle controls">
        <button onClick={() => setTour(!tour)} aria-pressed={tour}>{tour ? <Pause size={14} /> : <Play size={14} />}{tour ? 'Stop tour' : 'Tour services'}</button>
        <button onClick={free}><RotateCw size={14} />Free spin</button>
        <span className="seg">{speeds.map(([l, v]) => <button key={l} className={spd === v ? 'on' : ''} onClick={() => setSpd(v)} aria-pressed={spd === v}>{l}</button>)}</span>
        <button onClick={() => setRev(!rev)} aria-pressed={rev}><Repeat size={14} />Reverse</button>
        <button onClick={() => setPaused(!paused)} aria-pressed={paused}>{paused ? 'Resume' : 'Pause'}</button>
      </div>
    </div>
  );
}
