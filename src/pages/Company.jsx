import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { company as c, PROFILE_PDF } from '../data';
import { Download } from 'lucide-react';
import { Seo, PageHero, Cta } from '../components/UI';
import { AppArt } from '../components/Art';
import logo from '../assets/logo.png';

export const CompanyDetails = () => (<>
  <Seo title="Company Details" desc={`Official company details of ${c.name}.`} />
  <PageHero title="Company Details" text="Official information about our company and how to reach us." />
  <section className="wrap block split top">
    <div className="card center"><img className="big-logo" src={logo} alt={`${c.name} logo`} width="180" height="180" /><h2>{c.name}</h2></div>
    <div className="card">
      <dl className="dl">
        <dt>Company Name</dt><dd>{c.name}</dd>
        <dt>Founder</dt><dd>{c.founder} ({c.designation})</dd>
        <dt>Official Website</dt><dd><a href={c.website} target="_blank" rel="noreferrer">{c.website}</a></dd>
        <dt>WhatsApp</dt><dd><a href={`https://wa.me/91${c.phones[0]}`} target="_blank" rel="noreferrer">{c.phones[0]}</a> (same number)</dd>
        <dt>Email Address</dt><dd><a href={`mailto:${c.email}`}>{c.email}</a></dd>
        <dt>Contact Number</dt><dd>{c.phones.map((p, n) => <span key={p}>{n > 0 && ', '}<a href={`tel:+91${p}`}>{p}</a></span>)}</dd>
        <dt>LinkedIn</dt><dd><a href={c.linkedin} target="_blank" rel="noreferrer">View our LinkedIn page</a></dd>
        <dt>Introduction</dt><dd>{c.name} provides web development, web design, e-commerce websites, SEO, mobile and application development, ERP, CRM, AI tools and custom software development.</dd>
      </dl>
      {import.meta.env.MODE !== 'preview' && <a className="btn" href={PROFILE_PDF} download><Download size={18} style={{ verticalAlign: '-3px', marginRight: 8 }} />Download Company Profile (PDF)</a>}
    </div>
  </section>
  <Cta />
</>);

const apps = [
  ['Corporate Website Platform', 'A responsive company website with service pages, an enquiry form saved to a database and a private admin view.', 'Websites', 'site', ['Responsive pages', 'Enquiries saved securely', 'Search-friendly titles']],
  ['Business Landing Page', 'A focused, fast page that explains an offer and turns visitors into enquiries.', 'Websites', 'land', ['Clear call to action', 'Fast loading', 'Works on every device']],
  ['CRM Dashboard', 'Leads, follow-ups and sales stages in one view so a team knows what to do next.', 'CRM', 'crm', ['Lead management', 'Customer records', 'Follow-up reminders']],
  ['Sales Pipeline Tracker', 'Track every deal from first contact to closing, with simple reports.', 'CRM', 'pipe', ['Sales stages', 'Team visibility', 'Progress reports']],
  ['Booking Mobile App', 'Customers choose a service and time, and the business confirms from one place.', 'Mobile', 'app', ['Easy booking flow', 'Business confirmations', 'Android and iOS']],
  ['AI Enquiry Assistant', 'Sorts incoming questions and drafts replies for a person to check and send.', 'AI', 'ai', ['Smart sorting', 'Draft replies', 'Workflow automation']],
];
const tabs = ['All', 'Websites', 'CRM', 'Mobile', 'AI'];

export function Applications() {
  const [tab, setTab] = useState('All');
  const [touched, setTouched] = useState(false);
  return (<>
    <Seo title="Applications" desc="Applications, software and digital solutions we design and build." />
    <PageHero title="Applications & Solutions" text="Applications, software and digital solutions we design and build. These are illustrations of our work areas, not named client projects." />
    <section className="wrap block">
      <div className="tabs" role="tablist">{tabs.map(t => <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? 'on' : ''} onClick={() => { setTab(t); setTouched(true); }}>{t}</button>)}</div>
      <div className="grid two">
        {apps.filter(a => tab === 'All' || a[2] === tab).map(([t, d, cat, k, pts]) => (
          <article className={`card ${touched ? 'pop' : ''}`} key={t}>
            <div className="shot" role="img" aria-label={`${t} illustration`}><AppArt kind={k} /></div>
            <h3>{t}</h3><p>{d}</p>
            <ul className="checks one">{pts.map(p => <li key={p}><Check size={16} />{p}</li>)}</ul>
            <Link to="/contact" state={{ subject: `Enquiry: ${t}` }} className="more">Request this solution</Link>
          </article>
        ))}
      </div>
    </section>
    <Cta />
  </>);
}

export const Privacy = () => (<>
  <Seo title="Privacy Policy" desc={`How ${c.name} handles the details you send us.`} />
  <PageHero title="Privacy Policy" text="A short, plain-language note on how we handle the details you share with us." />
  <section className="wrap block legal">
    <h2>What we collect</h2><p>Only what you type into our contact form, message, email or callback forms: your name, email address, phone number and message.</p>
    <h2>How we use it</h2><p>To reply to your enquiry, prepare a quote or call you back. We do not sell your details.</p>
    <h2>Where it is kept</h2><p>{import.meta.env.MODE === 'static' ? 'This website does not store your details. When you submit a form, your message is sent through WhatsApp or your email app, which have their own privacy policies.' : 'Your enquiry is saved in our database, which only our admin can open, and may be sent to our business email so we can respond.'}</p>
    <h2>Cookies and tracking</h2><p>{import.meta.env.MODE === 'static' ? 'This website does not use cookies, advertising or analytics trackers.' : 'This website does not use advertising or analytics trackers. A login cookie is used only for the private admin area.'}</p>
    <h2>Other services</h2><p>Fonts are loaded from Google Fonts. WhatsApp, LinkedIn, your phone and your email app have their own privacy policies once you open them.</p>
    <h2>Reviews</h2><p>If you submit a review, your name, role, rating and comment are shown on our website after we approve it.</p>
    <h2>Your choices</h2><p>To ask us to correct or delete your details, email <a href={`mailto:${c.email}`}>{c.email}</a>.</p>
  </section>
</>);
