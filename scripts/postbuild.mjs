import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as pagefind from 'pagefind';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'docs', '.vitepress', 'dist');
const PREVIEW_DIR = path.join(ROOT_DIR, 'local-preview');
const SITE_URL = 'https://jichangtu.vip';
const SITE_BRAND = '机场图';
const SITE_SUBBRAND = '';

function walkFiles(dir, result = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(fullPath, result);
    } else {
      result.push(fullPath);
    }
  }
  return result;
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function toPosix(p) {
  return p.split(path.sep).join('/');
}

function filePathToWebRoute(htmlFile) {
  const rel = toPosix(path.relative(DIST_DIR, htmlFile));
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) {
    return '/' + rel.slice(0, -'index.html'.length);
  }
  return '/' + rel;
}

function resolveWebRouteToLocalRelFile(webPath) {
  let clean = webPath.split('#')[0].split('?')[0];
  if (!clean.startsWith('/')) clean = '/' + clean;
  if (clean === '/') return 'index.html';
  if (clean.endsWith('/')) return clean.slice(1) + 'index.html';
  if (!path.extname(clean)) return clean.slice(1) + '/index.html';
  return clean.slice(1);
}

function makeRelativeLink(fromHtmlFile, targetWebHref) {
  if (!targetWebHref.startsWith('/') || targetWebHref.startsWith('//')) {
    return targetWebHref;
  }
  const [pathAndQuery, hash] = targetWebHref.split('#');
  const [rawPath, query] = pathAndQuery.split('?');
  const targetLocalRel = resolveWebRouteToLocalRelFile(rawPath);
  const fromDir = toPosix(path.dirname(path.relative(PREVIEW_DIR, fromHtmlFile)));
  let rel = toPosix(path.posix.relative(fromDir === '.' ? '' : fromDir, targetLocalRel));
  if (!rel) rel = path.posix.basename(targetLocalRel);
  if (query) rel += '?' + query;
  if (hash) rel += '#' + hash;
  return rel;
}

function extractMeta(html) {
  const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const title = (h1Match ? h1Match[1].replace(/<[^>]+>/g, '').trim() : '') || (titleMatch ? titleMatch[1].trim() : SITE_BRAND);
  const description = descMatch ? descMatch[1].trim() : '';
  return { title, description };
}

async function generatePagefind() {
  const pfOut = path.join(DIST_DIR, 'pagefind');
  fs.rmSync(pfOut, { recursive: true, force: true });
  const { index, errors } = await pagefind.createIndex();
  if (errors && errors.length > 0) {
    throw new Error('Pagefind createIndex errors: ' + errors.join('; '));
  }
  await index.addDirectory({ path: DIST_DIR });
  await index.writeFiles({ outputPath: pfOut });
  await pagefind.close();
  console.log('[postbuild] Pagefind 索引生成完成 -> docs/.vitepress/dist/pagefind/');
}

function generateSitemapAndFeed(htmlFiles) {
  const today = '2026-12-05';
  const pages = htmlFiles
    .filter((f) => path.basename(f) !== '404.html')
    .map((f) => {
      const route = filePathToWebRoute(f);
      const html = fs.readFileSync(f, 'utf8');
      const meta = extractMeta(html);
      return { route, url: `${SITE_URL}${route}`, ...meta };
    })
    .sort((a, b) => a.route.localeCompare(b.route));

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map((p) => {
    const priority = p.route === '/' ? '1.0' : p.route.endsWith('/') ? '0.9' : '0.8';
    return `  <url>
    <loc>${escapeXml(p.url)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
  </url>`;
  })
  .join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');

  const rssItems = pages
    .filter((p) => p.route !== '/sitemap.html')
    .slice(0, 20)
    .map(
      (p) => `    <item>
      <title>${escapeXml(p.title)}</title>
      <link>${escapeXml(p.url)}</link>
      <guid isPermaLink="true">${escapeXml(p.url)}</guid>
      <description>${escapeXml(p.description || p.title)}</description>
      <pubDate>Sat, 05 Dec 2026 04:00:00 GMT</pubDate>
    </item>`
    )
    .join('\n');

  const feedXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_SUBBRAND ? `${SITE_BRAND} | ${SITE_SUBBRAND}` : SITE_BRAND)}</title>
    <link>${SITE_URL}/</link>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
    <description>2026 机场推荐、梯子选型观察、品牌档案与多端客户端配置指南</description>
    <language>zh-CN</language>
    <lastBuildDate>Sat, 05 Dec 2026 04:00:00 GMT</lastBuildDate>
${rssItems}
  </channel>
</rss>
`;
  fs.writeFileSync(path.join(DIST_DIR, 'feed.xml'), feedXml, 'utf8');
  console.log(`[postbuild] 已生成 sitemap.xml (${pages.length} 条) 与 feed.xml`);
  return pages;
}

function buildOfflineHelperScript(searchCorpus) {
  const safeCorpus = JSON.stringify(searchCorpus).replace(/<\/script/gi, '<\\/script');
  return `<script>
(function () {
  var corpus = ${safeCorpus};
  function toRel(webUrl) {
    var relMap = window.__NW_REL_MAP__ || {};
    return relMap[webUrl] || webUrl;
  }

  // Mobile nav toggle
  var toggleBtn = document.querySelector('.nw-mobile-toggle');
  var navEl = document.querySelector('.nw-nav');
  if (toggleBtn && navEl) {
    toggleBtn.addEventListener('click', function () {
      var open = navEl.classList.toggle('is-open');
      toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // RankBoard filter tabs & copy promo
  var tabs = document.querySelectorAll('.nw-filter-tab');
  var rows = document.querySelectorAll('.nw-rank-table tbody tr');
  var countEl = document.querySelector('.nw-board-count');
  if (tabs.length && rows.length) {
    tabs.forEach(function (tab, idx) {
      tab.addEventListener('click', function () {
        tabs.forEach(function (t) { t.classList.remove('is-active'); });
        tab.classList.add('is-active');
        var visible = 0;
        rows.forEach(function (row, rIdx) {
          var rank = rIdx + 1;
          var hasCode = !!row.querySelector('button.nw-code-chip');
          var show = true;
          if (idx === 1) show = rank <= 6;
          else if (idx === 2) show = hasCode;
          else if (idx === 3) show = rank >= 7;
          row.style.display = show ? '' : 'none';
          if (show) visible++;
        });
        if (countEl) {
          countEl.textContent = '当前显示 ' + visible + ' / ' + rows.length + ' 家服务商';
        }
      });
    });
  }

  document.querySelectorAll('button.nw-code-chip').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var span = btn.querySelector('span');
      var code = btn.getAttribute('title') ? btn.getAttribute('title').replace('点击复制优惠码 ', '') : (span ? span.textContent : '');
      if (navigator.clipboard && code) {
        navigator.clipboard.writeText(code).catch(function () {});
      }
      if (span) {
        var orig = code || span.textContent;
        span.textContent = '已复制';
        setTimeout(function () { span.textContent = orig; }, 1600);
      }
    });
  });

  // Offline search modal
  var searchBtn = document.querySelector('.nw-search-trigger');
  if (searchBtn) {
    var modalHtml = '<div class="nw-search-backdrop" id="nwOfflineSearch" style="display:none"><div class="nw-search-modal"><div class="nw-search-head"><input type="search" class="nw-search-input" placeholder="搜索品牌、优惠码、Clash / 小火箭 / 协议..." /><button type="button" class="nw-btn nw-btn-secondary nw-btn-compact" id="nwOfflineClose">关闭</button></div><div class="nw-search-results" id="nwOfflineHits"></div></div></div>';
    document.body.insertAdjacentHTML('beforeend', modalHtml);
    var modal = document.getElementById('nwOfflineSearch');
    var input = modal.querySelector('.nw-search-input');
    var hits = document.getElementById('nwOfflineHits');
    var closeBtn = document.getElementById('nwOfflineClose');
    function openModal() { modal.style.display = 'flex'; input.focus(); }
    function closeModal() { modal.style.display = 'none'; }
    searchBtn.addEventListener('click', openModal);
    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
    input.addEventListener('input', function () {
      var q = input.value.trim().toLowerCase();
      if (!q) { hits.innerHTML = ''; return; }
      var matched = corpus.filter(function (c) {
        return (c.title + ' ' + c.description).toLowerCase().indexOf(q) !== -1;
      }).slice(0, 8);
      hits.innerHTML = matched.length ? matched.map(function (m) {
        var el = document.createElement('a');
        el.className = 'nw-search-hit';
        el.setAttribute('href', toRel(m.route));
        el.innerHTML = '<div class="nw-search-hit-title"></div><div class="nw-search-hit-excerpt"></div>';
        el.querySelector('.nw-search-hit-title').textContent = m.title;
        el.querySelector('.nw-search-hit-excerpt').textContent = m.description;
        return el.outerHTML;
      }).join('') : '<div style="color:var(--nw-text-secondary);padding:8px 2px;">未找到匹配内容</div>';
    });
  }

  // Offline Estimator interactivity
  var estGrid = document.querySelector('.nw-estimator-grid');
  if (estGrid) {
    var ranges = estGrid.querySelectorAll('input.nw-range');
    var radioGroups = estGrid.querySelectorAll('.nw-radio-group');
    var primaryTitle = estGrid.querySelector('.nw-match-card.is-primary strong');
    var primaryDesc = estGrid.querySelector('.nw-match-card.is-primary p');
    var badges = estGrid.querySelectorAll('.nw-field-label .nw-mono');
    var state = { gb: 150, budget: 45, scen: 0, cycle: 0 };
    function updateEst() {
      if (badges[0]) badges[0].textContent = state.gb + ' GB / 月';
      if (badges[1]) badges[1].textContent = '¥' + state.budget;
      var tier = '环球畅享（¥29.00/月）';
      var reason = '标准入门主力档，配合 8 折码 HQ66 测试晚高峰表现极具性价比。';
      if (state.cycle === 2 || state.scen === 3) {
        if (state.budget >= 299) { tier = '灵活包（¥299.00）'; reason = '大容量弹性备用池，无月度清零压力；结账可核验优惠码 HQ66。'; }
        else if (state.budget >= 86) { tier = '随行包（¥86.00）'; reason = '中量移动备用流量包，适合出差、学术检索或双线容灾主备组合。'; }
        else { tier = '备用包（¥39.00）'; reason = '低门槛按量备用起点，适合作为第二条容灾线路或低频查资料工具。'; }
      } else if (state.cycle === 1 && state.gb <= 80) {
        tier = '环球学生套餐（¥96.00）'; reason = '适合轻量年付学习与日常网页检索需求，总投入控制在百元内。';
      } else if (state.gb >= 450 || state.budget >= 100) {
        tier = '环球极客（¥128.00/月）或 环球尊享（¥69.00/月）'; reason = '满足高频 4K 影音、跨境团队协作与多设备高并发月度配额。';
      } else if (state.gb >= 280 || state.budget >= 52) {
        tier = '环球进阶（¥52.00/月）'; reason = '兼顾 AI 编程、远程协作与流媒体解锁的均衡主力档位。';
      } else if (state.gb >= 180 || state.budget >= 39) {
        tier = '环球畅游（¥39.00/月）'; reason = '多设备常用主力档，适合日均 1～2 小时视频与高频检索。';
      } else if (state.gb < 100 && state.budget < 28) {
        tier = '环球轻享（¥19.00/月）'; reason = '低成本月付试测起步，建议先在晚高峰 20:00—23:00 检验本地网络延迟。';
      }
      if (primaryTitle) primaryTitle.textContent = '环球梯 · ' + tier;
      if (primaryDesc) primaryDesc.textContent = reason;
    }
    if (ranges[0]) ranges[0].addEventListener('input', function (e) { state.gb = Number(e.target.value); updateEst(); });
    if (ranges[1]) ranges[1].addEventListener('input', function (e) { state.budget = Number(e.target.value); updateEst(); });
    radioGroups.forEach(function (grp, gIdx) {
      var btns = grp.querySelectorAll('.nw-radio-btn');
      btns.forEach(function (b, bIdx) {
        b.addEventListener('click', function () {
          btns.forEach(function (x) { x.classList.remove('is-active'); });
          b.classList.add('is-active');
          if (gIdx === 0) state.scen = bIdx; else state.cycle = bIdx;
          updateEst();
        });
      });
    });
  }
})();
</script>`;
}

function generateLocalPreview(pagesMeta) {
  fs.rmSync(PREVIEW_DIR, { recursive: true, force: true });
  fs.cpSync(DIST_DIR, PREVIEW_DIR, { recursive: true });

  const assetsDir = path.join(DIST_DIR, 'assets');
  let combinedCss = '';
  if (fs.existsSync(assetsDir)) {
    for (const file of fs.readdirSync(assetsDir)) {
      if (file.endsWith('.css')) {
        combinedCss += fs.readFileSync(path.join(assetsDir, file), 'utf8') + '\n';
      }
    }
  }

  const offlineHelper = buildOfflineHelperScript(
    pagesMeta.map((p) => ({ route: p.route, title: p.title, description: p.description }))
  );

  const redirectsMap = {};
  const redirectsFile = path.join(DIST_DIR, '_redirects');
  if (fs.existsSync(redirectsFile)) {
    for (const line of fs.readFileSync(redirectsFile, 'utf8').split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const parts = trimmed.split(/\s+/);
      if (parts.length >= 3 && parts[0].startsWith('/go/') && parts[2] === '302') {
        redirectsMap[parts[0]] = parts[1];
      }
    }
  }

  const previewHtmlFiles = walkFiles(PREVIEW_DIR).filter((f) => f.endsWith('.html'));
  for (const htmlFile of previewHtmlFiles) {
    let html = fs.readFileSync(htmlFile, 'utf8');

    // Remove Vite modulepreload & module scripts that fail under file:// CORS
    html = html.replace(/<link\s+rel="modulepreload"[^>]*>/gi, '');
    html = html.replace(/<link\s+rel="stylesheet"[^>]*href="[^"]*\/assets\/[^"]*"[^>]*>/gi, '');
    html = html.replace(/<script\s+type="module"[^>]*>[\s\S]*?<\/script>/gi, '');

    // Inline complete CSS right inside head
    if (combinedCss) {
      html = html.replace('</head>', `<style>\n${combinedCss}\n</style>\n</head>`);
    }

    // Rewrite internal root-relative href="/..." (and resolve /go/* to target URLs for offline preview)
    html = html.replace(/href="(\/[^"]*)"/g, (_, target) => {
      if (target.startsWith('//')) return `href="${target}"`;
      if (redirectsMap[target]) return `href="${redirectsMap[target]}"`;
      const rel = makeRelativeLink(htmlFile, target);
      return `href="${rel}"`;
    });

    // Inject route-specific relative map + offline interactivity script
    const relMap = Object.fromEntries(
      pagesMeta.map((p) => [p.route, makeRelativeLink(htmlFile, p.route)])
    );
    const relMapScript = `<script>window.__NW_REL_MAP__ = ${JSON.stringify(relMap)};</script>`;
    html = html.replace('</body>', `${relMapScript}\n${offlineHelper}\n</body>`);

    fs.writeFileSync(htmlFile, html, 'utf8');
  }

  const launcherHtml = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta http-equiv="refresh" content="0; url=local-preview/index.html" />
  <title>正在打开本地离线预览 | ${SITE_BRAND}</title>
  <style>
    body { margin: 0; font-family: system-ui, -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif; background: #0E0B16; color: #F3E8FF; display: flex; align-items: center; justify-content: center; min-height: 100vh; }
    .box { background: #161224; border: 1px solid #32294D; border-radius: 14px; padding: 28px 32px; text-align: center; max-width: 480px; }
    a { display: inline-block; margin-top: 14px; padding: 10px 18px; border-radius: 8px; background: #A78BFA; color: #0E0B16; font-weight: 700; text-decoration: none; }
  </style>
</head>
<body>
  <div class="box">
    <h1 style="margin:0 0 8px;font-size:1.3rem;">正在跳转至本地离线预览站</h1>
    <p style="margin:0;color:#A799C7;font-size:0.92rem;">若浏览器未自动跳转，请点击下方按钮打开离线首页。</p>
    <a href="local-preview/index.html">立即打开 local-preview/index.html</a>
  </div>
</body>
</html>
`;
  fs.writeFileSync(path.join(ROOT_DIR, '本地预览.html'), launcherHtml, 'utf8');
  console.log(`[postbuild] 已生成离线双击预览包 -> ./local-preview/ (${previewHtmlFiles.length} 个页面) 及 ./本地预览.html`);
}

async function main() {
  if (!fs.existsSync(DIST_DIR)) {
    throw new Error('未找到 VitePress 构建产物目录: ' + DIST_DIR);
  }
  const htmlFiles = walkFiles(DIST_DIR).filter((f) => f.endsWith('.html'));
  if (!fs.existsSync(path.join(DIST_DIR, 'vp-icons.css'))) {
    for (const file of htmlFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const cleaned = content.replace(/<link[^>]*href="\/vp-icons\.css"[^>]*>\s*/gi, '');
      if (cleaned !== content) {
        fs.writeFileSync(file, cleaned, 'utf8');
      }
    }
  }
  const pagesMeta = generateSitemapAndFeed(htmlFiles);
  await generatePagefind();
  generateLocalPreview(pagesMeta);
}

main().catch((err) => {
  console.error('[postbuild] 执行失败:', err);
  process.exit(1);
});
