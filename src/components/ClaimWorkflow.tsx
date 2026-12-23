'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ClipboardCheck, FileSearch, Send, MessagesSquare } from 'lucide-react';

const stages = [
  { label: 'Verify coverage', icon: ClipboardCheck, service: 'eligibility-verification',
    title: 'Coverage check', detail: 'Confirm active benefits for the visit and flag any referral requirements for scheduling.' },
  { label: 'Review coding', icon: FileSearch, service: 'medical-coding',
    title: 'Documentation review', detail: 'Ask the clinician to clarify missing details before selecting codes.' },
  { label: 'Submit the claim', icon: Send, service: 'medical-billing',
    title: 'Submission check', detail: 'Match the clearinghouse acknowledgment to the submitted batch and flag rejected claims.' },
  { label: 'Follow up with the payer', icon: MessagesSquare, service: 'denial-management',
    title: 'Payer follow-up', detail: 'Check the denial reason and filing deadline before choosing a correction or appeal.' },
];

export default function ClaimWorkflow() {
  const [index, select] = useState(3);
  const current = stages[index];
  return <section className="claim-board" aria-labelledby="claim-title">
    <div className="row"><h2 id="claim-title">Claim workflow</h2><small>Example</small></div>
    {stages.map(({label,icon: Icon}, i) => (
      <button key={label} type="button" className="claim-step" aria-pressed={index === i}
        aria-controls="claim-action" onClick={() => select(i)}>
        <span aria-hidden>0{i+1}</span>{label}<Icon aria-hidden size={20} />
      </button>
    ))}
    <div id="claim-action" aria-live="polite" aria-atomic="true">
      <div key={current.service}>
        <Link className="text-link" href={'/services/' + current.service}>{current.title}<ArrowRight aria-hidden size={16} /></Link>
        <p>{current.detail}</p>
      </div>
    </div>
  </section>;
}
