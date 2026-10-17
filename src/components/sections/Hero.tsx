'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Link } from 'next-view-transitions';
import { profile } from '@/data/data';
import { GithubIcon, LinkedinIcon, MailIcon } from '@/components/icons';

import SignalField from '@/components/three/SignalField';

const socialIcons: Record<string, React.ReactNode> = {
  github:   <GithubIcon size={20} />,
  linkedin: <LinkedinIcon size={20} />,
  mail:     <MailIcon size={20} />,
};

export default function Hero() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [hasHover, setHasHover] = useState(false);

  useEffect(() => {
    // Detect fine pointer for parallax
    const mq = window.matchMedia('(pointer: fine)');
    setHasHover(mq.matches);

    if (!mq.matches) return;

    const handlePointer = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 2;
      const y = (e.clientY / innerHeight - 0.5) * 2;
      setOffset({ x, y });
    };

    window.addEventListener('mousemove', handlePointer, { passive: true });
    return () => window.removeEventListener('mousemove', handlePointer);
  }, []);

  // 2-layer parallax
  const avatarTranslate = hasHover
    ? `translate3d(${offset.x * 8}px, ${offset.y * 8}px, 0)`
    : 'none';
  const frameTranslate = hasHover
    ? `translate3d(${offset.x * -16}px, ${offset.y * -16}px, 0)`
    : 'none';

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        paddingTop: 'calc(70px + 48px)',
        paddingBottom: 0,
        overflow: 'hidden',
        background: 'var(--bg)',
      }}
      aria-label="Hero"
    >
      {/* Signal Field canvas - hero only */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }} aria-hidden="true">
        <SignalField />
      </div>

      {/* Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: 1240,
          margin: '0 auto',
          padding: '0 clamp(20px, 5vw, 64px)',
          display: 'grid',
          gridTemplateColumns: 'clamp(280px, 55%, 660px) 1fr',
          gap: 24,
          alignItems: 'end',
          minHeight: 'calc(100vh - 190px)',
        }}
        className="hero-grid"
      >
        {/* Text side */}
        <div>
          <p className="mono" style={{ color: 'var(--muted)', marginBottom: 24 }}>
            {profile.location}
          </p>
          <h1
            style={{
              fontFamily: 'var(--font-bricolage)',
              fontWeight: 700,
              fontSize: 'clamp(3.25rem, 11vw, 9rem)',
              lineHeight: 0.92,
              letterSpacing: '-0.03em',
              margin: '0 0 24px',
            }}
          >
            <span style={{ display: 'block', overflow: 'hidden' }}>
              <span style={{ display: 'block', color: 'var(--text)' }}>Justin</span>
            </span>
            <span style={{ display: 'block', overflow: 'hidden' }}>
              <span style={{ display: 'block', color: 'var(--accent)' }}>Chinonso</span>
            </span>
          </h1>

          <p className="mono" style={{ marginBottom: 20 }}>
            Backend engineer / Fullstack developer
          </p>

          <p style={{ maxWidth: 520, color: 'var(--muted)', fontSize: 17, lineHeight: 1.65, marginBottom: 32 }}>
            {profile.summary}
          </p>

          {/* CTAs */}
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 32 }}>
            <Link
              href="/works"
              className="btn p"
            >
              View works
            </Link>
            <Link
              href="/contact"
              className="btn"
            >
              Get in touch
            </Link>
          </div>

          {/* Socials */}
          <div style={{ display: 'flex', gap: 16 }}>
            {profile.socials.map(s => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                aria-label={s.label}
                style={{
                  color: 'var(--muted)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 40,
                  height: 40,
                  border: '1px solid var(--line)',
                  borderRadius: 2,
                  transition: 'color 0.3s, border-color 0.3s',
                }}
                className="social-btn"
              >
                {socialIcons[s.icon]}
              </a>
            ))}
          </div>
        </div>

        {/* Portrait side */}
        <div
          style={{
            position: 'relative',
            justifySelf: 'end',
            width: 'min(100%, 460px)',
            aspectRatio: '1',
            alignSelf: 'center',
            marginBottom: 20,
          }}
          className="portrait-side hidden md:block"
        >
          {/* Offset outline rectangle with registration marks */}
          <div
            style={{
              position: 'absolute',
              inset: '6% -4% 0 8%',
              border: '1px solid var(--line)',
              transform: frameTranslate,
              transition: hasHover ? 'transform 0.15s ease-out' : 'none',
            }}
          >
            <span className="reg-mark reg-tl" />
            <span className="reg-mark reg-tr" />
            <span className="reg-mark reg-bl" />
            <span className="reg-mark reg-br" />
          </div>

          {/* Avatar image container */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              transform: avatarTranslate,
              transition: hasHover ? 'transform 0.15s ease-out' : 'none',
            }}
            className={!hasHover ? 'avatar-float' : ''}
          >
            <Image
              src="/avatar/avatar-cutout.webp"
              alt="Justin Chinonso"
              width={460}
              height={460}
              priority
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'top center',
                filter: 'saturate(0.7) brightness(0.95)',
                maskImage: 'linear-gradient(to bottom, #000 78%, transparent)',
                WebkitMaskImage: 'linear-gradient(to bottom, #000 78%, transparent)',
                transition: 'filter 0.4s ease',
              }}
              className="hero-avatar"
            />
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div
        className="hero-stats"
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: 1240,
          margin: '40px auto 0',
          padding: '20px clamp(20px, 5vw, 64px)',
          borderTop: '1px solid var(--line)',
          display: 'flex',
          gap: 'clamp(20px, 5vw, 56px)',
        }}
      >
        {profile.stats.map(stat => (
          <div key={stat.label}>
            <b
              style={{
                display: 'block',
                fontFamily: 'var(--font-bricolage)',
                fontWeight: 700,
                fontSize: 'clamp(2rem, 4vw, 2.75rem)',
                lineHeight: 1,
                color: 'var(--text)',
                letterSpacing: '-0.02em',
              }}
            >
              {stat.value}
            </b>
            <span className="mono">{stat.label}</span>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 767px) {
          #hero {
            padding-top: calc(56px + 20px) !important;
            min-height: auto !important;
            padding-bottom: 32px !important;
          }
          .hero-grid {
            grid-template-columns: 1fr !important;
            min-height: auto !important;
            align-items: start !important;
            gap: 0 !important;
          }
          .portrait-side { display: none !important; }
          .hero-stats {
            margin-top: 28px !important;
            padding-top: 16px !important;
            padding-bottom: 16px !important;
          }
        }
        .hero-avatar { transition: filter 0.4s ease; }
        .portrait-side:hover .hero-avatar { filter: none !important; }
        .social-btn:hover { color: var(--text) !important; border-color: var(--accent) !important; }

        @keyframes idleFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        .avatar-float { animation: idleFloat 6s ease-in-out infinite; }
      `}</style>
    </section>
  );
}
