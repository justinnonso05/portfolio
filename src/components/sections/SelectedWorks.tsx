import { Link } from 'next-view-transitions';
import { works } from '@/data/data';
import WorkCard from '@/components/work/WorkCard';
import { Reveal } from '@/components/ui/Reveal';

export default function SelectedWorks() {
  const featured = works.filter(w => w.featured).slice(0, 4);

  return (
    <section
      style={{
        background: 'var(--bg)',
        padding: 'clamp(96px,12vw,160px) clamp(20px,5vw,64px)',
        maxWidth: 1240,
        margin: '0 auto',
      }}
    >
      {/* Header */}
      <Reveal>
        <div
          style={{
            borderBottom: '1px solid var(--line)',
            paddingBottom: 24,
            marginBottom: 36,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
          }}
        >
          <div>
            <p className="mono" style={{ marginBottom: 8 }}>02 / Selected works</p>
            <h2
              style={{
                fontFamily: 'var(--font-bricolage)',
                fontWeight: 700,
                fontSize: 'clamp(2rem, 5vw, 4rem)',
                lineHeight: 1,
                letterSpacing: '-0.025em',
                margin: 0,
              }}
            >
              Things I have built
            </h2>
          </div>
          <Link
            href="/works"
            className="roll mono"
            style={{ color: 'var(--accent)', whiteSpace: 'nowrap' }}
          >
            <span>View all works</span>
            <span aria-hidden="true">View all works</span>
          </Link>
        </div>
      </Reveal>

      {/* Cards grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 20,
          alignItems: 'stretch',
        }}
        className="works-grid"
      >
        {featured.map((work, i) => (
          <Reveal key={work.slug} delay={i * 70} style={{ height: '100%', display: 'flex' }}>
            <WorkCard work={work} index={i} />
          </Reveal>
        ))}
      </div>

      <style>{`
        @media (max-width: 767px) {
          .works-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
