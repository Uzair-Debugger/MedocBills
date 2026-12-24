import Link from 'next/link';
import { Closing, Intro } from '@/src/components/PublicSections';
import photo from '@/src/assets/editorial/billing.webp';

const principles = [
  ['Curiosity', 'When a payer returns a claim, look for the cause. If the same detail keeps going missing, check where the information first enters the workflow.'],
  ['Empathy', 'A patient calling about a balance and a practice manager reviewing a month of denials need different explanations. Start by listening.'],
  ['Accountability', 'Give each open question a clear owner, record the next action and agree on when to check back.'],
];

export default function About() {
  return <main className="public">
    <Intro label="About MedocBills" title="The work behind each visit"
      text="MedocBills LLC supports healthcare teams with medical billing and revenue cycle management. Our work connects the people who schedule visits, document care, submit claims and answer billing questions."
      photo={photo}>
      <Link className="text-link" href="/services">Explore our billing services →</Link>
    </Intro>
    <section className="wrap block-space">
      <p className="eyebrow">Our principles</p>
      <h2>What guides our work</h2>
      <div className="columns">{principles.map(([label, description]) =>
        <div key={label}><h3>{label}</h3><p>{description}</p></div>
      )}</div>
    </section>
    <section className="tint">
      <div className="wrap block-space split">
        <h2>Beyond the billing office</h2>
        <div className="prose-copy">
          <p>Our business process outsourcing and digital services also cover inbound and outbound calls, email, chat, SMS support and digital marketing.</p>
          <p>Before adding a communication channel, identify who will respond, what information can be shared and when a request must go back to the practice.</p>
          <Link className="text-link" href="/career">Work with us →</Link>
        </div>
      </div>
    </section>
    <Closing />
  </main>;
}
