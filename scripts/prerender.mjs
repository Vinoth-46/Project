import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const distSsrDir = path.join(rootDir, 'dist-ssr');
const indexHtmlPath = path.join(distDir, 'index.html');
const ssrEntryPath = path.join(distSsrDir, 'entry-server.js');

const startMarker = '<!--PRERENDER_START-->';
const endMarker = '<!--PRERENDER_END-->';

async function run() {
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error(`Missing built index.html at ${indexHtmlPath}`);
  }
  if (!fs.existsSync(ssrEntryPath)) {
    throw new Error(`Missing SSR bundle at ${ssrEntryPath}`);
  }

  const { render } = await import(pathToFileURL(ssrEntryPath).href);
  const appHtml = render();

  const template = fs.readFileSync(indexHtmlPath, 'utf-8');
  const startIdx = template.indexOf(startMarker);
  const endIdx = template.indexOf(endMarker);

  if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) {
    throw new Error('Prerender markers not found in dist/index.html');
  }

  const before = template
    .slice(0, startIdx)
    .replace('<div id="root">', '<div id="root" data-prerendered="true">');
  const after = template.slice(endIdx + endMarker.length);

  const finalHtml = `${before}${appHtml}${after}`;
  fs.writeFileSync(indexHtmlPath, finalHtml, 'utf-8');

  // Clean up temporary SSR build directory
  fs.rmSync(distSsrDir, { recursive: true, force: true });

  console.log(`Prerendered HTML written to ${indexHtmlPath} (${finalHtml.length} bytes)`);
}

run().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
