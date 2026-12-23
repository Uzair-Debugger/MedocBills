import PracticeSelector from '@/src/components/PracticeSelector';
import ClaimWorkflow from '@/src/components/ClaimWorkflow';
import { ArrowRight } from 'lucide-react';
import { pageMetadata } from '@/src/lib/metadata';
import { ConsultationLink } from '@/src/components/ConsultationLink';
import { AllServices, ServiceGrid } from '@/src/components/PublicSections';
import { services } from '@/src/constants/services';
import { specialties } from '@/src/constants/data';
import RequestCallBackForm from '@/src/components/Reachus';

import Link from 'next/link';

export const metadata = pageMetadata('/');

export default function HomePage() {
  return <main className="public">
    <header className="home-hero">
      <div className="wrap split">
        <div>
          <p className="eyebrow">Revenue cycle management</p>
          <h1>Every claim has<br />a <em>next step.</em></h1>
          <p className="lead">From checking benefits to following up on denials, MedocBills helps your team see what needs attention and who handles it.</p>
          <ConsultationLink label="Discuss your billing workflow" />
        </div>
        <ClaimWorkflow />
      </div>
    </header>
    <section className="wrap block-space" id="services">
      <div className="row">
        <div><p className="eyebrow">Explore services</p><h2>Where is work slowing down?</h2></div>
        <AllServices />
      </div>
      <ServiceGrid items={['eligibility-verification', 'medical-billing', 'denial-management'].flatMap(slug => services.filter(item => item.slug === slug))} />
    </section>
    <PracticeSelector />
    <section className="tint">
      <div className="wrap block-space split">
        <div>
          <p className="eyebrow">Who we help</p>
          <h2>Billing support for your specialty</h2>
          <p className="lead">A surgical group and an independent office may need different help with documentation, authorizations and follow-up. Start with your practice’s workflow.</p>
          <Link className="text-link" href="/clients">See how teams divide the work <ArrowRight size={18} aria-hidden /></Link>
        </div>
        <ul className="specialties">{specialties.map(item => <li key={item.title}>{item.title}</li>)}</ul>
      </div>
    </section>
    <RequestCallBackForm />
  </main>;
}
