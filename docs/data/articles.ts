export interface FaqItem {
  question: string;
  answer: string;
}

export interface ArticleMeta {
  path: string;
  title: string;
  h1: string;
  description: string;
  section: string;
  sectionTitle: string;
  updatedAt: string;
  keywords: string[];
  related: string[];
  faqs: FaqItem[];
}

export const ARTICLES: ArticleMeta[] = [
  {
    path: '/',
    title: '2026 机场推荐与梯子选型观察台 | 机场图',
    h1: '2026 机场推荐与梯子选型观察：15 家多梯度服务商实录与客户端配置指南',
    description: '2026 机场推荐与稳定梯子选型参考：收录环球梯（HQ66）等 15 家服务商公开套餐与优惠码，涵盖专线/中转线路对比、晚高峰稳连规范及 Clash/Shadowrocket/v2rayN 配置手记。',
    section: 'home',
    sectionTitle: '首页观察台',
    updatedAt: '2026-12-05',
    keywords: ['机场推荐', '机场推荐 2026', '2026 机场推荐', '稳定机场推荐', '梯子推荐', '好用的梯子推荐'],
    related: ['/nightwatch/', '/profiles/huanqiuti.html', '/estimator/', '/backbone/peak-hour-stability.html'],
    faqs: [
      {
        question: '2026 年选择稳定机场或梯子时，为什么建议先用月付或短周期起步？',
        answer: '不同地区宽带运营商（电信、联通、移动）在晚高峰 20:00—23:00 的国际出口拥塞与路由调度差异很大。先用月付或基础小包在本地网络完成晚高峰连续数日的延迟、丢包与视频缓冲检验，再决定是否长期续费或升档，能显著降低试错成本。'
      },
      {
        question: '第一主推「环球梯」适合哪些使用场景？有哪些套餐梯度？',
        answer: '环球梯提供从 ¥96.00 环球学生套餐、¥19.00～¥128.00 七档常规月付，到 ¥39.00～¥688.00 四档不限时按量备用包的完整梯度，适合日常检索、AI 工具协作、多端长期稳连及按量兜底等多元场景。结账时可核验 8 折优惠码 HQ66 的适用范围。'
      },
      {
        question: '榜单第 7～15 名为什么没有列出固定人民币月费？',
        answer: '第 7～15 名收录品牌在多周期活动中存在动态调价与阶梯规则，本站严格遵循只展示已核实公开信息的原则，不编造估算价格，统一客观说明多梯度月付/年付可选，具体档位与实时结算价请以服务商官方页面为准。'
      }
    ]
  },
  {
    path: '/nightwatch/',
    title: '夜航观测榜单：2026 稳定与高性价比机场梯度总览 | 机场图',
    h1: '2026 稳定机场与便宜梯子观测榜单：全场景梯队与月付/年付对比',
    description: '汇总 2026 稳定机场推荐、便宜机场推荐、专线与中转梯队对比，覆盖环球梯、大佬云、云界线、神行加速、榴莲云、闪电鼠等 15 家收录清单及优惠码。',
    section: 'nightwatch',
    sectionTitle: '夜航观测榜单',
    updatedAt: '2026-12-05',
    keywords: ['稳定机场推荐', '便宜机场推荐', '高速机场推荐', '靠谱机场推荐', '老牌机场推荐', '稳定梯子推荐'],
    related: ['/profiles/huanqiuti.html', '/profiles/monthly-vs-annual-payg.html', '/estimator/', '/backbone/iepl-bgp-direct.html'],
    faqs: [
      {
        question: '如何区分“高性价比便宜机场”与“超低价陷阱”？',
        answer: '高性价比指在 ¥19～¥25/月左右提供合理的 100GB～150GB 月度配额或清晰的 ¥96/年轻量年包；而明显低于带宽成本的“几元不限流”“永久会员”往往伴随严重超售或短命风险。'
      },
      {
        question: '主力梯队与备选扩展库之间该如何组合使用？',
        answer: '高频工作或学习建议采用“1 个主力月付（如环球梯畅享/进阶）+ 1 个按量备用包（如环球梯备用包或大佬云闲云包）”的双线主备结构，避免单一入口波动影响关键任务。'
      }
    ]
  },
  {
    path: '/profiles/',
    title: '品牌观察档案与套餐明细目录（15 家收录） | 机场图',
    h1: '2026 机场品牌观察档案库：15 家服务商定位、优惠码与套餐结构',
    description: '系统收录环球梯及 14 家机场服务商的公开档案、优惠折扣码、客户端支持范围与计费模型，帮助用户快速匹配适合自己的线路方案。',
    section: 'profiles',
    sectionTitle: '品牌观察档案',
    updatedAt: '2026-12-05',
    keywords: ['好用机场推荐', '靠谱机场推荐', '机场优惠码', '机场折扣码'],
    related: ['/profiles/huanqiuti.html', '/profiles/collection.html', '/profiles/monthly-vs-annual-payg.html'],
    faqs: [
      {
        question: '优惠码在什么时候填写？是否所有套餐都能打折？',
        answer: '通常在服务商选购页面确认订单前的“优惠码/Promo Code”输入框填写并点击验证。部分特价年付小包或活动包可能不叠加通用优惠码，最终实付金额以结算页显示为准。'
      }
    ]
  },
  {
    path: '/profiles/huanqiuti.html',
    title: '环球梯深度评测与档案（2026）：11 档全场景套餐与 HQ66 优惠码解析 | 机场图',
    h1: '环球梯深度评测与品牌档案：全场景 11 档套餐拆解与选型指南',
    description: '环球梯（HQ66）深度观察档案：完整拆解环球学生套餐 ¥96.00、轻享 ¥19.00 至极客 ¥128.00 七档月付及备用/随行/灵活/海量四档按量包，附客户端适配与选购建议。',
    section: 'profiles',
    sectionTitle: '品牌观察档案',
    updatedAt: '2026-12-05',
    keywords: ['环球梯', '全场景机场推荐', '稳定机场推荐', '按量计费机场', 'HQ66'],
    related: ['/nightwatch/', '/profiles/monthly-vs-annual-payg.html', '/clients-hub/clash-verge-mihomo.html', '/estimator/'],
    faqs: [
      {
        question: '环球梯的“月付档”和“备用/随行/灵活/海量包”怎么选？',
        answer: '每日固定通勤、开发或追剧优先选月付档（轻享 ¥19.00 起）；仅作突发断网兜底、出差临时连接或低频查资料，选备用包 ¥39.00 或随行包 ¥86.00 更省心。'
      },
      {
        question: '环球学生套餐（¥96.00）适合重度 4K 视频用户吗？',
        answer: '学生套餐定位偏向轻量学习查资料与文档检索，如日常需要高频观看高码率视频或下载大型数据集，建议选择畅享（¥29.00）以上月付或大容量灵活包。'
      },
      {
        question: '使用优惠码 HQ66 时需要注意什么？',
        answer: '请在注册并挑选完具体档位后的结算界面输入 HQ66 核验折扣是否生效；不同周期或特惠活动包的适用条件以环球梯结算页实时规则为准。'
      }
    ]
  },
  {
    path: '/profiles/collection.html',
    title: '核心稳连梯队与备选机场档案库（第 2～15 名） | 机场图',
    h1: '大佬云、云界线、神行加速、榴莲云、闪电鼠及第 7～15 名品牌档案明细',
    description: '详细拆解大佬云、云界线、神行加速、榴莲云、闪电鼠公开月付/年付/不限时套餐价格与配额，并收录边缘节点、极连云、云图机场等 9 家备选入口与优惠码。',
    section: 'profiles',
    sectionTitle: '品牌观察档案',
    updatedAt: '2026-12-05',
    keywords: ['高性价比机场推荐', '便宜梯子推荐', '科学上网机场推荐', '机场优惠活动'],
    related: ['/profiles/huanqiuti.html', '/profiles/monthly-vs-annual-payg.html', '/nightwatch/'],
    faqs: [
      {
        question: '第 2～6 名梯队之间最主要的计费差异是什么？',
        answer: '大佬云与云界线同时提供月付、年付小包及不限时按次/按量包；神行加速、榴莲云与闪电鼠则以年付特惠小包（¥96.00/年，60GB/月）配合阶梯月付为主，其中榴莲云月付最高可达 750GB。'
      },
      {
        question: '第 7～15 名品牌如何正确评估？',
        answer: '建议优先进入服务商页面查看当期在售套餐与节点区域列表，遵循先短周期小额验证晚高峰稳健度、不盲目囤长周期的原则进行比选。'
      }
    ]
  },
  {
    path: '/profiles/monthly-vs-annual-payg.html',
    title: '月付、年付小包与不限时按量计费机场对比：优惠码与试用避坑指南 | 机场图',
    h1: '月付机场、年付小包与不限时流量包怎么选？计费周期与折扣攻略',
    description: '对比低价机场推荐、高性价比机场推荐、按量计费机场、不限时机场与月付/年付差异，详解机场优惠码使用时机与短周期实测替代“免费试用机场”的安全思路。',
    section: 'profiles',
    sectionTitle: '品牌观察档案',
    updatedAt: '2026-12-05',
    keywords: ['低价机场推荐', '高性价比机场推荐', '按量计费机场', '不限时机场推荐', '流量包机场推荐', '月付机场推荐', '年付机场推荐', '机场优惠码', '机场试用', '免费试用机场'],
    related: ['/estimator/', '/profiles/huanqiuti.html', '/pitfalls-log/low-price-long-cycle-trap.html'],
    faqs: [
      {
        question: '不限时流量包真的永远不会过期吗？',
        answer: '“不限时”通常指流量配额不按自然月清零，但前提是账号处于正常服务期内且服务商持续运营。因此不限时包更适合作为 6～12 个月周期内的备用兜底流量，不宜一次性囤积过多金额。'
      },
      {
        question: '找不到完全免费的试用机场怎么办？',
        answer: '多数注重线路成本的机场已关闭无门槛白嫖试用，以免出口 IP 被滥用污染。实际操作中，选择 ¥19～¥24 左右的入门月付档配合 8 折优惠码完成本地晚高峰实测，是更可靠的“低成本试测”路径。'
      }
    ]
  },
  {
    path: '/clients-hub/',
    title: '多端梯子软件与科学上网客户端推荐指南（2026） | 机场图',
    h1: '2026 科学上网软件与手机/电脑梯子客户端选型总览',
    description: '面向 Windows、macOS、iOS、Android 与 Linux/路由器的手机梯子推荐与电脑梯子推荐客户端矩阵，覆盖 Clash Verge Rev、Shadowrocket、v2rayN、sing-box 与 Hiddify。',
    section: 'clients-hub',
    sectionTitle: '多端客户端手记',
    updatedAt: '2026-12-05',
    keywords: ['手机梯子推荐', '电脑梯子推荐', '梯子软件推荐', '科学上网软件推荐'],
    related: ['/clients-hub/clash-verge-mihomo.html', '/clients-hub/shadowrocket-ios.html', '/clients-hub/v2ray-singbox-hiddify.html'],
    faqs: [
      {
        question: '新手第一次配置科学上网软件，桌面和手机各推荐哪款？',
        answer: '桌面端（Windows/macOS）推荐图形界面直观、内置 Mihomo 内核的 Clash Verge Rev 或 FlClash；iOS 推荐 Shadowrocket（小火箭）或 Stash；Android 推荐 v2rayNG 或 FlClash。'
      },
      {
        question: '什么是“订阅链接”，需要手动一个个填节点参数吗？',
        answer: '不需要。从机场面板复制“一键订阅 URL”粘贴到客户端的订阅配置栏即可自动拉取全部节点列表与分流规则，后续节点更新也只需刷新订阅。'
      }
    ]
  },
  {
    path: '/clients-hub/clash-verge-mihomo.html',
    title: 'Clash Verge Rev、Mihomo（Clash Meta）与 FlClash 机场配置手记 | 机场图',
    h1: 'Clash Verge Rev 与 Mihomo（Clash Meta）订阅导入、TUN 模式与分流实战',
    description: '详解 Clash 机场推荐接入规范、Clash 订阅机场推荐节点分组筛选、Clash Verge Rev 与 Clash Meta（Mihomo）核心 TUN 虚拟网卡、Rule 分流与常见报错排查。',
    section: 'clients-hub',
    sectionTitle: '多端客户端手记',
    updatedAt: '2026-12-05',
    keywords: ['Clash 机场推荐', 'Clash 订阅机场推荐', 'Clash 节点推荐', 'Clash 科学上网机场', 'Clash Verge 机场推荐', 'Clash Meta 机场推荐'],
    related: ['/clients-hub/v2ray-singbox-hiddify.html', '/clients-hub/shadowrocket-ios.html', '/profiles/huanqiuti.html'],
    faqs: [
      {
        question: '为什么导入 Clash 订阅后浏览器能访问，但终端命令行或游戏无法走代理？',
        answer: '系统代理（System Proxy）只接管遵循操作系统 HTTP/SOCKS 设置的浏览器与应用；终端 CLI、容器或桌面工具需要开启 Clash Verge Rev / Mihomo 的“TUN 模式（虚拟网卡）”或单独配置环境变量。'
      },
      {
        question: '如何挑出同一订阅里真正适合自己的 Clash 节点？',
        answer: '不要盲目信任面板自带的 ICMP Ping 数值，应在客户端执行 URL-Test（实际握手测速）并分别在白天与晚高峰 20:00—23:00 测试香港、日本、新加坡或美西节点。'
      }
    ]
  },
  {
    path: '/clients-hub/shadowrocket-ios.html',
    title: 'Shadowrocket（小火箭）、Stash、Quantumult X 与 Surge iOS 配置指南 | 机场图',
    h1: 'Shadowrocket（小火箭）与 iOS 代理客户端：Stash、圈 X、Surge 订阅配置对比',
    description: 'iPhone 与 iPad 端 Shadowrocket 机场推荐、小火箭订阅推荐、Stash 机场推荐、Quantumult X（圈 X）与 Surge 规则配置要点、海外 Apple ID 获取安全提醒与连通性自检。',
    section: 'clients-hub',
    sectionTitle: '多端客户端手记',
    updatedAt: '2026-12-05',
    keywords: ['Shadowrocket 机场推荐', 'Shadowrocket 节点推荐', '小火箭机场推荐', '小火箭订阅推荐', 'Quantumult X 机场推荐', '圈 X 机场推荐', 'Surge 机场推荐', 'Stash 机场推荐'],
    related: ['/clients-hub/clash-verge-mihomo.html', '/backbone/ai-streaming-tiktok.html', '/pitfalls-log/account-isolation-failover.html'],
    faqs: [
      {
        question: 'Shadowrocket（小火箭）和 Stash、Quantumult X（圈 X）、Surge 该选哪一个？',
        answer: '小火箭轻巧且协议兼容极广、价格亲民，适合 90% 日常用户；Stash 与 Clash YAML 规则体系高度互通；Quantumult X 擅长重写与脚本分流；Surge 则是高阶网络工程与 Mac/iOS 生态重度用户的专业工具。'
      },
      {
        question: '购买海外区 App Store 应用时有什么安全红线？',
        answer: '切勿在 iPhone“系统设置（iCloud）”登录他人共享的 Apple ID，以防设备被远程锁机；仅在 App Store 商店内单独切换账号下载，完成后立即退出。'
      }
    ]
  },
  {
    path: '/clients-hub/v2ray-singbox-hiddify.html',
    title: 'v2rayN、v2rayNG、sing-box、Hiddify 与 OpenClash 多端配置手记 | 机场图',
    h1: 'v2rayN、v2rayNG、sing-box、Hiddify 与 OpenClash 节点接入与排障指南',
    description: '覆盖 Windows v2rayN 机场推荐、Android v2rayNG 机场推荐、新一代内核 sing-box 机场推荐与 Hiddify 机场推荐接入要点，附带 Karing 与路由器 OpenClash 内存优化提示。',
    section: 'clients-hub',
    sectionTitle: '多端客户端手记',
    updatedAt: '2026-12-05',
    keywords: ['v2rayN 机场推荐', 'v2rayNG 机场推荐', 'sing-box 机场推荐', 'Hiddify 机场推荐'],
    related: ['/clients-hub/clash-verge-mihomo.html', '/backbone/protocols-vless-trojan-hy2.html', '/clients-hub/'],
    faqs: [
      {
        question: 'v2rayN 或 v2rayNG 更新订阅失败常见原因是什么？',
        answer: '多见于订阅域名在本地 DNS 被污染、系统时间误差超过 90 秒导致 TLS 校验失败，或开启了另一款代理工具引发端口冲突。可开启“通过当前代理更新订阅”并校准系统时钟。'
      },
      {
        question: 'sing-box 和 Hiddify 相比传统内核有什么特点？',
        answer: 'sing-box 采用统一的高性能路由与多协议栈架构，内存占用控制优秀且原生支持 Hysteria 2 与 VLESS Reality；Hiddify 则基于 sing-box 提供全平台一致的开箱即用体验。'
      }
    ]
  },
  {
    path: '/backbone/',
    title: '骨干网链路与代理协议观察总览 | 机场图',
    h1: '骨干网传输、专线与协议工程观察：看懂机场稳定性的底层逻辑',
    description: '系统梳理 IEPL/IPLC 专线、BGP 中转、直连线路、原生 ISP IP 属性以及 VLESS/Trojan/Shadowsocks/Hysteria 2 协议对晚高峰稳连的实际影响。',
    section: 'backbone',
    sectionTitle: '骨干网与协议',
    updatedAt: '2026-12-05',
    keywords: ['专线机场推荐', '中转机场推荐', 'BGP 机场推荐', '低延迟机场推荐'],
    related: ['/backbone/iepl-bgp-direct.html', '/backbone/protocols-vless-trojan-hy2.html', '/backbone/peak-hour-stability.html'],
    faqs: [
      {
        question: '机场宣传页写满“全专线”可信吗？怎么判断真实性？',
        answer: '真实纯专线成本高昂。判断重点不在于宣传词，而在于晚高峰 20:00—23:00 连续传输时是否出现剧烈丢包、TCP 重传率是否平稳，以及出口路由是否稳定。'
      }
    ]
  },
  {
    path: '/backbone/iepl-bgp-direct.html',
    title: 'IEPL/IPLC 专线、BGP 中转与直连机场差异深度解析 | 机场图',
    h1: 'IEPL/IPLC 专线、BGP 中转与直连机场：成本、延迟与抗拥塞全面对比',
    description: '面向中转机场推荐、直连机场推荐、BGP 机场推荐与专线机场推荐的工程化解读，帮用户按预算选择最匹配的跨境传输链路架构。',
    section: 'backbone',
    sectionTitle: '骨干网与协议',
    updatedAt: '2026-12-05',
    keywords: ['中转机场推荐', '直连机场推荐', 'BGP 机场推荐', '专线机场推荐', '低延迟机场推荐'],
    related: ['/backbone/peak-hour-stability.html', '/backbone/protocols-vless-trojan-hy2.html', '/nightwatch/'],
    faqs: [
      {
        question: 'BGP 多线中转和普通直连最大的区别在哪？',
        answer: '直连节点在本地宽带直接跨公网出口，晚高峰容易受国际干线拥塞影响而大面积丢包；BGP 中转先在国内多线机房完成运营商最优接入，再通过优化链路转发至落地，稳定性提升明显。'
      },
      {
        question: '日常办公需要无脑追求最贵的 IEPL 吗？',
        answer: '未必。质量优良的 BGP 中转在延迟和可用性上已足以胜任文档协作、代码仓库与 AI 对话；对远程桌面、实时语音或极低抖动要求极高的任务再优先选用专线节点。'
      }
    ]
  },
  {
    path: '/backbone/protocols-vless-trojan-hy2.html',
    title: 'VLESS、Trojan、Shadowsocks 与 Hysteria 2 协议观察 | 机场图',
    h1: '主流代理协议对比：VLESS、Trojan、Shadowsocks 与 Hysteria 2 如何选择',
    description: '剖析 VLESS（含 Reality）、Trojan、Shadowsocks 与基于 QUIC 的 Hysteria 2 在握手延迟、弱网吞吐与客户端兼容性上的差异。',
    section: 'backbone',
    sectionTitle: '骨干网与协议',
    updatedAt: '2026-12-05',
    keywords: ['VLESS', 'Trojan', 'Shadowsocks', 'Hysteria 2', '高速机场推荐'],
    related: ['/clients-hub/v2ray-singbox-hiddify.html', '/backbone/iepl-bgp-direct.html', '/backbone/peak-hour-stability.html'],
    faqs: [
      {
        question: 'Hysteria 2 为什么在部分网络下很快，但在部分校园网或企业网可能被限速？',
        answer: 'Hysteria 2 基于 UDP/QUIC 传输，在丢包较多的移动或跨网链路下拥塞控制表现突出；但部分企业防火墙或运营商 QoS 会对大流量 UDP 限速，此时切回 Trojan 或 VLESS TCP/TLS 往往更稳。'
      }
    ]
  },
  {
    path: '/backbone/peak-hour-stability.html',
    title: '晚高峰 20:00—23:00 稳连规范与自测验证方法 | 机场图',
    h1: '晚高峰稳定机场检验规范：20:00—23:00 真实稳连自测方法论',
    description: '别被凌晨空载跑分误导！详解晚高峰 20:00—23:00 实测标准：TCP 握手延迟抖动、4K 起播等待时间、长连接稳定性与本地三网差异排除方法。',
    section: 'backbone',
    sectionTitle: '骨干网与协议',
    updatedAt: '2026-12-05',
    keywords: ['晚高峰稳定机场', '稳定机场推荐', '低延迟机场推荐', '稳定梯子推荐'],
    related: ['/profiles/monthly-vs-annual-payg.html', '/backbone/iepl-bgp-direct.html', '/pitfalls-log/low-price-long-cycle-trap.html'],
    faqs: [
      {
        question: '为什么白天测速跑满带宽，晚上八点半却频繁断流？',
        answer: '白天跨网公网和共享宿主机均处于低负载状态；到了 20:00—23:00 晚高峰，住宅宽带国际出口与同母鸡邻居流量集中爆发，唯有具备充足冗余与中转调度能力的节点才能维持稳定。'
      }
    ]
  },
  {
    path: '/backbone/ai-streaming-tiktok.html',
    title: 'ChatGPT、TikTok 与 Netflix/Disney+ 流媒体与原生 IP 选型指南 | 机场图',
    h1: 'ChatGPT、TikTok 与流媒体解锁：原生 IP、ISP 属性与地区分流策略',
    description: '针对 ChatGPT 机场推荐、TikTok 机场推荐及 Netflix/Disney+ 流媒体解锁需求，解析数据中心 IP 与双 ISP 住宅 IP 差异、DNS 防泄露及防降智配置。',
    section: 'backbone',
    sectionTitle: '骨干网与协议',
    updatedAt: '2026-12-05',
    keywords: ['ChatGPT 机场推荐', 'TikTok 机场推荐', '流媒体解锁', '原生 IP'],
    related: ['/clients-hub/clash-verge-mihomo.html', '/clients-hub/shadowrocket-ios.html', '/profiles/huanqiuti.html'],
    faqs: [
      {
        question: '为什么用香港节点访问 ChatGPT 或 Claude 经常提示地区不支持？',
        answer: '主流 AI 服务商通常屏蔽香港及部分高风险广播段 IP。建议在客户端 Rule 分流规则中将 OpenAI/Anthropic/Gemini 相关域名固定指向新加坡、日本、台湾或美国干净节点。'
      },
      {
        question: '运营 TikTok 账号只靠常规机场节点够用吗？',
        answer: '普通机房共享节点用于日常刷视频通常可行，但若涉及高频矩阵养号、直播或跨境电商主号，强烈建议配合目标国家原生住宅静态 IP 并做好设备时区、语言与定位隔离。'
      }
    ]
  },
  {
    path: '/pitfalls-log/',
    title: '风险与避坑观察日志总览 | 机场图',
    h1: '机场选型风险与避坑观察日志：识别虚假宣传、超售陷阱与账号防护',
    description: '记录跨境网络服务选型中的典型风险模式：超低价长周期跑路陷阱、订阅 URL 泄露风险、多账号隔离及双线容灾实战规范。',
    section: 'pitfalls-log',
    sectionTitle: '避坑观察日志',
    updatedAt: '2026-12-05',
    keywords: ['靠谱机场推荐', '机场避坑', '科学上网安全'],
    related: ['/pitfalls-log/low-price-long-cycle-trap.html', '/pitfalls-log/account-isolation-failover.html', '/profiles/monthly-vs-annual-payg.html'],
    faqs: [
      {
        question: '遇到宣称“永久不限量”“官方正版保证”的机场广告该怎么判断？',
        answer: '国际带宽与服务器硬件均为按月持续刚性支出，不存在物理意义上的零成本“永久不限流”服务。遇到此类违背基础经济规律的宣传，应立即保持警惕并回避预付长周期。'
      }
    ]
  },
  {
    path: '/pitfalls-log/low-price-long-cycle-trap.html',
    title: '超低价长周期陷阱识别与先月付验证原则 | 机场图',
    h1: '警惕“年付十元”“永久会员”陷阱：长周期预付风险识别清单',
    description: '剖析极低价年付、两年付、三年付机场的常见隐性套路（超售、限速、倍率暗改、删库跑路），给出可执行的先月付验证与止损准则。',
    section: 'pitfalls-log',
    sectionTitle: '避坑观察日志',
    updatedAt: '2026-12-05',
    keywords: ['便宜机场推荐', '低价机场推荐', '年付机场推荐', '机场避坑'],
    related: ['/profiles/monthly-vs-annual-payg.html', '/backbone/peak-hour-stability.html', '/pitfalls-log/account-isolation-failover.html'],
    faqs: [
      {
        question: '已经购买了年付小包，如何控制风险敞口？',
        answer: '对于 ¥96/年（约合 ¥8/月）的轻量年付特惠包，单笔投入可控在百元内，风险远低于动辄数百上千元的三年期大包；且重要账号仍应准备一个按量计费的备用订阅。'
      }
    ]
  },
  {
    path: '/pitfalls-log/account-isolation-failover.html',
    title: '订阅 URL 保护、账号隔离与双线主备容灾规范 | 机场图',
    h1: '订阅与账号隔离安全规范：防止流量盗刷与单点断网的双线容灾方案',
    description: '详解如何通过独立小号邮箱注册机场面板、保护订阅链接不进公共测速网页、不重用常用密码，以及如何配置主力+备用包双线自动容灾。',
    section: 'pitfalls-log',
    sectionTitle: '避坑观察日志',
    updatedAt: '2026-12-05',
    keywords: ['科学上网安全', '订阅链接保护', '主备容灾', '靠谱机场推荐'],
    related: ['/clients-hub/clash-verge-mihomo.html', '/profiles/huanqiuti.html', '/estimator/'],
    faqs: [
      {
        question: '为什么绝对不要把自己的订阅链接粘贴到陌生在线测速或订阅转换网站？',
        answer: '订阅链接等价于你的节点访问凭据（含 UUID/密码）。将其粘贴至不可信的第三方在线平台可能导致凭据被抓取、节点被盗刷流量甚至账号被封禁。'
      }
    ]
  },
  {
    path: '/estimator/',
    title: '交互式预算与流量选型测算器 | 机场图',
    h1: '2026 机场预算与流量选型测算器：精准匹配月付、年付或按量备用包',
    description: '输入每月预计流量需求、预算上限、使用场景（AI/流媒体/日常办公）与主备偏好，实时测算推荐梯度方案并直达对应品牌核验。',
    section: 'estimator',
    sectionTitle: '选型测算器',
    updatedAt: '2026-12-05',
    keywords: ['高性价比机场推荐', '按量计费机场', '流量包机场推荐', '机场优惠码'],
    related: ['/nightwatch/', '/profiles/huanqiuti.html', '/profiles/monthly-vs-annual-payg.html'],
    faqs: [
      {
        question: '平时只是查资料、跑 AI 接口和偶尔看高清视频，一个月大概要多少流量？',
        answer: '纯网页与 AI 文本协作每月通常仅需 15GB～40GB；若每天观看 1 小时以上 1080P/4K 视频，建议按 120GB～300GB 月度配额起步，并留意部分专线节点的流量倍率说明。'
      }
    ]
  },
  {
    path: '/about.html',
    title: '关于本站、观察准则、合规声明与商务联系 | 机场图',
    h1: '关于 机场图：观察准则、合规说明与联系我们',
    description: '了解本站数据收集口径、中立评测立场、推广链接合规说明，以及通过 Telegram @swbl1100 联系站务与纠错反馈。',
    section: 'about',
    sectionTitle: '关于与声明',
    updatedAt: '2026-12-05',
    keywords: ['关于本站', '免责声明', '@swbl1100'],
    related: ['/nightwatch/', '/profiles/', '/pitfalls-log/'],
    faqs: [
      {
        question: '如何向本站反馈套餐价格变动或失效节点信息？',
        answer: '欢迎通过 Telegram 联系站务账号 @swbl1100 提交勘误或最新结算页截图，核实后将在最近一次更新中同步修正。'
      }
    ]
  },
  {
    path: '/sitemap.html',
    title: '全站内容索引与视觉化站点地图 | 机场图',
    h1: '全站内容索引与站点地图（Sitemap）',
    description: '按栏目整理的 机场图 全站页面导航，涵盖夜航观测榜单、15 家品牌档案、多端客户端手记、骨干网与协议观察及避坑日志。',
    section: 'sitemap',
    sectionTitle: '站点地图',
    updatedAt: '2026-12-05',
    keywords: ['站点地图', '全站索引'],
    related: ['/', '/nightwatch/', '/profiles/', '/clients-hub/'],
    faqs: []
  }
];

export const ARTICLE_MAP: Record<string, ArticleMeta> = Object.fromEntries(
  ARTICLES.map((item) => [item.path, item])
);
