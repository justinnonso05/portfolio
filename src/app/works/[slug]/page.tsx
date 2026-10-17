import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Link } from 'next-view-transitions';
import { works } from '@/data/data';
import { ArrowUpRight } from '@/components/icons';
import { Reveal } from '@/components/ui/Reveal';

interface WorkDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return works.map(w => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: WorkDetailProps) {
  const { slug } = await params;
  const work = works.find(w => w.slug === slug);
  if (!work) return { title: 'Project Not Found' };
  return {
    title: `${work.title} | Works`,
    description: work.summary,
  };
}

export default async function WorkDetailPage({ params }: WorkDetailProps) {
  const { slug } = await params;
  const work = works.find(w => w.slug === slug);

  if (!work) {
    notFound();
  }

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
        {/* Back Link */}
        <Reveal>
          <div style={{ marginBottom: 32 }}>
            <Link
              href="/works"
              className="mono roll"
              style={{ color: 'var(--muted)', display: 'inline-block' }}
            >
              <span>&larr; Back to all works</span>
              <span aria-hidden="true">&larr; Back to all works</span>
            </Link>
          </div>
        </Reveal>

        {/* Header */}
        <Reveal delay={60}>
          <div
            style={{
              borderBottom: '1px solid var(--line)',
              paddingBottom: 32,
              marginBottom: 48,
            }}
          >
            <div style={{ display: 'flex', gap: 16, marginBottom: 12 }}>
              <span className="mono">{work.category}</span>
              <span className="mono">&bull;</span>
              <span className="mono">{work.year}</span>
              <span className="mono">&bull;</span>
              <span className="mono">Role: {work.role}</span>
            </div>

            <h1
              style={{
                fontFamily: 'var(--font-bricolage)',
                fontWeight: 700,
                fontSize: 'clamp(2.5rem, 8vw, 5.5rem)',
                lineHeight: 1,
                letterSpacing: '-0.03em',
                margin: '0 0 24px',
              }}
            >
              {work.title}
            </h1>

            <p style={{ maxWidth: 700, color: 'var(--muted)', fontSize: 18, lineHeight: 1.65, margin: 0 }}>
              {work.summary}
            </p>

            {/* Links */}
            <div style={{ display: 'flex', gap: 16, marginTop: 28, flexWrap: 'wrap' }}>
              {work.url && (
                <a
                  href={work.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn p"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <span>Visit live system</span>
                  <ArrowUpRight size={16} />
                </a>
              )}
              {work.repo && (
                <a
                  href={work.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <span>View repository</span>
                  <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          </div>
        </Reveal>

        {/* Cover Preview Image */}
        <Reveal delay={120}>
          <div
            style={{
              position: 'relative',
              width: '100%',
              aspectRatio: '16/9',
              border: '1px solid var(--line)',
              overflow: 'hidden',
              marginBottom: 48,
              background: 'var(--surface-2)',
            }}
          >
            <Image
              src={work.cover}
              alt={work.title}
              fill
              priority
              style={{ objectFit: 'cover' }}
            />
          </div>
        </Reveal>

        {/* Technology stack */}
        <Reveal delay={180}>
          <div style={{ borderBottom: '1px solid var(--line)', paddingBottom: 32, marginBottom: 40 }}>
            <p className="mono" style={{ marginBottom: 16 }}>Technology Stack</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {work.stack.map(tag => (
                <span
                  key={tag}
                  className="mono"
                  style={{
                    padding: '6px 14px',
                    border: '1px solid var(--line)',
                    borderRadius: 2,
                    background: 'var(--surface)',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
