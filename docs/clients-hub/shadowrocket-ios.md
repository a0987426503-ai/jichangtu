# Shadowrocket（小火箭）与 iOS 代理客户端：Stash、圈 X、Surge 订阅配置对比

<NightwatchLeadAnswer label="iOS 客户端选型直答">
  iPhone 与 iPad 用户在检索 <strong>Shadowrocket 机场推荐</strong>、<strong>小火箭订阅推荐</strong> 时，优先选择原生提供小火箭 / Clash 双格式订阅且支持多地区节点的品牌（如 <strong>环球梯</strong> 及前六核心梯队）。日常通勤首选轻巧全能的 <strong>Shadowrocket（小火箭）</strong>；偏好 Clash YAML 规则体系可选 <strong>Stash</strong>；需要脚本与高阶网络调试可考虑 <strong>Quantumult X（圈 X）</strong> 或 <strong>Surge</strong>。
</NightwatchLeadAnswer>

## 四款主流 iOS 客户端对比

| 客户端名称 | 定位特点 | 协议覆盖与规则能力 | 适合人群 |
| :--- | :--- | :--- | :--- |
| **Shadowrocket（小火箭）** | 轻量化、极低功耗、装机量最高 | 覆盖 SS/Trojan/VLESS/Hysteria 2，支持基础与进阶分流规则 | 90% 日常用户与小火箭订阅推荐入门首选 |
| **Stash** | iOS 端的 Clash Meta（Mihomo）深度兼容版 | 直接复用桌面端 Clash YAML 配置与策略组 | 电脑用 Clash Verge、希望手机规则完全一致的用户 |
| **Quantumult X（圈 X）** | 重写（Rewrite）、MitM 与脚本生态强大 | 支持复杂分流规则与 HTTP 请求重写 | 需要广告过滤或定制响应脚本的进阶玩家 |
| **Surge** | iOS / macOS 协同的企业级网络调试套件 | 高精度抓包、策略组探测与网关模式 | 移动开发工程师及多苹果设备生态重度用户 |

## Shadowrocket（小火箭）标准接入与分流步骤

1. **安全获取正版应用**：切勿在 iPhone「设置 → Apple ID（iCloud）」内登录任何陌生或共享账号（防止被恶意锁定设备）。务必仅在 **App Store 应用商店内** 使用合规海外区 Apple ID 下载正版软件，下载完毕后立即切回个人主账号。
2. **导入小火箭订阅链接**：进入服务商官网面板（例如 [环球梯](/profiles/huanqiuti.html)），点击「复制 Shadowrocket 订阅」或「一键导入小火箭」。打开 Shadowrocket 后若未自动弹窗，点击右上角 `+` 号 → 类型选择 `Subscribe` → 粘贴订阅 URL 并保存。
3. **开启规则分流（Config）**：在底部「配置（Config）」标签页保持标准国内直连 + 海外代理分流配置，全局路由设置为 **配置（Config）** 而非“代理（Proxy）”，避免微信、支付宝及国内视频 App 走代理消耗套餐流量。
4. **启用 URL 连通性测试**：点击首页「连通性测试」，确认测速方法为 TCP 或 HTTP URL 测试，挑出本地延迟最低且不丢包的节点连接。

## iOS 端常见疑难排查

- **为什么锁屏一会后节点看似断开，亮屏才恢复？**
  这是 iOS 系统的后台省电策略导致，与订阅本身无关；如需长时间后台维持稳定连接，可在 Shadowrocket 设置中开启“按需连接（On Demand）”或在 Stash 中启用兼容的保活策略。
- **打开 ChatGPT App 提示地区不可用或报错？**
  先检查小火箭当前选中的是不是香港节点（多数大模型服务屏蔽香港 IP），切换至新加坡、日本或美国干净节点后，彻底划掉 ChatGPT App 后台重新进入即可。
- **使用 Surge / Stash 导入机场订阅报格式错误？**
  Surge 与 Stash 对原生节点配置格式要求比小火箭更严格，从机场后台复制订阅时请专门选择对应的 **Surge 托管链接** 或 **Clash/Stash 专用订阅格式**，不要混用 Base64 通用链接。
