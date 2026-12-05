# v2rayN、v2rayNG、sing-box、Hiddify 与 OpenClash 节点接入与排障指南

<NightwatchLeadAnswer label="通用与新架构客户端直答">
  如果你习惯开源极简或跨平台统一内核，Windows 端首选 <strong>v2rayN</strong>（可同时调度 Xray 与 sing-box / Mihomo 内核），Android 端首选 <strong>v2rayNG</strong>；追求全端一致界面与现代协议性能，则重点关注 <strong>sing-box</strong>、<strong>Hiddify</strong> 与 <strong>Karing</strong>；家庭路由器统一代理推荐使用 <strong>OpenClash</strong>。
</NightwatchLeadAnswer>

## 跨平台工具核心特性拆解

### 1. v2rayN（Windows / Linux / macOS）与 v2rayNG（Android）

作为历史悠久、社区文档最丰富的开源项目，**v2rayN** 与 **v2rayNG** 几乎兼容所有主流机场订阅：

- **订阅更新技巧**：在 v2rayN「订阅分组 → 订阅分组设置」中添加机场订阅 URL 时，如果遇到本地网络更新失败，可先临时连接任一可用节点，再点击「通过代理更新订阅（不经过代理则切换为通过代理）」。
- **路由模式切换**：日常使用在主界面底部将路由设为「绕过大陆（Bypass Mainland）」，避免国内站点误走海外流量；若配合终端命令行工具，可开启底部的「启用 Tun 模式」。
- **Android 端省电排障**：在安卓手机运行 **v2rayNG** 经常被系统后台杀进程时，需在手机系统的「电池优化」里将 v2rayNG 设为“无限制/允许后台高耗电运行”，并在最近任务界面锁定该应用。

### 2. sing-box、Hiddify 与 Karing（新一代统一内核）

**sing-box** 以 Go 语言编写，凭借极低的内存占用以及对 VLESS Reality、Hysteria 2、TUIC 等新协议的原生支持，正成为当前增长最快的基础代理内核：

- **Hiddify**：基于 sing-box 构建的全平台图形客户端（覆盖 Windows、macOS、Linux、Android、iOS），支持直接导入 Clash 或 sing-box 订阅链接并自带简洁模式开关，适合不想折腾复杂 YAML 参数的新手。
- **Karing**：同样基于 sing-box 架构，注重规则路由可视化管理与低内存消耗，适合多订阅混合管理。
- **OpenClash（OpenWrt 路由器端）**：运行在软路由或硬路由上的 Clash 控制面板。注意若路由器物理内存较小（如 ≤ 256MB），切勿开启过于庞大的 GeoSite 全量规则库或启用过多复杂过滤插件，以免 OOM 内存溢出导致全屋断网。

## 多端导入前后的通用自检清单

1. **校准系统时钟**：TLS、VMess 与部分鉴权协议对系统时间极为敏感，电脑或路由器时间偏差超过 90 秒将直接表现为“节点全部超时”。
2. **防止多代理软件端口抢占**：同一台电脑上不要同时打开 Clash Verge Rev 和 v2rayN（它们默认均可能监听 `10808` / `7890` 本地端口或同时注册系统代理），切换工具前先完全退出另一款程序。
3. **结合主力与备用订阅**：例如将 [环球梯](/profiles/huanqiuti.html) 设为日常主力分组，同时把备选线路导入同一客户端作为第二分组，遇到本地运营商临时路由波动时可秒级切换。
