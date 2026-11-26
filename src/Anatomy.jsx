import { PARTS } from './content.js';
import { explode, useMotion } from './motion.js';

// Where each part travels when the lamp opens. The markup starts closed; without animation CSS opens it.
const MOVES = { shell: [40, -75], diffuser: [34, 42], arm: [-38, -8], dial: [66, -46], base: [0, 44] };
const part = (id) => ({ 'data-part': id, 'data-x': MOVES[id][0], 'data-y': MOVES[id][1], style: { '--x': `${MOVES[id][0]}px`, '--y': `${MOVES[id][1]}px` } });

export default function Anatomy() {
  const ref = useMotion(explode);
  return (
    <section className="anatomy" ref={ref}>
      <div className="anatomy-view">
        <div>
          <h2>Every part earns its place.</h2>
          <svg viewBox="-20 0 460 500" role="img" aria-label="The lamp opened into its parts">
            <g {...part('arm')} className="piece arm">
              <path d="M92 396 L70 250 L176 112 L240 124" />
              <circle cx="70" cy="250" r="11" />
              <circle cx="176" cy="112" r="11" />
            </g>
            <g {...part('base')} className="piece">
              <ellipse cx="100" cy="408" rx="62" ry="13" className="dark" />
              <ellipse cx="100" cy="399" rx="62" ry="13" />
            </g>
            <g {...part('dial')} className="piece">
              <circle cx="132" cy="398" r="15" className="dark" />
              <circle cx="132" cy="398" r="7" className="amber" />
            </g>
            <g {...part('diffuser')} className="piece">
              <path d="M219 152 L305 167" className="strip" />
              <path d="M219 166 L305 181" className="glass" />
            </g>
            <g {...part('shell')} className="piece">
              <path d="M224 112 C262 90 314 108 316 168 L210 148 C208 134 213 121 224 112 Z" />
            </g>
          </svg>
        </div>
        <ul>
          {PARTS.map((item) => (
            <li key={item.id} data-note={item.id}><h3>{item.title}</h3><p>{item.text}</p></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
