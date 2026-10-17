import Image from 'next/image';
import { Link } from 'next-view-transitions';

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg)',
        color: 'var(--text)',
        padding: '0 20px',
        textAlign: 'center',
      }}
    >
      {/* Avatar with speech label */}
      <div style={{ position: 'relative', marginBottom: 28, display: 'inline-block' }}>
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: '50%',
            overflow: 'hidden',
            border: '1px solid var(--line)',
            margin: '0 auto',
            position: 'relative',
          }}
        >
          <Image
            src="/avatar/avatar-square.png"
            alt="Justin Chinonso"
            fill
            style={{ objectFit: 'cover' }}
          />
        </div>
        <div
          className="mono"
          style={{
            position: 'absolute',
            bottom: -10,
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'var(--surface-2)',
            border: '1px solid var(--line)',
            padding: '2px 8px',
            borderRadius: 2,
            whiteSpace: 'nowrap',
            fontSize: 10,
            color: 'var(--accent)',
          }}
        >
          [ 404: ROUTE NOT FOUND ]
        </div>
      </div>

      <h1
        style={{
          fontFamily: 'var(--font-bricolage)',
          fontWeight: 700,
          fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          lineHeight: 1.1,
          letterSpacing: '-0.02em',
          margin: '0 0 16px',
        }}
      >
        Signal lost
      </h1>

      <p style={{ maxWidth: 420, color: 'var(--muted)', fontSize: 16, lineHeight: 1.6, marginBottom: 32 }}>
        The requested path or record does not exist in this deployment.
      </p>

      <Link
        href="/"
        className="btn p"
      >
        Return to Home
      </Link>
    </main>
  );
}
