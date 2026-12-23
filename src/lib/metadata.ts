import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/src/constants/seo';

export const pages = {
  '/': ['Medical Billing Services for Practices', 'Explore medical billing support for your practice, from benefits verification and coding to claims, payment posting and denial follow-up.'],
  '/services': ['Revenue Cycle Management Services', 'Compare billing services by task, including credentialing, coding, eligibility, claim follow-up and patient billing. Choose the support your practice needs.'],
  '/about': ['About MedocBills', 'Learn how MedocBills approaches medical billing, practice communication, outsourced operations and technology support.'],
  '/clients': ['Medical Billing for Healthcare Systems and Clinics', 'Plan billing responsibilities across locations, from benefit checks to reporting. See an example of how a practice can divide the work.'],
  '/contactus': ['Request a Medical Billing Consultation', 'Tell MedocBills about your practice and select a billing service to discuss. Contact the team by phone, email or business inquiry form.'],
  '/career': ['Medical Billing and RCM Careers', 'Search current MedocBills openings in healthcare billing, coding and operations. Review job requirements and apply online.'],
} as const;

export function pageMetadata(path: keyof typeof pages) {
  const [title, description] = pages[path];
  return metadataFor(path, title, description);
}

export function metadataFor(path: string, title: string, description: string): Metadata {
  const url = new URL(path, SITE_CONFIG.url).href;
  const fullTitle = title + ' | MedocBills';
  const images = [{ url: SITE_CONFIG.ogImage, width: 1200, height: 630, type: 'image/png', alt: 'MedocBills medical billing services' }];
  return {
    title: { absolute: fullTitle }, description,
    alternates: { canonical: url },
    openGraph: { type: 'website', siteName: SITE_CONFIG.name, url, title: fullTitle, description, images },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images },
  };
}
