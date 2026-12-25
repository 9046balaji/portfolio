const baseUrl = (process.env.SITE_URL || 'https://portfolio-sable-tau-b7ysjwnjns.vercel.app').replace(/\/+$/, '');

const routes = [
  '/',
  '/robots.txt',
  '/sitemap.xml',
  '/projects/smart-timetable',
  '/projects/aura-bank',
  '/projects/heartguard-ai',
  '/projects/pdf-tools',
  '/projects/hospital-management',
  '/projects/ml-showcase',
];

const expectedHeaders = [
  'x-content-type-options',
  'x-frame-options',
  'referrer-policy',
  'permissions-policy',
  'content-security-policy',
  'strict-transport-security',
];

let failed = false;

for (const route of routes) {
  const res = await fetch(baseUrl + route, { redirect: 'follow' });
  const ok = res.status === 200;
  if (!ok) failed = true;
  console.log(`${ok ? 'PASS' : 'FAIL'} ${res.status} ${route}`);

  if (route === '/') {
    for (const h of expectedHeaders) {
      const value = res.headers.get(h);
      if (!value) failed = true;
      console.log(`  ${value ? 'PASS' : 'FAIL'} header ${h}: ${value || '(missing)'}`);
    }
    const html = await res.text();
    const ogImageMatch = html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i)
      || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i);
    if (!ogImageMatch) {
      failed = true;
      console.log('  FAIL og:image meta tag missing');
    } else {
      const imgRes = await fetch(ogImageMatch[1], { method: 'HEAD', redirect: 'follow' });
      const imgOk = imgRes.status === 200;
      if (!imgOk) failed = true;
      console.log(`  ${imgOk ? 'PASS' : 'FAIL'} og:image ${imgRes.status} ${ogImageMatch[1]}`);
    }
    const hasTwitter = /name=["']twitter:card["']/i.test(html);
    if (!hasTwitter) failed = true;
    console.log(`  ${hasTwitter ? 'PASS' : 'FAIL'} twitter:card meta tag`);
  }
}

if (failed) process.exit(1);
console.log('All hosted checks passed.');
