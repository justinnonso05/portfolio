import { ImageResponse } from 'next/og';

export const alt = 'Justin Chinonso - Backend Engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'flex-start',
          padding: '80px',
          background: '#09090A',
          color: '#ECE8E0',
        }}
      >
        <div
          style={{
            color: '#8E8E96',
            fontSize: 22,
            textTransform: 'uppercase',
            letterSpacing: '4px',
            marginBottom: 20,
            fontFamily: 'monospace',
          }}
        >
          Backend Engineer &bull; Fullstack Developer
        </div>
        <div
          style={{
            fontSize: 88,
            fontWeight: 700,
            lineHeight: 1,
            letterSpacing: '-2px',
            marginBottom: 24,
            display: 'flex',
          }}
        >
          <span>Justin&nbsp;</span>
          <span style={{ color: '#E07A3F' }}>Chinonso</span>
        </div>
        <div
          style={{
            color: '#8E8E96',
            fontSize: 26,
            maxWidth: 820,
            lineHeight: 1.5,
          }}
        >
          Scalable backend infrastructure, APIs and fullstack applications with Python, Django, FastAPI and Node.js.
        </div>
      </div>
    ),
    { ...size }
  );
}
