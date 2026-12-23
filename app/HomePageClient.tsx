'use client';

import { ConsultationLink } from '@/src/components/ConsultationLink';
import Link from 'next/link';
import { whatwedo } from '@/src/constants/data';
import heroImage from '@/src/assets/Hero/1.webp';
import Image from 'next/image';
import { Analytics } from '@vercel/analytics/next';
import AnimatedSection from '../src/components/AnimatedSection';
import AnimatedCard from '../src/components/AnimatedCard';
import MedicalSpecialties from '../src/components/MedicalSpecialties';
import RequestCallBackForm from '../src/components/Reachus';
import { Typography, Container } from '../src/components/layout';
import { IconFromData } from '../src/helper/IconFromData';
import { SITE_CONFIG } from '../src/constants/seo';
import JsonLd from '../src/components/JsonLd';

const homeWebPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'MedocBills - Medical Billing & RCM Services',
  description:
    'MedocBills offers professional medical billing services, claim management, and healthcare revenue solutions.',
  url: `${SITE_CONFIG.url}/`,
  inLanguage: 'en-US',
};

const Hero = () => {
  return (
    <>
      <main>
        <section className="bg-teal-50/60" aria-labelledby="billing-heading">
          <Container className="grid items-center gap-10 py-12 md:grid-cols-2 md:py-20">
            <div>
              <h1 id="billing-heading" className="text-4xl font-semibold leading-tight text-primary lg:text-5xl">
                Medical billing support for your practice
              </h1>
              <p className="my-6 text-lg leading-relaxed text-slate-700">
                From checking coverage before a visit to following up on unpaid claims, choose the billing tasks you want MedocBills to handle with your team.
              </p>
              <div className="flex flex-wrap items-center gap-5">
                <ConsultationLink />
                <Link href="/services" className="font-medium text-secondary-dark underline underline-offset-4">Explore services</Link>
              </div>
            </div>
            <Image src={heroImage} alt="" priority sizes="(min-width: 768px) 48vw, 100vw"
              className="aspect-[5/4] w-full rounded-xl object-cover" />
          </Container>
        </section>

        {/* Services */}
        <section
          aria-labelledby="services-heading"
          className="relative w-full overflow-hidden bg-secondary py-12"
        >
          <AnimatedSection direction="up" className="mx-auto max-w-7xl px-4 text-center">
            <Typography
              as="h2"
              id="services-heading"
              variant="h2"
              color="white"
              className="mb-2 text-center"
            >
              Our Services
            </Typography>
            <div className="mx-auto mb-8 h-1 w-32 bg-white" aria-hidden="true" />
            <Typography as="p" color="white" className="mx-auto mb-12 max-w-4xl text-lg leading-relaxed">
              Choose a service to start a conversation about your billing workflow.
            </Typography>
          </AnimatedSection>

          <Container
            size="lg"
            grid
            className="grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 px-4"
            role="list"
            aria-label="Our services"
          >
            {whatwedo.map((service, index) => (
              <div key={index} role="listitem">
                <AnimatedCard
                  direction="up"
                  delay={index * 100}
                  className="flex flex-col items-start rounded-2xl bg-white p-8 shadow-lg"
                >
                  <div className="mb-6 rounded-lg bg-cyan-light p-4" aria-hidden="true">
                    {/* FIXED: Changed from <service.icon /> to <IconFromData /> */}
                    <IconFromData
                      name={service.icon}
                      size={40}
                      className="text-secondary"
                    />
                  </div>
                  <Typography as="h3" variant="h3" color="primary" className="mb-4 underline decoration-cyan-accent">
                    {service.title}
                  </Typography>
                  <Typography as="p" variant='p' color="gray">{service.description}</Typography>
                </AnimatedCard>
              </div>
            ))}
          </Container>
        </section>


        <Container className="py-14">
          <h2 className="text-3xl font-semibold text-primary">What should we cover on a consultation?</h2>
          <ul className="my-6 list-disc space-y-3 pl-5 text-slate-700">
            <li>Which billing tasks are taking the most time?</li>
            <li>Who follows up with payers and who handles documentation requests?</li>
            <li>How do you review unpaid claims and decide what to work on next?</li>
          </ul>
          <ConsultationLink />
          <Link href="/clients" className="block mt-5 text-secondary-dark underline">Billing support for healthcare systems</Link>
        </Container>

        {/* Medical Specialties */}
        <MedicalSpecialties />

        {/* Callback Form */}
        <RequestCallBackForm />

        <JsonLd data={homeWebPageSchema} />
      </main>

      <Analytics />
    </>
  );
};

export default Hero;
