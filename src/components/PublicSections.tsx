import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, FileText, Tags, FileSearch, ShieldCheck, ClipboardCheck, BadgeCheck, ReceiptText, Video, Workflow, ChartNoAxesCombined } from 'lucide-react';
import { services, servicePath, type BillingService } from '@/src/constants/services';
import { ConsultationLink } from './ConsultationLink';
import JsonLd from './JsonLd';
import { SITE_CONFIG } from '@/src/constants/seo';

const icons: Record<string, typeof FileText> = {
  'medical-billing': FileText, 'medical-coding': Tags, 'denial-management': FileSearch,
  'eligibility-verification': ShieldCheck, 'prior-authorization': ClipboardCheck,
  credentialing: BadgeCheck, 'patient-billing': ReceiptText, 'telehealth-billing': Video,
  'revenue-cycle-management': Workflow, reporting: ChartNoAxesCombined,
};

export function ServiceGrid({ items = services }: { items?: BillingService[] }) {
  return <ul className="service-grid">
    {items.map(item => {
      const Icon = icons[item.slug];
      return <li key={item.slug}>
        <Link className="service-card" href={servicePath(item)}>
          <span className="flex items-center justify-between">
            <Icon size={30} strokeWidth={1.6} aria-hidden />
            <ArrowUpRight size={21} aria-hidden />
          </span>
          <h3>{item.slug === 'denial-management' ? 'Denial Management' : item.title}</h3>
          <p>{item.summary}</p>
        </Link>
      </li>;
    })}
  </ul>;
}

export function Intro({ label, title, text, photo, children }: {
  label: string; title: string; text: string; photo?: StaticImageData; children?: React.ReactNode;
}) {
  return <header className="intro">
    <div className="wrap split">
      <div>
        <p className="eyebrow">{label}</p>
        <h1>{title}</h1>
        <p className="lead">{text}</p>
        {children}
      </div>
      {photo && <Image className="intro-photo" alt="" src={photo} sizes="(min-width: 900px) 43vw, 100vw" fetchPriority="high" loading="eager" />}
    </div>
  </header>;
}

export function Closing({ service }: { service?: string }) {
  return <section className="closing">
    <div className="wrap row">
      <div><p className="eyebrow">Talk with MedocBills</p>
        <h2>Where does your practice need help?</h2>
      </div>
      <ConsultationLink service={service} />
    </div>
  </section>;
}

export function Breadcrumbs({ links }: { links: [string, string][] }) {
  const items = [['Home', '/'], ...links];
  return <nav className="crumbs" aria-label="Breadcrumb">
    <ol>{items.map(([name, href], i) => <li key={href}>
      {i === items.length - 1 ? <span aria-current="page">{name}</span> : <Link href={href}>{name}</Link>}
    </li>)}</ol>
    <JsonLd data={{
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: items.map(([name, href], index) => ({
        '@type': 'ListItem', name, position: index + 1, item: new URL(href, SITE_CONFIG.url).href,
      })),
    }} />
  </nav>;
}

export function AllServices() {
  return <Link className="text-link" href="/services">View all services <ArrowRight size={18} aria-hidden /></Link>;
}
