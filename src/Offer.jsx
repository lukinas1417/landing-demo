import { useEffect, useRef, useState } from 'react';
import { centsPerDay, FINISHES, PLANS, saving, WARRANTY_YEARS } from '../shared/catalog.js';
import { INCLUDED, STEPS } from './content.js';
import Lamp from './Lamp.jsx';
import { reducedMotion } from './motion.js';

// The price rolls from the old value to the new one, so the change is noticed.
function Price({ value }) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    if (reducedMotion()) {
      setShown(value);
      return undefined;
    }
    const begin = from.current;
    const start = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const t = Math.min(Math.max((now - start) / 450, 0), 1);
      from.current = Math.round(begin + (value - begin) * (1 - (1 - t) ** 3));
      setShown(from.current);
      if (t < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return <strong aria-live="polite">US$ {shown}</strong>;
}

export default function Offer({ finish, plan, onChoice }) {
  return (
    <section id="offer" className="offer">
      <div className="offer-lamp" data-lamps={plan.lamps}>
        {Array.from({ length: plan.lamps }, (_, i) => (
          <div key={i} style={{ '--i': i }}><Lamp kelvin={3200} power={0.8} body={finish.body} /></div>
        ))}
      </div>
      <div>
        <h2>Choose your set.</h2>
        <fieldset className="plans">
          <legend className="sr">Set</legend>
          {PLANS.map((item) => (
            <label key={item.id} className={item.id === plan.id ? 'on' : ''}>
              <input type="radio" name="set" checked={item.id === plan.id} onChange={() => onChoice('plan', item.id)} />
              <span className="name">{item.name}{saving(item) > 0 && <em>save US$ {saving(item)}</em>}</span>
              <span className="amount">US$ {item.price}</span>
              <span className="pitch">{item.pitch}</span>
            </label>
          ))}
        </fieldset>
        <fieldset className="finishes">
          <legend>Finish: <b>{finish.name}</b></legend>
          {FINISHES.map((item) => (
            <label key={item.name} style={{ '--swatch': item.body }}>
              <input type="radio" name="finish" checked={item.name === finish.name} onChange={() => onChoice('interest', item.name)} />
              <span className="sr">{item.name}</span>
            </label>
          ))}
        </fieldset>
        <p className="price">
          <Price value={plan.price} />
          <span>About {centsPerDay(plan)} cents a day for each lamp over the {WARRANTY_YEARS}-year warranty. Sample prices.</span>
        </p>
        <a className="button magnet wide" href="#signup">Reserve {plan.name.toLowerCase()} · no payment now</a>
        <ul className="items">{INCLUDED.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>
      <ol className="steps">
        {STEPS.map(([title, text], i) => (
          <li key={title}><b>{i + 1}</b><h3>{title}</h3><p>{text}</p></li>
        ))}
      </ol>
    </section>
  );
}
