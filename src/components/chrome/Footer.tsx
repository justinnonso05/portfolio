import Image from 'next/image';
import { profile } from '@/data/data';
import { Link } from 'next-view-transitions';

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid var(--line)',
        padding: '28px clamp(20px, 5vw, 64px)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 16,
        position: 'relative',
        zIndex: 2,
        background: 'var(--bg)',
      }}
    >
      <div className="flex items-center gap-3">
        <Image
          src="/avatar/avatar-square.png"
          alt="Justin Chinonso"
          width={44}
          height={44}
          className="rounded-full object-cover"
          style={{ flexShrink: 0 }}
        />
        <div>
          <p className="mono" style={{ color: 'var(--muted)', marginBottom: 2 }}>Built by</p>
          <p style={{ fontWeight: 500, fontSize: 15 }}>{profile.name}</p>
        </div>
      </div>

      <div className="flex items-center gap-6">
        {profile.socials.map(s => (
          <a
            key={s.label}
            href={s.href}
            target={s.href.startsWith('mailto') ? undefined : '_blank'}
            rel="noopener noreferrer"
            className="roll mono"
            style={{ color: 'var(--muted)' }}
          >
            <span>{s.label}</span>
            <span aria-hidden="true">{s.label}</span>
          </a>
        ))}
      </div>

      <p className="mono" style={{ color: 'var(--muted)', fontSize: 11 }}>
        {new Date().getFullYear()} Justin Chinonso
      </p>
    </footer>
  );
}
