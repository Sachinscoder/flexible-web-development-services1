import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import { loadReviews, sendReview } from '../lib/send';

const Stars = ({ n, size = 18 }) => <span className="stars" role="img" aria-label={`${n} out of 5 stars`}>{[1, 2, 3, 4, 5].map(k => <Star key={k} size={size} fill={k <= n ? '#f5b301' : 'none'} stroke="#f5b301" />)}</span>;

export default function Reviews() {
  const [list, setList] = useState(null);
  const [rating, setRating] = useState(0);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState(false);
  const refresh = () => loadReviews().then(setList).catch(() => setList([]));
  useEffect(() => { refresh(); }, []);
  const avg = list?.length ? (list.reduce((t, r) => t + r.rating, 0) / list.length).toFixed(1) : null;

  const submit = async e => {
    e.preventDefault();
    const form = e.target;
    const d = Object.fromEntries(new FormData(form));
    const f = {};
    if (d.name.trim().length < 2) f.name = 'Please enter your name.';
    if (!rating) f.rating = 'Please choose a star rating.';
    if (d.comment.trim().length < 10) f.comment = 'Please write at least 10 characters.';
    setErrors(f); setStatus(null);
    if (Object.keys(f).length) return;
    setBusy(true);
    try {
      const r = await sendReview({ ...d, rating });
      form.reset(); setRating(0);
      setStatus({ type: 'success', text: r.pending ? 'Thank you! Your review will appear after we approve it.' : 'Thank you! Your review has been added.' });
      refresh();
    } catch (err) {
      if (err.errors) setErrors(err.errors); else setStatus({ type: 'error', text: err.message });
    }
    setBusy(false);
  };

  return (
    <section className="wrap block" id="reviews">
      <h2>Client Reviews</h2>
      {avg && <p className="avg"><Stars n={Math.round(avg)} size={22} /> <strong>{avg}</strong> out of 5 · {list.length} review{list.length > 1 ? 's' : ''}</p>}
      {list && list.length > 0
        ? <div className="revs">{list.map(r => <article className="rev-card" key={r.id}><Stars n={r.rating} /><p>{r.comment}</p><div className="who"><strong>{r.name}</strong>{r.role && <span>{r.role}</span>}</div></article>)}</div>
        : list && <p>No reviews yet. Worked with us? Be the first to share your experience.</p>}
      <div className="center"><button type="button" className="btn" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Close review form' : 'Write a review'}</button></div>
      {open && <form className="card revform swap" onSubmit={submit} noValidate>
        <h3>Share your experience</h3>
        <label>Your Name<input name="name" maxLength="80" aria-invalid={!!errors.name} />{errors.name && <span className="err" role="alert">{errors.name}</span>}</label>
        <label>Company or Role (optional)<input name="role" maxLength="80" /></label>
        <div role="radiogroup" aria-label="Rating" className="rate">{[1, 2, 3, 4, 5].map(k => <button type="button" key={k} role="radio" aria-checked={rating === k} aria-label={`${k} star${k > 1 ? 's' : ''}`} onClick={() => setRating(k)}><Star size={30} fill={k <= rating ? '#f5b301' : 'none'} stroke="#f5b301" /></button>)}{errors.rating && <span className="err" role="alert">{errors.rating}</span>}</div>
        <label>Your Review<textarea name="comment" rows="4" maxLength="600" aria-invalid={!!errors.comment} />{errors.comment && <span className="err" role="alert">{errors.comment}</span>}</label>
        <input className="hp" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" />
        <button className="btn" disabled={busy}>{busy && <span className="spinner" />}{busy ? 'Sending…' : 'Submit review'}</button>
        {status && <div className={`alert ${status.type}`} role={status.type === 'error' ? 'alert' : 'status'}>{status.text}</div>}
      </form>}
    </section>
  );
}
