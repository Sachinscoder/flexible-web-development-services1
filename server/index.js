import 'dotenv/config';
import express from 'express';
import Database from 'better-sqlite3';
import nodemailer from 'nodemailer';
import crypto from 'node:crypto';
import { mkdirSync, existsSync } from 'node:fs';
import path from 'node:path';

mkdirSync('data', { recursive: true });
const db = new Database('data/inquiries.db');
db.pragma('journal_mode = WAL');
db.exec(`CREATE TABLE IF NOT EXISTS inquiries(
  id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT NOT NULL,
  subject TEXT NOT NULL, message TEXT NOT NULL, is_read INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`);
db.exec(`CREATE TABLE IF NOT EXISTS reviews(id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, role TEXT NOT NULL DEFAULT '', rating INTEGER NOT NULL, comment TEXT NOT NULL, approved INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`);
try { db.exec("ALTER TABLE inquiries ADD COLUMN channel TEXT NOT NULL DEFAULT 'contact'"); } catch { /* column exists */ }

let adminPassword = process.env.ADMIN_PASSWORD;
if (!adminPassword) {
  adminPassword = crypto.randomBytes(9).toString('base64url');
  console.log(`\nADMIN_PASSWORD is not set in .env. Temporary admin password for this run: ${adminPassword}\n`);
}
const SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const sha = s => crypto.createHash('sha256').update(s).digest();
const sign = v => crypto.createHmac('sha256', SECRET).update(v).digest('base64url');
const makeToken = () => { const exp = String(Date.now() + 8 * 3600e3); return `${exp}.${sign(exp)}`; };
const validToken = t => {
  const [exp, sig] = String(t || '').split('.');
  return !!exp && !!sig && crypto.timingSafeEqual(sha(sig), sha(sign(exp))) && Number(exp) > Date.now();
};
const getCookie = (req, k) => (req.headers.cookie || '').split(';').map(s => s.trim().split('=')).find(([n]) => n === k)?.[1];

const hits = new Map();
const allow = (key, max, ms) => {
  const now = Date.now(), list = (hits.get(key) || []).filter(t => now - t < ms);
  if (list.length >= max) { hits.set(key, list); return false; }
  list.push(now); hits.set(key, list); return true;
};

const text = (v, max) => String(v ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
const para = (v, max) => String(v ?? '').replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').trim().slice(0, max);
function validate(b) {
  const channel = ['contact', 'callback', 'message', 'email', 'quote', 'whatsapp'].includes(b.channel) ? b.channel : 'contact';
  const d = { channel, name: text(b.name, 100), email: text(b.email, 150), phone: text(b.phone, 20), subject: text(b.subject, 150), message: para(b.message, 3000) };
  if (channel === 'callback') { d.subject = 'Callback request'; d.message ||= 'Please call me back.'; }
  if (channel === 'message') d.subject ||= 'Message from website';
  if (channel === 'email') d.subject ||= 'Email enquiry';
  if (channel === 'quote') d.subject ||= 'Quote request';
  if (channel === 'whatsapp') d.subject ||= 'WhatsApp enquiry';
  const needEmail = channel === 'contact' || channel === 'email' || channel === 'quote', needPhone = channel !== 'email' && channel !== 'whatsapp';
  const errors = {};
  if (d.name.length < 2) errors.name = 'Please enter your full name.';
  if ((needEmail || d.email) && !/^\S+@\S+\.\S+$/.test(d.email)) errors.email = 'Enter a valid email address.';
  if ((needPhone || d.phone) && !/^[+\d][\d\s()-]{6,19}$/.test(d.phone)) errors.phone = 'Enter a valid phone number.';
  if (d.subject.length < 3) errors.subject = 'Please enter a subject.';
  if (d.message.length < (channel === 'contact' || channel === 'quote' ? 10 : 5)) errors.message = 'Please write a longer message.';
  return { d, errors };
}

const app = express();
app.disable('x-powered-by');
app.use((req, res, next) => {
  res.set({
    'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY', 'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Content-Security-Policy': "default-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; frame-ancestors 'none'",
  });
  next();
});
app.use(express.json({ limit: '20kb' }));

app.post('/api/contact', async (req, res) => {
  if (req.body?.website) return res.json({ ok: true });
  if (!allow(`c:${req.ip}`, 5, 3600e3)) return res.status(429).json({ error: 'Too many messages. Please try again later or call us.' });
  const { d, errors } = validate(req.body || {});
  if (Object.keys(errors).length) return res.status(400).json({ errors });
  try {
    db.prepare('INSERT INTO inquiries(channel,name,email,phone,subject,message) VALUES(?,?,?,?,?,?)').run(d.channel, d.name, d.email, d.phone, d.subject, d.message);
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Could not save your message. Please call or WhatsApp us.' });
  }
  const { MAIL_USER, MAIL_PASS } = process.env;
  if (MAIL_USER && MAIL_PASS) {
    nodemailer.createTransport({ service: 'gmail', auth: { user: MAIL_USER, pass: MAIL_PASS } })
      .sendMail({ from: MAIL_USER, to: process.env.MAIL_TO || MAIL_USER, replyTo: d.email, subject: `Website ${d.channel}: ${d.subject}`, text: Object.entries(d).map(([k, v]) => `${k}: ${v}`).join('\n') })
      .catch(e => console.error('Email failed:', e.message));
  }
  res.json({ ok: true });
});

app.get('/api/reviews', (req, res) => res.json({ reviews: db.prepare('SELECT id,name,role,rating,comment,created_at FROM reviews WHERE approved=1 ORDER BY id DESC LIMIT 60').all() }));
app.post('/api/reviews', (req, res) => {
  if (req.body?.website) return res.json({ ok: true });
  if (!allow(`r:${req.ip}`, 3, 3600e3)) return res.status(429).json({ error: 'Too many reviews. Please try again later.' });
  const b = req.body || {}, d = { name: text(b.name, 80), role: text(b.role, 80), rating: Math.round(Number(b.rating)), comment: para(b.comment, 600) };
  const errors = {};
  if (d.name.length < 2) errors.name = 'Please enter your name.';
  if (!(d.rating >= 1 && d.rating <= 5)) errors.rating = 'Please choose a star rating.';
  if (d.comment.length < 10) errors.comment = 'Please write at least 10 characters.';
  if (Object.keys(errors).length) return res.status(400).json({ errors });
  try { db.prepare('INSERT INTO reviews(name,role,rating,comment) VALUES(?,?,?,?)').run(d.name, d.role, d.rating, d.comment); } catch (e) { console.error(e); return res.status(500).json({ error: 'Could not save your review.' }); }
  res.json({ ok: true, pending: true });
});

app.post('/api/admin/login', (req, res) => {
  if (!allow(`l:${req.ip}`, 5, 15 * 60e3)) return res.status(429).json({ error: 'Too many attempts. Try again in 15 minutes.' });
  const ok = crypto.timingSafeEqual(sha(String(req.body?.password ?? '')), sha(adminPassword));
  if (!ok) return res.status(401).json({ error: 'Incorrect password.' });
  res.set('Set-Cookie', `admin=${makeToken()}; HttpOnly; SameSite=Strict; Path=/; Max-Age=28800${process.env.NODE_ENV === 'production' ? '; Secure' : ''}`);
  res.json({ ok: true });
});

const admin = express.Router();
admin.use((req, res, next) => {
  if (!validToken(getCookie(req, 'admin'))) return res.status(401).json({ error: 'Not logged in.' });
  if (req.method !== 'GET' && req.get('x-requested-with') !== 'fetch') return res.status(403).json({ error: 'Forbidden.' });
  next();
});
admin.get('/inquiries', (req, res) => res.json({ inquiries: db.prepare('SELECT * FROM inquiries ORDER BY id DESC').all() }));
admin.patch('/inquiries/:id/read', (req, res) => { db.prepare('UPDATE inquiries SET is_read=? WHERE id=?').run(req.body?.is_read ? 1 : 0, Number(req.params.id)); res.json({ ok: true }); });
admin.delete('/inquiries/:id', (req, res) => { db.prepare('DELETE FROM inquiries WHERE id=?').run(Number(req.params.id)); res.json({ ok: true }); });
admin.get('/reviews', (req, res) => res.json({ reviews: db.prepare('SELECT * FROM reviews ORDER BY id DESC').all() }));
admin.patch('/reviews/:id/approve', (req, res) => { db.prepare('UPDATE reviews SET approved=? WHERE id=?').run(req.body?.approved ? 1 : 0, Number(req.params.id)); res.json({ ok: true }); });
admin.delete('/reviews/:id', (req, res) => { db.prepare('DELETE FROM reviews WHERE id=?').run(Number(req.params.id)); res.json({ ok: true }); });
admin.post('/logout', (req, res) => { res.set('Set-Cookie', 'admin=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0'); res.json({ ok: true }); });
app.use('/api/admin', admin);
app.use('/api', (req, res) => res.status(404).json({ error: 'Not found.' }));

const dist = path.resolve('dist');
if (existsSync(dist)) {
  app.use(express.static(dist));
  app.get('*', (req, res) => res.sendFile(path.join(dist, 'index.html')));
}
app.use((err, req, res, next) => res.status(err.status || 500).json({ error: 'Request failed.' }));
app.listen(process.env.PORT || 3001, () => console.log('Server ready on port', process.env.PORT || 3001));
