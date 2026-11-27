const { readdirSync, readFileSync, writeFileSync } = require('node:fs');
const path = require('node:path');

function publishedUrls(directory) {
  const urls = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      urls.push(...publishedUrls(file));
    } else if (entry.name === 'index.html') {
      const html = readFileSync(file, 'utf8');
      const canonical = html.match(/<link rel="canonical" href="([^"]+)"/);
      if (canonical) urls.push(canonical[1]);
    }
  }
  return urls;
}

const urls = publishedUrls('out').sort();
if (!urls.length) throw new Error('No canonical pages found in the static export');
const entries = urls.map(url => '  <url><loc>' + url + '</loc></url>');
writeFileSync('out/sitemap.xml', [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...entries, '</urlset>', '',
].join('\n'));
