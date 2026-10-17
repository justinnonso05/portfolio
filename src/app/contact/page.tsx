import type { Metadata } from 'next';
import ContactClient from '@/components/sections/ContactClient';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Justin Chinonso for backend engineering and fullstack roles.',
};

export default function ContactPage() {
  return <ContactClient />;
}
