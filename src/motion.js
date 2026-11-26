// Scroll and pointer animation with GSAP. It loads after the page is usable, and only for visitors who
// have not asked their system to reduce motion. Without it, every section still shows its final state.
import { useEffect, useRef } from 'react';
import { MOMENTS } from './content.js';
import { kelvinToColor } from './Lamp.jsx';

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let library;
const loadGsap = () => {
  library ||= Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
    gsap.registerPlugin(ScrollTrigger);
    return gsap;
  });
  return library;
};

// Runs `setup` inside a GSAP context tied to the returned element, and undoes it on unmount.
export function useMotion(setup) {
  const ref = useRef(null);
  useEffect(() => {
    if (reducedMotion()) return undefined;
    let context;
    let cleanup;
    let cancelled = false;
    loadGsap()
      .then((gsap) => {
        if (cancelled) return;
        context = gsap.context(() => {
          cleanup = setup(gsap, ref.current);
        }, ref);
      })
      .catch(() => {}); // the page works without the animation file
    return () => {
      cancelled = true;
      cleanup?.();
      context?.revert();
    };
    // The setup function reads only the DOM, so it runs once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return ref;
}

const mix = (a, b, t) => a + (b - a) * t;
// Round once, so the hour and the minutes always belong to the same instant.
const clock = (value) => {
  const total = Math.round(value);
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
};

// Blends lamp and clock continuously between the moments, following the scroll position.
export function dayScrub(gsap, section) {
  const lamp = section.querySelector('.stage .lamp');
  const time = section.querySelector('.clock');
  const state = { at: 0 };
  const paint = () => {
    const index = Math.min(Math.floor(state.at), MOMENTS.length - 2);
    const t = state.at - index;
    const from = MOMENTS[index];
    const to = MOMENTS[index + 1];
    lamp.style.setProperty('--light', kelvinToColor(mix(from.kelvin, to.kelvin, t)));
    lamp.style.setProperty('--power', mix(from.power, to.power, t));
    lamp.style.setProperty('--tilt', `${mix(from.tilt, to.tilt, t)}deg`);
    time.textContent = clock(mix(from.minutes, to.minutes, t));
  };
  const articles = section.querySelectorAll('[data-step]');
  const narrow = window.matchMedia('(max-width: 52rem)').matches;
  const line = narrow ? '77%' : '50%';
  gsap.to(state, {
    at: MOMENTS.length - 1,
    ease: 'none',
    onUpdate: paint,
    scrollTrigger: { trigger: articles[0], start: `center ${line}`, endTrigger: articles[articles.length - 1], end: `center ${line}`, scrub: 0.6 },
  });
}

// The lamp comes apart as the visitor scrolls, and each label appears with its part.
export function explode(gsap, section) {
  const timeline = gsap.timeline({ scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: 0.5 } });
  section.querySelectorAll('[data-part]').forEach((part, i) => {
    const note = section.querySelector(`[data-note="${part.dataset.part}"]`);
    timeline
      .fromTo(part, { x: 0, y: 0 }, { x: Number(part.dataset.x), y: Number(part.dataset.y), duration: 1, ease: 'power2.inOut' }, i * 0.7)
      .fromTo(note, { autoAlpha: 0.12, x: 30 }, { autoAlpha: 1, x: 0, duration: 0.6 }, i * 0.7 + 0.35);
  });
  timeline.to({}, { duration: 0.6 }); // hold the open view before leaving
}

export function heroDepth(gsap, hero) {
  const scrub = { trigger: hero, start: 'top top', end: 'bottom top', scrub: true };
  gsap.to(hero.querySelector('.hero-lamp'), { yPercent: 22, scale: 1.12, ease: 'none', scrollTrigger: scrub });
  gsap.to(hero.querySelector('.hero-copy'), { yPercent: -14, opacity: 0.15, ease: 'none', scrollTrigger: { ...scrub } });
}

// Headings are uncovered from left to right, like light moving across them. Buttons lean toward the pointer.
export function pageDetails(gsap, root) {
  root.querySelectorAll('main h2').forEach((heading) => {
    if (heading.closest('.day')) return;
    gsap.fromTo(
      heading,
      { clipPath: 'inset(-10% 100% -10% 0)' },
      { clipPath: 'inset(-10% 0% -10% 0)', duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: heading, start: 'top 85%', once: true } },
    );
  });
  gsap.utils.toArray('.compare tbody tr').forEach((row) => {
    gsap.from(row.querySelectorAll('.mark'), {
      scale: 0, rotate: -90, duration: 0.5, ease: 'back.out(2)', stagger: 0.12,
      scrollTrigger: { trigger: row, start: 'top 85%', once: true },
    });
  });
  gsap.from('.steps li', { '--line': 0, duration: 0.9, stagger: 0.35, ease: 'power2.out', scrollTrigger: { trigger: '.steps', start: 'top 80%', once: true } });

  if (!window.matchMedia('(pointer: fine)').matches) return undefined;
  const removers = [...root.querySelectorAll('.magnet')].map((button) => {
    const x = gsap.quickTo(button, 'x', { duration: 0.4, ease: 'power3' });
    const y = gsap.quickTo(button, 'y', { duration: 0.4, ease: 'power3' });
    const move = (event) => {
      const box = button.getBoundingClientRect();
      x((event.clientX - box.left - box.width / 2) * 0.2);
      y((event.clientY - box.top - box.height / 2) * 0.35);
    };
    const leave = () => {
      x(0);
      y(0);
    };
    button.addEventListener('pointermove', move);
    button.addEventListener('pointerleave', leave);
    return () => {
      button.removeEventListener('pointermove', move);
      button.removeEventListener('pointerleave', leave);
    };
  });
  return () => removers.forEach((remove) => remove());
}
