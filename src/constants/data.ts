import { services } from './services';
import { 
  IconSyringe, IconBrain, IconEye, IconHead, 
  IconHeart, IconKnee, IconPain, IconSpine, IconTooth 
} from "./icons";

// ============================================================================
// NAVBAR
// ============================================================================
export const navItems = [
  { label: 'Services', path: '/services' },
  { label: 'Who we help', path: '/clients' },
  { label: 'About', path: '/about' },
  { label: 'Careers', path: '/career' },
  { label: 'Contact', path: '/contactus' },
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

// Specialty Data Array (keep as is - using custom icons)
export const specialties = [
  { title: 'Anesthesiology', icon: IconSyringe },
  { title: 'Cardiology', icon: IconHeart },
  { title: 'Chiropractic', icon: IconSpine },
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
export const services_reachus = services.map(({ title }) => title);

export const faqs = [
  { question: 'What should I share for a consultation?', answer: 'Describe your practice type, current billing system and the task you want help with. Leave out patient names, claim numbers and medical records.' },
  { question: 'What is the difference between a rejection and a denial?', answer: 'A rejection usually means a claim failed a submission check. A denial typically follows a payer decision. Check the payer response before deciding whether to correct the claim or appeal.' },
  { question: 'Does eligibility verification guarantee payment?', answer: 'No. Coverage can change, and payment also depends on the service, documentation and payer rules.' },
  { question: 'Which reports should we discuss?', answer: 'Start with unpaid balances by age, denial reasons and follow-up activity. Agree on who reviews each report and how unresolved items are escalated.' },
];
