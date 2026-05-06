import { useState, useEffect } from 'react';

const links = [
  { href: '#how', label: 'How it works' },
  { href: '#fx-tool', label: 'Pricing' },
  { href: '#liquidity', label: 'Corridors' },
  { href: '#compare', label: 'Compare' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  // Close menu on resize past mobile breakpoint
  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 820) setOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <>
      <nav>
        <div className="nav-logo">
          <div className="logo-mark">
            <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
              <path d="M2 8 L8 2 L14 8 L8 14 Z" fill="none" stroke="#00b884" strokeWidth="1.5" />
              <path d="M5 8 L8 5 L11 8 L8 11 Z" fill="#00b884" />
            </svg>
          </div>
          FXBridge
        </div>

        <div className="nav-links">
          {links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        </div>

        <a href="#fx-tool" className="btn btn-primary nav-cta">Get a Quote</a>

        <button
          className="nav-toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="6" y1="6" x2="18" y2="18" />
              <line x1="6" y1="18" x2="18" y2="6" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
          )}
        </button>
      </nav>

      {open && (
        <div className="mobile-menu open">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a href="#fx-tool" className="btn btn-primary" onClick={() => setOpen(false)}>Get a Quote</a>
        </div>
      )}
    </>
  );
}
