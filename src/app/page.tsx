import Hero from '@/components/sections/Hero';
import SelectedWorks from '@/components/sections/SelectedWorks';
import Timeline from '@/components/sections/Timeline';
import StackGrid from '@/components/sections/StackGrid';
import CTASection from '@/components/sections/CTASection';
import { profile } from '@/data/data';

export const metadata = {
  title: 'Justin Chinonso | Backend Engineer',
  description:
    'Backend focused fullstack engineer with 4 years of experience building scalable APIs and web applications. Strong in Python, Django, FastAPI and Node.js.',
};

export default function Home() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.title,
    url: 'https://justinch.dev',
    email: profile.email,
    address: {
      '@type': 'PostalAddress',
      addressCountry: profile.location,
    },
    sameAs: profile.socials.map(s => s.href),
  };

  return (
    <main style={{ background: 'var(--bg)' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <SelectedWorks />
      <Timeline />
      <StackGrid />
      <CTASection />
    </main>
  );
}
