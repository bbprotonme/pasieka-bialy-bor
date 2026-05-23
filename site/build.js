/**
 * Build script — generuje dist/ ze src/ i content/
 * node build.js
 *
 * Wywołuje n8n po commit JSON → netlify rebuild.
 * Nie wymaga frameworka — działa na czystym Node.js.
 */
const fs   = require('fs');
const path = require('path');

const SRC     = path.join(__dirname, 'src');
const CONTENT = path.join(__dirname, 'content');
const PUBLIC  = path.join(__dirname, 'public');
const DIST    = path.join(__dirname, 'dist');

// Config — zmienne do podmiany w ETAP5
const SITE_CONFIG = {
  brandName:    'Pasieka [PLACEHOLDER]',
  tagline:      'Miód z własnej pasieki w sercu borów',
  phone:        '[DO UZUPEŁNIENIA]',
  email:        '[DO UZUPEŁNIENIA]',
  address:      '[DO UZUPEŁNIENIA]',
  partnerName:  'Sklep ze zdrową żywnością',
  partnerAddr:  '[DO UZUPEŁNIENIA]',
  mapLat:       53.62,  // Bory Tucholskie
  mapLng:       17.95,
  partnerLat:   53.60,
  partnerLng:   17.92,
  metaDesc:     'Naturalne miody i przetwory pszczele z własnej rodzinnej pasieki. Sprzedaż lokalna.',
  year:         new Date().getFullYear(),
};

// ------- helpers -------

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  ensureDir(dest);
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

function render(template, vars) {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) =>
    vars[key] !== undefined ? vars[key] : '');
}

function loadProducts() {
  const dir = path.join(CONTENT, 'products');
  return fs.readdirSync(dir)
    .filter(f => f.endsWith('.json'))
    .map(f => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')))
    .sort((a, b) => (a.featured === b.featured ? 0 : a.featured ? -1 : 1));
}

// ------- templates -------

function productCardHTML(p) {
  const badge = p.featured
    ? '<span class="absolute top-3 left-3 bg-amber-gold text-wood text-xs font-sans font-semibold px-2 py-1 uppercase tracking-wide">Wyróżniony</span>'
    : '';
  return `
    <a href="/produkty/${p.slug}/" class="product-card block">
      <div class="relative overflow-hidden aspect-square bg-amber-50">
        <img
          src="${p.image}"
          alt="${p.name}"
          class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onerror="this.src='/img/placeholder-product.svg'"
        />
        ${badge}
      </div>
      <div class="p-5">
        <p class="text-moss text-xs uppercase tracking-widest font-sans mb-1">${categoryLabel(p.category)}</p>
        <h3 class="font-serif text-xl text-amber-dark mb-2 leading-snug">${p.name}</h3>
        <p class="text-wood/80 text-sm leading-relaxed mb-4">${p.short}</p>
        <div class="flex items-center justify-between">
          <span class="font-serif text-amber-main text-lg font-semibold">${p.price}</span>
          <span class="text-xs text-moss border border-moss/30 px-2 py-1">Dostępny</span>
        </div>
      </div>
    </a>`;
}

function categoryLabel(cat) {
  const map = {
    'miody-odmianowe': 'Miody odmianowe',
    'produkty-ulowe':  'Produkty ulowe',
    'produkty-woskowe': 'Wyroby woskowe',
  };
  return map[cat] || cat;
}

function productPageHTML(p, cfg) {
  const template = fs.readFileSync(path.join(SRC, 'templates', 'produkt.html'), 'utf8');
  const descHTML = p.description.split('\n\n').map(par => `<p class="mb-4">${par}</p>`).join('');
  const propsHTML = p.properties.map(prop =>
    `<li class="flex items-center gap-2 text-sm text-wood/80"><span class="text-amber-gold text-lg">✦</span>${prop}</li>`
  ).join('');

  return render(template, {
    ...cfg,
    productName:     p.name,
    productSlug:     p.slug,
    productCategory: categoryLabel(p.category),
    productPrice:    p.price,
    productImage:    p.image,
    productShort:    p.short,
    productDesc:     descHTML,
    productProps:    propsHTML,
    productOrigin:   p.origin,
    productYear:     p.harvest_year,
    availableBadge:  p.available ? 'Dostępny' : 'Chwilowo niedostępny',
    metaTitle:       `${p.name} — ${cfg.brandName}`,
    metaDesc:        p.short,
  });
}

// ------- build steps -------

function buildCSS() {
  // CSS jest budowany osobno przez tailwindcss CLI (skrypt npm build)
  // Tu tylko upewniamy się że katalog dist/css istnieje
  ensureDir(path.join(DIST, 'css'));
}

function buildIndex(products, cfg) {
  const template = fs.readFileSync(path.join(SRC, 'index.html'), 'utf8');
  const cards = products.map(productCardHTML).join('');
  const html = render(template, {
    ...cfg,
    productCards: cards,
    metaTitle:    cfg.brandName + ' — ' + cfg.tagline,
    metaDesc:     cfg.metaDesc,
  });
  fs.writeFileSync(path.join(DIST, 'index.html'), html);
  console.log('  ✓ index.html');
}

function buildProducts(products, cfg) {
  for (const p of products) {
    const dir = path.join(DIST, 'produkty', p.slug);
    ensureDir(dir);
    fs.writeFileSync(path.join(dir, 'index.html'), productPageHTML(p, cfg));
    console.log(`  ✓ produkty/${p.slug}/index.html`);
  }
}

function buildPrivacy(cfg) {
  const template = fs.readFileSync(path.join(SRC, 'templates', 'polityka.html'), 'utf8');
  const html = render(template, { ...cfg, metaTitle: `Polityka prywatności — ${cfg.brandName}` });
  ensureDir(path.join(DIST, 'polityka-prywatnosci'));
  fs.writeFileSync(path.join(DIST, 'polityka-prywatnosci', 'index.html'), html);
  console.log('  ✓ polityka-prywatnosci/index.html');
}

function build404(cfg) {
  const template = fs.readFileSync(path.join(SRC, 'templates', '404.html'), 'utf8');
  const html = render(template, { ...cfg, metaTitle: `Strona nie istnieje — ${cfg.brandName}` });
  fs.writeFileSync(path.join(DIST, '404.html'), html);
  console.log('  ✓ 404.html');
}

// ------- main -------

function main() {
  console.log('Budowanie strony...\n');

  ensureDir(DIST);
  ensureDir(path.join(DIST, 'produkty'));
  buildCSS();
  copyDir(PUBLIC, DIST);

  const products = loadProducts();
  console.log(`Załadowano ${products.length} produktów.\n`);

  buildIndex(products, SITE_CONFIG);
  buildProducts(products, SITE_CONFIG);
  buildPrivacy(SITE_CONFIG);
  build404(SITE_CONFIG);

  // netlify.toml redirect
  const redirects = products.map(p =>
    `/produkty/${p.slug}  /produkty/${p.slug}/index.html  200`
  ).join('\n');
  fs.writeFileSync(path.join(DIST, '_redirects'), redirects + '\n');

  console.log('\n✅ Build zakończony → dist/');
}

main();
