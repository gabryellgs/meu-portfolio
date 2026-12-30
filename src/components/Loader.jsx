import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

gsap.registerPlugin(useGSAP);

export default function Loader() {
  const [visible, setVisible] = useState(true);
  const rootRef = useRef(null);
  const goldRef = useRef(null);
  const overlayRef = useRef(null);

  const G_PATH  = 'M 155 40 L 45 40 L 45 165 L 155 165 L 155 105 L 100 105';
  const DASH    = '475px';
  const GOLD    = '#89CFF0';
  const GOLD2   = '#B2EBF2';
  const GOLD_DIM = 'rgba(137,207,240,0.25)';

  useGSAP(() => {
    const root = rootRef.current;
    if (!root) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(root, { autoAlpha: 0, pointerEvents: 'none' });
      return;
    }

    const paths = root.querySelectorAll('.loader-g-path');
    const brackets = root.querySelectorAll('.loader-bracket');
    const ring = root.querySelector('.loader-ring');
    const axes = root.querySelectorAll('.loader-axis');
    const dots = root.querySelectorAll('.loader-dot');
    const name = root.querySelector('.loader-name');
    const role = root.querySelector('.loader-role');

    gsap.set(paths, { strokeDasharray: DASH, strokeDashoffset: DASH });
    gsap.set([brackets, ring, axes, dots, name, role], { autoAlpha: 0 });

    const timeline = gsap.timeline({ onComplete: () => setVisible(false) });
    timeline
      .to(brackets, { autoAlpha: 1, duration: 0.32, stagger: 0.05, ease: 'power2.out' }, 0)
      .to(paths, { strokeDashoffset: 0, duration: 1.35, ease: 'power2.inOut' }, 0.08)
      .to(ring, { autoAlpha: 1, duration: 0.4, ease: 'power1.out' }, 0.9)
      .to(axes, { autoAlpha: 1, duration: 0.3, stagger: 0.06, ease: 'power1.out' }, 1.05)
      .to(dots, { autoAlpha: 1, duration: 0.28, stagger: 0.08, ease: 'power1.out' }, 1.18)
      .fromTo(name, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 1.02)
      .fromTo(role, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 1.2)
      .to(overlayRef.current, { yPercent: -100, duration: 0.78, ease: 'power3.inOut' }, 1.75)
      .to(goldRef.current, { yPercent: -100, duration: 0.68, ease: 'power3.inOut' }, 1.85);
  }, { scope: rootRef });

  if (!visible) return null;

  return (
    <div ref={rootRef}>
      {/* Barra dourada atrás */}
      <div ref={goldRef} style={{
        position: 'fixed', inset: 0, zIndex: 8999,
        background: GOLD,
      }} />

      {/* Overlay escuro com o logo */}
      <div ref={overlayRef} style={{
        position: 'fixed', inset: 0, zIndex: 9000,
        background: '#08060A',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexDirection: 'column', gap: '1.5rem',
      }}>

        <svg width="240" height="240" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: 'min(240px, 65vw)', height: 'auto' }}>
          <defs>
            {/* Glow dourado */}
            <filter id="gold-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="5" result="blur"/>
              <feMerge>
                <feMergeNode in="blur"/>
                <feMergeNode in="blur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>

            <filter id="gold-glow-strong" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="9" result="b"/>
              <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>

            {/* Gradiente dourado para o traço */}
            <linearGradient id="gold-grad" x1="155" y1="40" x2="45" y2="165" gradientUnits="userSpaceOnUse">
              <stop offset="0%"   stopColor="#B2EBF2"/>
              <stop offset="45%"  stopColor="#89CFF0"/>
              <stop offset="100%" stopColor="#5C9CE6"/>
            </linearGradient>
          </defs>

          {/* ── Brackets de mira dourados ── */}
          {[
            'M 22 38 L 22 22 L 38 22',
            'M 162 22 L 178 22 L 178 38',
            'M 22 162 L 22 178 L 38 178',
            'M 162 178 L 178 178 L 178 162',
          ].map((d, i) => (
            <path key={i} d={d}
              className="loader-bracket"
              stroke="rgba(137,207,240,0.5)"
              strokeWidth="2" strokeLinecap="round" fill="none"
            />
          ))}

          {/* ── Ring externo tracejado (aparece após G terminar) ── */}
          <rect
            x="16" y="16" width="168" height="168" rx="4"
            stroke="rgba(137,207,240,0.12)" strokeWidth="1" strokeDasharray="4 7"
            fill="none"
            className="loader-ring"
          />

          {/* ── Halo forte ── */}
          <path d={G_PATH}
            className="loader-g-path"
            stroke="rgba(137,207,240,0.18)"
            strokeWidth="16" strokeLinecap="square" strokeLinejoin="miter"
            fill="none" filter="url(#gold-glow-strong)"
          />

          {/* ── Blur médio ── */}
          <path d={G_PATH}
            className="loader-g-path"
            stroke={GOLD_DIM}
            strokeWidth="9" strokeLinecap="square" strokeLinejoin="miter"
            fill="none" filter="url(#gold-glow)"
          />

          {/* ── G principal com gradiente ── */}
          <path d={G_PATH}
            className="loader-g-path"
            stroke="url(#gold-grad)"
            strokeWidth="5.5" strokeLinecap="square" strokeLinejoin="miter"
            fill="none"
          />

          {/* ── Traço inner fino (detalhe) ── */}
          <path d={G_PATH}
            className="loader-g-path"
            stroke="rgba(255,240,180,0.15)"
            strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter"
            fill="none"
          />

          {/* ── Dot no ponto de início (topo direito do G) ── */}
          <rect x="150" y="35" width="10" height="10" fill={GOLD2}
            className="loader-dot"
            filter="url(#gold-glow)"
          />

          {/* ── Dot na ponta do crossbar ── */}
          <rect x="95" y="100" width="10" height="10" fill={GOLD2}
            className="loader-dot"
            filter="url(#gold-glow)"
          />

          {/* ── Linhas de eixo horizontais (aparecem com ring) ── */}
          <line x1="16" y1="105" x2="38" y2="105"
            className="loader-axis"
            stroke="rgba(137,207,240,0.2)" strokeWidth="1" strokeDasharray="3 4"
          />
          <line x1="162" y1="105" x2="184" y2="105"
            className="loader-axis"
            stroke="rgba(137,207,240,0.2)" strokeWidth="1" strokeDasharray="3 4"
          />
        </svg>

        {/* Nome + cargo */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px' }}>
          <p style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: '0.72rem', letterSpacing: '0.35em',
            color: 'rgba(137,207,240,0.7)', textTransform: 'uppercase',
          }} className="loader-name">
            Gabryell Gonçalves
          </p>
          <p style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: '0.58rem', letterSpacing: '0.2em',
            color: 'rgba(137,207,240,0.35)', textTransform: 'uppercase',
          }} className="loader-role">
            Full Stack Developer
          </p>
        </div>
      </div>
    </div>
  );
}
