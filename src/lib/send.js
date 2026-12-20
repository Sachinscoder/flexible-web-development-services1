import { company } from '../data';

export const STATIC = import.meta.env.MODE === 'static';
export const staticText = via => `${via === 'email' ? 'Your email app' : 'WhatsApp'} has opened with your message ready. Please press Send there to reach us. If nothing opened, call or WhatsApp ${company.phones[0]}.`;

const wait = ms => new Promise(r => setTimeout(() => r(null), ms));

async function previewSave(data) {
  const db = await Promise.race([window.claude ? window.claude.use('db') : null, wait(8000)]);
  if (!db) throw new Error('Saving works only on the live website, or when you open this preview while signed in to Claude.');
  const { name, email = '', phone = '', subject = '', message = '', channel } = data;
  await db.collection('inquiries').add({ channel, name, email, phone, subject, message, createdAt: new Date().toISOString() });
  return { ok: true };
}

async function post(url, data) {
  let r;
  try {
    r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
  } catch {
    throw new Error('Could not reach the server. Please check your connection or call us.');
  }
  const j = await r.json().catch(() => ({}));
  if (r.ok) return j;
  throw Object.assign(new Error(j.error || 'Please check the details you entered.'), { errors: j.errors });
}

export async function sendInquiry(data) {
  if (STATIC) {
    const body = [`Name: ${data.name}`, data.phone && `Phone: ${data.phone}`, data.email && `Email: ${data.email}`, data.subject && `Subject: ${data.subject}`, data.message].filter(Boolean).join('\n');
    const via = data.channel === 'email' ? 'email' : 'WhatsApp';
    if (via === 'email') window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(data.subject || 'Website enquiry')}&body=${encodeURIComponent(body)}`;
    else window.open(`https://wa.me/91${company.phones[0]}?text=${encodeURIComponent(body)}`, '_blank', 'noopener');
    return { ok: true, static: true, via };
  }
  if (import.meta.env.MODE === 'preview') return previewSave(data);
  return post('/api/contact', data);
}

async function previewDb() {
  const db = await Promise.race([window.claude ? window.claude.use('db') : null, wait(8000)]);
  if (!db) throw new Error('Saving works only on the live website, or when you open this preview while signed in to Claude.');
  return db;
}

export async function sendReview(d) {
  if (import.meta.env.MODE === 'preview') {
    const db = await previewDb();
    await db.collection('reviews').add({ name: d.name, role: d.role || '', rating: Number(d.rating), comment: d.comment, createdAt: new Date().toISOString() });
    return { ok: true, pending: false };
  }
  return post('/api/reviews', d);
}

export async function loadReviews() {
  if (import.meta.env.MODE === 'preview') {
    const db = await previewDb();
    const snap = await db.collection('reviews').orderBy('createdAt', 'desc').get();
    return snap.docs.map(x => ({ id: x.id, ...x.data() }));
  }
  const r = await fetch('/api/reviews');
  return (await r.json()).reviews || [];
}
