import { faqs } from '@/src/constants/data';
import { Intro, ServiceGrid, Closing } from '@/src/components/PublicSections';
import photo from '@/src/assets/editorial/billing.webp';

export default function Services() {
  return <main className="public">
    <Intro label="Services" title="Revenue cycle management services"
      text="Find support for a single task or connect the work across your billing cycle. Choose a service to see a sample workflow and the decisions your practice will need to make."
      photo={photo} />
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
