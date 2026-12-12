import { execFileSync } from 'node:child_process';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const expected = 'd2ce83626b9161728a45539fbf98af3351ef8174';
const source = resolve(process.argv[2] || '../RIKU-FE');
const output = fileURLToPath(new URL('./docs/', import.meta.url));
const git = (...args) => execFileSync('git', ['-C', source, ...args], { encoding: 'utf8' }).trim();
if (git('rev-parse', 'HEAD') !== expected || git('status', '--porcelain')) {
  throw Error('Use a clean RIKU-FE checkout at ' + expected);
}
process.chdir(source);
const { build } = await import(pathToFileURL(join(source, 'node_modules/vite/dist/node/index.js')));
const result = await build({
  root: source,
  base: './',
  configFile: false,
  envFile: false,
  publicDir: false,
  resolve: { alias: { '@styles': join(source, 'src/styles') } },
  plugins: [{
    name: 'field-styles',
    load(id) {
      // Use system fonts only. Keep the same GPS CSS and utility styles.
      if (id.endsWith('/src/styles/index.css')) return '@tailwind base; @tailwind utilities;';
    },
  }],
  build: {
    write: false,
    rollupOptions: { input: join(source, 'gps-dev.html') },
  },
});
for (const item of result.output) {
  const name = item.fileName === 'gps-dev.html' ? 'index.html' : item.fileName;
  if (name !== 'index.html' && !/^assets\/[a-zA-Z0-9_-]+\.(css|js)$/.test(name)) throw Error(name);
  const data = String(item.type === 'chunk' ? item.code : item.source);
  if (/riku-server|\/user\/(login|profile)|accessToken|refreshToken|VITE_API_|https:\/\/cdn.jsdelivr/i.test(data)) {
    throw Error('Unexpected service dependency in ' + name);
  }
  await mkdir(join(output, 'assets'), { recursive: true });
  const page = name === 'index.html' ? data
    .replace('</title>', '</title>\n    <link rel="stylesheet" href="./install/entry.css">')
    .replace('    <div id="root">', '    <a class="apk-entry" href="./install/">화면을 잠그고 달리려면 <b>Android 앱 설치 →</b></a>\n    <div id="root">') : data;
  await writeFile(join(output, name), page);
}
const licenses = [];
for (const pkg of ['react', 'react-dom', 'scheduler', 'lucide-react', 'date-fns', 'leaflet', 'tailwindcss']) {
  const file = pkg === 'date-fns' ? 'LICENSE.md' : 'LICENSE';
  licenses.push(pkg + '\n' + await readFile(join(source, 'node_modules', pkg, file), 'utf8'));
}
await writeFile(join(output, 'NOTICE.txt'), licenses.join('\n\n'));
await writeFile(join(output, '.nojekyll'), '');
