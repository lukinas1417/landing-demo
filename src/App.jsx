import { useState } from 'react';
import { BRAND, FACTS, FAQ, FINISHES, HERO, MOMENTS, OFFER } from './content.js';
import { useActiveStep, useCountUp, usePageScroll } from './hooks.js';
import Lamp from './Lamp.jsx';
import LeadForm from './LeadForm.jsx';

// The first screen plays like a short film: the lamp is drawn, switches on and lights the headline.
function Hero() {
  const [on, setOn] = useState(true);
  return (
    <header className={on ? 'hero' : 'hero off'}>
      <div className="hero-copy">
        <p className="brand">{BRAND}</p>
        <h1>
          {HERO.title.map((word, i) => (
            <span className="word" key={word}><span style={{ '--i': i }}>{word}</span> </span>
          ))}
        </h1>
        <p className="lead">{HERO.lead}</p>
        <div className="actions">
          <a className="button" href="#signup">{HERO.cta}</a>
          <button type="button" className="switch" aria-pressed={on} onClick={() => setOn(!on)}>
            <span className="knob" />
            {on ? 'Turn it off' : 'Turn it on'}
          </button>
        </div>
      </div>
      <div className="hero-lamp"><Lamp draw power={on ? 1 : 0} kelvin={3400} /></div>
      <a className="scroll-cue" href="#day">See it through a day</a>
    </header>
  );
}

// The lamp stays on screen while the text scrolls by and changes it.
function Day() {
  const [ref, active] = useActiveStep();
  const moment = MOMENTS[active];
  return (
    <section id="day" className="day" ref={ref} data-moment={active}>
      <div className="stage">
        <p className="clock" key={moment.time}>{moment.time}</p>
        <Lamp {...moment} />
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
  const [kelvin, setKelvin] = useState(3200);
  const [power, setPower] = useState(70);
  return (
    <section className="play">
      <h2>Your turn. Move the light.</h2>
      <Lamp kelvin={kelvin} power={power / 100} body={finish.body} />
      <div className="sliders">
        <label>
          <span>Warmth <output>{kelvin} K</output></span>
          <input className="warmth" type="range" min="2200" max="6000" step="100" value={kelvin} onChange={(e) => setKelvin(Number(e.target.value))} />
        </label>
        <label>
          <span>Brightness <output>{power}%</output></span>
          <input type="range" min="5" max="100" value={power} onChange={(e) => setPower(Number(e.target.value))} />
        </label>
        <a className="button" href="#offer">I like this light</a>
      </div>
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

function Offer({ finish, onFinish }) {
  return (
    <section id="offer" className="offer">
      <div className="offer-lamp"><Lamp kelvin={3400} power={0.8} body={finish.body} /></div>
      <div>
        <h2>Make it yours.</h2>
        <fieldset className="finishes">
          <legend>Finish: <b>{finish.name}</b></legend>
          {FINISHES.map((item) => (
            <label key={item.name} style={{ '--swatch': item.body }}>
              <input type="radio" name="finish" checked={item.name === finish.name} onChange={() => onFinish(item)} />
              <span className="sr">{item.name}</span>
            </label>
          ))}
        </fieldset>
        <ul className="items">{OFFER.items.map((item) => <li key={item}>{item}</li>)}</ul>
        <p className="price"><strong>{OFFER.price}</strong><span>{OFFER.note}</span></p>
        <a className="button" href="#signup">Reserve in {finish.name}</a>
      </div>
    </section>
  );
}

export default function App() {
  const [finish, setFinish] = useState(FINISHES[0]);
  const sticky = usePageScroll();
  return (
    <>
      <div className="progress" aria-hidden="true" />
      <p className="demo-note">
        Demo by <a href="https://lukinas1417.github.io/">Lucas de Mélo Berra</a>. Fictional product and offer.
      </p>
      <Hero />
      <main>
        <Day />
        <Playground finish={finish} />
        <ul className="facts">{FACTS.map((fact) => <Fact key={fact.label} {...fact} />)}</ul>
        <Offer finish={finish} onFinish={setFinish} />
        <section className="faq">
          <h2>Before you decide</h2>
          {FAQ.map(([question, answer]) => (
            <details key={question}><summary>{question}</summary><p>{answer}</p></details>
          ))}
        </section>
        <section id="signup" className="signup">
          <h2>Reserve yours</h2>
          <p>Leave your details and receive the next steps by email.</p>
          {/* A new finish remounts the form with that choice already selected. */}
          <LeadForm key={finish.name} interest={finish.name} />
        </section>
      </main>
      <footer>Demo page: React, Express, MongoDB and email notification.</footer>
      <a className={sticky ? 'button sticky show' : 'button sticky'} href="#signup" tabIndex={sticky ? 0 : -1} aria-hidden={!sticky}>
        {HERO.cta} · {OFFER.price}
      </a>
    </>
  );
}
