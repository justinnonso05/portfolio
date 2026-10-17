'use client';

import { skills } from '@/data/data';
import { Reveal } from '@/components/ui/Reveal';
import {
  SiPython,
  SiDjango,
  SiFastapi,
  SiNodedotjs,
  SiExpress,
  SiNestjs,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiSqlite,
  SiDocker,
  SiGit,
  SiGithub,
  SiPostman,
  SiSwagger,
  SiLangchain,
  SiGooglegemini,
  SiGithubactions,
} from 'react-icons/si';
import { FaAws } from 'react-icons/fa6';
import { Database, Sparkles, Workflow } from 'lucide-react';
import React from 'react';

interface ToolBrand {
  icon?: React.ComponentType<{ size?: number; className?: string; style?: React.CSSProperties }>;
  color: string;
  bg: string;
  border: string;
}

const toolBrands: Record<string, ToolBrand> = {
  Python: {
    icon: SiPython,
    color: '#3776AB',
    bg: 'rgba(55, 118, 171, 0.12)',
    border: 'rgba(55, 118, 171, 0.35)',
  },
  Django: {
    icon: SiDjango,
    color: '#44B78B',
    bg: 'rgba(68, 183, 139, 0.12)',
    border: 'rgba(68, 183, 139, 0.35)',
  },
  FastAPI: {
    icon: SiFastapi,
    color: '#05998B',
    bg: 'rgba(5, 153, 139, 0.12)',
    border: 'rgba(5, 153, 139, 0.35)',
  },
  'Node.js': {
    icon: SiNodedotjs,
    color: '#68A063',
    bg: 'rgba(104, 160, 99, 0.12)',
    border: 'rgba(104, 160, 99, 0.35)',
  },
  Express: {
    icon: SiExpress,
    color: '#ECE8E0',
    bg: 'rgba(236, 232, 224, 0.10)',
    border: 'rgba(236, 232, 224, 0.3)',
  },
  NestJS: {
    icon: SiNestjs,
    color: '#E0234E',
    bg: 'rgba(224, 35, 78, 0.12)',
    border: 'rgba(224, 35, 78, 0.35)',
  },
  React: {
    icon: SiReact,
    color: '#61DAFB',
    bg: 'rgba(97, 218, 251, 0.12)',
    border: 'rgba(97, 218, 251, 0.35)',
  },
  'Next.js': {
    icon: SiNextdotjs,
    color: '#FFFFFF',
    bg: 'rgba(255, 255, 255, 0.10)',
    border: 'rgba(255, 255, 255, 0.3)',
  },
  'Tailwind CSS': {
    icon: SiTailwindcss,
    color: '#38BDF8',
    bg: 'rgba(56, 189, 248, 0.12)',
    border: 'rgba(56, 189, 248, 0.35)',
  },
  PostgreSQL: {
    icon: SiPostgresql,
    color: '#4F8BC9',
    bg: 'rgba(79, 139, 201, 0.12)',
    border: 'rgba(79, 139, 201, 0.35)',
  },
  MySQL: {
    icon: SiMysql,
    color: '#F29111',
    bg: 'rgba(242, 145, 17, 0.12)',
    border: 'rgba(242, 145, 17, 0.35)',
  },
  MongoDB: {
    icon: SiMongodb,
    color: '#47A248',
    bg: 'rgba(71, 162, 72, 0.12)',
    border: 'rgba(71, 162, 72, 0.35)',
  },
  SQLite: {
    icon: SiSqlite,
    color: '#2EAADC',
    bg: 'rgba(46, 170, 220, 0.12)',
    border: 'rgba(46, 170, 220, 0.35)',
  },
  'Vector DBs': {
    icon: Database,
    color: '#A855F7',
    bg: 'rgba(168, 85, 247, 0.12)',
    border: 'rgba(168, 85, 247, 0.35)',
  },
  Git: {
    icon: SiGit,
    color: '#F05032',
    bg: 'rgba(240, 80, 50, 0.12)',
    border: 'rgba(240, 80, 50, 0.35)',
  },
  GitHub: {
    icon: SiGithub,
    color: '#ECE8E0',
    bg: 'rgba(236, 232, 224, 0.10)',
    border: 'rgba(236, 232, 224, 0.3)',
  },
  Postman: {
    icon: SiPostman,
    color: '#FF6C37',
    bg: 'rgba(255, 108, 55, 0.12)',
    border: 'rgba(255, 108, 55, 0.35)',
  },
  Swagger: {
    icon: SiSwagger,
    color: '#85EA2D', // Green fill on hover
    bg: 'rgba(133, 234, 45, 0.14)',
    border: 'rgba(133, 234, 45, 0.4)',
  },
  Docker: {
    icon: SiDocker,
    color: '#2496ED',
    bg: 'rgba(36, 150, 237, 0.12)',
    border: 'rgba(36, 150, 237, 0.35)',
  },
  AWS: {
    icon: FaAws,
    color: '#FF9900',
    bg: 'rgba(255, 153, 0, 0.12)',
    border: 'rgba(255, 153, 0, 0.35)',
  },
  'CI/CD': {
    icon: Workflow,
    color: '#3B82F6',
    bg: 'rgba(59, 130, 246, 0.12)',
    border: 'rgba(59, 130, 246, 0.35)',
  },
  'GitHub Actions': {
    icon: SiGithubactions,
    color: '#2088FF',
    bg: 'rgba(32, 136, 255, 0.12)',
    border: 'rgba(32, 136, 255, 0.35)',
  },
  LangChain: {
    icon: SiLangchain,
    color: '#2DD4BF',
    bg: 'rgba(45, 212, 191, 0.12)',
    border: 'rgba(45, 212, 191, 0.35)',
  },
  'Gemini API': {
    icon: SiGooglegemini,
    color: '#8AB4F8',
    bg: 'rgba(138, 180, 248, 0.12)',
    border: 'rgba(138, 180, 248, 0.35)',
  },
  'Prompt Engineering': {
    icon: Sparkles,
    color: '#F59E0B',
    bg: 'rgba(245, 158, 11, 0.12)',
    border: 'rgba(245, 158, 11, 0.35)',
  },
};

export default function StackGrid() {
  return (
    <section
      id="stack"
      style={{
        background: 'var(--bg)',
        padding: 'clamp(96px,12vw,160px) clamp(20px,5vw,64px)',
        maxWidth: 1240,
        margin: '0 auto',
      }}
    >
      <Reveal>
        <div style={{ borderBottom: '1px solid var(--line)', paddingBottom: 24, marginBottom: 40 }}>
          <p className="mono" style={{ marginBottom: 8 }}>04 / Stack</p>
          <h2 style={{
            fontFamily: 'var(--font-bricolage)',
            fontWeight: 700,
            fontSize: 'clamp(2rem, 5vw, 4rem)',
            lineHeight: 1,
            letterSpacing: '-0.025em',
            margin: 0,
          }}>
            Technical toolkit
          </h2>
        </div>
      </Reveal>

      {/* Grid of bordered cells */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: 1,
          background: 'var(--line)',
          border: '1px solid var(--line)',
        }}
        className="stack-grid"
      >
        {skills.map((group, gi) => (
          <Reveal key={group.group} delay={gi * 70}>
            <div
              style={{
                background: 'var(--surface)',
                padding: '28px 24px',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <p
                className="mono"
                style={{
                  marginBottom: 24,
                  color: 'var(--accent)',
                  borderBottom: '1px solid var(--line)',
                  paddingBottom: 12,
                }}
              >
                {group.group}
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
                {group.items.map(item => {
                  const brand = toolBrands[item] || {
                    color: 'var(--accent)',
                    bg: 'rgba(224, 122, 63, 0.12)',
                    border: 'rgba(224, 122, 63, 0.35)',
                  };
                  const Icon = brand.icon;
                  return (
                    <div
                      key={item}
                      className="tech-item group"
                      style={{
                        '--brand-color': brand.color,
                        '--brand-bg': brand.bg,
                        '--brand-border': brand.border,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        padding: '8px 10px',
                        borderRadius: 2,
                        border: '1px solid transparent',
                        transition: 'background 0.25s ease, border-color 0.25s ease, transform 0.25s ease',
                        cursor: 'default',
                      } as React.CSSProperties}
                    >
                      {Icon ? (
                        <Icon
                          size={18}
                          className="tech-icon"
                          style={{
                            color: 'var(--muted)',
                            transition: 'color 0.25s ease, transform 0.25s ease, filter 0.25s ease',
                            flexShrink: 0,
                          }}
                        />
                      ) : (
                        <span
                          className="tech-dot"
                          style={{
                            width: 6,
                            height: 6,
                            background: 'var(--accent)',
                            flexShrink: 0,
                            transition: 'background 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease',
                          }}
                        />
                      )}
                      <span
                        className="tech-name"
                        style={{
                          fontSize: 13,
                          color: 'var(--muted)',
                          transition: 'color 0.25s ease',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {item}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <style>{`
        .tech-item:hover {
          background: var(--brand-bg, var(--surface-2)) !important;
          border-color: var(--brand-border, var(--line)) !important;
          transform: translateY(-1px);
        }
        .tech-item:hover .tech-icon {
          color: var(--brand-color) !important;
          filter: drop-shadow(0 0 6px var(--brand-color));
          transform: scale(1.12);
        }
        .tech-item:hover .tech-dot {
          background: var(--brand-color) !important;
          box-shadow: 0 0 8px var(--brand-color);
          transform: scale(1.25);
        }
        .tech-item:hover .tech-name {
          color: var(--text) !important;
        }
      `}</style>
    </section>
  );
}
