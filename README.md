# Course landing page (MERN)

A video-led sales page for a **fictional** course, with the back end that receives the sign-ups.
React front end, Express API, MongoDB storage and email notification.

Live demo (front end only, sends nothing): https://lukinas1417.github.io/course-demo/

## Page flow

Headline and video, then: the problem (before and after), course outline, who it is for,
instructor and proof, offer, questions, sign-up form. The main button appears under the video after a few
seconds, with a text link for people who prefer to read. Content is in `src/content.js`.

The demo has no invented testimonials, student numbers or countdown timers.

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
