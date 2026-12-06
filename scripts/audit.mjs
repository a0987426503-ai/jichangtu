import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'docs', '.vitepress', 'dist');
const PREVIEW_DIR = path.join(ROOT_DIR, 'local-preview');

const EXPECTED_AFFILIATES = [
  { name: '环球梯', slug: 'huanqiuti', url: 'https://123pps01.huanqiutiaff.com/#/?code=j5VBUvw0', code: 'HQ66' },
  { name: '大佬云', slug: 'dalaoyun', url: 'https://ppsvip01.dalaoyunaff.com/#/?code=Iz1GlCVa', code: 'dly88' },
  { name: '云界线', slug: 'yunjiexian', url: 'https://pp01.yunjiexianaff.com/#/?code=6Y9vSMcc', code: 'yjx888' },
  { name: '神行加速', slug: 'shenxing', url: 'https://pps123.shenxingaff.com/#/?code=6tQ7zHUc', code: 'sx0077' },
  { name: '榴莲云', slug: 'liulianyun', url: 'https://123pp01.liulianyunaff.com/#/?code=MsZP3u7G', code: 'll88' },
  { name: '闪电鼠', slug: 'shandianshu', url: 'https://ppsvip01.shandianshuaff.com/#/?code=QbLF8tjB', code: 'sds88' },
  { name: '可信云', slug: 'kexinyun', url: 'https://everett7623.kosingaff.com/#/?code=sFKkfEYs', code: 'kxy80' },
  { name: '速界', slug: 'sujie', url: 'https://pygllc.speedworldaff.cc/#/?code=kcoensXG', code: 'sujie888' },
  { name: '快狸快狸', slug: 'kuaili', url: 'https://fanxiaobin.kuailiaff.com/#/?code=e0cAmK7F', code: 'kl888' },
  { name: '边缘节点', slug: 'edgenova', url: 'https://wep.edgenovaaff.com/#/?code=mLLL6h6F', code: 'xk808' },
  { name: '云图机场', slug: 'yuntu', url: 'https://super.ytjcok.org/#/register?code=poKwFVtv', code: null },
  { name: '鲲鹏加速', slug: 'kunpeng', url: 'https://kunpengjiasu.com/#/register?code=WPugVZUe', code: null },
  { name: '瞬云', slug: 'shunyun', url: 'https://ddd.jichang.best/#/register?code=nldUZaYc', code: null },
  { name: '极连云', slug: 'jlyvip', url: 'https://haozevpn.jlyvipaff.com/#/?code=jwCMOvQO', code: 'JLY888' },
  { name: '光年梯', slug: 'guangnianti', url: 'https://gnt001.gntvipaff.cc/#/?code=PQhPFDhO', code: 'GNT80' }
];

const FORBIDDEN_STRINGS = [
  '待实测核验',
  '用户提供套餐价格信息',
  '对照基线 A',
  '对照基线 B',
  '对照基线 C',
  '文章专题导航',
  '含推广链接，通过链接注册可能为本站带来佣金',
  '#R##N#',
  '#TAB#'
];

function walkFiles(dir, result = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(fullPath, result);
    else result.push(fullPath);
  }
  return result;
}

function main() {
  const errors = [];

  // 1. Required infrastructure files
  const requiredDistFiles = [
    'index.html',
    'sitemap.xml',
    'feed.xml',
    'robots.txt',
    '_redirects',
    'e6f808b8963741b9e1af0e1b994d45bb.txt',
    'pagefind/pagefind.js'
  ];
  for (const rel of requiredDistFiles) {
    if (!fs.existsSync(path.join(DIST_DIR, rel))) {
      errors.push(`缺失构建产物: docs/.vitepress/dist/${rel}`);
    }
  }
  if (fs.existsSync(path.join(DIST_DIR, '.htaccess'))) {
    errors.push('Cloudflare Pages 模式不应输出 .htaccess');
  }

  // Verify robots.txt Disallow: /go/
  const robotsTxt = fs.readFileSync(path.join(DIST_DIR, 'robots.txt'), 'utf8');
  if (!robotsTxt.includes('Disallow: /go/') || !robotsTxt.includes('Sitemap:')) {
    errors.push('robots.txt 缺少 Disallow: /go/ 或 Sitemap 声明');
  }

  // Verify Cloudflare Pages _redirects rules
  const redirectsPath = path.join(DIST_DIR, '_redirects');
  const goRedirectMap = new Map();
  if (fs.existsSync(redirectsPath)) {
    const redirectsContent = fs.readFileSync(redirectsPath, 'utf8');
    if (!redirectsContent.includes('/index.html / 301')) {
      errors.push('_redirects 缺少 /index.html / 301 规范化跳转规则');
    }
    for (const line of redirectsContent.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      if (!trimmed.startsWith('/')) {
        errors.push(`_redirects 源路径必须以 / 开头（禁止 http/https 完整域名）: ${trimmed}`);
      }
      const parts = trimmed.split(/\s+/);
      if (parts.length >= 3 && parts[0].startsWith('/go/') && parts[2] === '302') {
        goRedirectMap.set(parts[0], parts[1]);
      }
    }
    for (const aff of EXPECTED_AFFILIATES) {
      const goPath = `/go/${aff.slug}`;
      if (goRedirectMap.get(goPath) !== aff.url) {
        errors.push(`_redirects 302 映射不匹配: ${goPath} -> ${goRedirectMap.get(goPath)} (预期 ${aff.url})`);
      }
    }
  }
  if (!fs.existsSync(path.join(ROOT_DIR, 'docs', 'public', 'e6f808b8963741b9e1af0e1b994d45bb.txt'))) {
    errors.push('缺失静态资源验证文件 docs/public/e6f808b8963741b9e1af0e1b994d45bb.txt');
  }
  if (!fs.existsSync(path.join(ROOT_DIR, '本地预览.html'))) {
    errors.push('缺失根目录 本地预览.html');
  }
  if (!fs.existsSync(path.join(PREVIEW_DIR, 'index.html'))) {
    errors.push('缺失离线预览入口 local-preview/index.html');
  }

  // 2. Check all built HTML files
  const distHtmlFiles = walkFiles(DIST_DIR).filter((f) => f.endsWith('.html'));
  const builtRoutes = new Set(
    distHtmlFiles.map((f) => {
      const rel = path.relative(DIST_DIR, f).split(path.sep).join('/');
      if (rel === 'index.html') return '/';
      if (rel.endsWith('/index.html')) return '/' + rel.slice(0, -'index.html'.length);
      return '/' + rel;
    })
  );

  for (const file of distHtmlFiles) {
    const rel = path.relative(DIST_DIR, file);
    const html = fs.readFileSync(file, 'utf8');
    const is404 = path.basename(file) === '404.html';

    // Single H1 check
    const h1Matches = html.match(/<h1[\s>]/gi) || [];
    if (!is404 && h1Matches.length !== 1) {
      errors.push(`${rel}: H1 数量异常 (${h1Matches.length})`);
    }

    // Canonical & JSON-LD
    if (!is404) {
      if (!/<link\s+rel="canonical"\s+href="https:\/\/jichangtu\.vip/i.test(html)) {
        errors.push(`${rel}: 缺少规范 canonical 标签`);
      }
      if (!/<script\s+type="application\/ld\+json">/i.test(html)) {
        errors.push(`${rel}: 缺少 JSON-LD 结构化数据`);
      }
      if (!html.includes('@swbl1100')) {
        errors.push(`${rel}: 页脚缺少 @swbl1100 联系方式`);
      }
    }

    // Forbidden strings check
    for (const bad of FORBIDDEN_STRINGS) {
      if (html.includes(bad)) {
        errors.push(`${rel}: 检测到禁止出现的内容 "${bad}"`);
      }
    }

    // Check title has no duplicate brand suffix
    if (html.includes('机场图 | 机场图')) {
      errors.push(`${rel}: 页面 <title> 存在重复品牌后缀`);
    }

    // Strip inline scripts before inspecting HTML links
    const htmlWithoutScripts = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');

    // Check internal links exist
    const hrefMatches = [...htmlWithoutScripts.matchAll(/href="(\/[^"#?]*)(?:[?#][^"]*)?"/g)];
    for (const m of hrefMatches) {
      const target = m[1];
      if (target.startsWith('//') || target.startsWith('/assets/') || target === '/feed.xml' || target === '/sitemap.xml') {
        continue;
      }
      if (target.startsWith('/go/')) {
        if (!goRedirectMap.has(target)) {
          errors.push(`${rel}: _redirects 中未定义 302 中转路径 "${target}"`);
        }
        continue;
      }
      if (path.extname(target) && path.extname(target) !== '.html') {
        if (!fs.existsSync(path.join(DIST_DIR, target.slice(1)))) {
          errors.push(`${rel}: 检测到缺失静态资源 "${target}"`);
        }
        continue;
      }
      if (!builtRoutes.has(target)) {
        errors.push(`${rel}: 检测到死链目标 "${target}"`);
      }
    }

    // Check /go/* attributes and ensure zero raw affiliate URLs remain in HTML anchors
    const goTagMatches = [...htmlWithoutScripts.matchAll(/<a\s+[^>]*href="(\/go\/[^"]+)"[^>]*>/gi)];
    for (const m of goTagMatches) {
      const tag = m[0];
      if (!tag.includes('target="_blank"') || !tag.includes('nofollow') || !tag.includes('noopener') || !tag.includes('noreferrer')) {
        errors.push(`${rel}: /go/* 跳转链接属性不完整 -> ${tag}`);
      }
    }

    const extMatches = [...htmlWithoutScripts.matchAll(/<a\s+[^>]*href="(https?:\/\/[^"]+)"[^>]*>/gi)];
    for (const m of extMatches) {
      const url = m[1];
      const isAffiliate = EXPECTED_AFFILIATES.some((a) => url === a.url);
      if (isAffiliate) {
        errors.push(`${rel}: 仍存在未替换为 /go/* 的裸外部推广链接 -> ${url}`);
      }
    }
  }

  // 3. Verify all 15 /go/* paths & promo codes exist on homepage
  const homeHtml = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');
  for (const aff of EXPECTED_AFFILIATES) {
    if (!homeHtml.includes(`href="/go/${aff.slug}"`)) {
      errors.push(`首页缺少站内 302 中转链接: ${aff.name} (/go/${aff.slug})`);
    }
    if (aff.code && !homeHtml.includes(aff.code)) {
      errors.push(`首页缺少优惠码: ${aff.name} (${aff.code})`);
    }
  }
  if (!homeHtml.includes('编辑精选 · 全场景多梯度')) {
    errors.push('首页缺少主推标签 "编辑精选 · 全场景多梯度"');
  }

  // 4. Verify local-preview links are relative and CSS is inlined
  const previewHtmlFiles = walkFiles(PREVIEW_DIR).filter((f) => f.endsWith('.html'));
  for (const file of previewHtmlFiles) {
    const rel = path.relative(PREVIEW_DIR, file);
    const html = fs.readFileSync(file, 'utf8');
    if (/<script\s+type="module"/i.test(html)) {
      errors.push(`local-preview/${rel}: 仍包含 type="module" 脚本`);
    }
    if (!/<style>[\s\S]*--nw-bg-canvas/i.test(html)) {
      errors.push(`local-preview/${rel}: 未成功内联夜航主题 CSS`);
    }
    // Verify relative href targets exist on disk
    const previewWithoutScripts = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
    const relHrefs = [...previewWithoutScripts.matchAll(/<a[^>]*href="([^"]+)"/gi)];
    for (const m of relHrefs) {
      const href = m[1];
      if (/^(https?:|mailto:|#)/i.test(href)) continue;
      const cleanHref = href.split('#')[0].split('?')[0];
      const resolved = path.resolve(path.dirname(file), cleanHref);
      if (!fs.existsSync(resolved)) {
        errors.push(`local-preview/${rel}: 相对链接找不到文件 "${href}"`);
      }
    }
  }

  if (errors.length > 0) {
    console.error('全站自检发现以下问题:');
    for (const err of errors) console.error(' - ' + err);
    process.exit(1);
  }

  console.log(`[audit] 全站自检通过！共校验 ${distHtmlFiles.length} 个正式页面与 ${previewHtmlFiles.length} 个离线预览页面，零报错、零死链。`);
}

main();
