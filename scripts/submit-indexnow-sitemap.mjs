#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const SITEMAP_PATH = path.join(ROOT_DIR, 'docs', '.vitepress', 'dist', 'sitemap.xml');
const INDEXNOW_KEY = 'e6f808b8963741b9e1af0e1b994d45bb';
const ENDPOINT = 'https://api.indexnow.org/indexnow';

function extractUrlsFromSitemap(xml) {
  const matches = [...xml.matchAll(/<loc>([^<]+)<\/loc>/gi)];
  return Array.from(new Set(matches.map((m) => m[1].trim()).filter(Boolean)));
}

export async function submitSitemapToIndexNow({ dryRun = false } = {}) {
  if (!fs.existsSync(SITEMAP_PATH)) {
    throw new Error(`未找到站点地图文件: ${SITEMAP_PATH}，请先执行 npm run build`);
  }

  const xml = fs.readFileSync(SITEMAP_PATH, 'utf8');
  const urlList = extractUrlsFromSitemap(xml);
  if (urlList.length === 0) {
    throw new Error('sitemap.xml 中未解析到任何 <loc> URL');
  }

  const firstUrl = new URL(urlList[0]);
  const host = process.env.SITE_DOMAIN || firstUrl.hostname;
  const keyLocation = `https://${host}/${INDEXNOW_KEY}.txt`;

  const payload = {
    host,
    key: INDEXNOW_KEY,
    keyLocation,
    urlList
  };

  console.log(`[indexnow] 从 sitemap.xml 解析到 ${urlList.length} 个 URL，准备提交至 ${ENDPOINT}`);
  console.log(JSON.stringify(payload, null, 2));

  if (dryRun) {
    console.log('[indexnow] --dry-run 模式：已跳过实际 POST 请求。');
    return { status: 0, skipped: true };
  }

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload)
  });

  const body = await res.text();
  console.log(`[indexnow] HTTP ${res.status} ${res.statusText}`);
  if (body) console.log(body);

  if (res.status !== 200 && res.status !== 202) {
    throw new Error(`IndexNow 返回非预期状态码: ${res.status}`);
  }
  return { status: res.status, body };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const dryRun = process.argv.includes('--dry-run');
  submitSitemapToIndexNow({ dryRun }).catch((err) => {
    console.error('[indexnow] 提交失败:', err.message);
    process.exit(1);
  });
}
