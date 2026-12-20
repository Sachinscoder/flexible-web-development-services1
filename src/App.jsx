import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Header, Footer } from './components/Layout';
import Actions from './components/Actions';
import Effects from './components/Effects';
import { Home, About, Services, ServiceDetail, NotFound } from './pages/Pages';
import { CompanyDetails, Applications } from './pages/Company';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import Quote from './pages/Quote';
import { Privacy } from './pages/Company';
import logo from './assets/logo.png';

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 700);
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return <button className={`totop ${show ? 'show' : ''}`} aria-label="Back to top" tabIndex={show ? 0 : -1} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp size={20} /></button>;
}

export default function App() {
  const { pathname } = useLocation();
  const [splash, setSplash] = useState(true);
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  useEffect(() => { const t = setTimeout(() => setSplash(false), 1200); return () => clearTimeout(t); }, []);
  return (<>
    {splash && <div className="splash" role="status" aria-label="Loading"><img src={logo} alt="" width="84" height="84" /><i /></div>}
    <a className="skip" href="#main" onClick={e => { e.preventDefault(); const m = document.getElementById('main'); m?.focus(); m?.scrollIntoView(); }}>Skip to content</a>
    <Effects />
    <Header />
    <main id="main" tabIndex={-1} key={pathname} className="page">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />
        <Route path="/company-details" element={<CompanyDetails />} />
        <Route path="/applications" element={<Applications />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/quote" element={<Quote />} />
        <Route path="/privacy" element={<Privacy />} />
        {import.meta.env.MODE !== 'static' && <Route path="/admin" element={<Admin />} />}
        <Route path="/portfolio" element={<Navigate to="/applications" replace />} />
        <Route path="/solutions" element={<Navigate to="/applications" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
    <Footer />
    <Actions float />
    <BackToTop />
  </>);
}
