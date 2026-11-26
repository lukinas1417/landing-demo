import { useRef, useState } from 'react';
import { PLANS } from '../shared/catalog.js';
import { INTERESTS, validateLead } from '../shared/lead.js';

// A demo build (static hosting, no API) validates the form and sends nothing.
const DEMO = import.meta.env.VITE_DEMO === '1';
const EMPTY = { name: '', email: '', interest: '', plan: '', message: '', consent: false, website: '' };

// The set and finish live in the page, so the form and the offer always agree.
export default function LeadForm({ interest, plan, onChoice }) {
  const [typed, setValues] = useState(EMPTY);
  const values = { ...typed, interest, plan };
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [failure, setFailure] = useState('');
  const startedAt = useRef(0);

  const start = () => {
    startedAt.current ||= Date.now();
  };
  const change = (event) => {
    const { name, type, value, checked } = event.target;
    start();
    if (name === 'interest' || name === 'plan') return onChoice(name, value);
    setValues((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
  };

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const check = validateLead(values);
    setErrors(check.errors);
    if (!check.ok) {
      form.elements[Object.keys(check.errors)[0]]?.focus();
      return;
    }
    if (DEMO) {
      setStatus('done');
      return;
    }
    setStatus('sending');
    setFailure('');
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, elapsedMs: Date.now() - startedAt.current }),
        signal: AbortSignal.timeout(15_000),
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok) return setStatus('done');
      setErrors(data.errors ?? {});
      setFailure(data.error ?? 'Please check the highlighted fields.');
    } catch {
      setFailure('No connection to the server. Your text is still here, so you can try again.');
    }
    setStatus('idle');
  }

  if (status === 'done') {
    return (
      <p className="done" role="status">
        {DEMO ? 'The form is valid. This is a demo, so nothing was sent or stored.' : 'Received. We will reply by email.'}
      </p>
    );
  }

  const field = (name) => ({
    name,
    id: name,
    value: values[name],
    onChange: change,
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  });
  const error = (name) => errors[name] && <span className="error" id={`${name}-error`}>{errors[name]}</span>;

  return (
    <form onSubmit={submit} onFocus={start} noValidate>
      <label htmlFor="name">Name</label>
      <input {...field('name')} autoComplete="name" maxLength={80} />
      {error('name')}
      <label htmlFor="email">Email</label>
      <input {...field('email')} type="email" autoComplete="email" maxLength={160} />
      {error('email')}
      <label htmlFor="plan">Set</label>
      <select {...field('plan')}>
        {PLANS.map((item) => <option key={item.id} value={item.id}>{item.name} · US$ {item.price}</option>)}
      </select>
      {error('plan')}
      <label htmlFor="interest">Finish</label>
      <select {...field('interest')}>
        {INTERESTS.map((item) => <option key={item}>{item}</option>)}
      </select>
      {error('interest')}
      <label htmlFor="message">Anything we should know? (optional)</label>
      <textarea {...field('message')} rows={3} maxLength={1000} />
      {error('message')}
      {/* Honeypot: hidden from people, tempting for bots. */}
      <div className="trap" aria-hidden="true">
        <label>Website<input name="website" value={values.website} onChange={change} tabIndex={-1} autoComplete="off" /></label>
      </div>
      <label className="consent">
        <input type="checkbox" name="consent" checked={values.consent} onChange={change} aria-invalid={Boolean(errors.consent)} />
        <span>You may email me about this product. My data is used only for that.</span>
      </label>
      {error('consent')}
      {failure && <p className="error" role="alert">{failure}</p>}
      <button type="submit" className="button" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Reserve mine'}
      </button>
    </form>
  );
}
