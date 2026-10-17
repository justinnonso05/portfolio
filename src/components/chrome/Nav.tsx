'use client';
import { useEffect, useState } from 'react';
import { Link } from 'next-view-transitions';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { profile } from '@/data/data';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Works', href: '/works' },
  { label: 'Contact', href: '/contact' },
];

export default function Nav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close menu on route change
  useEffect(() => { setMenuOpen(false); }, [pathname]);

  // Trap focus and close on Escape
  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <nav
        style={{ background: 'var(--bg)', borderBottom: '1px solid var(--line)' }}
        className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between"
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="relative flex items-center justify-between w-full" style={{ padding: '14px clamp(20px, 5vw, 64px)' }}>
          {/* Brand mark */}
          <Link href="/" className="flex items-center gap-3" style={{ fontWeight: 500 }} aria-label="Justin Chinonso - Home">
            <span className="avatar-mark relative" style={{ width: 36, height: 36, flexShrink: 0 }}>
              <Image
                src="/avatar/avatar-square.png"
                alt="Justin Chinonso"
                width={36}
                height={36}
                className="rounded-full object-cover transition-transform"
                style={{ transitionDuration: '500ms', transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)' }}
              />
              {/* SVG ring */}
              <svg
                width="44" height="44"
                viewBox="0 0 44 44"
                className="absolute pointer-events-none"
                style={{ inset: '-4px', position: 'absolute' }}
                aria-hidden="true"
              >
                <circle
                  cx="22" cy="22" r="20"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="1.5"
                  strokeDasharray="126"
                  strokeDashoffset="126"
                  style={{
                    transform: 'rotate(-90deg)',
                    transformOrigin: '22px 22px',
                    transition: 'stroke-dashoffset 500ms ease',
                  }}
                  className="nav-ring"
                />
              </svg>
            </span>
            <span className="hidden sm:block" style={{ fontSize: 14, fontWeight: 500 }}>{profile.name}</span>
          </Link>

          {/* Centered desktop links */}
          <div
            className="nav-center-links hidden md:flex items-center absolute left-1/2 -translate-x-1/2"
            style={{ gap: 'clamp(20px, 3.5vw, 40px)' }}
          >
            {navLinks.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className={`roll${pathname === href ? ' active' : ''}`}
              >
                <span>{label}</span>
                <span aria-hidden="true">{label}</span>
              </Link>
            ))}
          </div>

          {/* Right-aligned actions */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="btn p nav-hire-btn hidden md:inline-flex"
              style={{ padding: '10px 20px', fontSize: 14 }}
            >
              Hire Me
            </Link>

            {/* Mobile menu button */}
            <button
              className="btn nav-mobile-btn md:hidden"
              style={{
                padding: '8px 14px',
                fontSize: 13,
              }}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      {menuOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            background: 'var(--bg)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <button
            type="button"
            className="btn mobile-close-btn"
            style={{
              position: 'absolute',
              top: 20,
              right: 20,
              zIndex: 110,
              padding: '8px 14px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 13,
              cursor: 'pointer',
            }}
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <span>Close</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M1 1L13 13M1 13L13 1" />
            </svg>
          </button>
          <nav aria-label="Mobile navigation">
            <ul className="flex flex-col items-center gap-6 list-none p-0 m-0">
              {navLinks.map(({ label, href }, i) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    style={{
                      fontFamily: 'var(--font-bricolage)',
                      fontSize: 'clamp(2rem, 8vw, 3rem)',
                      fontWeight: 700,
                      lineHeight: 1.1,
                      color: pathname === href ? 'var(--accent)' : 'var(--text)',
                      animationDelay: `${i * 80}ms`,
                    }}
                    className="block"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {/* Social row */}
          <div className="flex gap-6 mt-12">
            {profile.socials.map(s => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="mono"
                style={{ color: 'var(--muted)' }}
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      )}

      <style>{`
        /* Nav ring on brand hover */
        .avatar-mark:hover .nav-ring,
        a:hover .nav-ring { stroke-dashoffset: 0 !important; }
        a:hover .avatar-mark img { transform: rotate(-5deg); }
        
        @media (min-width: 768px) {
          .nav-mobile-btn {
            display: none !important;
          }
          .nav-center-links {
            display: flex !important;
          }
          .nav-hire-btn {
            display: inline-flex !important;
          }
        }
        @media (max-width: 767px) {
          .nav-center-links {
            display: none !important;
          }
          .nav-hire-btn {
            display: none !important;
          }
          .nav-mobile-btn {
            display: inline-flex !important;
          }
        }

        .mobile-close-btn {
          position: absolute !important;
          top: 20px !important;
          right: 20px !important;
          z-index: 110 !important;
        }
      `}</style>
    </>
  );
}
