import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { services } from '../data';
import { sendInquiry, staticText } from '../lib/send';
import { Seo, PageHero } from '../components/UI';

const sizes = [['Small', 'A few pages or a simple tool'], ['Medium', 'A full website or business application'], ['Large', 'A complex system with many features'], ['Not sure', 'Help me decide']];
const times = [['As soon as possible', 'I need it quickly'], ['Within 1-3 months', 'A planned project'], ['Flexible', 'Just exploring options']];
const names = ['Services', 'Project size', 'Timeline', 'Your details'];

const Opt = ({ on, onClick, children }) => <button type="button" className={`pickb ${on ? 'on' : ''}`} aria-pressed={on} onClick={onClick}>{children}</button>;

export default function Quote() {
  const pre = useLocation().state?.service;
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState(pre ? [pre] : []);
  const [size, setSize] = useState('');
  const [time, setTime] = useState('');
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(null);
  const toggle = t => setPicked(p => (p.includes(t) ? p.filter(x => x !== t) : [...p, t]));
  const can = [picked.length > 0, !!size, !!time, true][step];

  const submit = async e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    const f = {};
    if (d.name.trim().length < 2) f.name = 'Please enter your full name.';
    if (!/^\S+@\S+\.\S+$/.test(d.email.trim())) f.email = 'Enter a valid email address.';
    if (!/^[+\d][\d\s()-]{6,19}$/.test(d.phone.trim())) f.phone = 'Enter a valid phone number.';
    setErrors(f); setStatus(null);
    if (Object.keys(f).length) return;
    const message = ['Services: ' + picked.join(', '), 'Project size: ' + size, 'Timeline: ' + time, 'Notes: ' + (d.notes.trim() || 'None')].join('\n');
    setBusy(true);
    try {
      const r = await sendInquiry({ channel: 'quote', name: d.name, email: d.email, phone: d.phone, subject: `Quote request: ${picked.join(', ')}`.slice(0, 150), message });
      setDone({ name: d.name.trim(), via: r.static ? r.via : null });
    } catch (err) {
      if (err.errors) setErrors(err.errors); else setStatus(err.message);
    }
    setBusy(false);
  };

  return (<>
    <Seo title="Get a Quote" desc="Tell us what you need in four quick steps and request a quote." />
    <PageHero title="Get a Quote" text="Answer four quick questions and we will get back to you with the right solution." />
    <section className="wrap block"><div className="card quote-card">
      {done ? (
        <div className="center done"><CheckCircle2 size={56} /><h2>Thank you, {done.name}!</h2><p>{done.via ? staticText(done.via) : 'Your quote request has been received. We will contact you soon.'}</p>
          <div className="hero-btns" style={{ justifyContent: 'center' }}><Link to="/" className="btn">Back to Home</Link><Link to="/services" className="btn ghost dark">View Services</Link></div></div>
      ) : (<>
        <ol className="steps" aria-label="Progress">{names.map((n, k) => <li key={n} className={k <= step ? 'on' : ''} />)}</ol>
        <p className="stepname">Step {step + 1} of 4 · <strong>{names[step]}</strong></p>
        {step === 0 && <><h3>What do you need?</h3><p>Choose one or more.</p><div className="picks">{services.map(({ slug, title, icon: Ic }) => <Opt key={slug} on={picked.includes(title)} onClick={() => toggle(title)}><Ic size={20} />{title}</Opt>)}</div></>}
        {step === 1 && <><h3>How big is the project?</h3><div className="picks">{sizes.map(([t, d]) => <Opt key={t} on={size === t} onClick={() => setSize(t)}><span>{t}<small>{d}</small></span></Opt>)}</div></>}
        {step === 2 && <><h3>When do you need it?</h3><div className="picks">{times.map(([t, d]) => <Opt key={t} on={time === t} onClick={() => setTime(t)}><span>{t}<small>{d}</small></span></Opt>)}</div></>}
        {step === 3 && <form onSubmit={submit} noValidate>
          <h3>Your details</h3>
          <p className="sum"><strong>{picked.join(', ')}</strong> · {size} · {time}</p>
          {[['name', 'Full Name', 'text'], ['email', 'Email Address', 'email'], ['phone', 'Phone Number', 'tel']].map(([k, l, t]) => <label key={k}>{l}<input name={k} type={t} aria-invalid={!!errors[k]} maxLength="150" />{errors[k] && <span className="err" role="alert">{errors[k]}</span>}</label>)}
          <label>Anything else we should know? (optional)<textarea name="notes" rows="3" maxLength="1500" /></label>
          <button className="btn" disabled={busy}>{busy && <span className="spinner" />}{busy ? 'Sending…' : 'Send quote request'}</button>
          {status && <div className="alert error" role="alert">{status}</div>}
          <small className="note">Your details are used only to reply to your request. <Link to="/privacy">Privacy Policy</Link></small>
        </form>}
        <div className="qnav">
          {step > 0 ? <button type="button" className="btn ghost dark" onClick={() => setStep(step - 1)}><ArrowLeft size={16} style={{ verticalAlign: '-3px' }} /> Back</button> : <span />}
          {step < 3 && <button type="button" className="btn" disabled={!can} onClick={() => setStep(step + 1)}>Next <ArrowRight size={16} style={{ verticalAlign: '-3px' }} /></button>}
        </div>
      </>)}
    </div></section>
  </>);
}
