import { writeFileSync, rmSync } from 'node:fs';
const d = 'dist-static';
writeFileSync(`${d}/robots.txt`, 'User-agent: *\nDisallow: /\n');
writeFileSync(`${d}/.nojekyll`, '');
for (const f of ['sitemap.xml', '_redirects']) rmSync(`${d}/${f}`, { force: true });
console.log('Static site ready in dist-static/');
