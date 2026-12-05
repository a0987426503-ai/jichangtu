import { defineConfig } from 'vitepress';
import { SITE_CONFIG } from '../data/site';
import { ARTICLE_MAP } from '../data/articles';

function normalizeRoutePath(relativePath: string): string {
  const cleaned = relativePath.replace(/\\/g, '/');
  if (cleaned === 'index.md') return '/';
  if (cleaned.endsWith('/index.md')) {
    return '/' + cleaned.slice(0, -'index.md'.length);
  }
  return '/' + cleaned.replace(/\.md$/, '.html');
}

function buildJsonLd(routePath: string, title: string, description: string, updatedAt: string) {
  const canonicalUrl = `${SITE_CONFIG.url}${routePath}`;
  const articleMeta = ARTICLE_MAP[routePath];

  const breadcrumbItems: Array<{ '@type': string; position: number; name: string; item: string }> = [
    {
      '@type': 'ListItem',
      position: 1,
      name: '首页',
      item: `${SITE_CONFIG.url}/`
    }
  ];

  if (routePath !== '/') {
    const segments = routePath.split('/').filter(Boolean);
    if (segments.length >= 1) {
      const sectionKey = segments[0].replace(/\.html$/, '');
      const sectionMeta = ARTICLE_MAP[`/${sectionKey}/`];
      if (sectionMeta && routePath !== `/${sectionKey}/`) {
        breadcrumbItems.push({
          '@type': 'ListItem',
          position: 2,
          name: sectionMeta.sectionTitle,
          item: `${SITE_CONFIG.url}/${sectionKey}/`
        });
        breadcrumbItems.push({
          '@type': 'ListItem',
          position: 3,
          name: articleMeta?.h1 || title,
          item: canonicalUrl
        });
      } else {
        breadcrumbItems.push({
          '@type': 'ListItem',
          position: 2,
          name: articleMeta?.sectionTitle || articleMeta?.h1 || title,
          item: canonicalUrl
        });
      }
    }
  }

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebSite',
      '@id': `${SITE_CONFIG.url}/#website`,
      url: `${SITE_CONFIG.url}/`,
      name: SITE_CONFIG.brand,
      ...(SITE_CONFIG.subbrand ? { alternateName: SITE_CONFIG.subbrand } : {}),
      inLanguage: 'zh-CN'
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: breadcrumbItems
    }
  ];

  if (routePath !== '/' && routePath !== '/sitemap.html') {
    graph.push({
      '@type': 'Article',
      '@id': `${canonicalUrl}#article`,
      headline: articleMeta?.h1 || title,
      description,
      datePublished: '2026-01-15',
      dateModified: updatedAt,
      inLanguage: 'zh-CN',
      mainEntityOfPage: canonicalUrl,
      author: {
        '@type': 'Organization',
        name: SITE_CONFIG.brand
      },
      publisher: {
        '@type': 'Organization',
        name: SITE_CONFIG.brand
      }
    });
  }

  if (articleMeta?.faqs && articleMeta.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: articleMeta.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer
        }
      }))
    });
  }

  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph
  });
}

export default defineConfig({
  lang: 'zh-CN',
  title: SITE_CONFIG.brand,
  titleTemplate: false,
  description:
    '2026 机场推荐与梯子选型观察台：收录环球梯等 15 家服务商公开套餐、优惠码与专线/中转/协议/多端配置指南。',
  cleanUrls: false,
  lastUpdated: false,
  appearance: false,
  head: [
    ['meta', { name: 'theme-color', content: '#0E0B16' }],
    ['meta', { property: 'og:site_name', content: SITE_CONFIG.brand }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }]
  ],
  themeConfig: {
    siteTitle: SITE_CONFIG.brand,
    nav: [
      { text: '夜航榜单', link: '/nightwatch/' },
      { text: '品牌档案', link: '/profiles/' },
      { text: '客户端手记', link: '/clients-hub/' },
      { text: '骨干网观察', link: '/backbone/' },
      { text: '避坑日志', link: '/pitfalls-log/' },
      { text: '选型测算', link: '/estimator/' }
    ]
  },
  transformPageData(pageData) {
    const routePath = normalizeRoutePath(pageData.relativePath);
    const meta = ARTICLE_MAP[routePath];
    const title =
      meta?.title ||
      pageData.title ||
      (SITE_CONFIG.subbrand ? `${SITE_CONFIG.brand} | ${SITE_CONFIG.subbrand}` : SITE_CONFIG.brand);
    const description = meta?.description || pageData.description || '';
    const updatedAt = meta?.updatedAt || '2026-12-05';
    const canonicalUrl = `${SITE_CONFIG.url}${routePath}`;
    const jsonLd = buildJsonLd(routePath, title, description, updatedAt);

    pageData.title = title;
    pageData.description = description;
    pageData.frontmatter.routePath = routePath;
    pageData.frontmatter.updatedAt = updatedAt;

    const head = pageData.frontmatter.head ?? [];
    head.push(
      ['link', { rel: 'canonical', href: canonicalUrl }],
      ['meta', { property: 'og:type', content: routePath === '/' ? 'website' : 'article' }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:url', content: canonicalUrl }],
      ['script', { type: 'application/ld+json' }, jsonLd]
    );
    pageData.frontmatter.head = head;
  }
});
