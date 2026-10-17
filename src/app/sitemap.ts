import type { MetadataRoute } from 'next';
import { works } from '@/data/data';
export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://justinch.dev';
  const routes: MetadataRoute.Sitemap = [
    { url: base, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
    { url: `${base}/works`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/contact`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.5 },
  ];
  works.forEach(w => {
    if (w.caseStudy) routes.push({ url: `${base}/works/${w.slug}`, lastModified: new Date(), priority: 0.7 });
  });
  return routes;
}
