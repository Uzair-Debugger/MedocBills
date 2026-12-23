'use client';

import React, { useState, useCallback } from 'react';
import { ConsultationLink } from '@/src/components/ConsultationLink';
import Link from 'next/link';
import { servicesData, faqs } from '../../src/constants/data';
import { Container, Typography } from '../../src/components/layout';
import { mergeClass } from '../../src/utils/classUtils';
import { IconFromData } from '../../src/helper/IconFromData';
import { SITE_CONFIG } from '../../src/constants/seo';
import JsonLd from '../../src/components/JsonLd';

const servicesWebPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Medical Billing & RCM Services | MedocBills',
  description:
    'Comprehensive healthcare billing solutions including medical billing, coding, credentialing, compliance support, and telehealth billing.',
  url: `${SITE_CONFIG.url}/services`,
  inLanguage: 'en-US',
};
interface FAQItemProps {
  faq: { question: string; answer: string };
  isOpen: boolean;
  onClick: () => void;
}

const FAQItem = ({ faq, isOpen, onClick }: FAQItemProps) => (
  <div className="border border-gray-200 rounded-lg">
    <button
      className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:bg-gray-50"
      onClick={onClick}
      aria-expanded={isOpen}
      aria-controls={`faq-answer-${faq.question.replace(/\s+/g, '-').toLowerCase()}`}
    >
      <span className="font-semibold text-gray-900">{faq.question}</span>
      {/* FIXED: Replaced ChevronDown with IconFromData */}
      <IconFromData
        name="ChevronDown"
        className={mergeClass('w-5 h-5 text-gray-500 transform transition-transform', isOpen ? 'rotate-180' : '')}
        size={20}
      />
    </button>
    <div
      id={`faq-answer-${faq.question.replace(/\s+/g, '-').toLowerCase()}`}
      className={mergeClass('px-6 overflow-hidden transition-all duration-300', isOpen ? 'pb-4 max-h-96' : 'max-h-0')}
      aria-hidden={!isOpen}
    >
      {isOpen && <Typography as="p" color="gray">{faq.answer}</Typography>}
    </div>
  </div>
);

// === Services Page =========================
const Services = () => {
  const [openFAQ, setOpenFAQ] = useState<null | number>(null);

  const toggleFAQ = useCallback((index: number) => {
    setOpenFAQ((prev) => (prev === index ? null : index));
  }, []);


  return (
    <main>
      <section aria-labelledby="services-heading" className="bg-teal-50/60 py-16">
        <Container>
          <h1 id="services-heading" className="text-4xl font-semibold text-primary">Medical billing and revenue cycle services</h1>
          <p className="my-6 max-w-2xl text-lg text-slate-700">
            Choose a service to discuss with MedocBills. If several tasks overlap, start with a general consultation.
          </p>
          <ConsultationLink />
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {servicesData.map(({ title, description }) => (
              <li key={title} className="rounded-xl border border-teal-900/10 bg-white p-6">
                <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
                <p className="my-3 text-slate-700">{description}</p>
                <Link href={{ pathname: '/contactus', query: { service: title } }} className="text-secondary-dark underline underline-offset-4">
                  Ask about {title.toLowerCase()}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* FAQ Section */}
      <section aria-labelledby="faq-heading" className="py-16 bg-white">
        <Container size="md" className="space-y-4">
          <Typography as="h2" id="faq-heading" variant="h2" color="primary" className="text-center mb-6">
            Frequently Asked Questions
          </Typography>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <FAQItem
                key={i}
                faq={faq}
                isOpen={openFAQ === i}
                onClick={() => toggleFAQ(i)}
              />
            ))}
          </div>
        </Container>
      </section>

      <JsonLd data={servicesWebPageSchema} />
    </main>
  );
};

export default Services;
