import { useEffect, useRef, useState } from 'react';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Index of the child marked [data-step] that is crossing the middle of the screen.
export function useActiveStep() {
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(Number(entry.target.dataset.step));
      },
      // On narrow screens the lamp covers the top, so the reading line sits lower.
      { rootMargin: window.matchMedia('(max-width: 52rem)').matches ? '-75% 0px -24% 0px' : '-50% 0px -49% 0px' },
    );
    ref.current.querySelectorAll('[data-step]').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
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
