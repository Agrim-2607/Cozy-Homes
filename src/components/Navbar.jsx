import { useState, useEffect } from 'react';
import { Sun, Moon, X, Menu } from 'lucide-react';

/* ── SVG logo mark ── */
function LogoMark() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* House outline */}
      <path
        d="M4 17L16 5L28 17"
        stroke="#9B7A5A"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Walls */}
      <path
        d="M7 14.5V27H25V14.5"
        stroke="#312017"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Door */}
      <rect x="12.5" y="20" width="7" height="7" rx="0.5" stroke="#9B7A5A" strokeWidth="1.4" />
      {/* Window */}
      <rect x="9" y="17" width="4" height="4" rx="0.5" stroke="#312017" strokeWidth="1.2" />
      <rect x="19" y="17" width="4" height="4" rx="0.5" stroke="#312017" strokeWidth="1.2" />
    </svg>
  );
}

const menuLinks = [
  { num: '01', label: 'Home',           href: '#home'     },
  { num: '02', label: 'About',          href: '#about'    },
  { num: '03', label: 'Our Services',   href: '#services' },
  { num: '04', label: 'Design Process', href: '#process'  },
  { num: '05', label: "FAQ's",          href: '#faq'      },
  { num: '06', label: 'Design Journal', href: '#blog'     },
  { num: '07', label: 'Contact',        href: '#contact'  },
];

const desktopLinks = menuLinks.slice(1); // skip Home from desktop nav

export default function Navbar({ isDark, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on outside click
  useEffect(() => {
    if (!menuOpen) return;
    const handler = (e) => {
      if (!e.target.closest('#mobile-menu') && !e.target.closest('#hamburger-btn')) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [menuOpen]);

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container flex items-center justify-between gap-8 h-full w-full">

        {/* ── Logo ── */}
        <a href="#home" className="flex items-center gap-2.5 flex-shrink-0 z-10" style={{ textDecoration: 'none' }}>
          <LogoMark />
          <div className="flex flex-col leading-none">
            <span
              className="font-display font-semibold tracking-wide uppercase"
              style={{ fontSize: '15px', color: '#312017', letterSpacing: '0.08em' }}
            >
              Cozy Interiors
            </span>
            <span
              className="font-display font-light tracking-widest"
              style={{ fontSize: '9px', color: 'var(--accent)', letterSpacing: '0.22em', textTransform: 'uppercase', marginTop: '2px' }}
            >
              Studio
            </span>
          </div>
        </a>

        {/* ── Desktop nav ── */}
        <nav className="hidden md:flex items-center gap-8">
          {desktopLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="text-[13px] font-medium tracking-wider uppercase transition-colors duration-300"
              style={{ color: 'var(--fg-muted)' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--fg)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--fg-muted)'}
            >
              {label}
            </a>
          ))}
        </nav>

        {/* ── Right controls ── */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <button
            onClick={toggleTheme}
            className="btn-icon hidden md:flex"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={17} strokeWidth={1.5} /> : <Moon size={17} strokeWidth={1.5} />}
          </button>

          <a href="#contact" className="btn-primary hidden md:inline-flex text-[12px] py-3 px-6">
            Book Consultation
          </a>

          {/* Hamburger */}
          <button
            id="hamburger-btn"
            className="btn-icon md:hidden"
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* ── Mobile floating menu panel ── */}
      {menuOpen && (
        <div
          id="mobile-menu"
          style={{
            position: 'absolute',
            top: '88px',
            right: '16px',
            width: 'calc(100vw - 32px)',
            maxWidth: '340px',
            background: 'var(--bg)',
            border: '1px solid var(--border)',
            borderRadius: '24px',
            padding: '28px',
            boxShadow: '0 24px 64px rgba(42,30,23,0.14)',
            zIndex: 999,
          }}
        >
          {/* Close row */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <LogoMark />
              <span
                className="font-semibold tracking-wide"
                style={{ fontSize: '14px', color: '#312017' }}
              >
                Cozy Interiors
              </span>
            </div>
            <button
              onClick={() => setMenuOpen(false)}
              style={{
                width: 36, height: 36,
                border: '1px solid var(--border)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--fg-muted)',
                transition: 'all 0.3s',
              }}
            >
              <X size={15} strokeWidth={1.5} />
            </button>
          </div>

          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '20px' }}>
            <nav className="flex flex-col gap-1">
              {menuLinks.map(({ num, label, href }) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-4 py-3 group"
                  style={{
                    borderBottom: '1px solid var(--border)',
                    transition: 'color 0.3s',
                    color: 'var(--fg)',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent)'; }}
                  onMouseLeave={e => { e.currentTarget.style.color = 'var(--fg)'; }}
                >
                  <span
                    style={{
                      fontSize: '10px',
                      fontWeight: 500,
                      letterSpacing: '0.1em',
                      color: 'var(--accent)',
                      minWidth: '20px',
                    }}
                  >
                    {num}
                  </span>
                  <span
                    style={{
                      fontSize: '15px',
                      fontWeight: 600,
                      letterSpacing: '0.05em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {label}
                  </span>
                </a>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
