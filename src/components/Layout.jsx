import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Linkedin, MessageCircle, Mail, Globe } from 'lucide-react';
import { company as c, services } from '../data';
import logo from '../assets/logo.png';

const links = [['/', 'Home'], ['/about', 'About Us'], ['/services', 'Services'], ['/company-details', 'Company Details'], ['/applications', 'Applications'], ['/contact', 'Contact Us']];
const Brand = () => <Link to="/" className="brand"><img src={logo} alt="" width="44" height="44" className="logo" /><span>{c.name}</span></Link>;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header>
      <div className="wrap bar">
        <Brand />
        <button className="toggle" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <nav className={open ? 'open' : ''} onClick={() => setOpen(false)}>
          {links.map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)}
          <Link to="/quote" className="btn">Get a Quote</Link>
        </nav>
      </div>
    </header>
  );
}

export const ContactList = () => (
  <ul className="plain">
    <li>{c.founder}, {c.designation}</li>
    {c.phones.map(p => <li key={p}><a href={`tel:+91${p}`}>{p}</a></li>)}
    <li><a href={`https://wa.me/91${c.phones[0]}`} target="_blank" rel="noreferrer">WhatsApp: {c.phones[0]}</a></li>
    <li><a href={`mailto:${c.email}`}>{c.email}</a></li>
    <li><a href={c.website} target="_blank" rel="noreferrer">{c.website.replace('http://', '')}</a></li>
    <li><a href={c.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
  </ul>
);

const social = [['LinkedIn', c.linkedin, Linkedin], ['WhatsApp', `https://wa.me/91${c.phones[0]}`, MessageCircle], ['Email', `mailto:${c.email}`, Mail], ['Website', c.website, Globe]];

export const Footer = () => (
  <footer>
    <div className="wrap cols">
      <div><Brand /><p>Web development, AI, application and digital services for growing businesses.</p>
        <div className="social">{social.map(([l, h, I]) => <a key={l} href={h} aria-label={l} {...(h.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}><I size={18} /></a>)}</div></div>
      <div><h3>Quick Links</h3><ul className="plain">{links.map(([to, l]) => <li key={to}><Link to={to}>{l}</Link></li>)}</ul></div>
      <div><h3>IT Services</h3><ul className="plain">{services.map(s => <li key={s.slug}><Link to={`/services/${s.slug}`}>{s.title}</Link></li>)}</ul></div>
      <div><h3>Contact</h3><ContactList /></div>
    </div>
    <p className="wrap copy">© {new Date().getFullYear()} {c.name}. All rights reserved. · <Link to="/privacy">Privacy Policy</Link>{import.meta.env.MODE !== 'static' && <> · <Link to="/admin">Admin</Link></>}</p>
  </footer>
);
