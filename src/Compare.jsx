import { useState } from 'react';
import { PROBLEM } from './content.js';
import Lamp from './Lamp.jsx';

// The same desk under two kinds of light. `lit` switches between the flat room light and the lamp.
function Desk({ lit }) {
  return (
    <div className={lit ? 'desk lit' : 'desk'} aria-hidden="true">
      <div className="top" />
      <div className="screen-glare" />
      <div className="monitor"><i /><i /><i /><i /></div>
      <div className="book" />
      {lit ? <Lamp kelvin={2900} power={0.85} tilt={6} /> : <div className="ceiling" />}
    </div>
  );
}

// Drag (or use the arrow keys on) the handle to wipe between both scenes.
export default function Compare() {
  const [split, setSplit] = useState(54);
  return (
    <section className="problem">
      <h2>{PROBLEM.title}</h2>
      <p className="intro">{PROBLEM.text}</p>
      <div className="wipe" style={{ '--split': `${split}%` }}>
        <Desk />
        <div className="after"><Desk lit /></div>
        <span className="label left">{PROBLEM.after}</span>
        <span className="label right">{PROBLEM.before}</span>
        <div className="handle" aria-hidden="true" />
        <input type="range" min="0" max="100" value={split} onChange={(e) => setSplit(Number(e.target.value))} aria-label="Compare the two kinds of light" />
      </div>
      <dl className="pains">
        {PROBLEM.points.map(([pain, answer]) => (
          <div key={pain}><dt>{pain}</dt><dd>{answer}</dd></div>
        ))}
      </dl>
    </section>
  );
}
