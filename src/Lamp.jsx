import { useId } from 'react';

// Colour temperature to a screen colour, interpolated between reference points.
const STOPS = [[2200, [255, 147, 41]], [3200, [255, 190, 118]], [4300, [255, 228, 196]], [6000, [214, 232, 255]]];

export function kelvinToColor(kelvin) {
  const k = Math.min(Math.max(kelvin, STOPS[0][0]), STOPS.at(-1)[0]);
  const index = STOPS.findIndex(([stop]) => stop >= k);
  const [highK, high] = STOPS[Math.max(index, 1)];
  const [lowK, low] = STOPS[Math.max(index, 1) - 1];
  const mix = (k - lowK) / (highK - lowK);
  return `rgb(${low.map((channel, i) => Math.round(channel + (high[i] - channel) * mix)).join(' ')})`;
}

// The product, drawn in SVG: colour, power, head angle and finish animate through CSS transitions.
export default function Lamp({ kelvin = 3200, power = 1, tilt = 0, body = '#6f7480', draw = false, scrub = false }) {
  const id = useId();
  const style = { '--light': kelvinToColor(kelvin), '--power': power, '--tilt': `${tilt}deg`, '--body': body };
  return (
    <svg className={`lamp${draw ? ' draw' : ''}${scrub ? ' scrub' : ''}`} style={style} viewBox="0 0 400 440" role="img" aria-label="Desk lamp">
      <defs>
        <linearGradient id={`${id}beam`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--light)', stopOpacity: 0.85 }} />
          <stop offset="1" style={{ stopColor: 'var(--light)', stopOpacity: 0 }} />
        </linearGradient>
        <radialGradient id={`${id}pool`}>
          <stop offset="0" style={{ stopColor: 'var(--light)', stopOpacity: 0.9 }} />
          <stop offset="1" style={{ stopColor: 'var(--light)', stopOpacity: 0 }} />
        </radialGradient>
      </defs>
      <ellipse className="glow" cx="262" cy="392" rx="150" ry="34" fill={`url(#${id}pool)`} />
      <path className="frame" pathLength="1" d="M92 396 L70 250 L176 112 L240 124" />
      <ellipse className="solid" cx="100" cy="401" rx="62" ry="13" />
      <circle className="solid" cx="70" cy="250" r="11" />
      <circle className="solid" cx="176" cy="112" r="11" />
      <g className="head">
        <path className="glow beam" d="M219 152 L303 168 L392 398 L132 398 Z" fill={`url(#${id}beam)`} />
        <path className="solid" d="M224 112 C262 90 314 108 316 168 L210 148 C208 134 213 121 224 112 Z" />
        <path className="bulb" d="M219 151 L305 167" />
      </g>
    </svg>
  );
}
