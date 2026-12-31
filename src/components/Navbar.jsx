import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PERSONAL } from '../data/resume';
import SignalText from './SignalText';

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'impact', label: 'Impact' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Journey' },
];

export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className={`navigation ${scrolled ? 'scrolled' : ''}`}>
        <a href="#top" className="wordmark" aria-label={PERSONAL.name}>
          <span className="wordmark-dot" />
          <span>{PERSONAL.shortName}</span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-destination signal-trigger ${
                activeSection === item.id ? 'active' : ''
              }`}
            >
              <SignalText>{item.label}</SignalText>
            </a>
          ))}
          <a href="#contact" className="nav-contact signal-trigger">
            <SignalText>Let&apos;s talk</SignalText>
            <ArrowUpRight size={15} />
          </a>
        </nav>

        <button
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span>{menuOpen ? 'Close' : 'Menu'}</span>
          {menuOpen ? <X size={16} /> : <Menu size={16} />}
        </button>
      </header>

      {menuOpen && (
        <div className="mobile-drawer">
          {[...NAV_LINKS, { id: 'contact', label: 'Let’s talk' }].map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)}>
              <span>{item.label}</span>
              <ArrowUpRight size={24} style={{ color: 'var(--accent)' }} />
            </a>
          ))}
        </div>
      )}
    </>
  );
}
