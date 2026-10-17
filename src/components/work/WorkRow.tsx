'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Work } from '@/data/data';
import { ArrowUpRight } from '@/components/icons';

interface WorkRowProps {
  work: Work;
  index: number;
  onHover?: (work: Work | null, e?: React.MouseEvent) => void;
  isAnyHovered?: boolean;
}

export default function WorkRow({ work, index, onHover, isAnyHovered }: WorkRowProps) {
  const [expanded, setExpanded] = useState(false);
  const [hovered, setHovered] = useState(false);
  const num = String(index + 1).padStart(2, '0');
  const href = work.caseStudy ? `/works/${work.slug}` : (work.url ?? '#');
  const isExternal = !work.caseStudy && !!work.url;

  const isOpen = expanded || hovered;

  const handleToggle = () => {
    setExpanded(prev => !prev);
  };

  return (
    <div
      style={{
        borderBottom: '1px solid var(--line)',
        transition: 'border-color 0.3s ease, background 0.3s ease',
        background: isOpen ? 'rgba(255, 255, 255, 0.02)' : 'transparent',
        padding: '0 clamp(16px, 2.5vw, 28px)',
        borderRadius: 2,
      }}
      className="work-row-container"
    >
      {/* Clickable Row Header - toggles accordion */}
      <div
        role="button"
        tabIndex={0}
        onClick={handleToggle}
        onKeyDown={e => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleToggle();
          }
        }}
        onMouseEnter={e => {
          setHovered(true);
          onHover?.(work, e);
        }}
        onMouseMove={e => onHover?.(work, e)}
        onMouseLeave={() => {
          setHovered(false);
          onHover?.(null);
        }}
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '22px 0',
          color: 'var(--text)',
          gap: 16,
          cursor: 'pointer',
          userSelect: 'none',
        }}
        className="work-row group"
        aria-expanded={isOpen}
      >
        {/* Left: Number + Title */}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 'clamp(14px, 3.5vw, 32px)', flex: 1, minWidth: 0 }}>
          <span
            className="mono"
            style={{
              flexShrink: 0,
              color: isOpen ? 'var(--accent)' : 'var(--muted)',
              transition: 'color 0.25s',
            }}
          >
            {num}
          </span>
          <h3
            style={{
              fontFamily: 'var(--font-bricolage)',
              fontWeight: 700,
              fontSize: 'clamp(1.25rem, 3.5vw, 2.25rem)',
              letterSpacing: '-0.02em',
              margin: 0,
              lineHeight: 1.1,
              transition: 'color 0.25s',
              color: isOpen ? 'var(--accent)' : 'var(--text)',
            }}
            className="row-title"
          >
            {work.title}
          </h3>
        </div>

        {/* Right: Category, Year + Dedicated Live Project Arrow Link */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 'clamp(12px, 3vw, 24px)', flexShrink: 0 }}>
          <span className="mono hidden sm:inline" style={{ color: 'var(--muted)' }}>
            {work.category}
          </span>
          <span className="mono" style={{ color: 'var(--muted)' }}>
            {work.year}
          </span>

          {/* Explicit live project link arrow */}
          <a
            href={href}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            onClick={e => {
              // Direct navigation to live site without toggling accordion
              e.stopPropagation();
            }}
            style={{
              width: 38,
              height: 38,
              border: '1px solid',
              borderColor: isOpen ? 'var(--accent)' : 'var(--line)',
              background: isOpen ? 'var(--accent)' : 'var(--surface)',
              color: isOpen ? 'var(--accent-ink)' : 'var(--text)',
              display: 'grid',
              placeItems: 'center',
              borderRadius: 2,
              textDecoration: 'none',
              transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
              position: 'relative',
              overflow: 'hidden',
              flexShrink: 0,
            }}
            className="row-arrow-btn"
            aria-label={`Open ${work.title} project`}
            title="View project live"
          >
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>

      {/* Accordion Dropdown Content */}
      <div
        style={{
          overflow: 'hidden',
          maxHeight: isOpen ? 600 : 0,
          opacity: isOpen ? 1 : 0,
          transition: 'max-height 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease',
        }}
        aria-hidden={!isOpen}
      >
        <div
          style={{
            padding: '4px 0 28px',
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.4fr) minmax(0, 1fr)',
            gap: 28,
            alignItems: 'start',
            borderTop: '1px solid rgba(255, 255, 255, 0.06)',
            paddingTop: 20,
          }}
          className="row-accordion-body"
        >
          {/* Details & description */}
          <div>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 12, flexWrap: 'wrap' }}>
              <span className="mono" style={{ color: 'var(--accent)' }}>
                Role: {work.role}
              </span>
              <span className="mono" style={{ color: 'var(--line)' }}>&bull;</span>
              <span className="mono" style={{ color: 'var(--muted)' }}>
                {work.category}
              </span>
              <span className="mono" style={{ color: 'var(--line)' }}>&bull;</span>
              <span className="mono" style={{ color: 'var(--muted)' }}>
                {work.year}
              </span>
            </div>

            <p style={{ color: 'var(--text)', fontSize: 15, lineHeight: 1.65, margin: '0 0 20px', maxWidth: 640 }}>
              {work.summary}
            </p>

            {/* Stack Tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 24 }}>
              {work.stack.map(tag => (
                <span
                  key={tag}
                  className="mono"
                  style={{
                    padding: '4px 10px',
                    border: '1px solid var(--line)',
                    borderRadius: 2,
                    background: 'var(--surface-2)',
                    fontSize: 12,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Action button */}
            <a
              href={href}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              className="btn p"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '10px 22px',
                fontSize: 13,
              }}
            >
              <span>View live system</span>
              <ArrowUpRight size={15} />
            </a>
          </div>

          {/* Thumbnail preview */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              aspectRatio: '16/10',
              borderRadius: 2,
              overflow: 'hidden',
              border: '1px solid var(--line)',
              background: 'var(--surface-2)',
            }}
            className="row-preview-thumb"
          >
            <Image
              src={work.cover}
              alt={work.title}
              fill
              style={{ objectFit: 'cover' }}
              sizes="(max-width: 768px) 100vw, 420px"
            />
          </div>
        </div>
      </div>

      <style>{`
        .row-arrow-btn:hover {
          background: var(--text) !important;
          border-color: var(--text) !important;
          color: var(--bg) !important;
          transform: scale(1.05);
        }
        @media (max-width: 767px) {
          .row-accordion-body {
            grid-template-columns: 1fr !important;
            gap: 20px !important;
          }
        }
      `}</style>
    </div>
  );
}
