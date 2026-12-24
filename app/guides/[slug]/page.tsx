import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs, Closing } from '@/src/components/PublicSections';
import JsonLd from '@/src/components/JsonLd';
import { organizationSchema, SITE_CONFIG } from '@/src/constants/seo';
import { pages, pageMetadata } from '@/src/lib/metadata';

const guides = [
  {
    path: '/guides/medical-billing-costs',
    intro: 'A lower percentage can still mean a higher monthly bill. Ask each vendor to price the same month of work, including the claims your team would still have to handle.',
    sections: [
      ['What counts toward the fee?', 'For a percentage quote, ask whether the base includes patient payments, older balances and refunds. For a per-claim quote, find out whether corrections count as new claims. For a monthly fee, check the volume limit and the cost of going over it.'],
      ['Compare two sample quotes', 'Imagine a practice collects $80,000 and submits 500 claims in a month. A fee of 5% of collections would cost $4,000. At $7 per claim, the bill would be $3,500. If the second quote also requires $600 for denial follow-up, its total rises to $4,100. These numbers illustrate the calculation only. They are neither market averages nor MedocBills rates.'],
      ['What changes in a slower month?', 'Repeat the calculation with lower collections and the same claim count. At $60,000, the percentage fee falls to $3,000 unless a minimum applies. The per-claim charge stays the same. Ask for the minimum in writing.'],
      ['What stays with your staff?', 'List eligibility checks, coding, payment posting, appeals and patient statements separately. Mark each task as included, extra or handled in-house. Add software, setup and data export costs before comparing the first year.'],
    ],
    next: 'Compare claim submission and payment posting', service: 'medical-billing',
  },
  {
    path: '/guides/claim-rejection-vs-denial',
    intro: 'A rejection usually means the claim did not pass an intake check. A denial usually means the payer processed the claim and declined payment for all or part of it. Start with the actual response, because portal labels vary.',
    sections: [
      ['Where did the claim stop?', 'Match the claim identifier and service date to the clearinghouse acknowledgment and the payer’s status report. Batch acceptance alone does not confirm that every claim passed. If the payer issued a remittance, read the line-level adjustment and remark codes.'],
      ['Example of a rejection', 'A subscriber ID fails the payer’s format check. Verify the ID against current enrollment information, correct the source record and follow the payer’s submission instructions. Confirm acceptance and retain the response. Check the original filing deadline even if the first attempt was timely.'],
      ['Example of a denial', 'A payer reports missing authorization for one procedure. Compare the approved dates, service, location and provider with the submitted claim. If the claim was accurate, check whether the payer requests records, reconsideration or a formal appeal. Sending the identical claim again could create a duplicate.'],
      ['How should the team track follow-up?', 'Record the response source, reason, owner, next action and due date in the practice’s secure billing system. Confirm filing and appeal windows with the payer. Review repeated errors by category so the front desk or coding team can correct the upstream cause.'],
    ],
    next: 'Review denial management and claim follow-up', service: 'denial-management',
  },
] as const;

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => guides.map(g => ({ slug: g.path.split('/').pop()! }));

async function getGuide({ params }: Props) {
  const { slug } = await params;
  return guides.find(g => g.path === '/guides/' + slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const metadata = pageMetadata((await getGuide(props)).path);
  return { ...metadata, openGraph: { ...metadata.openGraph, type: 'article' as const } };
}

export default async function Guide(props: Props) {
  const guide = await getGuide(props);
  const [title, description] = pages[guide.path];
  const url = SITE_CONFIG.url + guide.path;
  return <main className="public">
    <article>
      <header className="tint">
        <div className="wrap guide-copy">
          <Breadcrumbs links={[[title, guide.path]]} />
          <p className="eyebrow">Practice guide by MedocBills</p>
          <h1>{title}</h1>
          <p className="lead">{guide.intro}</p>
        </div>
      </header>
      <div className="wrap guide-copy prose-copy">
        {guide.sections.map(([heading, copy]) => <section key={heading}>
          <h2>{heading}</h2><p>{copy}</p>
        </section>)}
        <Link className="text-link" href={'/services/' + guide.service}>{guide.next} →</Link>
      </div>
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'Article', headline: title, description,
        url, mainEntityOfPage: url, author: { '@id': organizationSchema['@id'] },
        publisher: { '@id': organizationSchema['@id'] },
      }} />
    </article>
    <Closing />
  </main>;
}
