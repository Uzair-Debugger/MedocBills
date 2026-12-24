import Link from 'next/link';
import { notFound } from 'next/navigation';
import { servicePath, services } from '@/src/constants/services';
import { organizationSchema, SITE_CONFIG } from '@/src/constants/seo';
import { metadataFor } from '@/src/lib/metadata';
import { AllServices, Breadcrumbs, Closing, ServiceGrid } from '@/src/components/PublicSections';
import { ConsultationLink } from '@/src/components/ConsultationLink';
import JsonLd from '@/src/components/JsonLd';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

async function resolveService({ params }: Props) {
  const { slug } = await params;
  return services.find(item => item.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const item = await resolveService(props);
  return metadataFor(servicePath(item), item.heading ?? item.title, item.summary);
}

export default async function ServicePage(props: Props) {
  const item = await resolveService(props);
  const name = item.heading ?? item.title;
  const path = servicePath(item);
  const denial = item.slug === 'denial-management' || item.slug === 'reporting';
  return <main className="public">
    <header className="detail">
      <div className="wrap">
        <Breadcrumbs links={[[ 'Services', '/services' ], [name, path]]} />
        <div className="split">
          <div>
            <p className="eyebrow">{item.stage}</p>
            <h1>{name}</h1>
            <p className="lead">{item.summary}</p>
            <ConsultationLink service={item.title} />
          </div>
          <aside className="example">
            <p className="eyebrow">In practice</p>
            <p>{item.problem}</p>
          </aside>
        </div>
      </div>
    </header>
    <section className="wrap block-space split">
      <div><p className="eyebrow">Example workflow</p><h2>How the work moves forward</h2></div>
      <ol className="steps">{item.steps.map(step => <li key={step}>{step}</li>)}</ol>
    </section>
    <section className="tint">
      <div className="wrap block-space pair">
        <div><h2>What to agree on first</h2><p>{item.handoff}</p></div>
        <div><h2>{item.question}</h2><p>{item.answer}</p>
          <Link className="text-link mt-4" href={denial ? '/guides/claim-rejection-vs-denial' : '/guides/medical-billing-costs'}>
            {denial ? 'Compare claim rejections and denials' : 'Compare medical billing fees'} →
          </Link></div>
      </div>
    </section>
    <section className="wrap block-space">
      <div className="row"><h2>Related services</h2><AllServices /></div>
      <ServiceGrid items={services.filter(entry => item.related.includes(entry.slug))} />
    </section>
    <Closing service={item.title} />
    <JsonLd data={{
      '@context': 'https://schema.org', '@type': 'Service', name,
      serviceType: item.title, description: item.summary, url: SITE_CONFIG.url + path,
      provider: { '@id': organizationSchema['@id'] },
    }} />
  </main>;
}
