import Link from 'next/link';
import { Breadcrumbs, Closing } from '@/src/components/PublicSections';
import { pageMetadata } from '@/src/lib/metadata';

const path = '/specialties/pain-management';
export const metadata = pageMetadata(path);

export default function PainManagement() {
  return <main className="public">
    <header className="tint">
      <div className="wrap guide-copy">
        <Breadcrumbs links={[[ 'Pain management', path ]]} />
        <p className="eyebrow">Practice checklist</p>
        <h1>Pain management billing</h1>
        <p className="lead">When the scheduled procedure and the signed note differ, the billing team needs to know what changed. Use these checks before releasing the claim.</p>
      </div>
    </header>
    <div className="wrap guide-copy prose-copy">
      <section>
        <h2>Before the visit</h2>
        <p>Compare the planned procedure, provider, location and date against the payer’s authorization record. Check whether the approval limits the number of sessions or specifies a treatment site. Record who will follow up if the plan changes.</p>
        <Link className="text-link" href="/services/prior-authorization">Review prior authorization steps →</Link>
      </section>
      <section>
        <h2>If the procedure changes</h2>
        <p>Suppose the schedule lists a bilateral injection but the signed note describes one side. Ask the clinician to clarify any ambiguity. Code only the documented service and check the payer’s current rules for laterality, units and changes to the authorization.</p>
        <Link className="text-link" href="/services/medical-coding">See how coding queries work →</Link>
      </section>
      <section>
        <h2>When only part of a claim is paid</h2>
        <p>Review each service line on the remittance. Match the adjustment reason to the signed note and authorization before choosing a correction or an appeal. Assign a follow-up owner and confirm the deadline with the payer.</p>
        <Link className="text-link" href="/services/denial-management">Plan denial follow-up →</Link>
      </section>
    </div>
    <Closing />
  </main>;
}
