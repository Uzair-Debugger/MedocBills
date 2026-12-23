import PracticeSelector from '@/src/components/PracticeSelector';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { pageMetadata } from '@/src/lib/metadata';
import { ConsultationLink } from '@/src/components/ConsultationLink';
import { AllServices, ServiceGrid } from '@/src/components/PublicSections';
import { services } from '@/src/constants/services';
import { specialties } from '@/src/constants/data';
import RequestCallBackForm from '@/src/components/Reachus';
import photo from '@/src/assets/editorial/practice.webp';
import Link from 'next/link';

export const metadata = pageMetadata('/');

export default function HomePage() {
  return <main className="public">
    <header className="home-hero">
      <div className="wrap split">
        <div>
          <p className="eyebrow">Medical billing &amp; revenue cycle management</p>
          <h1>More time for care.<br /><em>Less time chasing claims.</em></h1>
          <p className="lead">MedocBills helps practices manage medical billing, from the first insurance check to the last unpaid claim.</p>
          <div className="actions">
            <ConsultationLink />
            <a className="text-link" href="#services">Explore services <ArrowRight size={18} aria-hidden /></a>
          </div>
        </div>
        <div className="portrait">
          <Image alt="" src={photo} priority sizes="(min-width: 1280px) 575px, (min-width: 900px) 46vw, 100vw" />
        </div>
      </div>
    </header>
    <section className="wrap block-space" id="services">
      <div className="row">
        <div><p className="eyebrow">Our services</p><h2>Where do claims get stuck?</h2></div>
        <AllServices />
      </div>
      <ServiceGrid items={services.slice(0, 6)} />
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
