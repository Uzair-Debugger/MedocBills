import Link from 'next/link';
import { ConsultationLink } from '@/src/components/ConsultationLink';
import { faqs } from '@/src/constants/data';
import { Intro, ServiceGrid, Closing } from '@/src/components/PublicSections';
import photo from '@/src/assets/editorial/billing.webp';

export default function Services() {
  return <main className="public">
    <Intro label="Services" title="Medical billing and RCM services"
      text="Find support for a single task or connect the work across your billing cycle. Choose a service to see a sample workflow and the decisions your practice will need to make."
      photo={photo}>
      <div className="actions">
        <ConsultationLink label="Request a billing quote" />
        <Link className="text-link" href="/guides/medical-billing-costs">Compare billing fees →</Link>
      </div>
    </Intro>
    <section className="wrap block-space">
      <h2>Explore billing services</h2>
      <ServiceGrid />
    </section>
    <section className="tint">
      <div className="wrap block-space split">
        <h2>Common questions</h2>
        <div className="questions">{faqs.map(faq =>
          <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>
        )}</div>
      </div>
    </section>
    <Closing />
  </main>;
}
