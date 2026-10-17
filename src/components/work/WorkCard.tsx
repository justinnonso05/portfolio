import Image from 'next/image';
import { Work } from '@/data/data';

interface WorkCardProps {
  work: Work;
  index: number;
}

export default function WorkCard({ work, index }: WorkCardProps) {
  const num = String(index + 1).padStart(2, '0');
  const href = work.caseStudy ? `/works/${work.slug}` : (work.url ?? '#');
  const isExternal = !work.caseStudy && !!work.url;

  return (
    <a
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className="work-card group"
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        background: 'var(--surface)',
        border: '1px solid var(--line)',
        padding: 20,
        borderRadius: 2,
        position: 'relative',
        textDecoration: 'none',
        color: 'var(--text)',
      }}
    >
      {/* Registration marks on edges */}
      <span className="reg-mark reg-tl wc-mark" />
      <span className="reg-mark reg-tr wc-mark" />
      <span className="reg-mark reg-bl wc-mark" />
      <span className="reg-mark reg-br wc-mark" />

      {/* Top row: index + category */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <span className="mono">{num}</span>
        <span className="mono">{work.category}</span>
      </div>

      {/* Cover image - fully shown, well contained with smooth hover scale */}
      <div
        className="work-cover-container"
        style={{
          width: '100%',
          aspectRatio: '16/10',
          background: 'var(--surface-2)',
          overflow: 'hidden',
          borderRadius: 2,
          position: 'relative',
          border: '1px solid rgba(255, 255, 255, 0.04)',
        }}
      >
        <Image
          src={work.cover}
          alt={work.title}
          fill
          style={{
            objectFit: 'cover',
            transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), filter 0.4s ease',
          }}
          className="work-card-image"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>

      {/* Title */}
      <h3
        style={{
          fontFamily: 'var(--font-bricolage)',
          fontWeight: 700,
          fontSize: 24,
          lineHeight: 1.1,
          letterSpacing: '-0.02em',
          margin: '20px 0 8px',
        }}
      >
        {work.title}
      </h3>

      {/* Summary - flex-1 ensures cards have equal height */}
      <p
        style={{
          margin: '0 0 24px',
          color: 'var(--muted)',
          fontSize: 15,
          lineHeight: 1.55,
          flex: 1,
        }}
      >
        {work.summary}
      </p>

      {/* Bottom row: Stack tags + Arrow button */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: 16,
          marginTop: 'auto',
          paddingTop: 12,
        }}
      >
        {/* Stack tags */}
        <div className="work-tags" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, flex: 1 }}>
          {work.stack.map((tag, i) => (
            <span
              key={tag}
              className="mono work-tag"
              style={{
                padding: '3px 8px',
                border: '1px solid var(--line)',
                borderRadius: 2,
                transitionDelay: `${i * 30}ms`,
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Arrow button with bottom-wipe */}
        <div
          className="work-arrow"
          aria-hidden="true"
          style={{
            width: 44,
            height: 44,
            flexShrink: 0,
            border: '1px solid var(--line)',
            display: 'grid',
            placeItems: 'center',
            overflow: 'hidden',
            isolation: 'isolate',
            position: 'relative',
          }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="square"
            className="work-arrow-svg"
            style={{ transition: 'transform 0.35s, color 0.3s', color: 'var(--text)' }}
          >
            <path d="M4 16L16 4M16 4H8M16 4V12" />
          </svg>
        </div>
      </div>

      <style>{`
        .work-card:hover .work-card-image {
          transform: scale(1.05);
          filter: brightness(1.05);
        }
        .work-card:hover .wc-mark.reg-tl { transform: translate(6px, 6px); }
        .work-card:hover .wc-mark.reg-tr { transform: translate(-6px, 6px); }
        .work-card:hover .wc-mark.reg-bl { transform: translate(6px, -6px); }
        .work-card:hover .wc-mark.reg-br { transform: translate(-6px, -6px); }
        .work-card:hover .work-tag { transform: translateY(-4px); }
        .work-tag { transition: transform 0.35s cubic-bezier(0.16,1,0.3,1); }
        .work-arrow::before {
          content: '';
          position: absolute;
          inset: 0;
          background: var(--accent);
          transform: translateY(101%);
          transition: transform 0.4s cubic-bezier(0.16,1,0.3,1);
          z-index: -1;
        }
        .work-card:hover .work-arrow::before { transform: none; }
        .work-card:hover .work-arrow-svg { transform: rotate(45deg); color: var(--accent-ink) !important; }
      `}</style>
    </a>
  );
}
