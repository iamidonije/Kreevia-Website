export interface SitemapEntry {
  path: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
  includeAlternates?: boolean;
}

const SITEMAP_ENTRIES: SitemapEntry[] = [
  {
    path: '/',
    changefreq: 'weekly',
    priority: '1.0',
    includeAlternates: true,
  },
  {
    path: '/?service=software-development-abuja',
    changefreq: 'weekly',
    priority: '0.95',
    includeAlternates: true,
  },
  {
    path: '/?service=ui-ux-product-design-abuja',
    changefreq: 'monthly',
    priority: '0.85',
    includeAlternates: true,
  },
  {
    path: '/?service=ai-automations-workflows-abuja',
    changefreq: 'weekly',
    priority: '0.90',
    includeAlternates: true,
  },
  {
    path: '/?service=design-branding-abuja',
    changefreq: 'monthly',
    priority: '0.85',
    includeAlternates: true,
  },
  {
    path: '/?lang=ha',
    changefreq: 'weekly',
    priority: '0.85',
    includeAlternates: false,
  },
  {
    path: '/?lang=yo',
    changefreq: 'weekly',
    priority: '0.85',
    includeAlternates: false,
  },
  {
    path: '/?lang=ig',
    changefreq: 'weekly',
    priority: '0.85',
    includeAlternates: false,
  },
  {
    path: '/?lang=fr',
    changefreq: 'weekly',
    priority: '0.80',
    includeAlternates: false,
  },
  {
    path: '/?lang=es',
    changefreq: 'weekly',
    priority: '0.80',
    includeAlternates: false,
  },
];

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function normalizeOrigin(rawOrigin?: string): string {
  const fallback = 'https://kreevia.com';
  if (!rawOrigin || !rawOrigin.trim()) return fallback;
  const cleaned = rawOrigin.trim().replace(/\/+$/, '');
  if (!/^https?:\/\//i.test(cleaned)) {
    return `https://${cleaned}`;
  }
  return cleaned;
}

const HREFLANG_LOCALES = [
  { code: 'en', hreflang: 'en-NG' },
  { code: 'ha', hreflang: 'ha-NG' },
  { code: 'yo', hreflang: 'yo-NG' },
  { code: 'ig', hreflang: 'ig-NG' },
  { code: 'fr', hreflang: 'fr' },
  { code: 'es', hreflang: 'es' },
] as const;

function buildLangUrl(origin: string, path: string, lang: string): string {
  const separator = path.includes('?') ? '&' : '?';
  return `${origin}${path}${separator}lang=${lang}`;
}

export function generateSitemapXml(rawOrigin?: string, now: Date = new Date()): string {
  const origin = normalizeOrigin(rawOrigin);
  const lastmod = now.toISOString().split('T')[0];

  const urlBlocks = SITEMAP_ENTRIES.map((entry) => {
    const loc = `${origin}${entry.path}`;
    const alternateTags = entry.includeAlternates
      ? [
          ...HREFLANG_LOCALES.map(
            ({ code, hreflang }) =>
              `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${escapeXml(buildLangUrl(origin, entry.path, code))}" />`,
          ),
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(loc)}" />`,
        ].join('\n')
      : '';

    return [
      '  <url>',
      `    <loc>${escapeXml(loc)}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      `    <changefreq>${entry.changefreq}</changefreq>`,
      `    <priority>${entry.priority}</priority>`,
      alternateTags,
      '  </url>',
    ]
      .filter(Boolean)
      .join('\n');
  }).join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    urlBlocks,
    '</urlset>',
    '',
  ].join('\n');
}

export function generateRobotsTxt(rawOrigin?: string): string {
  const origin = normalizeOrigin(rawOrigin);
  return [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${origin}/sitemap.xml`,
    '',
  ].join('\n');
}
