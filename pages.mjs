import { dirname } from 'node:path';
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';

process.chdir('apps/app/dist');
const home = readFileSync('index.html', 'utf8');
if (!home.includes('src="/_expo/')) throw Error('Expected a root-domain Expo build');

// Only redirect known exported routes. Preserve local exam IDs and fragments.
const routes = readdirSync('.', { recursive: true })
  .map(file => file.replaceAll('\\', '/'))
  .filter(file => file.endsWith('.html') && !/^(404|simulab\/|\+)/.test(file))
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
  writeFileSync(file, '<!doctype html>' + redirect + '<a href="/">Simulab</a>');
}
writeFileSync('404.html', readFileSync('+not-found.html', 'utf8').replace('<head>', '<head>' + redirect));
