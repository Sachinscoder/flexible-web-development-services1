import { Link, useParams } from 'react-router-dom';
import { Check, Target, Eye, Flag, Building2, Store, Workflow, Download, MonitorSmartphone, ShieldCheck, MessagesSquare, LifeBuoy } from 'lucide-react';
import { services, company as c, PROFILE_PDF } from '../data';
import { Seo, PageHero, ServiceGrid, Cta, HeroArt } from '../components/UI';
import Orbit from '../components/Orbit';
import Explorer from '../components/Explorer';
import Stats from '../components/Stats';
import Reviews from '../components/Reviews';
import Typewriter from '../components/Typewriter';
import logo from '../assets/logo.png';
import { tech } from '../techIcons';

const Blocks = ({ items }) => <div className="grid">{items.map(([t, d, Icon]) => <article className="card" key={t}>{Icon && <span className="icon"><Icon /></span>}<h3>{t}</h3><p>{d}</p></article>)}</div>;
const Points = ({ list }) => <ul className="checks">{list.map(p => <li key={p}><Check size={18} />{p}</li>)}</ul>;

const faqs = [
  ['How do we start a project?', 'Call, WhatsApp or send the contact form with your requirement. We discuss it and agree the scope.'],
  ['Will the website work on mobile?', 'Yes. We design for desktop, tablet and mobile screens.'],
  ['Can you improve an existing website?', 'Yes. We can review it and suggest design, speed and content improvements.'],
];
const Extras = () => (<>
  <div className="marquee" aria-label="Technologies"><div>{[0, 1].map(n => <span key={n} aria-hidden={n === 1}>{tech.map(t => <b key={t.name}><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d={t.path} fill={`#${t.hex}`} /></svg></i>{t.name}</b>)}</span>)}</div></div>
  <section className="wrap block"><h2>Common questions</h2>{faqs.map(([q, a]) => <details className="card" key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
</>);

const promise = [
  [MonitorSmartphone, 'Responsive by default', 'Every page works on desktop, tablet and mobile.'],
  [ShieldCheck, 'Secure and reliable', 'Validated forms and carefully handled details.'],
  [MessagesSquare, 'Clear communication', 'Plain language and a clear scope before work begins.'],
  [LifeBuoy, 'Support after launch', 'We stay available for fixes and improvements.'],
];
const glyphs = [['</>', 6, 0, 16], ['{ }', 20, -4, 19], ['AI', 38, -9, 15], ['01', 56, -2, 21], ['#', 72, -12, 17], ['< />', 88, -6, 20]];

export const Home = () => (<>
  <Seo title="Digital Solutions" desc="Web development, AI solutions, application development and digital services." />
  <section className="hero">
    <i className="hero-grid" />
    {glyphs.map(([g, x, d, t]) => <span key={g} className="glyph" aria-hidden="true" style={{ left: `${x}%`, animationDelay: `${d}s`, animationDuration: `${t}s` }}>{g}</span>)}
    <i className="fl f1" /><i className="fl f2" /><i className="fl f3" /><i className="fl f4" />
    <div className="wrap split">
      <div>
        <img className="hero-logo" src={logo} alt={`${c.name} logo`} width="104" height="104" />
        <div className="pill"><i className="dot" />Now accepting new project enquiries</div>
        <h1>{c.name.split(' ').map((w, n) => <span className={n === 2 ? 'w shine' : 'w'} key={n} style={{ animationDelay: `${n * 0.13}s` }}>{w}</span>)}</h1>
        <p className="founder">{c.designation}: <strong>{c.founder}</strong></p>
        <Typewriter lines={c.taglines} />
        <p className="sub">{c.name} delivers modern web development, intelligent AI solutions, application development and digital services to help businesses grow in the digital world.</p>
        <div className="hero-btns"><Link to="/services" className="btn">Explore Services</Link><Link to="/contact" className="btn ghost">Contact Us</Link></div>
        <div className="built"><span>We build with</span>{tech.slice(0, 5).map(t => <i key={t.name} title={t.name}><svg viewBox="0 0 24 24" aria-label={t.name}><path d={t.path} fill={`#${t.hex}`} /></svg></i>)}</div>
      </div>
      <HeroArt />
    </div>
    <div className="wrap ribbon">{promise.map(([Ic, t, d]) => <article className="glass" key={t}><span className="icon"><Ic /></span><div><h3>{t}</h3><p>{d}</p></div></article>)}</div>
  </section>
  <Orbit />
  <Explorer />
  <Stats />
  <section className="wrap block"><h2>Who We Help</h2><Blocks items={[
    ['Growing businesses', 'A professional website and online presence that builds trust with your customers.', Store],
    ['Organisations', 'Custom software and applications built around the way your teams already work.', Building2],
    ['Teams who want to save time', 'CRM, AI and workflow automation that reduce repetitive manual work.', Workflow],
  ]} /></section>
  <section className="wrap block"><h2>About our company</h2><p>{c.name} is led by {c.founder}, {c.designation}. We focus on websites, web design, AI solutions, CRM and custom software, shaped around how each business works.</p><div className="hero-btns"><Link to="/about" className="btn">Read About Us</Link>{import.meta.env.MODE !== 'preview' && <a className="btn ghost dark" href={PROFILE_PDF} download><Download size={18} style={{ verticalAlign: '-3px', marginRight: 8 }} />Company Profile (PDF)</a>}</div></section>
  {import.meta.env.MODE !== 'static' && <Reviews />}
  <Extras />
  <Cta />
</>);

export const About = () => (<>
  <Seo title="About Us" desc={`About ${c.name}, founded and led by ${c.founder}.`} />
  <PageHero title="About Us" text={`${c.name} is an IT services company focused on web development, digital solutions, application development and modern IT services. We help businesses turn their requirements into dependable, easy-to-use technology.`} />
  <section className="wrap block">
    <Blocks items={[
      ['Who We Are', `A technology services company founded and led by ${c.founder}, building websites, applications and business systems.`, Building2],
      ['Our Mission', 'To deliver practical, high-quality digital solutions that help businesses work efficiently and serve their customers better.', Target],
      ['Our Vision', 'To be a trusted technology partner for organisations moving confidently into the digital world.', Eye],
    ]} />
    <h2>Our Goals</h2>
    <Blocks items={[
      ['Reliable solutions', 'Deliver websites and software that work well and are easy to maintain.', Flag],
      ['Clear communication', 'Keep clients informed with plain language, honest scope and steady updates.', Flag],
      ['Long-term relationships', 'Support clients after launch as their needs grow.', Flag],
    ]} />
    <h2>Meet the Founder</h2>
    <div className="card founder-card"><span className="avatar" aria-hidden="true">SK</span>
      <div><h3>{c.founder}</h3><p><strong>{c.designation}</strong></p><p>{c.founder} founded {c.name} and guides its focus on web development, digital solutions, application development and modern IT services.</p></div></div>
    <h2>Why Choose Us</h2>
    <Points list={['Solutions shaped around your requirements', 'Direct communication with the founder', 'Responsive design on all devices', 'Web, AI, CRM and software services together', 'Clean, maintainable code', 'Clear scope before work begins']} />
  </section>
  <Cta />
</>);

export const Services = () => (<>
  <Seo title="Services" desc="IT services from websites, e-commerce and SEO to apps, AI, ERP, CRM and custom software." />
  <PageHero title="Our IT Services" text="From your first website to custom business software." />
  <section className="wrap block"><ServiceGrid /></section><Cta />
</>);

export const ServiceDetail = () => {
  const { slug } = useParams();
  const s = services.find(x => x.slug === slug);
  if (!s) return <NotFound />;
  return (<>
    <Seo title={s.title} desc={s.text} />
    <PageHero title={s.title} text={s.text} />
    <section className="wrap block"><h2>What we offer</h2><Points list={s.points} /><Link to="/quote" state={{ service: s.title }} className="btn">Get a Quote</Link></section>
    <section className="wrap block"><h2>Why {c.name}</h2><p>Our {s.title} work starts with your goals. You agree the scope first and get a solution that works on desktop, tablet and mobile.</p></section>
  </>);
};

export const NotFound = () => (<>
  <Seo title="Page not found" desc="Page not found." noindex />
  <PageHero title="Page not found" text="The page you are looking for does not exist or has moved." />
  <section className="wrap block"><div className="hero-btns"><Link to="/" className="btn">Go to Home</Link><Link to="/services" className="btn ghost dark">View Services</Link><Link to="/contact" className="btn ghost dark">Contact Us</Link></div></section>
</>);
