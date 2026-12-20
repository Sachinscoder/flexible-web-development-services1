import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { sendInquiry, staticText } from '../lib/send';
import Actions from '../components/Actions';
import { Seo, PageHero } from '../components/UI';
import { ContactList } from '../components/Layout';

const check = d => {
  const e = {};
  if (d.name.trim().length < 2) e.name = 'Please enter your full name.';
  if (!/^\S+@\S+\.\S+$/.test(d.email.trim())) e.email = 'Enter a valid email address.';
  if (!/^[+\d][\d\s()-]{6,19}$/.test(d.phone.trim())) e.phone = 'Enter a valid phone number.';
  if (d.subject.trim().length < 3) e.subject = 'Please enter a subject.';
  if (d.message.trim().length < 10) e.message = 'Message should be at least 10 characters.';
  return e;
};

const Field = ({ label, name, error, area, ...p }) => (
  <label>{label}
    {area ? <textarea name={name} rows="5" maxLength="3000" aria-invalid={!!error} {...p} /> : <input name={name} aria-invalid={!!error} {...p} />}
    {error && <span className="err" role="alert">{error}</span>}
  </label>
);

export default function Contact() {
  const subject = useLocation().state?.subject || '';
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [busy, setBusy] = useState(false);

  const submit = async e => {
    e.preventDefault();
    const form = e.target;
    const data = Object.fromEntries(new FormData(form));
    const found = check(data);
    setErrors(found); setStatus(null);
    if (Object.keys(found).length) { form.querySelector('[aria-invalid=true]')?.focus(); return; }
    setBusy(true);
    try {
      const r = await sendInquiry({ ...data, channel: 'contact' });
      form.reset();
      setStatus({ type: 'success', text: r.static ? staticText(r.via) : `Thank you, ${data.name.trim()}. Your message has been received and we will contact you soon.` });
    } catch (err) {
      if (err.errors) setErrors(err.errors); else setStatus({ type: 'error', text: err.message });
    }
    setBusy(false);
  };

  return (<>
    <Seo title="Contact Us" desc="Send an enquiry or request a quote by form, phone or email." />
    <PageHero title="Contact Us" text="Tell us what you need and we will get back to you." />
    <section className="wrap block split top">
      <div className="card"><h2>Contact details</h2><ContactList /><Actions /></div>
      <form className="card" onSubmit={submit} noValidate>
        <Field label="Full Name" name="name" error={errors.name} autoComplete="name" maxLength="100" />
        <Field label="Email Address" name="email" type="email" error={errors.email} autoComplete="email" maxLength="150" />
        <Field label="Phone Number" name="phone" type="tel" error={errors.phone} autoComplete="tel" maxLength="20" />
        <Field label="Subject" name="subject" error={errors.subject} defaultValue={subject} maxLength="150" />
        <Field label="Message" name="message" area error={errors.message} />
        <input className="hp" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" />
        <button className="btn" disabled={busy}>{busy && <span className="spinner" />}{busy ? 'Sending…' : 'Submit'}</button>
        <small className="note">Your details are used only to reply to your enquiry. <Link to="/privacy">Privacy Policy</Link></small>
        {status && <div className={`alert ${status.type}`} role={status.type === 'error' ? 'alert' : 'status'}>{status.text}</div>}
      </form>
    </section>
  </>);
}
