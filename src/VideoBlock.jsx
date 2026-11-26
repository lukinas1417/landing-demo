import { useEffect, useState } from 'react';
import { VIDEO } from './content.js';

const TOTAL = VIDEO.scenes.length * VIDEO.sceneSeconds;

// Video first. The button appears after a short watch, and a text link is always there for people who prefer to read.
export default function VideoBlock() {
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setInterval(() => setTime((value) => Math.min(value + 0.25, TOTAL)), 250);
    return () => clearInterval(timer);
  }, [playing]);

  useEffect(() => {
    if (time >= VIDEO.ctaAfter) setReady(true);
    if (time >= TOTAL) setPlaying(false);
  }, [time]);

  // An external video cannot report its time here, so the button is shown from the start.
  const showButton = ready || Boolean(VIDEO.src);
  const scene = VIDEO.scenes[Math.min(Math.floor(time / VIDEO.sceneSeconds), VIDEO.scenes.length - 1)];
  const toggle = () => {
    if (time >= TOTAL) setTime(0);
    setPlaying((value) => !value);
  };

  return (
    <div className="video">
      <div className="screen">
        {VIDEO.src.endsWith('.mp4') ? (
          <video src={VIDEO.src} controls playsInline preload="metadata" />
        ) : VIDEO.src ? (
          <iframe src={VIDEO.src} title="Course presentation" loading="lazy" allow="fullscreen; picture-in-picture" />
        ) : (
          <>
            <div className="scene" key={scene.cell} aria-live="polite">
              <span className="ref">{scene.cell}</span>
              <strong>{scene.title}</strong>
              <span>{scene.text}</span>
            </div>
            <button type="button" className={playing ? 'play small' : 'play'} onClick={toggle}>
              {playing ? 'Pause' : time >= TOTAL ? 'Watch again' : time > 0 ? 'Continue' : `▶ Watch (${TOTAL} s)`}
            </button>
            <div className="progress" style={{ width: `${(time / TOTAL) * 100}%` }} />
          </>
        )}
      </div>
      <div className="under-video">
        {showButton ? (
          <a className="button" href="#signup">I want to build my dashboard</a>
        ) : (
          <p className="hint">Watch for a few seconds, or <a href="#why">read the page instead</a>.</p>
        )}
      </div>
    </div>
  );
}
