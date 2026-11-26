import { useEffect, useRef, useState } from 'react';

const NARROW = '(max-width: 52rem)';
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Index of the child marked [data-step] whose centre is closest to the reading line. It depends only on the
// scroll position, so it moves in order in both directions at any screen shape.
export function useActiveStep() {
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const steps = [...ref.current.querySelectorAll('[data-step]')];
    let frame = 0;
    const update = () => {
      frame = 0;
      // On narrow screens the lamp covers the top, so the reading line sits lower.
      const line = window.innerHeight * (window.matchMedia(NARROW).matches ? 0.77 : 0.5);
      const distances = steps.map((step) => {
        const box = step.getBoundingClientRect();
        return Math.abs(box.top + box.height / 2 - line);
      });
      setActive(distances.indexOf(Math.min(...distances)));
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
  return [ref, active];
}

// Counts from zero the first time the number is seen. Without JavaScript the final value is already there.
export function useCountUp(target, duration = 1400) {
  const ref = useRef(null);
  const [value, setValue] = useState(target);
  useEffect(() => {
    if (reducedMotion()) return undefined;
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min(Math.max((now - start) / duration, 0), 1);
          setValue(Math.round(target * (1 - (1 - progress) ** 3)));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target, duration]);
  return [ref, value];
}

// Page scroll progress (CSS variable --scroll) and whether the bottom button should show.
export function usePageScroll() {
  const [sticky, setSticky] = useState(false);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty('--scroll', max > 0 ? window.scrollY / max : 0);
      // The button waits until the day story is over, so it never covers its text.
      const pastStory = document.getElementById('day').getBoundingClientRect().bottom < window.innerHeight / 2;
      // Hidden where the page already shows its own reserve buttons.
      const offer = document.getElementById('offer').getBoundingClientRect();
      const form = document.getElementById('signup').getBoundingClientRect();
      const covered = (offer.top < window.innerHeight && offer.bottom > 0) || form.top < window.innerHeight;
      setSticky(pastStory && !covered);
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
  return sticky;
}
