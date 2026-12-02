'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  return (
    <header className={`site-nav${menuOpen ? ' menu-open' : ''}`}>
      <Link href="/" className="brand" onClick={() => setMenuOpen(false)}>
        <span className="brand-icon">C</span>
        <span>CASCADE <b>ART</b><small>PHOTOGRAPHY</small></span>
      </Link>
      <nav id="primary-navigation" aria-label="Main navigation">
        <a href="/#work" onClick={() => setMenuOpen(false)}>Selected work</a>
        <a href="/#services" onClick={() => setMenuOpen(false)}>Services</a>
        <a href="/#about" onClick={() => setMenuOpen(false)}>About</a>
        <a href="https://www.facebook.com/cascadeartphotography" target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>Facebook ↗</a>
      </nav>
      <a className="nav-contact" href="/#contact" onClick={() => setMenuOpen(false)}>Get in touch <span>↗</span></a>
      <button
        className="nav-menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
      </button>
    </header>
  );
}
