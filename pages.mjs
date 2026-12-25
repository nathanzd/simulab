import { createHash } from 'node:crypto';
import { dirname } from 'node:path';
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';

process.chdir('apps/app/dist');
const home = readFileSync('index.html', 'utf8');
if (!home.includes('src="/_expo/')) throw Error('Expected a root-domain Expo build');

// Change the icon URL whenever the source PNG changes, even with a cached /favicon.ico.
const icon = readFileSync('../assets/images/favicon.png');
const version = createHash('sha256').update(icon).digest('hex').slice(0, 12);
const filename = 'simulab-' + version + '.png';
writeFileSync(filename, icon);
const link = '<link rel="icon" type="image/png" sizes="256x256" href="/' + filename + '"/>';
const pages = readdirSync('.', { recursive: true })
  .map(file => file.replaceAll('\\', '/'))
  .filter(file => file.endsWith('.html') && !file.startsWith('simulab/'));
for (const file of pages) {
  const html = readFileSync(file, 'utf8').replace(/<link rel="icon"[^>]*>/g, '');
  if (!html.includes('</head>')) throw Error('Missing head in ' + file);
  writeFileSync(file, html.replace('</head>', link + '</head>'));
}

// Only redirect known exported routes. Preserve local exam IDs and fragments.
const routes = pages
  .filter(file => !/^(404|\+)/.test(file))
  .map(file => '/' + file.slice(0, -5));
routes.push('/');
const redirect = `<script>
  const path = location.pathname.replace(/^\\/simulab(?=\\/|$)/, '').replace(/\\/+$/, '').replace(/\\.html$/, '') || '/';
  const target = path === '/index' ? '/' : path;
  if (target !== location.pathname && ${JSON.stringify(routes)}.includes(target)) {
    location.replace(target + location.search + location.hash);
  }
</script>`;
for (const route of routes) {
  const file = 'simulab' + (route === '/' ? '/index' : route) + '.html';
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, '<!doctype html>' + link + redirect + '<a href="/">Simulab</a>');
}
writeFileSync('404.html', readFileSync('+not-found.html', 'utf8').replace('<head>', '<head>' + redirect));
