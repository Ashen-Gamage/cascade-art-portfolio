'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { heroImage } from '@/data/hero-image';

const frames = [
  { src: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=82', alt: 'Mountain lake beneath a cloudy sky' },
  { src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=82', alt: 'Sunlit landscape' },
  { src: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1000&q=82', alt: 'Rolling green hills at golden hour' },
  { src: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1000&q=82', alt: 'Soft morning light across a field' },
  heroImage,
];

export function IntroReveal() {
  const [shown, setShown] = useState(true);
  const [settled, setSettled] = useState(false);
  const [progress, setProgress] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const startRectRef = useRef<DOMRect | null>(null);
  const progressRef = useRef(0);
  const touchY = useRef<number | null>(null);
  const finishTimer = useRef<number | null>(null);

  const finish = useCallback(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(false);
      return;
    }
    if (finishTimer.current !== null) return;
    progressRef.current = 1;
    setProgress(1);
    finishTimer.current = window.setTimeout(() => {
      setShown(false);
      finishTimer.current = null;
    }, 140);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setSettled(true);
    }
    return () => {
      if (finishTimer.current !== null) window.clearTimeout(finishTimer.current);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('intro-complete', !shown);
    return () => root.classList.remove('intro-complete');
  }, [shown]);

  useEffect(() => {
    if (!shown) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [shown]);

  useEffect(() => {
    if (!shown || settled) return;
    const fallback = window.setTimeout(() => setSettled(true), 2200);
    return () => window.clearTimeout(fallback);
  }, [shown, settled]);

  useEffect(() => {
    if (!shown || !settled) return;

    const advance = (amount: number) => {
      if (amount <= 0 || progressRef.current >= 1) return;
      const next = Math.min(1, progressRef.current + amount / 760);
      progressRef.current = next;
      setProgress(next);
      if (next === 1) finish();
    };

    const onWheel = (event: WheelEvent) => {
      if (event.deltaY <= 0) return;
      event.preventDefault();
      advance(event.deltaY);
    };
    const onTouchStart = (event: TouchEvent) => {
      touchY.current = event.touches[0]?.clientY ?? null;
    };
    const onTouchMove = (event: TouchEvent) => {
      if (touchY.current === null) return;
      const current = event.touches[0]?.clientY ?? touchY.current;
      const delta = touchY.current - current;
      if (delta > 0) {
        event.preventDefault();
        advance(delta * 1.5);
      }
      touchY.current = current;
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        finish();
      } else if (['ArrowDown', 'PageDown', ' '].includes(event.key)) {
        event.preventDefault();
        advance(150);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [finish, settled, shown]);

  useEffect(() => {
    const card = cardRef.current;
    const target = document.querySelector<HTMLElement>('.ca-hero-image');
    if (!card || !target || progress <= 0) return;

    const start = startRectRef.current ?? card.getBoundingClientRect();
    startRectRef.current = start;
    const end = target.getBoundingClientRect();
    const mix = (from: number, to: number) => from + (to - from) * progress;

    Object.assign(card.style, {
      position: 'fixed',
      inset: 'auto',
      left: `${mix(start.left, end.left)}px`,
      top: `${mix(start.top, end.top)}px`,
      width: `${mix(start.width, end.width)}px`,
      height: `${mix(start.height, end.height)}px`,
      transform: 'none',
      zIndex: '30',
      boxShadow: `0 18px 44px rgba(34, 34, 34, ${1 - progress})`,
    });
  }, [progress]);

  if (!shown) return null;

  return (
    <div
      className={`intro-reveal${settled ? ' intro-settled' : ''}${progress > 0 ? ' intro-moving' : ''}`}
      style={{ '--stack-progress': progress } as React.CSSProperties}
      role="dialog"
      aria-modal="true"
      aria-label="Cascade Art photo introduction"
    >
      <div className="intro-reveal-brand">
        <span className="intro-reveal-monogram">C</span>
        <span>CASCADE <b>ART</b><small>PHOTOGRAPHY</small></span>
      </div>
      <div className="intro-reveal-stack">
        {frames.map((frame, index) => (
          <div
            ref={index === frames.length - 1 ? cardRef : undefined}
            key={frame.src}
            className={`intro-frame intro-frame-${index + 1}`}
            onAnimationEnd={(event) => {
              if (index === frames.length - 1 && event.animationName === 'intro-card-5') {
                setSettled(true);
              }
            }}
          >
            <Image
              src={frame.src}
              alt={frame.alt}
              fill
              sizes={index === frames.length - 1 ? '100vw' : '(max-width: 700px) 58vw, 300px'}
              priority
            />
          </div>
        ))}
      </div>
      <button className="intro-reveal-caption" type="button" onClick={finish} disabled={!settled}>
        SCROLL TO ENTER <span>↓</span>
      </button>
    </div>
  );
}
