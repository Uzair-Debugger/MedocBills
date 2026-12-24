import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/src/constants/seo';

export const pages = {
  '/': ['Medical Billing Services for Practices', 'Explore medical billing support for your practice, from benefits verification and coding to claims, payment posting and denial follow-up.'],
  '/services': ['Medical Billing and RCM Services for Practices', 'Compare ten services, from insurance verification and medical coding to denial follow-up. See sample workflows and request a medical billing quote.'],
  '/specialties/pain-management': ['Pain Management Billing Checklist for Practices', 'Check authorization details, procedure documentation and payer responses for pain management visits. See what to review when a procedure changes.'],
  '/about': ['About MedocBills', 'Learn how MedocBills approaches medical billing, practice communication, outsourced operations and technology support.'],
  '/clients': ['Medical Billing for Small Practices and Clinics', 'Plan billing responsibilities across locations, from benefit checks to reporting. See an example of how a practice can divide the work.'],
  '/contactus': ['Request a Medical Billing Quote or Consultation', 'Ask about pricing for your practice. Share your specialty, approximate monthly claim volume and the billing tasks you want to outsource.'],
  '/guides/medical-billing-costs': ['How Much Do Medical Billing Companies Charge?', 'Compare percentage, per-claim and monthly billing fees with a worked example. Check minimums, exclusions and transition costs before you sign.'],
  '/guides/claim-rejection-vs-denial': ['Claim Rejection vs. Denial', 'Find the right response to a rejected or denied claim. Check acknowledgments, remittance reasons and payer deadlines before correcting or appealing.'],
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
