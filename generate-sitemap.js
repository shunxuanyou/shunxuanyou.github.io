import fs from 'fs';
import path from 'path';

const SITE_URL = 'https://example.com';
const DIST_DIR = './dist';

function getHtmlFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);

  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      getHtmlFiles(filePath, fileList);
    } else if (file.endsWith('.html')) {
      fileList.push(filePath);
    }
  });

  return fileList;
}

function generateSitemap() {
  const htmlFiles = getHtmlFiles(DIST_DIR);

  const urls = htmlFiles.map(file => {
    const relativePath = path.relative(DIST_DIR, file);
    const urlPath = relativePath
      .replace(/\\/g, '/')
      .replace(/index\.html$/, '')
      .replace(/\.html$/, '');

    return {
      loc: `${SITE_URL}/${urlPath}`,
      lastmod: new Date().toISOString().split('T')[0]
    };
  });

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url>
    <loc>${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
  </url>`).join('\n')}
</urlset>`;

  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemap);
  console.log(`✓ Generated sitemap.xml with ${urls.length} URLs`);
}

generateSitemap();
