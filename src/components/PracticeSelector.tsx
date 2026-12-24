'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Building2, Hospital, Stethoscope } from 'lucide-react';

const choices = [
  {
    name: 'Independent office', icon: Stethoscope,
    description: 'If the front desk is juggling appointments and insurance calls, start with coverage checks and claim follow-up.',
    path: 'eligibility-verification', link: 'Explore benefits verification',
  },
  {
    name: 'Specialty clinic', icon: Hospital,
    description: 'Start with procedures that require authorization. Agree on who gathers records and tracks payer decisions.',
    path: 'prior-authorization', link: 'Explore prior authorization',
  },
  {
    name: 'Multiple locations', icon: Building2,
    description: 'Compare unpaid balances by location and decide which follow-up tasks can be handled centrally.',
    path: 'revenue-cycle-management', link: 'Explore revenue cycle management',
  },
];

export default function PracticeSelector() {
  const [active, setActive] = useState(0);
  const choice = choices[active];
  return (
    <section className="practice-fit wrap" aria-labelledby="practice-title">
      <p className="eyebrow">Who we help</p>
      <h2 id="practice-title">How is your practice set up?</h2>
      <div className="practice-options" role="group" aria-labelledby="practice-title">
        {choices.map(({ name, icon: Icon }, index) => (
          <button key={name} type="button" aria-pressed={active === index}
            aria-controls="practice-advice" onClick={() => setActive(index)}>
            <Icon size={18} aria-hidden />{name}
          </button>
        ))}
      </div>
      <div id="practice-advice" aria-live="polite" aria-atomic="true">
        <div key={choice.path}>
          <p>{choice.description}</p>
          <Link className="text-link" href={'/services/' + choice.path}>
            {choice.link} <ArrowRight size={17} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
