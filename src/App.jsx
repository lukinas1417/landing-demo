import { useEffect, useState } from 'react';
import { FAQ, FIT, MODULES, PAINS } from './content.js';
import LeadForm from './LeadForm.jsx';
import VideoBlock from './VideoBlock.jsx';

// Shows the bottom button between the video and the form.
function useStickyButton() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => {
      const top = document.querySelector('.hero').getBoundingClientRect().bottom;
      const form = document.getElementById('signup').getBoundingClientRect().top;
      setVisible(top < 0 && form > window.innerHeight);
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return visible;
}

// Each section opens with a "formula bar", the thread that guides the reader down the page.
function Section({ id, formula, title, children }) {
  return (
    <section id={id}>
      <p className="formula" aria-hidden="true"><span>fx</span>{formula}</p>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

const Next = ({ children }) => <p className="next"><a href="#signup">{children} →</a></p>;

export default function App() {
  const sticky = useStickyButton();
  return (
    <>
      <p className="demo-note">
        Demo by <a href="https://lukinas1417.github.io/">Lucas de Mélo Berra</a>. The course, price and offer are fictional.
      </p>
      <header className="hero">
        <p className="brand">Cellwise</p>
        <h1>Stop rebuilding the same report. <mark>Build a dashboard once.</mark></h1>
        <p className="lead">A practical spreadsheet course for people who work with numbers and want their Friday back.</p>
        <VideoBlock />
      </header>
      <main>
        <Section id="why" formula="=IF(report=&quot;manual&quot;, &quot;hours lost&quot;)" title="Does this sound familiar?">
          <table className="compare">
            <thead><tr><th scope="col">Today</th><th scope="col">After the course</th></tr></thead>
            <tbody>
              {PAINS.map(([before, after]) => <tr key={before}><td>{before}</td><td>{after}</td></tr>)}
            </tbody>
          </table>
          <Next>I want the right-hand column</Next>
        </Section>

        <Section id="outline" formula="=SUM(modules)" title="Five modules, one working dashboard">
          <ol className="modules">
            {MODULES.map((module) => (
              <li key={module.n}>
                <span className="ref">{module.n}</span>
                <div><h3>{module.name}</h3><p>{module.you}</p></div>
                <span className="time">{module.time}</span>
              </li>
            ))}
          </ol>
          <Next>Start with module 1</Next>
        </Section>

        <Section id="fit" formula="=FILTER(people, fit=TRUE)" title="Is it for you?">
          <div className="fit">
            <div><h3>Yes, if</h3><ul className="yes">{FIT.yes.map((item) => <li key={item}>{item}</li>)}</ul></div>
            <div><h3>Not yet, if</h3><ul className="no">{FIT.no.map((item) => <li key={item}>{item}</li>)}</ul></div>
          </div>
        </Section>

        <Section id="proof" formula="=VERIFY(results)" title="Who teaches it, and what students say">
          <p className="placeholder">
            The instructor’s real story, photo and verifiable student results go here. This demo shows no invented testimonials or numbers.
          </p>
        </Section>

        <Section id="offer" formula="=price" title="What you get">
          <div className="offer">
            <ul>
              <li>5 modules, about 8 hours of video</li>
              <li>Practice files for every lesson</li>
              <li>A dashboard template you can adapt</li>
              <li>7-day refund (sample policy)</li>
            </ul>
            <p className="price"><strong>US$ 49</strong><span>one payment · sample price</span></p>
            <a className="button" href="#signup">Save my spot</a>
          </div>
        </Section>

        <Section id="faq" formula="=HELP()" title="Before you decide">
          {FAQ.map(([question, answer]) => (
            <details key={question}><summary>{question}</summary><p>{answer}</p></details>
          ))}
        </Section>

        <Section id="signup" formula="=START(today)" title="Save your spot">
          <p>Leave your details and receive the next steps by email. No payment on this form.</p>
          <LeadForm />
        </Section>
      </main>
      <footer>
        <p>Demo page: React, Express, MongoDB and email notification.</p>
      </footer>
      {sticky && <a className="button sticky" href="#signup">Save my spot</a>}
    </>
  );
}
