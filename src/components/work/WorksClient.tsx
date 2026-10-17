'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { works, Work } from '@/data/data';
import WorkCard from './WorkCard';
import WorkRow from './WorkRow';
import { Reveal } from '@/components/ui/Reveal';

type Category = 'All' | 'Fullstack' | 'Backend' | 'AI' | 'Web3';

// Extract unique categories from data
const uniqueCategories: Category[] = [
  'All',
  ...Array.from(new Set(works.map(w => w.category))),
];

export default function WorksClient() {
  const [filter, setFilter] = useState<Category>('All');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [hoveredWork, setHoveredWork] = useState<Work | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [targetPos, setTargetPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const saved = localStorage.getItem('portfolio-works-view');
    if (saved === 'grid' || saved === 'list') {
      setView(saved);
    }
  }, []);

  const handleSetView = (v: 'grid' | 'list') => {
    setView(v);
    localStorage.setItem('portfolio-works-view', v);
  };

  // Cursor follow lerp for list view floating preview
  useEffect(() => {
    let animId: number;
    const lerp = (a: number, b: number, n: number) => (1 - n) * a + n * b;

    const loop = () => {
      setCursorPos(prev => ({
        x: lerp(prev.x, targetPos.x, 0.12),
        y: lerp(prev.y, targetPos.y, 0.12),
      }));
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [targetPos]);

  const handleRowHover = (work: Work | null, e?: React.MouseEvent) => {
    setHoveredWork(work);
    if (e) {
      setTargetPos({ x: e.clientX, y: e.clientY });
    }
  };

  const filtered = filter === 'All' ? works : works.filter(w => w.category === filter);

  return (
    <main
      style={{
        background: 'var(--bg)',
        paddingTop: 'calc(70px + 60px)',
        minHeight: '100vh',
      }}
    >
      <div
        style={{
          maxWidth: 1240,
          margin: '0 auto',
          padding: '0 clamp(20px, 5vw, 64px) 80px',
        }}
      >
        {/* Page Header */}
        <Reveal>
          <div
            style={{
              borderBottom: '1px solid var(--line)',
              paddingBottom: 28,
              marginBottom: 0,
            }}
          >
            <p className="mono" style={{ marginBottom: 8 }}>Index of work</p>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                flexWrap: 'wrap',
                gap: 16,
              }}
            >
              <h1
                style={{
                  fontFamily: 'var(--font-bricolage)',
                  fontWeight: 700,
                  fontSize: 'clamp(2rem, 5vw, 4rem)',
                  lineHeight: 1,
                  letterSpacing: '-0.025em',
                  margin: 0,
                }}
              >
                {filtered.length} project{filtered.length !== 1 ? 's' : ''}
              </h1>

              {/* View toggle */}
              <div
                style={{
                  display: 'flex',
                  border: '1px solid var(--line)',
                  borderRadius: 2,
                  padding: 2,
                }}
              >
                {(['grid', 'list'] as const).map(v => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => handleSetView(v)}
                    className="mono"
                    style={{
                      background: view === v ? 'var(--text)' : 'transparent',
                      color: view === v ? 'var(--bg)' : 'var(--muted)',
                      border: 'none',
                      padding: '6px 14px',
                      borderRadius: 1,
                      cursor: 'pointer',
                      transition: 'background 0.2s, color 0.2s',
                    }}
                    aria-pressed={view === v}
                    aria-label={`${v} view`}
                  >
                    {v.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Filter bar with sliding indicator */}
        <Reveal delay={60}>
          <div
            role="tablist"
            aria-label="Filter works by category"
            style={{
              display: 'flex',
              gap: 8,
              margin: '28px 0 36px',
              flexWrap: 'wrap',
              borderBottom: '1px solid var(--line)',
              paddingBottom: 24,
              position: 'relative',
            }}
          >
            {uniqueCategories.map(cat => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className="mono"
                  style={{
                    position: 'relative',
                    background: 'none',
                    border: '1px solid',
                    borderColor: active ? 'var(--text)' : 'var(--line)',
                    color: active ? 'var(--text)' : 'var(--muted)',
                    padding: '8px 16px',
                    borderRadius: 2,
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                  }}
                >
                  {cat}
                  {active && (
                    <motion.div
                      layoutId="activeTabBadge"
                      style={{
                        position: 'absolute',
                        bottom: -1,
                        left: 0,
                        right: 0,
                        height: 1,
                        background: 'var(--accent)',
                      }}
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Works Content with Layout Transitions */}
        {view === 'grid' ? (
          <motion.div
            layout
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: 20,
              alignItems: 'stretch',
            }}
            className="works-grid"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((work, i) => (
                <motion.div
                  key={work.slug}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  style={{ height: '100%', display: 'flex' }}
                >
                  <WorkCard work={work} index={i} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div
            style={{ display: 'flex', flexDirection: 'column' }}
            onMouseLeave={() => setHoveredWork(null)}
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((work, i) => {
                const isSibling = hoveredWork && hoveredWork.slug !== work.slug;
                return (
                  <motion.div
                    key={work.slug}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: isSibling ? 0.35 : 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, delay: i * 0.04 }}
                  >
                    <WorkRow
                      work={work}
                      index={i}
                      onHover={handleRowHover}
                      isAnyHovered={!!hoveredWork}
                    />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 767px) {
          .works-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </main>
  );
}
