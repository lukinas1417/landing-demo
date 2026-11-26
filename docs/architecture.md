# Architecture and decisions

A sales page for a **fictional** desk lamp. The goal is to show how a landing page can sell and, at the
same time, not lose the contacts it generates.

## Page: the order of the argument

| Step | Section | Question it answers | How it shows it |
| --- | --- | --- | --- |
| 1 | Opening | What is this? | The lamp draws itself and lights the headline. A switch turns it off. |
| 2 | Problem | Why change? | A draggable comparison between a ceiling light and the lamp. |
| 3 | A day | What does it do for me? | Scrolling blends tone, power, angle and clock from 09:00 to 23:15. |
| 4 | Anatomy | Is it well made? | The lamp opens into its parts, each with the benefit it gives. |
| 5 | Playground | Would I like it? | The visitor controls the light, with three presets. |
| 6 | Comparison | Why not a cheaper option? | A table against a basic lamp and the ceiling light. |
| 7 | Offer | What do I pay? | Three sets, real savings, daily cost, finish, what is included, three steps. |
| 8 | Questions | What could go wrong? | Objections answered, including "am I buying now?" |
| 9 | Form | How do I start? | The chosen set and finish stay visible beside the form. |

Commercial rules followed: one action (reserve, with no payment); the same choice carries from the offer to
the form and the email; savings and daily cost are computed from the catalogue, never typed by hand. There
are no invented reviews, sales numbers, countdown timers, stock warnings or health claims.

## Animation

| Decision | Reason |
| --- | --- |
| GSAP with ScrollTrigger for scroll-linked motion | Reliable scrubbing and cleanup across browsers. |
| CSS for the opening scene, hovers and state changes | Runs before any script finishes loading. |
| GSAP loaded after the page is usable | It is not needed to read or to reserve. |
| `position: sticky` instead of scripted pinning | Fewer layout jumps on mobile. |
| SVG product drawing instead of video or photos | A few kilobytes, sharp at any size, recoloured by CSS. |
| Calm mode for reduced motion | Light, colour and text still fade; nothing travels, zooms or loops, and GSAP is not downloaded. Windows with animation effects off falls in this mode. |

If the animation file fails to load, every section keeps readable content.

The active moment of the day is taken from the step closest to a reading line. An earlier version used
`IntersectionObserver` margins in percent, which browsers measure against the width, so on wide screens the
steps changed out of order.

## Loading

The build renders the page to HTML, so text is readable before JavaScript runs. In the current build the
compressed sizes are about 78 kB for React and the page, 45 kB for GSAP (loaded afterwards) and 5 kB of CSS.
No web fonts or images are downloaded by the demo.

## Sign-up data

```
form -> validation -> rate limit and spam checks -> MongoDB -> email -> marked as sent
                                                       \-> retry every 5 minutes if email fails
```

- The lead is stored before any email is attempted.
- The fingerprint (email, finish, set, message) is a unique index, so repeats are stored once.
- The catalogue in `shared/catalog.js` is used by the page and the API. The API rejects unknown sets.
- The price is not taken from the browser. There is no payment step.
- Logs carry no names or email addresses.

## Verification

- Automated: 8 API tests with an in-memory store and a fake mail sender.
- Manual: the build was driven in a headless Chromium browser at desktop and phone sizes, with and without
  reduced motion.

## Limits

- Not yet run against a real MongoDB server or SMTP provider.
- Not tested on physical phones, Safari or Firefox.
- The rate limit is in memory: per instance, reset on restart.
- Email delivery is "at least once"; after 10 failures a lead needs manual follow-up.
- No data retention job, analytics or A/B testing.
- The online demo is static: the form validates and sends nothing.
