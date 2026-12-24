import PracticeSelector from '@/src/components/PracticeSelector';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { pageMetadata } from '@/src/lib/metadata';
import { ConsultationLink } from '@/src/components/ConsultationLink';
import { AllServices, ServiceGrid } from '@/src/components/PublicSections';
import { services } from '@/src/constants/services';
import { specialties } from '@/src/constants/data';
import RequestCallBackForm from '@/src/components/Reachus';
import photo from '@/src/assets/editorial/consultation.webp';
import Link from 'next/link';

export const metadata = pageMetadata('/');

export default function HomePage() {
  return <main className="public">
    <header className="home-hero">
      <div className="split">
        <div className="hero-copy">
          <p className="eyebrow">Medical billing for practices</p>
          <h1>Your patients.<br />Your practice.<br /><em>Our billing team.</em></h1>
          <p className="lead">Let’s decide which tasks stay with your staff and where MedocBills can help, from the first coverage check to the final payment.</p>
          <div className="actions">
            <ConsultationLink label="Talk about your practice" />
          </div>
        </div>
        <div className="portrait">
          <Image alt="" src={photo} fetchPriority="high" loading="eager" quality={90} sizes="(min-width: 1800px) 54vw, (min-width: 1280px) 1024px, (min-width: 900px) 80vw, (min-width: 600px) 100vw, 125vw" />
        </div>
      </div>
    </header>
    <PracticeSelector />
    <section className="wrap block-space directory" id="services">
      <div className="row">
        <div><p className="eyebrow">Our services</p><h2>Where do claims get stuck?</h2></div>
        <AllServices />
      </div>
      <ServiceGrid items={services.slice(0, 6)} />
    </section>
    <section className="tint">
      <div className="wrap block-space split">
        <div>
          <p className="eyebrow">Practice specialties</p>
          <h2>Billing support for your specialty</h2>
          <p className="lead">A surgical group and an independent office may need different help with documentation, authorizations and follow-up. Start with your practice’s workflow.</p>
          <Link className="text-link" href="/clients">See how teams divide the work <ArrowRight size={18} aria-hidden /></Link>
        </div>
        <ul className="specialties">{specialties.map(item => <li key={item.title}>
          {item.title === 'Pain Management'
            ? <Link href="/specialties/pain-management" className="underline underline-offset-4">{item.title} →</Link>
            : item.title}
        </li>)}</ul>
      </div>
    </section>
    <RequestCallBackForm />
  </main>;
}
