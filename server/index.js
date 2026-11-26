import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createApp } from './app.js';
import { createMailer } from './mailer.js';
import { createNotifier } from './notifier.js';
import { createMongoStore } from './store.js';

if (!process.env.MONGODB_URI) {
  console.error('MONGODB_URI is required. Copy .env.example to .env.');
  process.exit(1);
}
const store = await createMongoStore(process.env.MONGODB_URI);
const send = createMailer(process.env);
if (!send) console.warn('SMTP is not configured: leads are saved and no email is sent.');
const notifier = createNotifier({ store, send });
const dist = fileURLToPath(new URL('../dist', import.meta.url));
const app = createApp({
  store,
  notifier,
  trustProxy: Number(process.env.TRUST_PROXY ?? 0),
  staticDir: existsSync(dist) ? dist : undefined,
});
const port = Number(process.env.PORT ?? 3000);
app.listen(port, () => console.log(`http://localhost:${port}`));
notifier.flush();
// Spaced retries: with 10 attempts this covers about 50 minutes of mail outage.
setInterval(() => notifier.flush(), 5 * 60_000).unref();
