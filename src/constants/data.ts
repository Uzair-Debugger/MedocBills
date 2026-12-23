import { 
  IconSyringe, IconBrain, IconEye, IconHead, 
  IconHeart, IconKnee, IconPain, IconSpine, IconTooth 
} from "./icons";

// ============================================================================
// NAVBAR
// ============================================================================
export const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Our Services', path: '/services' },
  { label: 'Contact us', path: '/contactus' },
  { label: 'About us', path: '/about' },
  { label: 'Career', path: '/career' },
  { label: 'Who We Help', path: '/clients' },
];

// ============================================================================
// REACHUS
// ============================================================================

export const states = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado",
  "Connecticut", "Delaware", "Florida", "Georgia", "Hawaii", "Idaho",
  "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana",
  "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota",
  "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada",
  "New Hampshire", "New Jersey", "New Mexico", "New York",
  "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon",
  "Pennsylvania", "Rhode Island", "South Carolina", "South Dakota",
  "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington",
  "West Virginia", "Wisconsin", "Wyoming"
];

export const jobs = [
  { id: 1, title: 'UI UX Designer', category: 'Digital Solutions', location: '6th Road, Rawalpindi', lastDate: '20 Dec 2025' },
  { id: 2, title: 'SEO SPECIALIST', category: 'Digital Solutions', location: '6th Road, Rawalpindi', lastDate: '20 Dec 2025' },
  { id: 3, title: 'Medical Coder', category: 'Medical Coding', location: '6th Road, Rawalpindi', lastDate: '20 Dec 2025' },
  { id: 4, title: 'HR EXECUTIVE', category: 'Administration & HR', location: '6th Road, Rawalpindi', lastDate: '20 Dec 2025' },
  { id: 5, title: 'BACKUP TEAM LEAD', category: 'Medical Billing', location: '6th Road, Rawalpindi', lastDate: '20 Dec 2025' },
  { id: 6, title: 'VIDEO EDITOR', category: 'Digital Solutions', location: '6th Road, Rawalpindi', lastDate: '20 Dec 2025' },
  { id: 7, title: 'Chartered Accountant (CA)', category: 'Accounts and Finance', location: '6th Road, Rawalpindi', lastDate: '20 Dec 2025' },
  { id: 8, title: 'Medical Billing Certification Program', category: 'Medical Billing', location: '6th Road, Rawalpindi', lastDate: '20 Dec 2025' },
  { id: 9, title: 'Medical Coding Assistant', category: 'Medical Coding', location: '6th Road, Rawalpindi', lastDate: '20 Dec 2025' },
  { id: 10, title: "Workers' Compensation Collections Specialist / AR Negotiator", category: 'WC Collections', location: '6th Road, Rawalpindi', lastDate: '20 Dec 2025' },
  { id: 11, title: 'Team Lead & Backup', category: 'Medical Billing', location: '6th Road, Rawalpindi', lastDate: '20 Dec 2025' },
  { id: 12, title: 'VOB - Auth Specialists - AR Representatives', category: 'Medical Billing', location: '6th Road, Rawalpindi', lastDate: '20 Dec 2025' },
  { id: 13, title: 'Medical Coding Department', category: 'Medical Coding', location: '6th Road, Rawalpindi', lastDate: '20 Dec 2025' },
  { id: 14, title: 'SR. BILLING EXECUTIVE - BILLING EXECUTIVE', category: 'Medical Billing', location: '6th Road, Rawalpindi', lastDate: '20 Dec 2025' },
  { id: 15, title: 'IT OPERATIONS EXECUTIVE', category: 'IT', location: '6th Road, Rawalpindi', lastDate: '20 Dec 2025' },
];


export const whatwedo = [
  { title: 'Medical Billing', description: 'Prepare and submit claims, track payer responses and identify balances that need follow-up.', icon: 'DollarSign' },
  { title: 'Medical Coding', description: 'Review documentation for diagnosis and procedure codes and flag questions for the provider.', icon: 'Laptop' },
  { title: 'Medical Credentialing', description: 'Organize provider documentation and follow up on payer enrollment applications.', icon: 'Stethoscope' },
  { title: 'Verification of Benefits', description: 'Check coverage and cost sharing before a visit. Eligibility does not guarantee payment.', icon: 'ShieldPlus' },
  { title: 'Prior Authorization', description: 'Identify payer requirements and track authorization requests that need clinical documentation.', icon: 'Lock' },
  { title: 'Patient Billing', description: 'Explain statements, payments and remaining balances after insurance processing.', icon: 'User' },
];

// Specialty Data Array (keep as is - using custom icons)
export const specialties = [
  { title: 'Anesthesiology', icon: IconSyringe },
  { title: 'Cardiology', icon: IconHeart },
  { title: 'Chiropractor', icon: IconSpine },
  { title: 'Dental', icon: IconTooth },
  { title: 'Dermatology', icon: IconSyringe },
  { title: 'Neurology', icon: IconHead },
  { title: 'Neurosurgery', icon: IconBrain },
  { title: 'Ophthalmology', icon: IconEye },
  { title: 'Orthopedics', icon: IconKnee },
  { title: 'Pain Management', icon: IconPain },
];

// ============================================================================
// SERVICES
// ============================================================================
export const servicesData = [
  ...whatwedo,
  { title: 'Insurance Claim Management', description: 'Review rejections and denials, identify the reason and determine the next follow-up step.' },
  { title: 'Compliance & Reporting', description: 'Discuss access controls, reporting needs and how to review outstanding balances with your team.' },
  { title: 'Revenue Cycle Management', description: 'Coordinate the steps from registration and benefits checks through payment posting and follow-up.' },
  { title: 'Telehealth Billing', description: 'Review how the visit was delivered and which payer rules apply to virtual care.' },
];

export const services_reachus = servicesData.map(({ title }) => title);

export const faqs = [
  { question: 'What should I share for a consultation?', answer: 'Describe your practice type, current billing system and the task you want help with. Leave out patient names, claim numbers and medical records.' },
  { question: 'What is the difference between a rejection and a denial?', answer: 'A rejection usually means a claim failed a submission check. A denial typically follows a payer decision. Check the payer response before deciding whether to correct the claim or appeal.' },
  { question: 'Does eligibility verification guarantee payment?', answer: 'No. Coverage can change, and payment also depends on the service, documentation and payer rules.' },
  { question: 'Which reports should we discuss?', answer: 'Start with unpaid balances by age, denial reasons and follow-up activity. Agree on who reviews each report and how unresolved items are escalated.' },
];

// CHANGE: Use icon names as strings
export const pillars = [
  { icon: 'Users', title: 'Be Curious', text: 'We continuously seek better, efficient solutions and stay ahead of industry trends, especially in complex areas of healthcare coding and reimbursement.', bg: 'from-primary-medium to-primary', gradient: 'bg-linear-to-br from-primary-medium to-primary' },
  { icon: 'Heart', title: 'Be Empathetic', text: 'MedocBills understand the unique challenges faced by each client and tailor our BPO and RCM solutions to meet specific organizational needs.', bg: 'from-secondary to-secondary-dark', gradient: 'bg-linear-to-br from-secondary to-secondary-dark' },
  { icon: 'Award', title: 'Keep Promises', text: 'We are committed to delivering on our promises, ensuring transparency, timely execution, and reliable results in every service we provide.', bg: 'from-primary to-primary-dark', gradient: 'bg-linear-to-br from-primary to-primary-dark' }
];

// CHANGE: Use icon names as strings
export const solutions = [
  { icon: 'Phone', title: 'Inbound Calls', text: 'Inbound calls are essential for providing excellent customer service. MedocBills can help you improve your customer service by providing professional and efficient call handling services and patient and client satisfaction.', gradient: 'from-secondary to-secondary-dark', category: 'bpo' },
  { icon: 'PhoneOutgoing', title: 'Outbound Calls', text: 'Outbound call centers can be a great way to reach new customers and grow your business. However, outsourcing your outbound call center operations to MedocBills can be more cost-effective and efficient solution.', gradient: 'from-secondary to-secondary-dark', category: 'bpo' },
  { icon: 'Mail', title: 'Email and Chat Support', text: 'MedocBills LLC can help you to create and deploy effective and chat platforms. Their team of experts will help you develop marketing strategies that are beneficial and chat to engage customers and drive sales.', gradient: 'from-primary to-primary-dark', category: 'digital' },
  { icon: 'MessageSquare', title: 'SMS Support', text: 'Small texts about their platforms are essential for engaging customers in today\'s business world. MedocBills can help you to develop and deploy SMS marketing messages, while chat platforms can be used to provide real-time customer support.', gradient: 'from-primary to-primary-dark', category: 'digital' }
];

// ============================================================================
// CAREERS
// ============================================================================
export const jobPostingSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "itemListElement": jobs.map((job, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "item": {
      "@type": "JobPosting",
      "title": job.title,
      "description": `${job.category} position at MedocBills`,
      "datePosted": new Date().toISOString().split('T')[0],
      "validThrough": job.lastDate,
      "employmentType": "FULL_TIME",
      "hiringOrganization": { "@type": "Organization", "name": "MedocBills", "sameAs": "https://www.medocbills.com" },
      "jobLocation": { "@type": "Place", "address": { "@type": "PostalAddress", "addressLocality": job.location.split(',')[0], "addressCountry": "US" } }
    }
  }))
};
