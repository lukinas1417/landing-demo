import { createHash } from 'node:crypto';
import express from 'express';
import { validateLead } from '../shared/lead.js';

const MIN_FILL_MS = 2500;

// Per-process limit. With several instances this would need a shared store.
export function rateLimit({ max = 5, windowMs = 10 * 60_000, now = Date.now } = {}) {
  const hits = new Map();
  return (req, res, next) => {
    const time = now();
    for (const [key, entry] of hits) if (entry.until <= time) hits.delete(key);
    const entry = hits.get(req.ip) ?? { count: 0, until: time + windowMs };
    entry.count += 1;
    hits.set(req.ip, entry);
    if (entry.count <= max) return next();
    res.set('Retry-After', String(Math.ceil((entry.until - time) / 1000)));
    return res.status(429).json({ ok: false, error: 'Too many attempts. Try again in a few minutes.' });
  };
}

export function createApp({ store, notifier, limiter = rateLimit(), trustProxy = 0, staticDir }) {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', trustProxy);

  app.get('/api/health', (req, res) => res.json({ ok: true }));

  app.post('/api/leads', limiter, express.json({ limit: '10kb' }), async (req, res, next) => {
    try {
      const body = req.body ?? {};
      // Bots fill the hidden field or submit instantly. Answer "ok" so they learn nothing.
      if (body.website || !(Number(body.elapsedMs) >= MIN_FILL_MS)) return res.status(202).json({ ok: true });
      const { lead, errors, ok } = validateLead(body);
      if (!ok) return res.status(422).json({ ok: false, errors });
      // The same submission sent twice (double click, retry) is stored once.
      const fingerprint = createHash('sha256').update(JSON.stringify([lead.email, lead.interest, lead.plan, lead.message])).digest('hex');
      const { created } = await store.save({ ...lead, fingerprint });
      res.status(created ? 201 : 200).json({ ok: true });
      // Saved first: a mail failure never loses the lead. Pending mail is retried.
      if (created) notifier.flush();
    } catch (error) {
      next(error);
    }
  });

  if (staticDir) app.use(express.static(staticDir));

  app.use((error, req, res, next) => {
    const status = error.status >= 400 && error.status < 500 ? error.status : 500;
    if (status === 500) console.error('request failed:', error.name); // no personal data in logs
    res.status(status).json({ ok: false, error: status === 500 ? 'Could not save. Please try again.' : 'Invalid request.' });
  });
  return app;
}
