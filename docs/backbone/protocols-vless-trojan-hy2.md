# 主流代理协议对比：VLESS、Trojan、Shadowsocks 与 Hysteria 2 如何选择

<NightwatchLeadAnswer label="协议选择直答">
  对于绝大多数用户而言，日常不需要纠结底层代码细节，只需记住两条实战原则：<strong>常规宽带追求高通用性与低设备耗电优先用 Trojan / Shadowsocks / VLESS（TCP+TLS/Reality）</strong>；<strong>高丢包弱网（如信号偏弱的蜂窝网络、跨网直连高抖动链路）可尝试 Hysteria 2（基于 QUIC）提升吞吐</strong>，但在遭遇运营商 UDP 限速时务必切回 TCP 类协议。
</NightwatchLeadAnswer>

## 四大常见协议工程特征对照

| 协议名称 | 底层传输层 | 核心工程特点 | 客户端兼容度 | 常见短板或注意事项 |
| :--- | :--- | :--- | :--- | :--- |
| **Shadowsocks (含 SS-2022)** | TCP / UDP | 极轻量化、加解密开销低、软路由与手机端极为省电 | 全平台近 100% 兼容 | 原生不自带完整 TLS 伪装，通常需配合中转或专线封装传输 |
| **Trojan** | TCP + TLS | 流量特征高度接近标准 HTTPS 网站通信，稳定成熟 | 全平台极佳（Clash/小火箭/v2rayN） | 每次新建连接需经历 TLS 握手，弱网丢包下吞吐下降较快 |
| **VLESS（含 Reality）** | TCP + TLS / Reality | 去除冗余头开销，搭配 XTLS/Reality 兼顾轻量化与伪装 | Mihomo、sing-box、Shadowrocket、v2rayN 全面支持 | 老旧 Clash 原版内核不支持 Reality，须升级到 Mihomo/sing-box |
| **Hysteria 2** | UDP (QUIC) | 暴力拥塞控制算法，在高丢包长距离链路下极易跑出高带宽 | Mihomo、sing-box、Hiddify、Shadowrocket | 部分校园网、企业内网及部分移动基站会对持续 UDP 大流量进行 QoS 限速 |

## 客户端与协议匹配排障指南

1. **老版本客户端导入订阅看不到节点怎么办？**
   如果你使用的是多年未更新的旧版 Clash for Windows 或旧版 ClashX，它们无法解析现代服务商下发的 VLESS Reality 或 Hysteria 2 节点。请迁移至 [Clash Verge Rev / FlClash](/clients-hub/clash-verge-mihomo.html) 或 [sing-box / Hiddify](/clients-hub/v2ray-singbox-hiddify.html)。
2. **Hysteria 2 在家飞快、到公司或学校就断流？**
   这是因为企业路由或运营商网关针对 UDP 协议做了策略限制。在同一订阅列表里切换到 Trojan、Shadowsocks 或 VLESS TCP 节点即可恢复正常。
3. **路由器等低性能硬件选哪种协议？**
   在 CPU 算力有限的家用硬路由（OpenWrt）上运行代理，建议优先选择 **Shadowsocks** 或 **Trojan**，避免长时间高并发开启多条高耗能加密隧道导致路由器发热或 CPU 跑满。
