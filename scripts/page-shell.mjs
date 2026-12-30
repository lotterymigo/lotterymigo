export const SITE = 'https://www.lotterymigo.com';
export const OG_IMAGE = `${SITE}/icons/og-image.png`;
const FONT_HREF = '/assets/fonts.css';
const VERIFY = '<meta name="google-site-verification" content="mT-NZ9gT1zrEcQ4GcRFZ3N1Oo6bRwOL4S5UIhm1CUYk" />';
const ADSENSE =
  '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4173178569579798" crossorigin="anonymous"></script>';

const NAV = [
  { id: 'home', href: '/', label: 'Home' },
  { id: 'generate', href: '/#section-generator', label: 'Generate' },
  { id: 'drum', href: '/#section-hopper', label: 'Drum' },
  { id: 'heatmap', href: '/#section-heatmap', label: 'Heatmap' },
  { id: 'history', href: '/#section-history', label: 'History' },
  { id: 'stats', href: '/#section-stats', label: 'Stats' },
  { id: 'powerball', href: '/powerball/results.html', label: 'Powerball results' },
  { id: 'megamillions', href: '/megamillions/results.html', label: 'Mega Millions results' },
  { id: 'guides', href: '/learn/index.html', label: 'Learn' },
  { id: 'faq', href: '/faq.html', label: 'FAQ' },
  { id: 'about', href: '/about.html', label: 'About' }
];

const APP_TABS = `<nav class="app-tabs" aria-label="Lottery tools">
    <a href="/"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>Home</a>
    <a href="/#section-generator"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM7.5 18c-.83 0-1.5-.67-1.5-1.5S6.67 15 7.5 15s1.5.67 1.5 1.5S8.33 18 7.5 18zm0-9C6.67 9 6 8.33 6 7.5S6.67 6 7.5 6 9 6.67 9 7.5 8.33 9 7.5 9zm4.5 4.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm4.5 4.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm0-9c-.83 0-1.5-.67-1.5-1.5S15.67 6 16.5 6s1.5.67 1.5 1.5S17.33 9 16.5 9z"/></svg>Generate</a>
    <a href="/#section-hopper"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/></svg>Drum</a>
    <a href="/#section-heatmap"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z"/></svg>Heatmap</a>
    <a href="/#section-checker"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>Checker</a>
    <a href="/#section-history"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z"/></svg>History</a>
  </nav>`;

function esc(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

function navHtml(current) {
  return NAV.map((item) => {
    const here = item.id === current ? ' aria-current="page"' : '';
    return `<a href="${item.href}"${here}>${item.label}</a>`;
  }).join('\n        ');
}

function absolute(pathname) {
  if (!pathname || pathname === '/') return `${SITE}/`;
  return SITE + pathname;
}

function crumbsHtml(crumbs) {
  if (!crumbs || !crumbs.length) return '';
  const items = crumbs.map((crumb, index) => {
    const last = index === crumbs.length - 1;
    if (last) return `<li aria-current="page">${esc(crumb.name)}</li>`;
    return `<li><a href="${esc(crumb.path)}">${esc(crumb.name)}</a></li>`;
  }).join('');
  return `<nav class="crumbs" aria-label="Breadcrumb"><ol>${items}</ol></nav>`;
}

function organizationGraph() {
  return [
    {
      '@type': 'Organization',
      '@id': `${SITE}/#organization`,
      name: 'LotteryMigo',
      url: `${SITE}/`,
      email: 'info@lotterymigo.com',
      logo: {
        '@type': 'ImageObject',
        url: `${SITE}/icons/icon-512.png`,
        width: 512,
        height: 512
      }
    },
    {
      '@type': 'Person',
      '@id': `${SITE}/#person`,
      name: 'Nabin Pokhrel',
      jobTitle: 'Systems administrator',
      description: 'Nabin is a systems administrator with a background in cloud computing who built LotteryMigo to make official lottery draw data easy to explore.',
      url: `${SITE}/about.html#author`
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      url: `${SITE}/`,
      name: 'LotteryMigo',
      description: 'Powerball and Mega Millions statistics, results, and guides. Past draws do not predict future results.',
      publisher: { '@id': `${SITE}/#organization` }
    }
  ];
}

function jsonLdScript(crumbs, extra) {
  const graph = organizationGraph();
  if (crumbs && crumbs.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: absolute(crumb.path)
      }))
    });
  }
  for (const node of extra || []) graph.push(node);
  const payload = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  return `<script type="application/ld+json">${payload}</script>`;
}

export function renderPage({
  title,
  description,
  canonicalPath,
  kicker,
  h1,
  lede = '',
  bodyHtml,
  current = '',
  crumbs = null,
  jsonLd = null,
  ogType = 'website',
  noindex = false
}) {
  const canonical = absolute(canonicalPath);
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <meta name="description" content="${esc(description)}" />
  ${noindex ? '<meta name="robots" content="noindex" />' : ''}
  <meta name="theme-color" content="#fbf8ff" />
  ${VERIFY}
  <link rel="canonical" href="${esc(canonical)}" />
  <title>${esc(title)}</title>
  <meta property="og:type" content="${esc(ogType)}" />
  <meta property="og:site_name" content="LotteryMigo" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${esc(canonical)}" />
  <meta property="og:image" content="${OG_IMAGE}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="LotteryMigo, Powerball and Mega Millions statistics" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${OG_IMAGE}" />
  <link rel="icon" href="/icons/favicon.ico" sizes="any" />
  <link rel="icon" type="image/png" href="/icons/favicon-32.png" sizes="32x32" />
  <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" sizes="180x180" />
  <link rel="manifest" href="/manifest.webmanifest" />
  <link href="${FONT_HREF}" rel="stylesheet" />
  <link rel="stylesheet" href="/assets/design.css?v=app50" />
  <link rel="stylesheet" href="/assets/a11y.css?v=app50" />
  <script defer src="/assets/a11y.js"></script>
  ${ADSENSE}
  ${jsonLdScript(crumbs, jsonLd)}
</head>
<body class="page page-narrow">
  <a class="skip-link" href="#main">Skip to content</a>
  <div class="compliance">
    <span class="pill">18+ / 21+</span>
    <span>Entertainment only</span>
    <span><a href="tel:18004262537">1-800-GAMBLER</a></span>
    <details class="compliance-more">
      <summary>More</summary>
      <p>Entertainment only. No real-money gambling. Problem gambling help: <a href="tel:18004262537">1-800-GAMBLER</a></p>
    </details>
  </div>
  <header class="site-header">
    <div class="wrap header-bar">
      <div class="header-top">
        <a class="brand" href="/">
          <img src="/icons/logo.svg" width="44" height="44" alt="" />
          <span class="brand-name">LotteryMigo</span>
        </a>
        <a class="tip-chip hidden" data-tip="header" hidden></a>
      </div>
      <nav class="nav" aria-label="Site pages">
        ${navHtml(current)}
      </nav>
    </div>
  </header>
  <div class="wrap"><div class="ad-slot" data-ad-placement="below-header" hidden></div></div>
  <main id="main" class="wrap stack" tabindex="-1">
    ${crumbsHtml(crumbs)}
    <div class="stack">
      <p class="kicker">${esc(kicker)}</p>
      <h1>${esc(h1)}</h1>
      ${lede ? `<p>${lede}</p>` : ''}
    </div>
    <article class="card prose">
      ${bodyHtml}
    </article>
  </main>
  <footer class="site-footer">
    <div class="wrap stack">
      <div class="ad-slot" data-ad-placement="footer" hidden></div>
      <nav class="nav" aria-label="More pages">
        <a href="/#section-stats">Stats</a>
        <a href="/powerball/results.html">Powerball results</a>
        <a href="/megamillions/results.html">Mega Millions results</a>
        <a href="/learn/index.html">Learn</a>
        <a href="/powerball/numbers.html">Powerball numbers</a>
        <a href="/megamillions/numbers.html">Mega Millions numbers</a>
        <a href="/faq.html">FAQ</a>
        <a href="/about.html">About</a>
        <a href="/about.html#methodology">Methodology</a>
        <a href="/learn/how-to-read-the-statistics.html">How to read the stats</a>
        <a href="/learn/responsible-play.html">Responsible play</a>
        <a href="/privacy.html">Privacy</a>
        <a href="/terms.html">Terms</a>
        <a href="/contact.html">Contact</a>
        <a href="mailto:info@lotterymigo.com">info@lotterymigo.com</a>
      </nav>
      <p id="tip-note" class="tip-note hidden" data-tip="note" hidden></p>
      <p>Entertainment only. Not gambling advice. No win is guaranteed. LotteryMigo is not affiliated with MUSL, the Mega Millions Consortium, or any state lottery. © 2026 LotteryMigo.com</p>
    </div>
  </footer>
  <script defer src="/assets/site-config.js"></script>
  <script defer src="/assets/analytics.js"></script>
  <script defer src="/assets/tip.js"></script>
  <script defer src="/assets/ads.js"></script>
  <script defer src="/assets/consent-sheet.js"></script>
  ${APP_TABS}
</body>
</html>
`;
}
