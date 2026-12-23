import Link from 'next/link';
import { ConsultationLink } from '@/src/components/ConsultationLink';
import { Container } from '@/src/components/layout/Container';
import { SITE_CONFIG } from '@/src/constants/seo';

const workflow = [
  ['Before the visit', 'Check eligibility, benefits and authorization requirements. Agree on who will contact the payer when coverage information is incomplete.'],
  ['At claim submission', 'Review documentation and coding, submit claims and route rejections to the team responsible for corrections.'],
  ['After the payer responds', 'Post payments and adjustments. For a denial, review the reason and the payer’s deadline before deciding whether to correct or appeal.'],
  ['At the reporting review', 'Group outstanding balances by age and location. Assign responsibility for follow-up and flag items that require a decision from your team.'],
];

export default function ClientsPage() {
  const { phoneE164, phoneDisplay, email } = SITE_CONFIG.contact;
  return (
    <main>
      <section className="bg-teal-50/60 py-16">
        <Container>
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-primary sm:text-5xl">
            Medical billing for healthcare systems and clinics
          </h1>
          <p className="my-6 max-w-2xl text-lg leading-relaxed text-slate-700">
            When several locations share billing work, a missed handoff can leave a claim unresolved.
            Talk with MedocBills about where claims get delayed and which tasks your team wants to keep in-house.
          </p>
          <ConsultationLink service="Revenue Cycle Management" />
        </Container>
      </section>
      <Container className="py-14">
        <h2 className="text-3xl font-semibold text-primary">Who handles each step?</h2>
        <p className="mt-4 text-slate-700">Use this example workflow to plan the division of work across your locations.</p>
        <ol className="my-8 grid gap-5 md:grid-cols-2">
          {workflow.map(([stage, task], index) => (
            <li key={stage} className="rounded-xl border border-teal-900/15 p-6">
              <h3 className="mb-3 text-xl font-semibold text-secondary-dark">{index + 1}. {stage}</h3>
              <p className="leading-relaxed text-slate-700">{task}</p>
            </li>
          ))}
        </ol>
        <Link href="/services" className="text-secondary-dark underline">Compare billing services</Link>
      </Container>
      <section className="bg-primary-deep py-12 text-white">
        <Container>
          <h2 className="text-3xl font-semibold">Plan your consultation</h2>
          <p className="my-5 max-w-2xl">
            Tell us which billing system you use, how your locations share work and where you need help.
            Please leave out patient and claim details.
          </p>
          <ConsultationLink service="Revenue Cycle Management" className="bg-white text-primary hover:bg-teal-50" />
          <div className="mt-6 flex flex-wrap gap-5">
            <a href={phoneE164} className="underline">{phoneDisplay}</a>
            <a href={`mailto:${email}`} className="break-all underline">{email}</a>
          </div>
        </Container>
      </section>
    </main>
  );
}
