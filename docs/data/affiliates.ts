export type TierGroup = 'featured' | 'core' | 'extended';

export interface PackageTier {
  name: string;
  price: string;
  quota: string;
  cycle: string;
  note?: string;
}

export interface ProviderProfile {
  rank: number;
  slug: string;
  name: string;
  url: string;
  goPath: string;
  promoCode: string | null;
  promoLabel: string;
  promoBadge: string | null;
  tierGroup: TierGroup;
  featuredTag?: string;
  positioning: string;
  summaryLines: string[];
  billingOptions: string[];
  protocols: string[];
  clientSupport: string[];
  bestFor: string;
  entryPriceNumeric: number | null;
  minMonthlyQuotaGb: number | null;
  hasPayPerUse: boolean;
  hasAnnualSmallPack: boolean;
  packages: PackageTier[];
  profilePath: string;
  notes: string;
}

export const AFFILIATE_REL = 'nofollow noopener noreferrer';

const RAW_PROVIDERS: Array<Omit<ProviderProfile, 'goPath'>> = [
  {
    rank: 1,
    slug: 'huanqiuti',
    name: '环球梯',
    url: 'https://123pps01.huanqiutiaff.com/#/?code=j5VBUvw0',
    promoCode: 'HQ66',
    promoLabel: '8折优惠码：HQ66',
    promoBadge: '8折码 HQ66',
    tierGroup: 'featured',
    featuredTag: '编辑精选 · 全场景多梯度',
    positioning: '全场景多梯度主力节点服务，覆盖学生年包、常规月付到不限时按量备用包',
    summaryLines: [
      '月付 ¥19.00 起（轻享/畅享/畅游/进阶/尊享/极客 ¥128.00）',
      '年付学生套餐 ¥96.00；按量包 ¥39.00～¥688.00',
      '支持优惠码 HQ66，具体适用范围以结算页为准'
    ],
    billingOptions: ['年付学生包', '常规月付', '按量备用包'],
    protocols: ['Clash / Mihomo', 'Shadowsocks / Trojan', 'V2Ray / sing-box'],
    clientSupport: ['Clash Verge Rev', 'Shadowrocket', 'Stash', 'v2rayN', 'v2rayNG', 'sing-box'],
    bestFor: '主力高频访问、AI 与开发工具协作、多端长期稳连及备用流量兜底',
    entryPriceNumeric: 19,
    minMonthlyQuotaGb: 100,
    hasPayPerUse: true,
    hasAnnualSmallPack: true,
    profilePath: '/profiles/huanqiuti.html',
    notes: '梯度最完整，既适合作为核心主力月付方案，也提供备用包与海量包应对突发大流量或长期备用需求。建议首次注册先以轻享或畅享月付完成晚高峰 20:00—23:00 本地网络实测。',
    packages: [
      { name: '环球学生套餐', price: '¥96.00', quota: '轻量学习周期配额', cycle: '年付特惠', note: '以结算页实时配额为准' },
      { name: '环球轻享', price: '¥19.00', quota: '基础日常流量梯度', cycle: '月付起步' },
      { name: '环球畅享', price: '¥29.00', quota: '标准主力流量梯度', cycle: '月付' },
      { name: '环球畅游', price: '¥39.00', quota: '进阶多设备梯度', cycle: '月付' },
      { name: '环球进阶', price: '¥52.00', quota: '高配高频使用梯度', cycle: '月付' },
      { name: '环球尊享', price: '¥69.00', quota: '重度影音与 AI 协作', cycle: '月付' },
      { name: '环球极客', price: '¥128.00', quota: '旗舰大流量配额', cycle: '月付' },
      { name: '备用包', price: '¥39.00', quota: '应急小额不限时/备用', cycle: '按量包' },
      { name: '随行包', price: '¥86.00', quota: '中量移动备用流量', cycle: '按量包' },
      { name: '灵活包', price: '¥299.00', quota: '大容量弹性流量池', cycle: '按量包' },
      { name: '海量包', price: '¥688.00', quota: '超大额长期囤流包', cycle: '按量包' }
    ]
  },
  {
    rank: 2,
    slug: 'dalaoyun',
    name: '大佬云',
    url: 'https://ppsvip01.dalaoyunaff.com/#/?code=Iz1GlCVa',
    promoCode: 'dly88',
    promoLabel: '8折优惠码：dly88',
    promoBadge: '8折码 dly88',
    tierGroup: 'core',
    positioning: '月付季付年付与不限时流量包并行的均衡型梯队方案',
    summaryLines: [
      '年付活动包 ¥96.00/年（60GB/月）；月付 ¥23.00 起（130GB～600GB）',
      '不限时包：闲云 ¥99.00/78GB、悠云 ¥199.00/160GB',
      '支持优惠码 dly88，季付/年付享阶梯折算'
    ],
    billingOptions: ['年付活动包', '月付/季付/年付', '不限时按量包'],
    protocols: ['Clash / Mihomo', 'Trojan / Shadowsocks', 'V2Ray'],
    clientSupport: ['Clash Verge Rev', 'Shadowrocket', 'FlClash', 'v2rayN', 'v2rayNG'],
    bestFor: '需要清晰流量档位标定、兼顾季付性价比与不限时备用包的用户',
    entryPriceNumeric: 23,
    minMonthlyQuotaGb: 130,
    hasPayPerUse: true,
    hasAnnualSmallPack: true,
    profilePath: '/profiles/collection.html#dalaoyun',
    notes: '套餐标定清晰，月付 130GB 起跳适合常见办公与流媒体用户；闲云/悠云不限时包适合作为第二条容灾线路。',
    packages: [
      { name: '年付活动包', price: '¥96.00 / 年', quota: '60GB / 月', cycle: '年付' },
      { name: '初云 · 入门版', price: '¥23.00 / 月', quota: '130GB / 月', cycle: '月付（季付66元 / 年付228元）' },
      { name: '凌云 · 基础版', price: '¥43.00 / 月', quota: '300GB / 月', cycle: '月付（季付123元 / 年付408元）' },
      { name: '御云 · 高级版', price: '¥73.00 / 月', quota: '600GB / 月', cycle: '月付（季付210元 / 年付696元）' },
      { name: '闲云 · 随心包', price: '¥99.00 / 次', quota: '78GB 不限时', cycle: '按量包' },
      { name: '悠云 · 长享包', price: '¥199.00 / 次', quota: '160GB 不限时', cycle: '按量包' }
    ]
  },
  {
    rank: 3,
    slug: 'yunjiexian',
    name: '云界线',
    url: 'https://pp01.yunjiexianaff.com/#/?code=6Y9vSMcc',
    promoCode: 'yjx888',
    promoLabel: '8折优惠码：yjx888',
    promoBadge: '8折码 yjx888',
    tierGroup: 'core',
    positioning: '中高性价比月付配额与年付小包兼备的稳健型方案',
    summaryLines: [
      '云界年付小包 ¥96.00/年；月付 ¥22.00 起（150GB/300GB/600GB）',
      '按次备用：闲云·随心包 ¥99.00、悠云·长享包 ¥199.00',
      '支持优惠码 yjx888，最终价格以结算页为准'
    ],
    billingOptions: ['年付小包', '常规月付', '按次备用包'],
    protocols: ['Clash / Mihomo', 'V2Ray / Trojan', 'sing-box'],
    clientSupport: ['Clash Verge Rev', 'Shadowrocket', 'Stash', 'v2rayN', 'Karing'],
    bestFor: '150GB～600GB 月度中等以上流量消耗及轻量双线主备组合',
    entryPriceNumeric: 22,
    minMonthlyQuotaGb: 150,
    hasPayPerUse: true,
    hasAnnualSmallPack: true,
    profilePath: '/profiles/collection.html#yunjiexian',
    notes: '基础版 150GB 起步定价 ¥22.00/月，单 GB 成本控制合理，同时保留年付小包与按次包选项。',
    packages: [
      { name: '云界年付小包', price: '¥96.00 / 年', quota: '轻量月度配额', cycle: '年付' },
      { name: '轻云 · 基础版', price: '¥22.00 / 月', quota: '150GB / 月', cycle: '月付' },
      { name: '凌云 · 进阶版', price: '¥40.00 / 月', quota: '300GB / 月', cycle: '月付' },
      { name: '御云 · 高级版', price: '¥66.00 / 月', quota: '600GB / 月', cycle: '月付' },
      { name: '闲云 · 随心包', price: '¥99.00 / 次', quota: '随心备用配额', cycle: '按次' },
      { name: '悠云 · 长享包', price: '¥199.00 / 次', quota: '长享大容量配额', cycle: '按次' }
    ]
  },
  {
    rank: 4,
    slug: 'shenxing',
    name: '神行加速',
    url: 'https://pps123.shenxingaff.com/#/?code=6tQ7zHUc',
    promoCode: 'sx0077',
    promoLabel: '8折优惠码：sx0077',
    promoBadge: '8折码 sx0077',
    tierGroup: 'core',
    positioning: '结构精简的四档直选型套餐，覆盖尝鲜月付至 520GB 尊享档',
    summaryLines: [
      '年付特惠版 ¥96.00/年（60GB/月）',
      '月付 ¥23.00/120GB、¥40.00/260GB、¥72.00/520GB',
      '支持优惠码 sx0077，档位直观无复杂规则'
    ],
    billingOptions: ['年付特惠', '常规月付'],
    protocols: ['Clash / Mihomo', 'Shadowsocks / Trojan', 'V2Ray'],
    clientSupport: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'v2rayNG', 'OpenClash'],
    bestFor: '偏好简明三档月付结构或 60GB/月年付轻度使用的个人用户',
    entryPriceNumeric: 23,
    minMonthlyQuotaGb: 120,
    hasPayPerUse: false,
    hasAnnualSmallPack: true,
    profilePath: '/profiles/collection.html#shenxing',
    notes: '套餐体系克制清晰，120GB/260GB/520GB 三档覆盖主流个人需求，可先以尝鲜包验证晚高峰 20:00—23:00 链路表现。',
    packages: [
      { name: '神行-年付特惠版', price: '¥96.00 / 年', quota: '60GB / 月', cycle: '年付' },
      { name: '神行 · 尝鲜包', price: '¥23.00 / 月', quota: '120GB / 月', cycle: '月付' },
      { name: '神行 · 基础包', price: '¥40.00 / 月', quota: '260GB / 月', cycle: '月付' },
      { name: '神行 · 尊享包', price: '¥72.00 / 月', quota: '520GB / 月', cycle: '月付' }
    ]
  },
  {
    rank: 5,
    slug: 'liulianyun',
    name: '榴莲云',
    url: 'https://123pp01.liulianyunaff.com/#/?code=MsZP3u7G',
    promoCode: 'll88',
    promoLabel: '8折优惠码：ll88',
    promoBadge: '8折码 ll88',
    tierGroup: 'core',
    positioning: '覆盖 60GB 年付小包至 750GB 大流量月付的多级梯队节点',
    summaryLines: [
      '榴莲包·年付特惠版 ¥96.00/年（60GB/月）',
      '月付 ¥24.00/140GB、¥40.00/260GB、¥60.00/420GB、¥100.00/750GB',
      '支持优惠码 ll88，大流量梯度选择充裕'
    ],
    billingOptions: ['年付特惠', '常规月付'],
    protocols: ['Clash / Mihomo', 'Shadowsocks / VLESS', 'sing-box'],
    clientSupport: ['Clash Verge Rev', 'Shadowrocket', 'Stash', 'v2rayN', 'Hiddify'],
    bestFor: '需要 420GB～750GB 高配额月付档位的重度视频或跨区协作用户',
    entryPriceNumeric: 24,
    minMonthlyQuotaGb: 140,
    hasPayPerUse: false,
    hasAnnualSmallPack: true,
    profilePath: '/profiles/collection.html#liulianyun',
    notes: '月付档位上限达到 750GB/月，在常规月付梯队中大流量单价表现较突出，建议配合轻享包先完成本地带宽测试。',
    packages: [
      { name: '榴莲包 · 年付特惠版', price: '¥96.00 / 年', quota: '60GB / 月', cycle: '年付' },
      { name: '轻享包', price: '¥24.00 / 月', quota: '140GB / 月', cycle: '月付' },
      { name: '畅享包', price: '¥40.00 / 月', quota: '260GB / 月', cycle: '月付' },
      { name: '尊享包', price: '¥60.00 / 月', quota: '420GB / 月', cycle: '月付' },
      { name: '榴莲王', price: '¥100.00 / 月', quota: '750GB / 月', cycle: '月付' }
    ]
  },
  {
    rank: 6,
    slug: 'shandianshu',
    name: '闪电鼠',
    url: 'https://ppsvip01.shandianshuaff.com/#/?code=QbLF8tjB',
    promoCode: 'sds88',
    promoLabel: '8折优惠码：sds88',
    promoBadge: '8折码 sds88',
    tierGroup: 'core',
    positioning: '轻快入门与 500GB 雷霆高配并行的高性价比月付方案',
    summaryLines: [
      '限时钜惠小包 ¥96.00/年（60GB/月）',
      '月付 ¥22.00/120GB、¥40.00/250GB、¥70.00/500GB',
      '支持优惠码 sds88，最终折扣以结算页为准'
    ],
    billingOptions: ['年付小包', '常规月付'],
    protocols: ['Clash / Mihomo', 'Trojan / Shadowsocks', 'V2Ray'],
    clientSupport: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'v2rayNG', 'FlClash'],
    bestFor: '轻中度日常网页检索、跨境办公及 120GB～500GB 阶梯月付用户',
    entryPriceNumeric: 22,
    minMonthlyQuotaGb: 120,
    hasPayPerUse: false,
    hasAnnualSmallPack: true,
    profilePath: '/profiles/collection.html#shandianshu',
    notes: '门槛亲民（¥22.00/月起），与前五名同属核心稳连梯队，适合主备交叉测速后留存表现更优的一方。',
    packages: [
      { name: '限时钜惠小包', price: '¥96.00 / 年', quota: '60GB / 月', cycle: '年付' },
      { name: '闪电鼠 · 轻快版', price: '¥22.00 / 月', quota: '120GB / 月', cycle: '月付' },
      { name: '闪电鼠 · 疾速版', price: '¥40.00 / 月', quota: '250GB / 月', cycle: '月付' },
      { name: '闪电鼠 · 雷霆版', price: '¥70.00 / 月', quota: '500GB / 月', cycle: '月付' }
    ]
  },
  // 第 7～15 名：以下 9 家已按随机顺序分配 #7 至 #15 顺位
  {
    rank: 7,
    slug: 'edgenova',
    name: '边缘节点',
    url: 'https://wep.edgenovaaff.com/#/?code=mLLL6h6F',
    promoCode: 'xk808',
    promoLabel: '优惠码：xk808',
    promoBadge: '优惠码 xk808',
    tierGroup: 'extended',
    positioning: '侧重边缘路由调度与多地域节点覆盖的备选接入方案',
    summaryLines: [
      '多梯度月付/年付可选，具体档位与结算价以服务商页面为准',
      '支持优惠码 xk808，建议先以短周期核验本地运营商适配度'
    ],
    billingOptions: ['多梯度周期可选'],
    protocols: ['Clash / Mihomo', '主流通用订阅'],
    clientSupport: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'sing-box'],
    bestFor: '多节点备选池补充与不同边缘入口链路对比测试',
    entryPriceNumeric: null,
    minMonthlyQuotaGb: null,
    hasPayPerUse: false,
    hasAnnualSmallPack: false,
    profilePath: '/profiles/collection.html#edgenova',
    notes: '多梯度月付/年付可选，具体档位与实时结算价格请以服务商注册页展示为准，建议先选短周期方案观察晚高峰 20:00—23:00 稳定性。',
    packages: []
  },
  {
    rank: 8,
    slug: 'jlyvip',
    name: '极连云',
    url: 'https://haozevpn.jlyvipaff.com/#/?code=jwCMOvQO',
    promoCode: 'JLY888',
    promoLabel: '优惠码：JLY888',
    promoBadge: '优惠码 JLY888',
    tierGroup: 'extended',
    positioning: '支持常见订阅客户端的多地区接入备选节点',
    summaryLines: [
      '多梯度月付/年付可选，具体档位与结算价以服务商页面为准',
      '支持优惠码 JLY888，适用范围及折后价以结算页为准'
    ],
    billingOptions: ['多梯度周期可选'],
    protocols: ['Clash / Mihomo', '主流通用订阅'],
    clientSupport: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'v2rayNG'],
    bestFor: '跨区域线路扩展与常规客户端快速订阅导入体验',
    entryPriceNumeric: null,
    minMonthlyQuotaGb: null,
    hasPayPerUse: false,
    hasAnnualSmallPack: false,
    profilePath: '/profiles/collection.html#jlyvip',
    notes: '多梯度月付/年付可选，具体档位与结算价以服务商页面为准；支持优惠码 JLY888，建议下单前在结算页确认优惠明细。',
    packages: []
  },
  {
    rank: 9,
    slug: 'yuntu',
    name: '云图机场',
    url: 'https://super.ytjcok.org/#/register?code=poKwFVtv',
    promoCode: null,
    promoLabel: '直达注册',
    promoBadge: null,
    tierGroup: 'extended',
    positioning: '备选接入队列中的多区通用节点服务，直达官网注册选购',
    summaryLines: [
      '多梯度月付/年付可选，具体档位与结算价以服务商页面为准',
      '暂未公开独立优惠码，可通过直达注册入口查看当期方案'
    ],
    billingOptions: ['多梯度周期可选'],
    protocols: ['Clash / Mihomo', '主流通用订阅'],
    clientSupport: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'Stash'],
    bestFor: '扩展备选节点库及多运营商链路冗余测试',
    entryPriceNumeric: null,
    minMonthlyQuotaGb: null,
    hasPayPerUse: false,
    hasAnnualSmallPack: false,
    profilePath: '/profiles/collection.html#yuntu',
    notes: '多梯度月付/年付可选，具体档位与结算价以服务商页面为准，注册后可对比个人常用地区节点连通率。',
    packages: []
  },
  {
    rank: 10,
    slug: 'sujie',
    name: '速界',
    url: 'https://pygllc.speedworldaff.cc/#/?code=kcoensXG',
    promoCode: 'sujie888',
    promoLabel: '优惠码：sujie888',
    promoBadge: '优惠码 sujie888',
    tierGroup: 'extended',
    positioning: '面向日常浏览与跨境工具连接的轻中度多梯度备选方案',
    summaryLines: [
      '多梯度月付/年付可选，具体档位与结算价以服务商页面为准',
      '支持优惠码 sujie888，建议先月付体验晚高峰链路质量'
    ],
    billingOptions: ['多梯度周期可选'],
    protocols: ['Clash / Mihomo', '主流通用订阅'],
    clientSupport: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'FlClash'],
    bestFor: '日常资讯检索及配合主流客户端的备选线路储备',
    entryPriceNumeric: null,
    minMonthlyQuotaGb: null,
    hasPayPerUse: false,
    hasAnnualSmallPack: false,
    profilePath: '/profiles/collection.html#sujie',
    notes: '多梯度月付/年付可选，具体档位与结算价以服务商页面为准；结账时可输入 sujie888 核验折扣规则。',
    packages: []
  },
  {
    rank: 11,
    slug: 'guangnianti',
    name: '光年梯',
    url: 'https://gnt001.gntvipaff.cc/#/?code=PQhPFDhO',
    promoCode: 'GNT80',
    promoLabel: '优惠码：GNT80',
    promoBadge: '优惠码 GNT80',
    tierGroup: 'extended',
    positioning: '提供标准多梯度套餐与专属折扣码的备选加速通道',
    summaryLines: [
      '多梯度月付/年付可选，具体档位与结算价以服务商页面为准',
      '支持优惠码 GNT80，建议先选择基础周期验证可用性'
    ],
    billingOptions: ['多梯度周期可选'],
    protocols: ['Clash / Mihomo', '主流通用订阅'],
    clientSupport: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'Karing'],
    bestFor: '补充备用通道或特定时段分流策略测试',
    entryPriceNumeric: null,
    minMonthlyQuotaGb: null,
    hasPayPerUse: false,
    hasAnnualSmallPack: false,
    profilePath: '/profiles/collection.html#guangnianti',
    notes: '多梯度月付/年付可选，具体档位与结算价以服务商页面为准，可用 GNT80 在结算页查看适用折扣。',
    packages: []
  },
  {
    rank: 12,
    slug: 'kexinyun',
    name: '可信云',
    url: 'https://everett7623.kosingaff.com/#/?code=sFKkfEYs',
    promoCode: 'kxy80',
    promoLabel: '优惠码：kxy80',
    promoBadge: '优惠码 kxy80',
    tierGroup: 'extended',
    positioning: '适配常见代理协议与多终端订阅的常规备选品牌',
    summaryLines: [
      '多梯度月付/年付可选，具体档位与结算价以服务商页面为准',
      '支持优惠码 kxy80，实际套餐配额以官方商店页展示为准'
    ],
    billingOptions: ['多梯度周期可选'],
    protocols: ['Clash / Mihomo', '主流通用订阅'],
    clientSupport: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'v2rayNG'],
    bestFor: '轻量级日常跨境连接及备用订阅清单扩充',
    entryPriceNumeric: null,
    minMonthlyQuotaGb: null,
    hasPayPerUse: false,
    hasAnnualSmallPack: false,
    profilePath: '/profiles/collection.html#kexinyun',
    notes: '多梯度月付/年付可选，具体档位与结算价以服务商页面为准；下单前请确认协议类型与自身客户端匹配。',
    packages: []
  },
  {
    rank: 13,
    slug: 'shunyun',
    name: '瞬云',
    url: 'https://ddd.jichang.best/#/register?code=nldUZaYc',
    promoCode: null,
    promoLabel: '直达注册',
    promoBadge: null,
    tierGroup: 'extended',
    positioning: '简洁注册流程的通用备选机场，实时档位以官网为准',
    summaryLines: [
      '多梯度月付/年付可选，具体档位与结算价以服务商页面为准',
      '无公开独立优惠码，请通过直达注册页查看最新活动档位'
    ],
    billingOptions: ['多梯度周期可选'],
    protocols: ['Clash / Mihomo', '主流通用订阅'],
    clientSupport: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'sing-box'],
    bestFor: '短周期尝鲜体验与多线切换备用',
    entryPriceNumeric: null,
    minMonthlyQuotaGb: null,
    hasPayPerUse: false,
    hasAnnualSmallPack: false,
    profilePath: '/profiles/collection.html#shunyun',
    notes: '多梯度月付/年付可选，具体档位与结算价以服务商页面为准，建议从最低周期切入检验晚高峰体验。',
    packages: []
  },
  {
    rank: 14,
    slug: 'kuaili',
    name: '快狸快狸',
    url: 'https://fanxiaobin.kuailiaff.com/#/?code=e0cAmK7F',
    promoCode: 'kl888',
    promoLabel: '优惠码：kl888',
    promoBadge: '优惠码 kl888',
    tierGroup: 'extended',
    positioning: '支持主流订阅客户端导入与专属折扣码的备选机场',
    summaryLines: [
      '多梯度月付/年付可选，具体档位与结算价以服务商页面为准',
      '支持优惠码 kl888，具体可用节点与限速规则以官网为准'
    ],
    billingOptions: ['多梯度周期可选'],
    protocols: ['Clash / Mihomo', '主流通用订阅'],
    clientSupport: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'Stash'],
    bestFor: '轻度多平台访问及优惠码试用场景',
    entryPriceNumeric: null,
    minMonthlyQuotaGb: null,
    hasPayPerUse: false,
    hasAnnualSmallPack: false,
    profilePath: '/profiles/collection.html#kuaili',
    notes: '多梯度月付/年付可选，具体档位与结算价以服务商页面为准，结账前可输入 kl888 核验是否生效。',
    packages: []
  },
  {
    rank: 15,
    slug: 'kunpeng',
    name: '鲲鹏加速',
    url: 'https://kunpengjiasu.com/#/register?code=WPugVZUe',
    promoCode: null,
    promoLabel: '直达注册',
    promoBadge: null,
    tierGroup: 'extended',
    positioning: '直达官网注册选购的多梯度扩展备选线路',
    summaryLines: [
      '多梯度月付/年付可选，具体档位与结算价以服务商页面为准',
      '无额外优惠码，可通过直达注册入口查看在售套餐详情'
    ],
    billingOptions: ['多梯度周期可选'],
    protocols: ['Clash / Mihomo', '主流通用订阅'],
    clientSupport: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'v2rayNG'],
    bestFor: '作为节点库中的补充线路供多运营商比对选用',
    entryPriceNumeric: null,
    minMonthlyQuotaGb: null,
    hasPayPerUse: false,
    hasAnnualSmallPack: false,
    profilePath: '/profiles/collection.html#kunpeng',
    notes: '多梯度月付/年付可选，具体档位与结算价以服务商页面为准，推荐按月付起步进行实测评估。',
    packages: []
  }
];

export const PROVIDERS: ProviderProfile[] = RAW_PROVIDERS.map((item) => ({
  ...item,
  goPath: `/go/${item.slug}`
}));

export const PRIMARY_PROVIDER = PROVIDERS[0];
