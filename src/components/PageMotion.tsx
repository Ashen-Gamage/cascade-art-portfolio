'use client';

import { useEffect } from 'react';

export function PageMotion() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const targets = document.querySelectorAll<HTMLElement>(
      '.ca-statement, .ca-work-card, .ca-service-panel, .ca-about-image, .ca-about-copy, .ca-contact',
    );
    let observer: IntersectionObserver | undefined;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            observer?.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
      );
      targets.forEach((target) => {
        target.classList.add('pt-reveal');
        observer?.observe(target);
      });
    }
    document.documentElement.classList.add('has-scroll-motion');

    const heroImage = document.querySelector<HTMLElement>('.ca-hero-image');
    let frame = 0;
    const updateHeroZoom = () => {
      frame = 0;
      if (!heroImage) return;
      const bounds = heroImage.getBoundingClientRect();
      const progress = Math.max(
        0,
        Math.min(1, window.scrollY / bounds.height),
      );
      heroImage.style.setProperty('--hero-image-zoom', (1 + progress * 0.16).toFixed(3));
    };
    const scheduleHeroZoom = () => {
      if (frame === 0) frame = window.requestAnimationFrame(updateHeroZoom);
    };

    updateHeroZoom();
    window.addEventListener('scroll', scheduleHeroZoom, { passive: true });
    window.addEventListener('resize', scheduleHeroZoom);

    return () => {
      observer?.disconnect();
      document.documentElement.classList.remove('has-scroll-motion');
      window.removeEventListener('scroll', scheduleHeroZoom);
      window.removeEventListener('resize', scheduleHeroZoom);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
