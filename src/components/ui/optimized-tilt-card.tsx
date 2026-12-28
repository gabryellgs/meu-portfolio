import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

gsap.registerPlugin(useGSAP);

interface OptimizedTiltCardProps {
  children: ReactNode;
  className?: string;
}

export default function OptimizedTiltCard({ children, className }: OptimizedTiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useGSAP((_, contextSafe) => {
    const card = cardRef.current;
    if (!card) return;
    const safe: <T extends Function>(fn: T) => T = contextSafe ?? ((fn) => fn);
    const glare = card.querySelector<HTMLElement>('.service-card-glare');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let touchHeld = false;

    const handleMove = safe((event: PointerEvent) => {
      if (reduceMotion || (event.pointerType === 'touch' && !touchHeld)) return;

      const rect = card.getBoundingClientRect();
      const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
      const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));

      gsap.to(card, {
        rotationX: (0.5 - y) * 12,
        rotationY: (x - 0.5) * 14,
        '--pointer-x': `${x * 100}%`,
        '--pointer-y': `${y * 100}%`,
        transformPerspective: 900,
        transformOrigin: 'center center',
        duration: 0.32,
        ease: 'power3.out',
        overwrite: 'auto',
      });
      if (glare) gsap.to(glare, { opacity: 1, duration: 0.2, overwrite: 'auto' });
    });

    const reset = safe(() => {
      touchHeld = false;
      gsap.to(card, {
        rotationX: 0,
        rotationY: 0,
        '--pointer-x': '50%',
        '--pointer-y': '50%',
        duration: 0.55,
        ease: 'power3.out',
        overwrite: 'auto',
      });
      if (glare) gsap.to(glare, { opacity: 0, duration: 0.25, overwrite: 'auto' });
    });

    const handleEnter = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') handleMove(event);
    };
    const handleDown = (event: PointerEvent) => {
      if (event.pointerType !== 'touch') return;
      touchHeld = true;
      card.setPointerCapture(event.pointerId);
      handleMove(event);
    };
    const handleUp = (event: PointerEvent) => {
      if (event.pointerType === 'touch') reset();
    };
    const handleLeave = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') reset();
    };

    card.addEventListener('pointerenter', handleEnter);
    card.addEventListener('pointermove', handleMove);
    card.addEventListener('pointerdown', handleDown);
    card.addEventListener('pointerup', handleUp);
    card.addEventListener('pointercancel', reset);
    card.addEventListener('pointerleave', handleLeave);

    return () => {
      card.removeEventListener('pointerenter', handleEnter);
      card.removeEventListener('pointermove', handleMove);
      card.removeEventListener('pointerdown', handleDown);
      card.removeEventListener('pointerup', handleUp);
      card.removeEventListener('pointercancel', reset);
      card.removeEventListener('pointerleave', handleLeave);
    };
  }, { scope: cardRef });

  return (
    <div
      ref={cardRef}
      className={cn('service-tilt-card', className)}
    >
      {children}
    </div>
  );
}
