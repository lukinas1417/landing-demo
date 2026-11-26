# Product landing page (MERN)

An animated sales page for a **fictional** desk lamp, with the back end that receives the sign-ups.
React front end, Express API, MongoDB storage and email notification.

Live demo (front end only, sends nothing): https://lukinas1417.github.io/landing-demo/

## Page flow

1. Opening scene: the lamp is drawn, switches on and the headline rises. A switch turns it off and on.
2. A day with the lamp: it stays on screen while scrolling changes its tone, power and angle.
3. Playground: the visitor controls warmth and brightness.
4. Key numbers, finish picker, offer, questions and sign-up form (the chosen finish is preselected).

Animations use CSS, SVG, IntersectionObserver and requestAnimationFrame, with no animation library.
Visitors who ask their system for reduced motion get a still page. Text and prices are in
`src/content.js`; the product drawing is `src/Lamp.jsx`.

The demo has no invented testimonials, sales numbers or countdown timers.

## What happens to a submission

| Risk | Handling |
| --- | --- |
| Email provider is down | The lead is saved first. Unsent mail is retried every 5 minutes, up to 10 attempts. |
| Database is down | The visitor sees an error and keeps the typed text. |
| Double click or network retry | A unique fingerprint stores the same submission once. |
| Bots | Hidden field, minimum fill time, 5 requests per 10 minutes per address. |
| Hostile input | Same validation on both sides, 10 kB body limit, plain-text email. |
| Privacy | Consent is required. Logs carry no names or addresses. |

Known limits: the rate limit lives in memory, so it resets on restart and is per instance. Delivery is
"at least once": a crash between sending and recording can repeat an email. After 10 failed attempts a
lead stays in the database with `notifiedAt: null` and needs manual follow-up. There is no data
retention job.

## Run

Requires Node 22.9 or newer and a MongoDB database.

```sh
npm install
cp .env.example .env    # set MONGODB_URI and the SMTP values
npm run build
npm start               # http://localhost:3000
```

For development, run `npm run dev:api` and `npm run dev` in two terminals.

`VITE_DEMO=1 npm run build` creates the static demo: the form validates and sends nothing.

## Test

`npm test` runs the API tests with an in-memory store and a fake mail sender. They do not connect to
MongoDB or an SMTP server.
