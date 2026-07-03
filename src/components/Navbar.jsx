import { useEffect, useState } from 'react';

const links = [
  { href: '#work', label: 'Projects' },
  { href: '#stack', label: 'Stack' },
  { href: '#record', label: 'Record' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? 'nav-scrolled' : ''}`}>
      <div className="wrap nav-inner">
        <a href="#top" className="nav-logo mono">
          MD<span className="nav-logo-dot">_</span>
        </a>

        <nav className="nav-links">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="nav-link mono">{l.label}</a>
          ))}
        </nav>

        <a href="/Monu_Dhakad_Resume.pdf" download className="btn btn-resume nav-cta mono">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          Résumé
        </a>

        <button className="nav-burger" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          <span /><span /><span />
        </button>
      </div>

      {open && (
        <div className="nav-mobile">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="mono" onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a href="/Monu_Dhakad_Resume.pdf" download className="btn btn-resume" onClick={() => setOpen(false)}>
            Download résumé
          </a>
        </div>
      )}
    </header>
  );
}
