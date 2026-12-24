import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/src/constants/seo';
import { services, servicePath } from '@/src/constants/services';
import { pages } from '@/src/lib/metadata';
import prisma from '@/src/lib/prisma';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const core = [...Object.keys(pages), ...services.map(servicePath)].map(path => ({
    url: new URL(path, SITE_CONFIG.url).href,
  }));

  // Keep marketing pages discoverable even when the recruitment database is offline.
  try {
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);
    const jobs = await prisma.job_post.findMany({
      where: { status: 'OPEN', OR: [{ last_date: null }, { last_date: { gte: today } }] },
      select: { id: true, updated_at: true },
      orderBy: { id: 'asc' },
    });
    return [...core, ...jobs.map(job => ({
      url: SITE_CONFIG.url + '/career/' + job.id,
      lastModified: job.updated_at,
    }))];
  } catch {
    console.warn('Job sitemap unavailable. Serving public pages only.');
    return core;
  }
}
