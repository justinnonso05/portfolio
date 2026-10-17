import { Link } from 'next-view-transitions';
import { profile } from '@/data/data';
import { Reveal } from '@/components/ui/Reveal';

export default function CTASection() {
  return (
    <section
      style={{
        background: 'var(--bg)',
        borderTop: '1px solid var(--line)',
        padding: 'clamp(96px,12vw,160px) clamp(20px,5vw,64px)',
        maxWidth: 1240,
        margin: '0 auto',
        textAlign: 'center',
      }}
    >
      <Reveal>
        <p className="mono" style={{ marginBottom: 24 }}>05 / Let&apos;s work together</p>
        <h2
          style={{
            fontFamily: 'var(--font-bricolage)',
            fontWeight: 700,
            fontSize: 'clamp(2.5rem, 7vw, 6rem)',
            lineHeight: 0.95,
            letterSpacing: '-0.03em',
            margin: '0 0 32px',
            maxWidth: 900,
            marginLeft: 'auto',
            marginRight: 'auto',
          }}
        >
          Have a project in mind?
        </h2>
      </Reveal>

      <Reveal delay={80}>
        <a
          href={`mailto:${profile.email}`}
          style={{
            fontFamily: 'var(--font-bricolage)',
            fontWeight: 700,
            fontSize: 'clamp(1.1rem, 3vw, 2rem)',
            color: 'var(--accent)',
            display: 'inline-block',
            marginBottom: 40,
          }}
        >
          {profile.email}
        </a>
      </Reveal>

      <Reveal delay={160}>
        <Link
          href="/contact"
          className="btn p"
          style={{ padding: '14px 32px', fontSize: 15 }}
        >
          Get in touch
        </Link>
      </Reveal>
    </section>
  );
}
