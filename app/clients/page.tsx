import { Closing, Intro } from '@/src/components/PublicSections';
import { ConsultationLink } from '@/src/components/ConsultationLink';
import Link from 'next/link';
import photo from '@/src/assets/editorial/practice.webp';

const workflow = [
  ['Before the visit', 'Check eligibility, benefits and authorization requirements. Agree on who will contact the payer when coverage information is incomplete.'],
  ['At claim submission', 'Review documentation and coding, submit claims and route rejections to the team responsible for corrections.'],
  ['After the payer responds', 'Post payments and adjustments. For a denial, review the reason and the payer’s deadline before deciding whether to correct or appeal.'],
  ['At the reporting review', 'Group outstanding balances by age and location. Assign responsibility for follow-up and flag items that require a decision from your team.'],
];

export default function ClientsPage() {
  return <main className="public">
    <Intro label="Who we help" title="Billing for practices, clinics and healthcare systems"
      text="A single office and a network of locations face different billing decisions. Start by deciding what your team wants to keep in-house."
      photo={photo}>
      <ConsultationLink service="Revenue Cycle Management" />
    </Intro>
    <section className="wrap block-space">
      <h2>Find a starting point</h2>
      <div className="columns">
        <div><h3>Small and independent practices</h3><p>If your front desk is juggling check-in and claim follow-up, start with the tasks that interrupt appointments.</p>
          <Link href="/services/eligibility-verification" className="text-link">Benefits verification →</Link></div>
        <div><h3>Specialty clinics</h3><p>Map the procedures that require records or authorization and decide who will follow up before a visit.</p>
          <Link href="/services/prior-authorization" className="text-link">Prior authorization →</Link></div>
        <div><h3>Healthcare systems</h3><p>Compare unresolved balances by location and agree on a shared process for exceptions and escalations.</p>
          <Link href="/services/revenue-cycle-management" className="text-link">Revenue cycle management →</Link></div>
      </div>
    </section>
    <section className="tint">
      <div className="wrap block-space split">
        <div><p className="eyebrow">Example workflow</p><h2>Who handles each step?</h2>
        <p className="lead">Use this example to plan how work moves between your office and a billing partner.</p></div>
        <ol className="steps">
          {workflow.map(([stage, task]) => <li key={stage}><strong>{stage}</strong>{task}</li>)}
        </ol>
      </div>
    </section>
    <Closing service="Revenue Cycle Management" />
  </main>;
}
