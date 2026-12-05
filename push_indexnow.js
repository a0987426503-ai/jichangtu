#!/usr/bin/env node
/**
 * IndexNow 增量 URL 推送脚本
 * 仅支持通过命令行参数传入本次新增或变动的 URL，禁止全站批量刷提交。
 *
 * 用法示例：
 *   node push_indexnow.js https://jichangtu.vip/profiles/huanqiuti.html
 *   node push_indexnow.js /nightwatch/ /profiles/collection.html
 */

const SITE_DOMAIN = 'jichangtu.vip';
const INDEXNOW_KEY = 'e6f808b8963741b9e1af0e1b994d45bb';
const ENDPOINT = 'https://api.indexnow.org/indexnow';

function printUsage() {
  console.log('用法: node push_indexnow.js <新增或更新的URL1> [URL2 ...]');
  console.log('示例: node push_indexnow.js https://' + SITE_DOMAIN + '/nightwatch/');
  console.log('注意: 仅提交本次新增或改动的少量页面，严禁全站批量推送。');
}

async function main() {
  const rawArgs = process.argv.slice(2).filter((arg) => !arg.startsWith('--'));
  const dryRun = process.argv.includes('--dry-run');

  if (process.argv.includes('--help') || process.argv.includes('-h')) {
    printUsage();
    process.exit(0);
  }

  if (rawArgs.length === 0) {
    console.error('错误: 请至少传入 1 个本次新增或变动的 URL 或站内路径。');
    printUsage();
    process.exit(1);
  }

  if (SITE_DOMAIN.includes('__SITE_DOMAIN__') || INDEXNOW_KEY.includes('__INDEXNOW_KEY__')) {
    console.warn('提示: 当前域名或 IndexNow Key 仍为占位符，请先完成全局替换后再执行正式线上推送。');
  }

  if (rawArgs.length > 10) {
    console.error('拒绝执行: 单次提交超过 10 个 URL，请只传入本次实际新增或变更的页面链接。');
    process.exit(1);
  }

  const normalizedUrls = Array.from(
    new Set(
      rawArgs.map((input) => {
        if (input.startsWith('http://') || input.startsWith('https://')) {
          const parsed = new URL(input);
          if (parsed.hostname !== SITE_DOMAIN) {
            throw new Error(`域名不匹配: ${input} 不属于 ${SITE_DOMAIN}`);
          }
          return parsed.toString();
        }
        const pathPart = input.startsWith('/') ? input : `/${input}`;
        return `https://${SITE_DOMAIN}${pathPart}`;
      })
    )
  );

  const payload = {
    host: SITE_DOMAIN,
    key: INDEXNOW_KEY,
    keyLocation: `https://${SITE_DOMAIN}/${INDEXNOW_KEY}.txt`,
    urlList: normalizedUrls
  };

  console.log('准备提交 IndexNow 增量列表:');
  console.log(JSON.stringify(payload, null, 2));

  if (dryRun) {
    console.log('[dry-run] 已跳过网络请求。');
    return;
  }

  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload)
  });

  const text = await response.text();
  console.log(`IndexNow 响应状态: ${response.status} ${response.statusText}`);
  if (text) {
    console.log(text);
  }
  if (!response.ok) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error('IndexNow 推送失败:', err.message);
  process.exit(1);
});
