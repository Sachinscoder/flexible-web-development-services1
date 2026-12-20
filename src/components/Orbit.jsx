import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, PenTool, Code2, ShieldCheck, Rocket, LifeBuoy, Pause, Play, ChevronLeft, ChevronRight } from 'lucide-react';
import { services } from '../data';
import logo from '../assets/logo.png';

const steps = [
  ['Discuss', MessageSquare, 'We listen to your business need, goals and budget, and answer your questions.'],
  ['Design', PenTool, 'We plan the pages and screens and share a clear layout for your approval.'],
  ['Develop', Code2, 'We build the website or application with clean, maintainable code.'],
  ['Test', ShieldCheck, 'We check every page, form and button on desktop, tablet and mobile.'],
  ['Launch', Rocket, 'We publish the solution and help you get it running smoothly.'],
  ['Support', LifeBuoy, 'We stay available for fixes, updates and improvements after launch.'],
];
const N = steps.length;

export default function Orbit() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const tilt = useRef(null);
  const [name, Icon, text] = steps[i];

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI(k => (k + 1) % N), 4000);
    return () => clearTimeout(t);
  }, [i, paused]);

  const move = e => {
    if (e.pointerType !== 'mouse' || !tilt.current) return;
    const r = tilt.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    tilt.current.style.transform = `perspective(900px) rotateX(${-y * 9}deg) rotateY(${x * 9}deg)`;
  };
  const leave = () => { if (tilt.current) tilt.current.style.transform = ''; };

  return (
    <section className="wrap block process" id="how" onKeyDown={e => { if (e.key === 'ArrowRight') setI(k => (k + 1) % N); if (e.key === 'ArrowLeft') setI(k => (k + N - 1) % N); }}>
      <h2>How We Build Your Solution</h2>
      <p>Six stages inside the circle, our services on the outer circle. Tap a stage, use the arrows, or let it play.</p>
      <div className="tilt" ref={tilt} onPointerMove={move} onPointerLeave={leave}>
        <div className={`sx ${paused ? 'paused' : ''}`}>
          <i className="track t3" /><i className="track t2" /><i className="track t1" />
          <div className="sx-outer">
            {services.map(({ slug, title, icon: Ic }, n) => (
              <div className="sx-pos" style={{ '--a': `${(n * 360) / services.length}deg`, '--R': '43cqw' }} key={slug}>
                <Link to={`/services/${slug}`} className="sx-chip" aria-label={title}><Ic /><small>{title}</small></Link>
              </div>
            ))}
          </div>
          <div className="sx-ring">
            {steps.map(([n, Ic], k) => (
              <div className="sx-pos" style={{ '--a': `${k * 60}deg`, '--R': '25cqw' }} key={n}>
                <button className={`sx-btn ${k === i ? 'on' : ''}`} onClick={() => setI(k)} aria-label={n}><Ic /><small>{n}</small></button>
              </div>
            ))}
          </div>
          <button className="sx-core" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play motion' : 'Pause motion'}><img src={logo} alt="Flexible Web Development Services logo" /></button>
        </div>
      </div>
      <div className="ctrls">
        <button onClick={() => setI((i + N - 1) % N)} aria-label="Previous stage"><ChevronLeft size={18} /></button>
        <div className="dots">{steps.map(([n], k) => <button key={n} className={k === i ? 'on' : ''} onClick={() => setI(k)} aria-label={`Stage ${k + 1}: ${n}`} />)}</div>
        <button onClick={() => setI((i + 1) % N)} aria-label="Next stage"><ChevronRight size={18} /></button>
        <button className="pause" onClick={() => setPaused(!paused)}>{paused ? <Play size={16} /> : <Pause size={16} />}{paused ? 'Play' : 'Pause'}</button>
      </div>
      <div className="card detail swap" key={i} aria-live="polite">
        <Icon /><h3>{i + 1}. {name}</h3><p>{text}</p>
        {!paused && <span className="pbar" />}
      </div>
    </section>
  );
}
