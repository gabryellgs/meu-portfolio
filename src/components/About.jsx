import { useEffect, useRef } from 'react';
import { Reveal } from './Reveal.jsx';
import SoftSkillsCardStack from './SoftSkillsCardStack.jsx';

/* Word-by-word mask reveal (exatamente como anish7.me) */
function MaskTagline({ text }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        el.querySelectorAll('.word-inner').forEach((s, i) =>
          setTimeout(() => s.classList.add('visible'), i * 75)
        );
      }
    }, { threshold: 0.25 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <h2 className="about-tagline" ref={ref}>
      {text.split(' ').map((word, i) => (
        <span key={i} className="word">
          <span className="word-inner">{word}</span>
        </span>
      ))}
    </h2>
  );
}

/* Contador animado */
function Counter({ target, suffix = '' }) {
  const ref = useRef(null);
  const done = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !done.current) {
        done.current = true;
        const dur = 1800, start = performance.now();
        const tick = (now) => {
          const p = Math.min((now - start) / dur, 1);
          const ease = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(ease * target) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.5 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [target, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}

export default function About() {
  return (
    <>
      {/* ══════════ STICKY GREEN SECTION (anish7.me style) ══════════ */}
      <div className="about-sticky-wrap" id="sobre">
        <div className="about-sticky">
          <div className="about-sticky-inner">

            <MaskTagline text="Ajudando marcas a se destacarem na era digital. Juntos vamos definir o novo padrão. Sem enrolação, sempre na vanguarda." />

            <p className="about-sub-text">
              A combinação da minha paixão por design, código e interação me coloca
              em um lugar único no mundo do desenvolvimento web.
            </p>



            {/* Soft Skills - CardStack Carousel */}
            <SoftSkillsCardStack />
          </div>
        </div>
      </div>


    </>
  );
}
