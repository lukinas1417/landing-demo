import { useState } from 'react';
import { DEFAULT_PLAN, FINISHES, findPlan } from '../shared/catalog.js';
import Anatomy from './Anatomy.jsx';
import Compare from './Compare.jsx';
import { BRAND, COMPARE, FACTS, FAQ, HERO, MOMENTS, PRESETS } from './content.js';
import { useActiveStep, useCountUp, usePageScroll } from './hooks.js';
import Lamp from './Lamp.jsx';
import LeadForm from './LeadForm.jsx';
import { dayScrub, heroDepth, pageDetails, reducedMotion, useMotion } from './motion.js';
import Offer from './Offer.jsx';

// The first screen plays like a short film: the lamp is drawn, switches on and lights the headline.
function Hero() {
  const [on, setOn] = useState(true);
  const ref = useMotion(heroDepth);
  return (
    <header className={on ? 'hero' : 'hero off'} ref={ref}>
      <div className="hero-copy">
        <p className="brand">{BRAND}</p>
        <h1>
          {HERO.title.map((word, i) => (
            <span className="word" key={word}><span style={{ '--i': i }}>{word}</span> </span>
          ))}
        </h1>
        <p className="lead">{HERO.lead}</p>
        <div className="actions">
          <a className="button magnet" href="#offer">{HERO.cta}</a>
          <button type="button" className="switch" aria-pressed={on} onClick={() => setOn(!on)}>
            <span className="knob" />
            {on ? 'Turn it off' : 'Turn it on'}
          </button>
        </div>
      </div>
      <div className="hero-lamp"><Lamp draw power={on ? 1 : 0} kelvin={3400} /></div>
      <ul className="assurances">{HERO.assurances.map((item) => <li key={item}>{item}</li>)}</ul>
    </header>
  );
}

// The lamp stays on screen while the text scrolls by and changes it.
function Day() {
  const [stepsRef, active] = useActiveStep();
  const motionRef = useMotion(dayScrub);
  const [still, setStill] = useState(false);
  const moment = MOMENTS[active];
  // With motion, GSAP blends the lamp continuously. With reduced motion, it cross-fades between moments.
  const setRefs = (element) => {
    stepsRef.current = element;
    motionRef.current = element;
    if (element && !still && reducedMotion()) setStill(true);
  };
  return (
    <section id="day" className="day" ref={setRefs} data-moment={active}>
      <div className="stage">
        <p className="clock" key={still ? moment.time : 'live'}>{still ? moment.time : MOMENTS[0].time}</p>
        <Lamp {...(still ? moment : MOMENTS[0])} scrub={!still} />
        <ol className="dots" aria-hidden="true">
          {MOMENTS.map((item, i) => <li key={item.name} className={i === active ? 'on' : ''}>{item.name}</li>)}
        </ol>
      </div>
      <div className="moments">
        {MOMENTS.map((item, i) => (
          <article key={item.name} data-step={i} className={i === active ? 'on' : ''}>
            <p className="tag">{item.time} · {item.name} · {item.kelvin} K</p>
            <h2>{item.title}</h2>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Playground({ finish }) {
  const [light, setLight] = useState({ kelvin: 3200, power: 70 });
  const set = (key) => (event) => setLight({ ...light, [key]: Number(event.target.value) });
  return (
    <section className="play">
      <h2>Your turn. Move the light.</h2>
      <Lamp kelvin={light.kelvin} power={light.power / 100} body={finish.body} />
      <div className="sliders">
        <div className="presets" role="group" aria-label="Ready-made settings">
          {PRESETS.map(({ name, kelvin, power }) => (
            <button type="button" key={name} aria-pressed={light.kelvin === kelvin && light.power === power} onClick={() => setLight({ kelvin, power })}>{name}</button>
          ))}
        </div>
        <label>
          <span>Warmth <output>{light.kelvin} K</output></span>
          <input className="warmth" type="range" min="2200" max="6000" step="100" value={light.kelvin} onChange={set('kelvin')} />
        </label>
        <label>
          <span>Brightness <output>{light.power}%</output></span>
          <input type="range" min="5" max="100" value={light.power} onChange={set('power')} />
        </label>
        <a className="button magnet" href="#offer">I want this light</a>
      </div>
    </section>
  );
}

function Table() {
  return (
    <section className="compare">
      <h2>What changes on your desk.</h2>
      <table>
        <thead>
          <tr><td />{COMPARE.columns.map((name) => <th scope="col" key={name}>{name}</th>)}</tr>
        </thead>
        <tbody>
          {COMPARE.rows.map(([label, ...values]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {values.map((yes, i) => (
                <td key={COMPARE.columns[i]}><span className={yes ? 'mark yes' : 'mark'} role="img" aria-label={yes ? 'Yes' : 'No'}>{yes ? '✓' : '–'}</span></td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function Fact({ value, unit, label }) {
  const [ref, shown] = useCountUp(value);
  return (
    <li ref={ref}>
      <strong>{shown}<small>{unit}</small></strong>
      <span>{label}</span>
    </li>
  );
}

export default function App() {
  const [choice, setChoice] = useState({ plan: DEFAULT_PLAN, interest: FINISHES[0].name });
  const choose = (key, value) => setChoice((current) => ({ ...current, [key]: value }));
  const plan = findPlan(choice.plan);
  const finish = FINISHES.find((item) => item.name === choice.interest);
  const sticky = usePageScroll();
  const ref = useMotion(pageDetails);
  return (
    <div ref={ref}>
      <div className="progress" aria-hidden="true" />
      <p className="demo-note">
        Demo by <a href="https://lukinas1417.github.io/">Lucas de Mélo Berra</a>. Fictional product, prices and policies.
      </p>
      <Hero />
      <main>
        <Compare />
        <Day />
        <Anatomy />
        <Playground finish={finish} />
        <Table />
        <ul className="facts">{FACTS.map((fact) => <Fact key={fact.label} {...fact} />)}</ul>
        <Offer finish={finish} plan={plan} onChoice={choose} />
        <section className="faq">
          <h2>Before you decide</h2>
          {FAQ.map(([question, answer]) => (
            <details key={question}><summary>{question}</summary><p>{answer}</p></details>
          ))}
        </section>
        <section id="signup" className="signup">
          <div className="summary">
            <h2>Your evening could look different.</h2>
            <p>Reserve now, decide when the details arrive by email.</p>
            <Lamp kelvin={2700} power={0.7} body={finish.body} />
            <p className="chosen"><b>{plan.name}</b> in {finish.name} · US$ {plan.price}</p>
          </div>
          <LeadForm {...choice} onChoice={choose} />
        </section>
      </main>
      <footer>Demo page: React, GSAP, Express, MongoDB and email notification.</footer>
      <a className={sticky ? 'button sticky show' : 'button sticky'} href="#offer" tabIndex={sticky ? 0 : -1} aria-hidden={!sticky}>
        Reserve · US$ {plan.price}
      </a>
    </div>
  );
}
