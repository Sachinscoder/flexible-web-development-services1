import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, MessageSquare, Mail, Linkedin, X, Copy } from 'lucide-react';
import { company as c } from '../data';
import { sendInquiry, staticText, STATIC } from '../lib/send';

const wa = `https://wa.me/91${c.phones[0]}?text=${encodeURIComponent('Hello, I would like to discuss a project.')}`;
const modes = {
  call: { title: 'Call us', fields: ['name', 'phone'], btn: 'Request a callback', channel: 'callback' },
  message: { title: 'Send us a message', fields: ['name', 'phone', 'message'], btn: 'Send message', channel: 'message' },
  whatsapp: { title: 'Chat on WhatsApp', fields: ['name', 'message'], btn: 'Open WhatsApp', channel: 'whatsapp' },
  email: { title: 'Email us', fields: ['name', 'email', 'message'], btn: 'Send email', channel: 'email' },
};
const labels = { name: 'Full Name', phone: 'Phone Number', email: 'Email Address', message: 'Message' };
const test = {
  name: v => v.trim().length >= 2 || 'Please enter your full name.',
  phone: v => /^[+\d][\d\s()-]{6,19}$/.test(v.trim()) || 'Enter a valid phone number.',
  email: v => /^\S+@\S+\.\S+$/.test(v.trim()) || 'Enter a valid email address.',
  message: v => v.trim().length >= 5 || 'Please write a short message.',
};

async function copy(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch { return false; }
}

function Panel({ mode, onClose }) {
  const m = modes[mode];
  const first = useRef(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');
  useEffect(() => {
    first.current?.focus();
    const esc = e => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [onClose]);

  const doCopy = async text => { setNote((await copy(text)) ? 'Copied!' : 'Copy is not allowed here. Please type it manually.'); setTimeout(() => setNote(''), 2500); };
  const submit = async e => {
    e.preventDefault();
    const form = e.target;
    const data = Object.fromEntries(new FormData(form));
    const found = {};
    m.fields.forEach(f => { const r = test[f](data[f] || ''); if (r !== true) found[f] = r; });
    setErrors(found); setStatus(null);
    if (Object.keys(found).length) { form.querySelector('[aria-invalid=true]')?.focus(); return; }
    if (m.channel === 'whatsapp' && !STATIC) window.open(`https://wa.me/91${c.phones[0]}?text=${encodeURIComponent(`Hello, I am ${data.name.trim()}. ${data.message.trim()}`)}`, '_blank', 'noopener');
    setBusy(true);
    try {
      const r = await sendInquiry({ ...data, channel: m.channel });
      form.reset();
      setStatus({ type: 'success', text: r.static ? staticText(r.via) : m.channel === 'whatsapp' ? 'WhatsApp should open now. If it does not, use the green button above. We also saved your message.' : m.channel === 'callback' ? 'Thank you. We have received your request and will call you back.' : 'Thank you. Your message has been received and we will reply soon.' });
    } catch (err) {
      if (err.errors) setErrors(err.errors); else setStatus({ type: 'error', text: err.message });
    }
    setBusy(false);
  };

  return (
    <div className="qp-back" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="qp" role="dialog" aria-modal="true" aria-label={m.title}>
        <button className="x" onClick={onClose} aria-label="Close"><X size={20} /></button>
        <h3>{m.title}</h3>
        <div className="direct">
          {mode === 'call' && c.phones.map(p => (
            <div className="row" key={p}><a className="btn small" href={`tel:+91${p}`}><Phone size={16} /> Call {p}</a><button type="button" className="btn small ghost dark" onClick={() => doCopy(p)} aria-label={`Copy ${p}`}><Copy size={16} /></button></div>
          ))}
          {mode === 'whatsapp' && <div className="row"><a className="btn small wabtn" href={wa} target="_blank" rel="noreferrer"><MessageCircle size={16} /> WhatsApp {c.phones[0]}</a><button type="button" className="btn small ghost dark" onClick={() => doCopy(c.phones[0])} aria-label="Copy WhatsApp number"><Copy size={16} /></button></div>}
          {mode === 'message' && <a className="btn small" href={`sms:+91${c.phones[0]}`}><MessageSquare size={16} /> Open SMS app</a>}
          {mode === 'email' && <div className="row"><a className="btn small" href={`mailto:${c.email}`}><Mail size={16} /> Open email app</a><button type="button" className="btn small ghost dark" onClick={() => doCopy(c.email)} aria-label="Copy email address"><Copy size={16} /></button></div>}
          {note && <small role="status">{note}</small>}
        </div>
        <p className="qp-or">{mode === 'call' ? 'Or leave your number and we will call you:' : mode === 'whatsapp' ? 'Or write your message here and we will open WhatsApp for you:' : 'Or send it from here:'}</p>
        <form onSubmit={submit} noValidate>
          {m.fields.map((f, i) => (
            <label key={f}>{labels[f]}
              {f === 'message'
                ? <textarea name={f} rows="3" maxLength="3000" aria-invalid={!!errors[f]} ref={i === 0 ? first : null} />
                : <input name={f} type={f === 'phone' ? 'tel' : f === 'email' ? 'email' : 'text'} maxLength="150" aria-invalid={!!errors[f]} ref={i === 0 ? first : null} autoComplete={f === 'name' ? 'name' : f} />}
              {errors[f] && <span className="err" role="alert">{errors[f]}</span>}
            </label>
          ))}
          <button className="btn" disabled={busy}>{busy && <span className="spinner" />}{busy ? 'Sending…' : m.btn}</button>
          <small className="note">Used only to reply to you. <Link to="/privacy" onClick={onClose}>Privacy Policy</Link></small>
          {status && <div className={`alert ${status.type}`} role={status.type === 'error' ? 'alert' : 'status'}>{status.text}</div>}
        </form>
      </div>
    </div>
  );
}

export default function Actions({ float }) {
  const [mode, setMode] = useState(null);
  const open = k => () => setMode(k);
  useEffect(() => {
    if (!float) return;
    const h = e => setMode(e.detail);
    window.addEventListener('open-contact', h);
    return () => window.removeEventListener('open-contact', h);
  }, [float]);
  return (<>
    <div className={float ? 'actions float' : 'actions'}>
      <button onClick={open('call')} aria-label="Call"><Phone size={18} /><span>Call</span></button>
      <button onClick={open('whatsapp')} aria-label="WhatsApp"><MessageCircle size={18} /><span>WhatsApp</span></button>
      <button onClick={open('message')} aria-label="Message"><MessageSquare size={18} /><span>Message</span></button>
      <button onClick={open('email')} aria-label="Email"><Mail size={18} /><span>Email</span></button>
      <a href={c.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin size={18} /><span>LinkedIn</span></a>
    </div>
    {mode && <Panel key={mode} mode={mode} onClose={() => setMode(null)} />}
  </>);
}
