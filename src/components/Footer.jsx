import { ArrowUpRight, Mail, Phone, MapPin } from 'lucide-react';

/* ── SVG logo mark (same as Navbar) ── */
function LogoMark({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 17L16 5L28 17" stroke="#9B7A5A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M7 14.5V27H25V14.5" stroke="rgba(229,220,211,0.8)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      <rect x="12.5" y="20" width="7" height="7" rx="0.5" stroke="#9B7A5A" strokeWidth="1.4"/>
      <rect x="9" y="17" width="4" height="4" rx="0.5" stroke="rgba(229,220,211,0.6)" strokeWidth="1.2"/>
      <rect x="19" y="17" width="4" height="4" rx="0.5" stroke="rgba(229,220,211,0.6)" strokeWidth="1.2"/>
    </svg>
  );
}

/* ── Social icon SVGs (no lucide brand icons) ── */
function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="17" height="17">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  );
}
function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="17" height="17">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  );
}
function TwitterIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="17" height="17">
      <path d="M4 4l16 16M4 20L20 4"/>
      <path d="M4 4h4l12 16h-4z" strokeLinejoin="round"/>
    </svg>
  );
}
function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="17" height="17">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  );
}

const socialLinks = [
  { Icon: InstagramIcon, label: 'Instagram' },
  { Icon: FacebookIcon,  label: 'Facebook'  },
  { Icon: TwitterIcon,   label: 'X / Twitter' },
  { Icon: LinkedInIcon,  label: 'LinkedIn'  },
];

const quickLinks = [
  { label: 'Home',      href: '#home'     },
  { label: 'About',     href: '#about'    },
  { label: 'Services',  href: '#services' },
  { label: 'Journal',   href: '#blog'     },
  { label: 'Contact',   href: '#contact'  },
];

export default function Footer() {
  return (
    <footer
      id="contact"
      style={{
        background: 'var(--footer-bg)',
        color: 'var(--footer-fg)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* ── Main grid ── */}
      <div
        style={{
          padding: 'clamp(56px, 7vw, 80px) 0 clamp(28px, 4vw, 40px)',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '48px 40px',
              alignItems: 'start',
            }}
          >
            {/* ── LEFT: Brand + watermark + links ── */}
            <div style={{ position: 'relative' }}>
              {/* Watermark text */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  bottom: '-20px',
                  left: '-10px',
                  fontSize: 'clamp(52px, 8vw, 100px)',
                  fontWeight: 700,
                  letterSpacing: '-0.06em',
                  lineHeight: 1,
                  color: 'var(--footer-fg)',
                  opacity: 0.07,
                  pointerEvents: 'none',
                  userSelect: 'none',
                  whiteSpace: 'nowrap',
                }}
              >
                Cozy<br />Interior
              </div>

              {/* Logo */}
              <a href="#home" className="flex items-center gap-2.5 mb-5" style={{ position: 'relative', zIndex: 1 }}>
                <LogoMark size={28} />
                <div className="flex flex-col leading-none">
                  <span style={{ fontSize: '14px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--footer-fg)' }}>
                    Cozy Interiors
                  </span>
                  <span style={{ fontSize: '9px', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--accent)', marginTop: '2px' }}>
                    Studio
                  </span>
                </div>
              </a>

              <p style={{ fontSize: '13px', lineHeight: 1.7, color: 'rgba(229,220,211,0.45)', maxWidth: '220px', position: 'relative', zIndex: 1 }}>
                A premier interior design and architecture studio crafting spaces of lasting beauty since 2004.
              </p>

              {/* Quick links */}
              <nav style={{ marginTop: '32px', position: 'relative', zIndex: 1 }}>
                <p style={{ fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(229,220,211,0.3)', marginBottom: '14px' }}>
                  Quick Links
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  {quickLinks.map(({ label, href }) => (
                    <a
                      key={label}
                      href={href}
                      className="footer-link"
                      style={{ fontSize: '13px', padding: '4px 0' }}
                    >
                      {label}
                    </a>
                  ))}
                </div>
              </nav>
            </div>

            {/* ── RIGHT: Get in Touch ── */}
            <div>
              {/* Heading + arrow */}
              <div className="flex items-start justify-between mb-8">
                <div>
                  <h2
                    style={{
                      fontSize: 'clamp(28px, 4vw, 48px)',
                      fontWeight: 600,
                      letterSpacing: '-0.04em',
                      lineHeight: 1,
                      color: 'var(--footer-fg)',
                      marginBottom: '6px',
                    }}
                  >
                    GET IN TOUCH
                  </h2>
                  <p style={{ fontSize: '12px', color: 'rgba(229,220,211,0.38)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    We'd love to hear from you
                  </p>
                </div>
                <a
                  href="mailto:hello@cozyinteriors.com"
                  aria-label="Email us"
                  style={{
                    width: 52, height: 52,
                    border: '1px solid rgba(229,220,211,0.18)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--footer-fg)',
                    flexShrink: 0,
                    transition: 'all 0.4s var(--ease)',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'var(--accent)'; e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.transform = 'rotate(45deg)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(229,220,211,0.18)'; e.currentTarget.style.transform = 'rotate(0deg)'; }}
                >
                  <ArrowUpRight size={20} strokeWidth={1.5} />
                </a>
              </div>

              {/* Contact details */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '32px' }}>
                <div>
                  <p style={{ fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(229,220,211,0.35)', marginBottom: '6px' }}>Email</p>
                  <a href="mailto:hello@cozyinteriors.com" className="footer-link" style={{ fontSize: '16px', fontWeight: 500, color: 'var(--footer-fg)', letterSpacing: '-0.01em' }}>
                    hello@cozyinteriors.com
                  </a>
                </div>
                <div>
                  <p style={{ fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(229,220,211,0.35)', marginBottom: '6px' }}>Phone</p>
                  <a href="tel:+919876543210" className="footer-link" style={{ fontSize: '16px', fontWeight: 500, color: 'var(--footer-fg)', letterSpacing: '-0.01em' }}>
                    +91 98765 43210
                  </a>
                </div>
                <div>
                  <p style={{ fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(229,220,211,0.35)', marginBottom: '6px' }}>Office Location</p>
                  <p style={{ fontSize: '16px', fontWeight: 500, color: 'var(--footer-fg)', letterSpacing: '-0.01em' }}>
                    New Delhi, India
                  </p>
                </div>
              </div>

              {/* Social icons */}
              <div>
                <p style={{ fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(229,220,211,0.3)', marginBottom: '14px' }}>
                  Follow Us
                </p>
                <div style={{ display: 'flex', gap: '10px' }}>
                  {socialLinks.map(({ Icon, label }) => (
                    <a
                      key={label}
                      href="#"
                      aria-label={label}
                      style={{
                        width: 40, height: 40,
                        border: '1px solid rgba(255,255,255,0.18)',
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'rgba(229,220,211,0.6)',
                        transition: 'all 0.35s var(--ease)',
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.background = 'var(--accent)';
                        e.currentTarget.style.borderColor = 'var(--accent)';
                        e.currentTarget.style.color = '#fff';
                        e.currentTarget.style.transform = 'translateY(-3px)';
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.18)';
                        e.currentTarget.style.color = 'rgba(229,220,211,0.6)';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}
                    >
                      <Icon />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div
        style={{
          borderTop: '1px solid rgba(229,220,211,0.08)',
          padding: '20px 0',
        }}
      >
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
          <p style={{ fontSize: '12px', color: 'rgba(229,220,211,0.32)' }}>
            © {new Date().getFullYear()} Cozy Interiors. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '24px' }}>
            {['Privacy Policy', 'Terms', 'Licenses'].map(label => (
              <a
                key={label}
                href="#"
                style={{ fontSize: '12px', color: 'rgba(229,220,211,0.32)', transition: 'color 0.3s' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--footer-fg)'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(229,220,211,0.32)'}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
