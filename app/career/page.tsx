import { SITE_CONFIG } from "@/src/constants/seo";
import { Intro } from '@/src/components/PublicSections';
import photo from '@/src/assets/editorial/team.webp';
import CareerListings from './CareerListings';

const roleAreas = [
  {
    title: "Medical billing and claims",
    description:
      "Work related to billing workflows, claim submission, claim follow-up, and revenue cycle operations.",
  },
  {
    title: "Medical coding",
    description:
      "Coding work connected to healthcare claims, documentation, and reimbursement workflows.",
  },
  {
    title: "Credentialing",
    description:
      "Provider enrollment and insurance credentialing work that supports participation in payer networks.",
  },
  {
    title: "Accounts receivable",
    description:
      "Revenue cycle follow-up, payment tracking, and accounts receivable activities.",
  },
  {
    title: "Operations and support",
    description:
      "Business process operations and customer or patient support related to healthcare services.",
  },
  {
    title: "Technology and digital services",
    description:
      "Technology, IT operations, and digital services that support the company’s business offerings.",
  },
];

export default function CareerPage() {
  return <main className="public">
    <Intro label="Careers" title="Work in healthcare billing"
      text="Explore roles across the revenue cycle, from organizing provider credentials to following up on claims. Each opening lists its own location and requirements."
      photo={photo}>
      <a href="#openings" className="text-link">See current openings ↓</a>
    </Intro>
    <section className="wrap block-space" id="openings">
      <p className="eyebrow">Join MedocBills</p>
      <h2>Current openings</h2>
      <CareerListings />
    </section>
    <section className="tint">
      <div className="wrap block-space split">
        <div><p className="eyebrow">Explore the team</p>
          <h2>Areas of work</h2><p className="lead">We value curiosity, empathy and accountability. These are examples of work across the company. Available positions appear above.</p>
        </div>
        <div className="questions">{roleAreas.map(role =>
          <details key={role.title}><summary>{role.title}</summary><p>{role.description}</p></details>
        )}</div>
      </div>
    </section>
    <section className="wrap block-space split">
      <div><h2>How to apply</h2><p className="lead">Interested in a future role?</p>
        <a className="text-link" href={`mailto:${SITE_CONFIG.contact.email}?subject=Career%20interest`}>Email an introduction →</a>
      </div>
      <ol className="steps">
        <li>Choose an open position and check the requirements, location and closing date.</li>
        <li>Enter your contact details and attach a PDF, DOC or DOCX résumé up to 5 MB. A cover letter is optional.</li>
        <li>Submit your application for that position. Review times vary by role.</li>
      </ol>
    </section>
  </main>;
}
