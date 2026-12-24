// Start the local production build, then run:
// PORT=3000 node --import tsx --test tests/public-pages.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { pages } from '../src/lib/metadata.ts';
import { services, servicePath } from '../src/constants/services.ts';
import { SITE_CONFIG } from '../src/constants/seo.ts';

const local = 'http://127.0.0.1:' + Number(process.env.PORT ?? 3000);
const paths = [...Object.keys(pages), ...services.map(servicePath)];
const absolute = path => new URL(path, SITE_CONFIG.url).href;

async function get(path) {
  const response = await fetch(local + path, { redirect: 'manual' });
  assert.equal(response.status, 200, path);
  assert.doesNotMatch(response.headers.get('x-robots-tag') ?? '', /noindex/i);
  return response.text();
}

test('sitemap, rendering resources, social image and unknown service', async () => {
  const sitemap = await get('/sitemap.xml');
  const entries = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
  assert.equal(new Set(entries).size, entries.length);
  for (const path of paths) assert.ok(entries.includes(absolute(path)), path);
  assert.doesNotMatch(await get('/robots.txt'), /disallow:\s*\/_next/i);
  assert.equal((await fetch(local + '/services/unknown-service')).status, 404);
  const card = await fetch(local + '/social-card');
  assert.equal(card.status, 200);
  assert.match(card.headers.get('content-type'), /^image\/png/);
});

test('server-rendered landing pages and inquiry paths', async () => {
  const titles = new Set();
  const descriptions = new Set();
  const linked = new Set();
  for (const path of paths) {
    const html = await get(path);
    assert.equal(html.match(/<main\b/g)?.length, 1, path);
    assert.equal(html.match(/<h1\b/g)?.length, 1, path);
    assert.doesNotMatch(html, /<meta name="robots" content="[^"]*noindex/i);
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
    assert.ok(title && !titles.has(title), path);
    assert.ok(description && !descriptions.has(description), path);
    titles.add(title);
    descriptions.add(description);
    const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
    const social = html.match(/property="og:url" content="([^"]+)"/)?.[1];
    assert.equal(new URL(canonical).href, absolute(path));
    assert.equal(new URL(social).href, absolute(path));
    assert.ok(html.includes('name="twitter:card" content="summary_large_image"'), path);
    const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .map(match => JSON.parse(match[1]));
    assert.equal(schemas.filter(item => item['@type'] === 'Organization').length, 1);
    const links = [...html.matchAll(/<a\b[^>]*href="(\/[^"]*)"/g)]
      .map(match => new URL(match[1].replaceAll('&amp;', '&'), SITE_CONFIG.url));
    for (const link of links) {
      if (link.pathname.startsWith('/api/') || /^\/career\/\d+$/.test(link.pathname)) continue;
      assert.ok(paths.includes(link.pathname), path + ' links to ' + link.pathname);
      linked.add(link.pathname);
    }
    const service = services.find(entry => servicePath(entry) === path);
    if (service) {
      assert.equal(schemas.find(item => item['@type'] === 'Service')?.url, absolute(path));
      assert.equal(schemas.find(item => item['@type'] === 'BreadcrumbList')?.itemListElement.at(-1).item, absolute(path));
      assert.ok(links.some(link => link.pathname === '/contactus' && link.searchParams.get('service') === service.title), path);
      for (const slug of service.related) assert.ok(links.some(link => link.pathname === '/services/' + slug), slug);
    }
  }
  assert.deepEqual(linked, new Set(paths));
});

test('practice guides have matching article data, breadcrumbs and service links', async () => {
  const guides = Object.keys(pages).filter(path => path.startsWith('/guides/'));
  assert.equal(guides.length, 2);
  for (const path of guides) {
    const html = await get(path);
    const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .map(match => JSON.parse(match[1]));
    const article = schemas.find(item => item['@type'] === 'Article');
    assert.equal(article.headline, pages[path][0]);
    assert.equal(article.url, absolute(path));
    assert.equal(schemas.find(item => item['@type'] === 'BreadcrumbList').itemListElement.at(-1).item, article.url);
    assert.match(html, /<article>[\s\S]*href="\/services\/[^"]+"[\s\S]*<\/article>/);
  }
  assert.equal((await fetch(local + '/guides/unknown')).status, 404);
});

test('specialty checklist and quote paths remain reachable from relevant pages', async () => {
  const specialty = '/specialties/pain-management';
  assert.ok((await get('/')).includes('href="' + specialty + '"'));
  const checklist = await get(specialty);
  for (const slug of ['prior-authorization', 'medical-coding', 'denial-management']) {
    assert.ok(checklist.includes('href="/services/' + slug + '"'));
  }
  assert.match(await get('/services'), /href="\/contactus"[^>]*>Request a billing quote/);
  assert.match(await get('/contactus'), /approximate monthly claim volume/);
});

test('public origin and theme icons match the production site', async () => {
  assert.equal(SITE_CONFIG.url, 'https://www.medocbills.com');
  assert.ok((await get('/robots.txt')).includes('Sitemap: ' + absolute('/sitemap.xml')));
  const html = await get('/');
  const icons = [...html.matchAll(/<link rel="(?:apple-touch-)?icon" href="([^"]+)"/g)].map(match => match[1]);
  assert.equal(icons.filter(path => path.startsWith('/favicon.ico')).length, 1);
  for (const path of ['/medoc.svg', '/medoc-touch.png']) assert.ok(icons.includes(path));
  for (const path of icons) {
    const response = await fetch(local + path);
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /^image\//);
  }
});

test('support and maps stay on demand and the brand uses responsive images', async () => {
  const html = await get('/');
  assert.doesNotMatch(html, /<script[^>]+src="[^"]*chatbot\.js"/);
  assert.doesNotMatch(html, /<iframe[^>]+src="[^"]*maps\.google/);
  assert.match(html, /aria-label="Open support chat"/);
  assert.match(html, /aria-controls="support-panel"/);
  assert.match(html, /href="https:\/\/www\.google\.com\/maps\/dir\//);
  assert.match(html, /<img[^>]+alt="MedocBills[^>]+srcSet="[^"]*w=440/i);
});
