'use client';

import { useState, useEffect, useRef } from 'react';
import { experience } from '@/data/data';
import { formatDateRange, formatDuration } from '@/lib/format';
import { Reveal } from '@/components/ui/Reveal';

export default function Timeline() {
  const [progress, setProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const start = viewportHeight * 0.75;
      const totalDist = rect.height;
      if (totalDist <= 0) return;
      const p = Math.min(1, Math.max(0, (start - rect.top) / totalDist));
      setProgress(p * 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="experience"
      style={{
        background: 'var(--bg)',
        padding: 'clamp(96px,12vw,160px) clamp(20px,5vw,64px)',
        maxWidth: 1240,
        margin: '0 auto',
      }}
    >
      <Reveal>
        <div style={{ borderBottom: '1px solid var(--line)', paddingBottom: 24, marginBottom: 40 }}>
          <p className="mono" style={{ marginBottom: 8 }}>03 / Experience</p>
          <h2 style={{
            fontFamily: 'var(--font-bricolage)',
            fontWeight: 700,
            fontSize: 'clamp(2rem, 5vw, 4rem)',
            lineHeight: 1,
            letterSpacing: '-0.025em',
            margin: 0,
          }}>
            Where I have worked
          </h2>
        </div>
      </Reveal>

      <div ref={containerRef} style={{ position: 'relative', marginLeft: 6 }}>
        {/* Background vertical hairline */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 0,
            width: 1,
            background: 'var(--line)',
          }}
          aria-hidden="true"
        />

        {/* Visible scroll progress hairline */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            height: `${progress}%`,
            width: 2,
            background: 'var(--accent)',
            boxShadow: '0 0 10px rgba(224, 122, 63, 0.4)',
            transition: 'height 0.1s linear',
            zIndex: 1,
          }}
          aria-hidden="true"
        />

        {experience.map((exp, i) => {
          const isCurrent = exp.end === null;
          return (
            <Reveal key={exp.company} delay={i * 70}>
              <div
                style={{ position: 'relative', paddingLeft: 28, paddingBottom: 44 }}
                className="tl-role"
              >
                {/* Timeline node */}
                <div
                  style={{
                    position: 'absolute',
                    left: -4,
                    top: 8,
                    width: 9,
                    height: 9,
                    background: isCurrent ? 'var(--accent)' : 'var(--bg)',
                    border: '1px solid var(--accent)',
                    borderRadius: 0,
                    zIndex: 2,
                  }}
                  aria-hidden="true"
                />

                {/* Role header info */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    width: '100%',
                    padding: 0,
                    gap: 16,
                    flexWrap: 'wrap',
                  }}
                >
                  <div>
                    <h3 style={{ margin: '0 0 4px', fontWeight: 500, fontSize: 18, color: 'var(--text)' }}>
                      {exp.role}
                    </h3>
                    <p className="mono" style={{ margin: 0, color: 'var(--muted)' }}>
                      {exp.company} &bull; {exp.type} &bull; {exp.location}
                    </p>
                  </div>
                  <div style={{ flexShrink: 0, textAlign: 'right' }}>
                    <p className="mono" style={{ margin: '0 0 2px' }}>{formatDateRange(exp.start, exp.end)}</p>
                    <p className="mono" style={{ margin: 0, color: 'var(--accent)' }}>{formatDuration(exp.start, exp.end)}</p>
                  </div>
                </div>

                {/* Bullets directly visible without clicking */}
                <ul style={{ margin: '16px 0 0', padding: '0 0 0 16px', listStyleType: 'disc' }}>
                  {exp.bullets.map((b, bi) => (
                    <li key={bi} style={{ color: 'var(--muted)', fontSize: 15, lineHeight: 1.65, marginBottom: 8 }}>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
