import type { Metadata } from 'next';
import { ViewTransitions } from 'next-view-transitions';
import './globals.css';
import Nav from '@/components/chrome/Nav';
import Footer from '@/components/chrome/Footer';

export const metadata: Metadata = {
  metadataBase: new URL('https://justinch.dev'),
  title: { default: 'Justin Chinonso | Backend Engineer', template: '%s | Justin Chinonso' },
  description:
    'Backend focused fullstack engineer with 4 years of experience building scalable APIs and web applications. Strong in Python, Django, FastAPI and Node.js.',
  keywords: [
    'Backend Engineer',
    'Fullstack Developer',
    'Python',
    'Django',
    'FastAPI',
    'Node.js',
    'Nigeria',
    'Justin Chinonso',
  ],
  authors: [{ name: 'Justin Chinonso', url: 'https://justinch.dev' }],
  openGraph: {
    title: 'Justin Chinonso | Backend Engineer',
    description:
      'Backend focused fullstack engineer with 4 years of experience building scalable APIs and web applications.',
    url: 'https://justinch.dev',
    siteName: 'Justin Chinonso',
    images: [{ url: '/avatar/icon.png', width: 512, height: 512, alt: 'Justin Chinonso' }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Justin Chinonso | Backend Engineer',
    description: 'Backend focused fullstack engineer with 4 years of experience.',
    images: ['/avatar/icon.png'],
  },
  icons: {
    icon: '/avatar/icon.png',
    shortcut: '/avatar/favicon.ico',
    apple: '/avatar/apple-icon.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransitions>
      <html lang="en" className="h-full antialiased">
        <head>
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link
            href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700&family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500;600&display=swap"
            rel="stylesheet"
          />
          <meta name="theme-color" content="#09090A" />
        </head>
        <body className="min-h-full flex flex-col" style={{ background: 'var(--bg)', color: 'var(--text)' }}>
          {/* Film grain overlay */}
          <div className="grain" aria-hidden="true" />
          {/* Skip to content */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 mono"
            style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
          >
            Skip to content
          </a>
          <Nav />
          <div
            id="main-content"
            style={{ viewTransitionName: 'page' }}
            className="flex-1 flex flex-col"
          >
            {children}
          </div>
          <Footer />
        </body>
      </html>
    </ViewTransitions>
  );
}
