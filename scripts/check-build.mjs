// Pemeriksaan pasca-build: HTML mentah (tanpa JavaScript) harus memuat konten dan tag SEO untuk bot.
import fs from 'node:fs';

const ORIGIN = 'https://ri.lotmetrik.my.id';
const read = (f) => fs.readFileSync(new URL(`../dist/${f}`, import.meta.url), 'utf8');
const exists = (f) => fs.existsSync(new URL(`../dist/${f}`, import.meta.url));
const words = (h) =>
  h.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/g, ' ').replace(/<[^>]+>/g, ' ')
    .split(/\s+/).filter(Boolean).length;
const fails = [];
const must = (ok, msg) => { if (!ok) fails.push(msg); };

const seo = (file, path, minWords, { noindex = false } = {}) => {
  const h = read(file);
  must(/<title>[^<]{10,}<\/title>/.test(h), `${file}: <title>`);
  must(/<meta name="description" content="[^"]{40,}"/.test(h), `${file}: meta description`);
  must(h.includes(`<link rel="canonical" href="${ORIGIN}${path}"`), `${file}: canonical ${path}`);
  must(h.includes('property="og:title"') && h.includes(`property="og:url" content="${ORIGIN}${path}"`), `${file}: og:*`);
  must(h.includes('name="twitter:card"'), `${file}: twitter:card`);
  must(noindex === /<meta name="robots" content="noindex/.test(h), `${file}: robots noindex harus ${noindex}`);
  must(!h.includes('rightissue.alfindigital.com'), `${file}: masih ada URL lama`);
  must(words(h) >= minWords, `${file}: kurang dari ${minWords} kata (${words(h)})`);
  return h;
};

const home = seo('index.html', '/', 100);
must(home.includes('"@type":"WebApplication"') && home.includes('"@type":"FAQPage"'), 'index.html: JSON-LD WebApplication/FAQPage');
must(/<h1[\s>]/.test(home) || home.includes('Right Issue'), 'index.html: judul tidak ada');

const edu = seo('edukasi.html', '/edukasi', 700);
must(edu.includes('"@type":"FAQPage"'), 'edukasi.html: JSON-LD FAQPage');
must(/<h1[\s>]/.test(edu), 'edukasi.html: h1');

seo('embed.html', '/embed', 20, { noindex: true });

for (const f of ['admin.html', 'ri.html', '404.html', 'sitemap.xml', 'robots.txt', 'llms.txt', 'sw.js', '_redirects', 'manifest.webmanifest']) {
  must(exists(f), `${f} tidak ada`);
}
must(read('sitemap.xml').includes(`${ORIGIN}/edukasi`) && !read('sitemap.xml').includes('alfindigital'), 'sitemap.xml');

// Font wajib dari situs sendiri: tidak boleh ada Google Fonts, dan berkas yang dirujuk harus ada.
const css = fs.readdirSync(new URL('../dist/_astro', import.meta.url)).filter((f) => f.endsWith('.css')).map((f) => `_astro/${f}`);
for (const f of ['index.html', 'edukasi.html', 'embed.html', 'admin.html', 'ri.html', '404.html', ...css].filter(exists)) {
  const t = read(f);
  must(!/fonts\.(googleapis|gstatic)\.com/.test(t), `${f}: masih memuat Google Fonts`);
  for (const [, font] of t.matchAll(/\/(fonts\/[\w-]+\.woff2)/g)) must(exists(font), `${f}: ${font} tidak ada`);
}
must(css.some((f) => /font-family:\s*["']?Poppins["']?[;}]/.test(read(f))), 'CSS: @font-face Poppins tidak ada');

// Gambar pratinjau tautan: ukurannya harus sama dengan og:image:width/height, dan WhatsApp menolak gambar 600 KB ke atas.
for (const f of ['og-home.png', 'og-embed.png']) {
  const png = fs.readFileSync(new URL(`../dist/${f}`, import.meta.url));
  must(png.readUInt32BE(16) === 1200 && png.readUInt32BE(20) === 630, `${f}: ukuran harus 1200x630`);
  must(png.length < 600_000, `${f}: ${Math.round(png.length / 1000)} KB, batas WhatsApp 600 KB`);
}

if (fails.length) { console.error('CHECK-BUILD GAGAL:\n- ' + fails.join('\n- ')); process.exit(1); }
console.log(`check-build OK (kata mentah: / ${words(home)}, /edukasi ${words(edu)}, /embed ${words(read('embed.html'))})`);
