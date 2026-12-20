import { useEffect, useState } from 'react';
import { Seo } from '../components/UI';

const api = (url, opt = {}) => fetch(url, { credentials: 'same-origin', ...opt, headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'fetch' } });
const when = s => new Date(s.replace(' ', 'T') + 'Z').toLocaleString();

function LiveAdmin() {
  const [view, setView] = useState('loading');
  const [rows, setRows] = useState([]);
  const [pw, setPw] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [confirm, setConfirm] = useState(null);
  const [revs, setRevs] = useState([]);

  const load = async () => {
    try {
      const r = await api('/api/admin/inquiries');
      if (r.status === 401) return setView('login');
      setRows((await r.json()).inquiries);
      setRevs((await (await api('/api/admin/reviews')).json()).reviews);
      setView('ready');
    } catch { setErr('Server not reachable. Start it with npm run dev.'); setView('login'); }
  };
  useEffect(() => { load(); }, []);

  const login = async e => {
    e.preventDefault(); setBusy(true); setErr('');
    try {
      const r = await api('/api/admin/login', { method: 'POST', body: JSON.stringify({ password: pw }) });
      if (r.ok) { setPw(''); await load(); } else setErr((await r.json()).error);
    } catch { setErr('Server not reachable.'); }
    setBusy(false);
  };
  const mark = async row => { await api(`/api/admin/inquiries/${row.id}/read`, { method: 'PATCH', body: JSON.stringify({ is_read: !row.is_read }) }); load(); };
  const remove = async id => { await api(`/api/admin/inquiries/${id}`, { method: 'DELETE' }); setConfirm(null); load(); };
  const approve = async r => { await api(`/api/admin/reviews/${r.id}/approve`, { method: 'PATCH', body: JSON.stringify({ approved: !r.approved }) }); load(); };
  const delRev = async id => { await api(`/api/admin/reviews/${id}`, { method: 'DELETE' }); setConfirm(null); load(); };
  const logout = async () => { await api('/api/admin/logout', { method: 'POST' }); setRows([]); setView('login'); };

  if (view === 'loading') return <section className="wrap block"><p>Loading…</p></section>;
  if (view === 'login') return (
    <section className="wrap block"><Seo title="Admin Login" desc="Admin login." noindex />
      <form className="card login" onSubmit={login}>
        <h2>Admin Login</h2>
        <label>Password<input type="password" value={pw} onChange={e => setPw(e.target.value)} autoComplete="current-password" required /></label>
        {err && <div className="alert error" role="alert">{err}</div>}
        <button className="btn" disabled={busy}>{busy && <span className="spinner" />}{busy ? 'Checking…' : 'Login'}</button>
      </form>
    </section>
  );
  return (
    <section className="wrap block"><Seo title="Admin Dashboard" desc="Contact inquiries." noindex />
      <div className="admin-top"><h2>Contact Inquiries ({rows.length}, {rows.filter(r => !r.is_read).length} unread)</h2>
        <div className="row-btns"><button className="btn small" onClick={load}>Refresh</button><button className="btn small ghost dark" onClick={logout}>Logout</button></div></div>
      {rows.length === 0 && <p>No inquiries yet.</p>}
      {rows.map(r => (
        <article key={r.id} className={`card inq ${r.is_read ? '' : 'unread'}`}>
          <h3>{r.subject} <span className="tag">{r.channel}</span></h3>
          <div className="meta"><span>{r.name}</span>{r.email && <a href={`mailto:${r.email}`}>{r.email}</a>}{r.phone && <a href={`tel:${r.phone}`}>{r.phone}</a>}<span>{when(r.created_at)}</span></div>
          <pre>{r.message}</pre>
          <div className="row-btns">
            <button className="btn small" onClick={() => mark(r)}>{r.is_read ? 'Mark unread' : 'Mark read'}</button>
            {confirm === r.id
              ? <><button className="btn small danger" onClick={() => remove(r.id)}>Confirm delete</button><button className="btn small ghost dark" onClick={() => setConfirm(null)}>Cancel</button></>
              : <button className="btn small ghost dark" onClick={() => setConfirm(r.id)}>Delete</button>}
          </div>
        </article>
      ))}
      <h2 style={{ marginTop: 48 }}>Client Reviews ({revs.length}, {revs.filter(r => !r.approved).length} waiting for approval)</h2>
      {revs.length === 0 && <p>No reviews yet.</p>}
      {revs.map(r => (
        <article key={`r${r.id}`} className={`card inq ${r.approved ? '' : 'unread'}`}>
          <h3>{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)} <span className="tag">{r.approved ? 'Approved' : 'Pending'}</span></h3>
          <div className="meta"><span>{r.name}</span>{r.role && <span>{r.role}</span>}<span>{when(r.created_at)}</span></div>
          <pre>{r.comment}</pre>
          <div className="row-btns">
            <button className="btn small" onClick={() => approve(r)}>{r.approved ? 'Hide from website' : 'Approve and show'}</button>
            {confirm === `r${r.id}`
              ? <><button className="btn small danger" onClick={() => delRev(r.id)}>Confirm delete</button><button className="btn small ghost dark" onClick={() => setConfirm(null)}>Cancel</button></>
              : <button className="btn small ghost dark" onClick={() => setConfirm(`r${r.id}`)}>Delete</button>}
          </div>
        </article>
      ))}
    </section>
  );
}

function PreviewInbox() {
  const [rows, setRows] = useState(null);
  const [err, setErr] = useState('');
  useEffect(() => {
    (async () => {
      try {
        const db = await Promise.race([window.claude ? window.claude.use('db') : null, new Promise(r => setTimeout(() => r(null), 8000))]);
        if (!db) return setErr('The preview inbox is available only to the owner of this preview.');
        const snap = await db.collection('inquiries').orderBy('createdAt', 'desc').get();
        setRows(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      } catch { setErr('Could not read the preview inbox.'); }
    })();
  }, []);
  return (
    <section className="wrap block"><Seo title="Preview Inbox" desc="Preview inbox." noindex />
      <h2>Preview Inbox{rows ? ` (${rows.length})` : ''}</h2>
      {err && <div className="alert info">{err}</div>}
      {rows && rows.length === 0 && <p>No messages yet.</p>}
      {rows && rows.map(r => (
        <article key={r.id} className="card inq"><h3>{r.subject} <span className="tag">{r.channel}</span></h3>
          <div className="meta"><span>{r.name}</span>{r.email && <span>{r.email}</span>}{r.phone && <span>{r.phone}</span>}<span>{new Date(r.createdAt).toLocaleString()}</span></div>
          <pre>{r.message}</pre></article>
      ))}
    </section>
  );
}

export default function Admin() { return import.meta.env.MODE === 'preview' ? <PreviewInbox /> : <LiveAdmin />; }
