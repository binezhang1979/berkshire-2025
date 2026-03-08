// 伯克希尔·哈撒韦 2026年报（FY2025）核心数据
// 数据来源：Berkshire Hathaway 2025 Annual Report (10-K, FY ended Dec 31, 2025)
// Greg Abel 首封致股东信，日期：2026年2月28日

export const keyMetrics = [
  { label: '营业利润',    value: '$44.5B', change: '-6%',  up: false, sub: '较2024年$47.4B' },
  { label: '净利润',      value: '$67.0B', change: '-25%', up: false, sub: '含投资损益及减值' },
  { label: '现金及国债',  value: '$373.3B',change: '+11%', up: true,  sub: '历史新高' },
  { label: '保险浮存金',  value: '$176B',  change: '+3%',  up: true,  sub: '10年翻番（2015年$88B）' },
  { label: '股票投资组合',value: '$297.8B',change: '+10%', up: true,  sub: '苹果仍居第一，美国运通升至第二' },
  { label: '账面价值/A股',value: '$499K',  change: '+10%', up: true,  sub: '每股账面价值' },
]

export const operatingEarnings = [
  { year: '2016', value: 17.6 },
  { year: '2017', value: 14.5 },
  { year: '2018', value: 24.8 },
  { year: '2019', value: 23.9 },
  { year: '2020', value: 21.9 },
  { year: '2021', value: 27.5 },
  { year: '2022', value: 28.7 },
  { year: '2023', value: 37.4 },
  { year: '2024', value: 47.4 },
  { year: '2025', value: 44.5 },
]

export const cashVsEquity = [
  { year: '2020', cash: 138, equity: 270 },
  { year: '2021', cash: 144, equity: 330 },
  { year: '2022', cash: 129, equity: 299 },
  { year: '2023', cash: 169, equity: 320 },
  { year: '2024', cash: 334, equity: 272 },
  { year: '2025', cash: 373.3, equity: 298 },
]

export const topHoldings = [
  { name: 'American Express', ticker: 'AXP',  value: 56.1,  pct: 18.8 },
  { name: 'Apple',            ticker: 'AAPL', value: 62.0,  pct: 20.8 },
  { name: 'Coca-Cola',        ticker: 'KO',   value: 28.0,  pct: 9.4  },
  { name: '日本五大商社',      ticker: 'Japan',value: 35.4,  pct: 11.9 },
  { name: 'Bank of America',  ticker: 'BAC',  value: 28.5,  pct: 9.6,  source: '13F' },
  { name: 'Chevron',          ticker: 'CVX',  value: 19.8,  pct: 6.6,  source: '13F' },
  { name: "Moody's",          ticker: 'MCO',  value: 12.6,  pct: 4.2  },
  { name: 'OXY (优先+权证)',   ticker: 'OXY',  value: 10.0,  pct: 3.4  },
  { name: '其他',              ticker: '',     value: 45.4,  pct: 15.2 },
]

export const subsidiaryEarnings = [
  { segment: '保险承保',   subsegment: 'GEICO等',           value: 7.3  },
  { segment: '保险投资',   subsegment: '利息/股息收入',      value: 12.5 },
  { segment: '铁路运输',   subsegment: 'BNSF',             value: 5.5  },
  { segment: '能源',       subsegment: 'BHE',              value: 4.0  },
  { segment: '制造业',     subsegment: '工业/建材/消费品',   value: 12.6 },
  { segment: '服务零售',   subsegment: '零售/餐饮/航空',     value: 1.0  },
  { segment: '总部/其他',  subsegment: '利息/税收/其他',     value: 1.6  },
]

export const assetAllocation = [
  { name: '现金及国债',     value: 373.3, color: '#c9973a' },
  { name: '股票组合',       value: 298, color: '#1a3a5c' },
  { name: '不动产厂房设备', value: 217, color: '#2e8b57' },
  { name: '商誉及无形资产', value: 117, color: '#2563eb' },
  { name: '固定收益',       value: 18,  color: '#8a97a8' },
  { name: '其他资产',       value: 199, color: '#64748b' },
]

export const shareholderLetterHighlights = [
  {
    quoteEn: 'Your capital is commingled with ours, but it does not belong to us. Our role is stewardship. That stewardship has shaped a culture and reinforced a set of values that are not the result of our success, but the reason for it.',
    quote: '你们的资本与我们的资本融为一体，但它并不属于我们。我们的角色是受托人。这种受托精神塑造了伯克希尔的文化，强化了一套价值观——这套价值观不是我们成功的结果，而是我们成功的原因。',
    theme: '管理文化',
    page: 1,
  },
  {
    quoteEn: 'We think in decades, act with discipline, and uphold our commitments. Stewardship is embedded in how we operate, reinforcing that our culture is a system for generating long-term performance, not just a set of beliefs.',
    quote: '我们以十年为维度思考，以纪律约束行动，并信守承诺。受托精神深植于我们的运营方式之中——我们的文化是一套创造长期业绩的系统，而不仅仅是一组信条。',
    theme: '长期主义',
    page: 3,
  },
  {
    quoteEn: 'At year-end, our insurance float – the capital we hold to pay future losses and, in the meantime, invest for Berkshire\'s benefit – stood at $176 billion. That amount increased from $171 billion at the end of 2024 and from $88 billion at the end of 2015.',
    quote: '年末，我们的保险浮存金达到1760亿美元。这一数字较2024年底的1710亿美元有所增加，也远高于2015年底的880亿美元——十年间翻了一番。',
    theme: '保险护城河',
    page: 11,
  },
  {
    quoteEn: 'At Berkshire\'s scale, the math of compounding works against us – a reality long understood and best acknowledged plainly. Our opportunity is improvement in per-share value over the long term, even when progress comes in smaller increments, with a constant focus on managing downside risk for our owners.',
    quote: '在伯克希尔的规模下，复利的数学规律对我们不利——这是一个早已明了、也最好坦诚承认的现实。我们的机会在于长期持续提升每股内在价值，即便进步以更小的幅度呈现，同时始终专注于为股东管控下行风险。',
    theme: '复利哲学',
    page: 17,
  },
  {
    quoteEn: 'Our capital discipline guides us, whether we seek to purchase an entire business, a portion of equity in a publicly traded company, or our own shares. We maintain this approach regardless of the size of our cash and U.S. Treasury holdings. We will assess value carefully, act patiently, and hold for the long term – preferably forever.',
    quote: '无论是收购整家企业、购入上市公司部分股权，还是回购自身股票，我们的资本纪律始终如一。不论现金和美国国债规模多大，我们的做法都不会改变。我们将审慎评估价值，耐心行动，长期持有——最好是永远持有。',
    theme: '资本配置',
    page: 7,
  },
  {
    quoteEn: 'Berkshire\'s approach with its 51 non-insurance operating businesses is markedly different from most conglomerates. There are no layers of management and no allocated goals or targets set by Berkshire. Each business is accountable to its CEO, who is expected to pursue operational excellence relentlessly and close performance gaps.',
    quote: '伯克希尔对旗下51家非保险运营业务的管理方式，与大多数综合集团截然不同。伯克希尔没有设置管理层级，也不向各业务分配目标或指标。每家企业向其CEO负责，CEO被期望毫不懈怠地追求卓越运营，并弥合绩效差距。',
    theme: '运营业务',
    page: 11,
  },
  {
    quoteEn: 'Our owners\' time horizon extends beyond the tenure of any individual CEO. I will not be your CEO for the next 60 years as simple arithmetic makes that – shall we say – an ambitious plan. However, 20 years from now, when I will have just a fraction of the tenure that Warren had, my intention is that you – or your descendants – will be proud that your company is even stronger.',
    quote: '我们股东的时间视野，超越了任何一位CEO的任期。简单的算术告诉我，我不会在未来60年里一直担任你们的CEO——姑且称之为一个"雄心勃勃的计划"。然而，20年后，当我的任期只是沃伦的零头时，我的愿望是你们——或你们的后代——会为这家公司变得更加强大而感到自豪。',
    theme: '继承传承',
    page: 2,
  },
  {
    quoteEn: 'We identify risks and strive to manage the level of risk across our organization. Our approach is decentralized, suited to each operating business\'s scale and complexity. We focus on risks that could threaten Berkshire\'s reputation, financial strength, or ability to realize opportunities for the long term.',
    quote: '我们识别风险，并努力管理整个组织的风险水平。我们的方式是去中心化的，适配每家运营业务的规模与复杂程度。我们重点关注可能威胁伯克希尔声誉、财务实力或长期把握机遇能力的风险。',
    theme: '风险管控',
    page: 7,
  },
]

export const letterThemes = [
  {
    icon: 'shield',
    title: '受托精神与文化传承',
    summary: 'Abel 开篇即重申：伯克希尔的管理层是股东资本的受托人，而非所有者。这套受托文化不是成功的结果，而是成功的原因。',
    detail: '巴菲特退出日常管理后，Abel 着重强调文化连续性。他指出伯克希尔的价值观已深植于组织架构之中，不依赖于任何个人。',
    page: '1–4',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200',
    textColor: 'text-amber-700',
  },
  {
    icon: 'trending-up',
    title: '长期主义投资哲学',
    summary: '以十年为维度思考，以纪律约束行动。Abel 重申伯克希尔不追逐短期业绩，始终将长期每股内在价值增长置于首位。',
    detail: '信中多次提及"下行风险控制"的重要性，强调在复利数学对大体量资金不利的背景下，保持纪律性比追求高回报更关键。',
    page: '3–6',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    textColor: 'text-blue-700',
  },
  {
    icon: 'umbrella',
    title: '保险护城河',
    summary: '浮存金从 2015 年的 $88B 增至 2025 年的 $176B，十年翻番。GEICO 承保利润恢复强劲，再保险业务持续创造价值。',
    detail: 'Abel 将保险业务描述为伯克希尔最重要的竞争优势之一。低成本浮存金为股票和收购提供了近乎免费的资金来源。',
    page: '9–13',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
    textColor: 'text-green-700',
  },
  {
    icon: 'database',
    title: '资本配置与现金储备',
    summary: '年末现金及国债达 $373.3B 历史新高。Abel 解释：宁愿持有现金等待真正优质的机会，也不愿在高估值市场中仓促出手。',
    detail: '信中强调，大量现金储备在市场动荡时将是最宝贵的资产。伯克希尔永远不会为了账面好看而强行部署资本。',
    page: '14–17',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200',
    textColor: 'text-amber-700',
  },
  {
    icon: 'bar-chart',
    title: '复利的数学挑战',
    summary: '在伯克希尔的规模下，复利规律对其不利。Abel 坦诚承认，资产体量越大，寻找有意义回报的机会就越难。',
    detail: '这是难得的管理层坦诚：$1.22 万亿的总资产规模意味着一笔 $1B 的投资对整体影响微乎其微，真正能移动指针的交易极为稀少。',
    page: '17–19',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    textColor: 'text-blue-700',
  },
  {
    icon: 'users',
    title: '管理层传承与未来',
    summary: 'Abel 首年执掌，CFO Marc Hamburg 将于 2026 年交棒。信中着重强调伯克希尔的去中心化管理结构将保持不变。',
    detail: '继任计划是机构投资者关注的核心议题。Abel 通过这封信向市场传递信号：管理风格与核心原则将高度延续，不会因人事变动而偏移。',
    page: '20–22',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
    textColor: 'text-green-700',
  },
]

export const letterStats = [
  { label: '信件日期', value: '2026年2月28日' },
  { label: '作者', value: 'Gregory E. Abel' },
  { label: '身份', value: 'CEO（首封致股东信）' },
  { label: '信件长度', value: '约22页' },
  { label: '提及"受托"', value: '9次' },
  { label: '提及"文化"', value: '12次' },
]

export const riskFactors = [
  { category: '关税与贸易', level: 'high',   desc: '国际贸易政策与关税紧张局势，对供应链成本、客户需求及制造业子公司影响难以预测', page: 'K-34' },
  { category: '气候变化',   level: 'high',   desc: 'BHE能源转型投资巨大；2025年初洛杉矶山火造成重大损失，极端天气风险持续上升',   page: 'K-10' },
  { category: '监管合规',   level: 'medium', desc: '保险、能源、铁路等多行业受到严格监管，BHE所在州正在审查公用事业监管框架',     page: 'K-27' },
  { category: '集中持仓',   level: 'medium', desc: 'AXP+苹果合计占股票组合逾39%；KHC与OXY在2025年录得巨额减值损失$82.6亿',    page: 'K-80' },
  { category: '继承风险',   level: 'medium', desc: 'Greg Abel首年执掌，CFO Marc Hamburg将于2026年移交职责，管理层换届期存在不确定性', page: 'K-32' },
  { category: '利率风险',   level: 'low',    desc: '$373.3B现金及国债受益于高利率；若降息则再投资收益率下滑，但整体流动性充裕',     page: 'K-62' },
]

// ─── 财务数据（来源：10-K K-34/K-66~K-70，单位：百万美元）─────────────────────

// 利润表关键科目（三年对比）
export const incomeStatementData = {
  years: ['2025', '2024', '2023'],
  rows: [
    // 收入
    { label: '保险保费收入',         values: [88902,  88257,  83403],  group: 'revenue' },
    { label: '销售与服务收入',        values: [199524, 202334, 207148], group: 'revenue' },
    { label: '租赁收入',             values: [10034,  9227,   8416],   group: 'revenue' },
    { label: '利息股息及投资收入',    values: [23261,  21825,  15764],  group: 'revenue' },
    { label: '铁路运输收入',         values: [23330,  23355,  23791],  group: 'revenue' },
    { label: '公用事业与能源收入',    values: [21856,  21518,  21232],  group: 'revenue' },
    { label: '其他服务及收入',        values: [4537,   4917,   4728],   group: 'revenue' },
    { label: '总营业收入',           values: [371444, 371433, 364482], bold: true, group: 'total'   },
    { label: '投资损益',              values: [39078,  52799,  74855],  group: 'gain'    },
    // 成本与费用 — 保险及其他
    { label: '成本与费用-保险及其他',                  values: [278253, 274799, 278933], bold: true  },
    { label: '保险赔款及理赔费用',                    values: [57307,  56186,  57187],  indent: true },
    { label: '寿险、年金及健康险给付',                values: [4379,   3858,   4029],   indent: true },
    { label: '保险承保费用',                         values: [17756,  16808,  15270],  indent: true },
    { label: '销售与服务成本',                       values: [160062, 163642, 169281], indent: true },
    { label: '租赁成本',                            values: [7685,   7069,   6037],   indent: true },
    { label: '销售、一般及行政费用',                  values: [29735,  25642,  25458],  indent: true },
    { label: '利息费用（保险及其他）',                values: [1329,   1594,   1671],   indent: true },
    // 成本与费用 — 铁路、公用事业与能源
    { label: '成本与费用-铁路、公用事业与能源',         values: [40220,  40898,  42211],  bold: true  },
    { label: '货运铁路运输费用',                     values: [15366,  15965,  16464],  indent: true },
    { label: '公用事业与能源销售成本及其他费用',       values: [16959,  16984,  18399],  indent: true },
    { label: '其他费用',                            values: [4155,   4343,   4016],   indent: true },
    { label: '利息费用（铁路、公用事业与能源）',       values: [3740,   3606,   3332],   indent: true },
    // 合计与利润
    { label: '总成本与费用',                        values: [318473, 315697, 321144],  bold: true  },
    { label: '息税前利润（含股权法）',               values: [92049,  108535, 118193], group: 'subtotal'},
    { label: '股权法投资收益',                      values: [-9590,  1841,   1973]                },
    { label: '税前利润',                           values: [82459,  110376, 120166], bold: true, group: 'subtotal'},
    { label: '所得税',                             values: [15199,  20815,  23019]               },
    { label: '净利润',                             values: [67260,  89561,  97147],  bold: true, group: 'subtotal'},
    { label: '非控股权益利润',                      values: [292,    566,    924]                 },
    { label: '归属伯克希尔股东净利润',               values: [66968,  88995,  96223],  bold: true, group: 'highlight'},
    { label: 'A股每股收益（$）',                    values: [46563,  61900,  66412],  group: 'eps' },
  ],
}

// 资产负债表（严格按PDF明细）
export const balanceSheetData = {
  years: ['2025', '2024'],
  totalAssets: [1222176, 1153881],
  assets: [
    { label: '保险及其他',                     values: [976000,  917772],  bold: true   },
    { label: '现金及等价物',                   values: [47719,   44333],   indent: true },
    { label: '短期美国国债投资',               values: [321434,  286472],  indent: true },
    { label: '固定收益证券投资',               values: [17816,   15364],   indent: true },
    { label: '股票证券投资',                   values: [297778,  271588],  indent: true },
    { label: '权益法投资',                     values: [19978,   31134],   indent: true },
    { label: '贷款及融资应收款',               values: [29836,   27798],   indent: true },
    { label: '其他应收款',                     values: [44331,   43887],   indent: true },
    { label: '存货',                           values: [24424,   24008],   indent: true },
    { label: '不动产厂房设备',                 values: [31885,   30071],   indent: true },
    { label: '融资租赁设备',                   values: [18535,   17828],   indent: true },
    { label: '商誉',                           values: [55945,   56860],   indent: true },
    { label: '其他无形资产',                   values: [33802,   34638],   indent: true },
    { label: '递延费用-追溯再保险',           values: [8104,    8797],    indent: true },
    { label: '其他',                           values: [24413,   24994],   indent: true },
    { label: '铁路、公用事业与能源',           values: [246176,  236109],  bold: true   },
    { label: '现金及等价物',                   values: [4158,    3396],    indent: true },
    { label: '应收款',                         values: [4387,    4503],    indent: true },
    { label: '不动产厂房设备',                 values: [184740,  175030],  indent: true },
    { label: '商誉',                           values: [27129,   27020],   indent: true },
    { label: '监管资产',                       values: [4821,    5349],    indent: true },
    { label: '其他',                           values: [20941,   20811],   indent: true },
    { label: '总资产',                         values: [1222176, 1153881], bold: true, isTotal: true },
  ],
  liabilities: [
    { label: '保险及其他',                     values: [305937,  311220],  bold: true   },
    { label: '未决赔款及理赔费用',             values: [120713,  115151],  indent: true },
    { label: '未决赔款及理赔费用-追溯再保险', values: [31048,   32443],   indent: true },
    { label: '未到期保险费',                   values: [31339,   30808],   indent: true },
    { label: '寿险、年金及健康险给付',         values: [17890,   17616],   indent: true },
    { label: '其他保险保单持有人负债',         values: [10312,   10703],   indent: true },
    { label: '应付账款及应计费用',             values: [38019,   37489],   indent: true },
    { label: '应付购买美国国债款',             values: [167,     12769],   indent: true },
    { label: '飞机回购负债及未到期租赁收入',   values: [10686,   9356],    indent: true },
    { label: '应付票据及借款',                 values: [45763,   44885],   indent: true },
    { label: '铁路、公用事业与能源',           values: [109581,  105136],  bold: true   },
    { label: '应付账款及应计费用',             values: [19250,   18226],   indent: true },
    { label: '监管负债',                       values: [7013,    7033],    indent: true },
    { label: '应付票据及借款',                 values: [83318,   79877],   indent: true },
    { label: '所得税（主要为递延）',           values: [86955,   85870],   bold: true   },
    { label: '总负债',                         values: [502473,  502226],  bold: true, isTotal: true },
  ],
  equity: [
    { label: '普通股（面值）',                 values: [8,       8]                     },
    { label: '超过面值的资本',                 values: [35612,   35665]                 },
    { label: '其他综合损益累计',               values: [-2448,   -3584]                 },
    { label: '留存收益',                       values: [763186,  696218]                },
    { label: '库存股（成本法）',               values: [-78939,  -78939]                },
    { label: '伯克希尔股东权益',               values: [717419,  649368],  bold: true, isTotal: true },
    { label: '非控股权益',                     values: [2284,    2287]                  },
    { label: '总股东权益',                     values: [719703,  651655],  bold: true, isTotal: true },
  ],
}

// 现金流量表（三年对比，来源：10-K K-70~K-71，单位：百万美元）
export const cashFlowData = {
  years: ['2025', '2024', '2023'],
  operating: [
    { label: '净利润',                                values: [67260,   89561,   97147]               },
    { label: '调整项目：',                            values: [null,    null,    null],   header: true },
    { label: '投资（收益）损失',                      values: [-39078,  -52799,  -74855], indent: true },
    { label: '折旧与摊销',                            values: [13476,   12855,   12486],  indent: true },
    { label: '投资折价增值（主要为美国国债）',        values: [-11964,  -11349,  -5510],  indent: true },
    { label: '权益法投资减值损失',                    values: [10681,   0,       0],      indent: true },
    { label: '其他',                                  values: [3239,    -892,    -513],   indent: true },
    { label: '经营资产与负债变动：',                  values: [null,    null,    null],   header: true },
    { label: '未决赔款及理赔费用',                    values: [3088,    2173,    2628],   indent: true },
    { label: '递延费用—追溯再保险',                   values: [693,     698,     375],    indent: true },
    { label: '未到期保险费',                          values: [432,     376,     1854],   indent: true },
    { label: '应收款及贷款',                          values: [-2426,   626,     -1949],  indent: true },
    { label: '其他资产',                              values: [-861,    -206,    98],     indent: true },
    { label: '其他负债',                              values: [429,     -2288,   2570],   indent: true },
    { label: '所得税',                                values: [1000,    -8163,   14865],  indent: true },
    { label: '经营活动现金流净额',                    values: [45969,   30592,   49196],  bold: true   },
  ],
  investing: [
    { label: '购入股票证券',                          values: [-16923,  -9237,   -16462]  },
    { label: '出售股票证券',                          values: [30686,   143359,  40631]   },
    { label: '购入美国国债及固定收益证券',            values: [-586129, -526842, -235007] },
    { label: '出售美国国债及固定收益证券',            values: [44769,   48462,   52302]   },
    { label: '赎回到期美国国债及固定收益证券',        values: [503954,  353538,  153201]  },
    { label: '企业收购（扣除现金）',                  values: [-1074,   -396,    -8604]   },
    { label: '购入不动产厂房设备及租赁设备',          values: [-20927,  -18976,  -19409]  },
    { label: '其他',                                  values: [1157,    -195,    685]     },
    { label: '投资活动现金流净额',                    values: [-44487,  -10287,  -32663], bold: true   },
  ],
  financing: [
    { label: '保险及其他业务借款收入',                values: [3071,    5528,    2133]    },
    { label: '保险及其他业务偿还借款',                values: [-3050,   -7796,   -6027]   },
    { label: '铁路、公用事业与能源借款收入',          values: [6101,    7658,    5684]    },
    { label: '铁路、公用事业与能源偿还借款',          values: [-3974,   -4151,   -5284]   },
    { label: '短期借款净变动',                        values: [878,     -3059,   2407]    },
    { label: '回购库存股',                            values: [0,       -2918,   -9171]   },
    { label: '其他（主要为非控股权益交易）',          values: [-793,    -5622,   -4147]   },
    { label: '筹资活动现金流净额',                    values: [2233,    -10360,  -14405], bold: true   },
  ],
  supplement: [
    { label: '汇率变动影响',                          values: [478,     -212,    116]     },
    { label: '现金及等价物（含受限）净增加额',        values: [4193,    9733,    2244],   bold: true   },
    { label: '期初现金及等价物（含受限）',            values: [48376,   38643,   36399]   },
    { label: '期末现金及等价物（含受限）',            values: [52569,   48376,   38643],  bold: true   },
  ],
  cashBreakdown: [
    { label: '保险及其他',                            values: [47719,   44333,   34268]   },
    { label: '铁路、公用事业与能源',                  values: [4158,    3396,    3754]    },
    { label: '受限现金（计入其他资产）',              values: [692,     647,     621]     },
    { label: '合计',                                  values: [52569,   48376,   38643],  bold: true   },
  ],
}

// 子公司分部经营数据（税前利润，单位：百万美元；标注*者为税后）
// 子公司税后净利润趋势数据
// 保险承保：税前利润 × (1 - 有效税率)，税率来自K-35：2025=23.3%, 2024=20.9%, 2023=21.5%
// 制造/服务/零售：税前利润 × (1 - 有效税率)，税率由K-34反推：2025=21.9%, 2024=22.4%, 2023=24.0%
// BNSF、BHE、保险投资收益：直接使用各表税后净利润
export const segmentEarningsData = {
  years: ['2025', '2024', '2023'],
  groups: [
    {
      group: '保险业务',
      note: '均为税后净利润',
      items: [
        { name: 'GEICO（车险承保）',         values: [5234,  6178,  2853]  },
        { name: 'BH Primary（商业险承保）',   values: [602,   676,   1079]  },
        { name: 'BHRG（再保险承保）',         values: [1420,  2165,  1495]  },
        { name: '保险投资收益',               values: [12513, 13670, 9567]  },
      ],
    },
    {
      group: '铁路与能源',
      note: '均为税后净利润',
      items: [
        { name: 'BNSF（伯灵顿北圣菲铁路）',  values: [5476,  5031,  5087]  },
        { name: 'BHE（伯克希尔哈撒韦能源）', values: [3979,  3730,  2331]  },
      ],
    },
    {
      group: '制造业',
      note: '均为税后净利润',
      items: [
        { name: '工业产品（PCC/Lubrizol/IMC/Marmon）', values: [5317, 4669, 4321] },
        { name: '建筑产品（Clayton/Shaw/JM/MiTek）',   values: [3101, 3208, 3182] },
        { name: '消费品（Forest River/Duracell等）',    values: [1399, 1353, 1195] },
      ],
    },
    {
      group: '服务与零售',
      note: '均为税后净利润',
      items: [
        { name: '服务业（NetJets/FlightSafety/TTI等）', values: [2110, 1789, 2276] },
        { name: 'McLane（批发分销）',                   values: [528,  492,  346]  },
        { name: '零售业（BHA/NFM/See\'s等）',           values: [1044, 1083, 1312] },
        { name: 'Pilot（旅行中心）',                    values: [148,  476,  736]  },
      ],
    },
    {
      group: '其他',
      note: '均为税后净利润',
      items: [
        { name: '其他',                                values: [1613, 2914, 1575] },
      ],
    },
  ],
}

// ─── 子公司详细经营表格（来源：10-K MD&A，单位：百万美元）───

// 1. K-34 总览表：归属伯克希尔股东净利润分项（税后）
export const earningsOverview = {
  years: ['2025', '2024', '2023'],
  rows: [
    { label: '保险—承保',                           values: [7258,   9020,   5428]   },
    { label: '保险—投资收益',                       values: [12513,  13670,  9567]   },
    { label: 'BNSF',                                values: [5476,   5031,   5087]   },
    { label: 'BHE（伯克希尔哈撒韦能源）',          values: [3979,   3730,   2331]   },
    { label: '制造、服务与零售',                    values: [13647,  13072,  13362]  },
    { label: '投资损益',                            values: [30737,  41558,  58873]  },
    { label: 'KHC及OXY投资减值',                   values: [-8255,  0,      0]      },
    { label: '其他',                                values: [1613,   2914,   1575]   },
    { label: '归属伯克希尔股东净利润',              values: [66968,  88995,  96223], bold: true },
  ],
}

// 2. K-35 保险承保汇总（税前）
export const insuranceUnderwritingSummary = {
  years: ['2025', '2024', '2023'],
  rows: [
    { label: 'GEICO',                              values: [6824,   7813,   3635]   },
    { label: 'BH Primary',                         values: [785,    855,    1374]   },
    { label: 'BHRG',                               values: [1851,   2737,   1904]   },
    { label: '税前承保利润',                        values: [9460,   11405,  6913],  bold: true },
    { label: '所得税',                              values: [2202,   2385,   1485]   },
    { label: '税后承保利润',                        values: [7258,   9020,   5428],  bold: true },
    { label: '有效税率',                            values: [23.3,   20.9,   21.5],  pct: true },
  ],
}

// 3. K-36 GEICO 承保明细
export const geicoDetail = {
  years: ['2025', '2024', '2023'],
  rows: [
    { label: '保费收入（Written）',                 values: [45193,  42916,  39837]  },
    { label: '已赚保费（Earned）',                  values: [44481,  42252,  39264], bold: true },
    { label: '赔款及理赔费用',                      values: [32144,  30331,  31814], indent: true },
    { label: '承保费用',                            values: [5513,   4108,   3815],  indent: true },
    { label: '赔款及费用合计',                      values: [37657,  34439,  35629]  },
    { label: '税前承保利润',                        values: [6824,   7813,   3635],  bold: true },
  ],
  ratios: [
    { label: '赔付率（Loss Ratio）',                values: [72.3,   71.8,   81.0],  pct: true },
    { label: '费用率（Expense Ratio）',             values: [12.4,   9.7,    9.7],   pct: true },
    { label: '综合成本率（Combined Ratio）',        values: [84.7,   81.5,   90.7],  pct: true },
  ],
}

// 4. K-37 BH Primary 承保明细
export const bhPrimaryDetail = {
  years: ['2025', '2024', '2023'],
  rows: [
    { label: '保费收入（Written）',                 values: [18713,  18836,  18142]  },
    { label: '已赚保费（Earned）',                  values: [18713,  18733,  17129], bold: true },
    { label: '赔款及理赔费用',                      values: [12519,  12666,  11224], indent: true },
    { label: '承保费用',                            values: [5409,   5212,   4531],  indent: true },
    { label: '赔款及费用合计',                      values: [17928,  17878,  15755]  },
    { label: '税前承保利润',                        values: [785,    855,    1374],  bold: true },
  ],
  ratios: [
    { label: '赔付率（Loss Ratio）',                values: [66.9,   67.6,   65.5],  pct: true },
    { label: '费用率（Expense Ratio）',             values: [28.9,   27.8,   26.5],  pct: true },
    { label: '综合成本率（Combined Ratio）',        values: [95.8,   95.4,   92.0],  pct: true },
  ],
}

// 5. K-38 BHRG 承保明细
export const bhrgDetail = {
  years: ['2025', '2024', '2023'],
  summary: [
    { label: '财产/意外险（P/C）',                  values: [3170,   3800,   3508]   },
    { label: '人寿/健康险',                         values: [374,    223,    354]    },
    { label: '追溯再保险',                          values: [-1070,  -846,   -1541]  },
    { label: '定期支付年金',                        values: [-711,   -597,   -650]   },
    { label: '可变年金',                            values: [88,     157,    233]    },
    { label: '税前承保利润',                        values: [1851,   2737,   1904],  bold: true },
  ],
  pcDetail: [
    { label: '保费收入（Written）',                 values: [20168,  21899,  22360]  },
    { label: '已赚保费（Earned）',                  values: [20439,  22239,  21938], bold: true },
    { label: '赔款及理赔费用',                      values: [11689,  12244,  12664], indent: true },
    { label: '承保费用',                            values: [5580,   6195,   5766],  indent: true },
    { label: '赔款及费用合计',                      values: [17269,  18439,  18430]  },
    { label: '税前承保利润',                        values: [3170,   3800,   3508],  bold: true },
  ],
  pcRatios: [
    { label: '赔付率（Loss Ratio）',                values: [57.2,   55.1,   57.7],  pct: true },
    { label: '费用率（Expense Ratio）',             values: [27.3,   27.8,   26.3],  pct: true },
    { label: '综合成本率（Combined Ratio）',        values: [84.5,   82.9,   84.0],  pct: true },
  ],
}

// 6. K-40 保险投资收益
export const insuranceInvestmentIncome = {
  years: ['2025', '2024', '2023'],
  rows: [
    { label: '利息及其他投资收入',                  values: [10175,  11550,  6081]   },
    { label: '股息收入',                            values: [5086,   5198,   5500]   },
    { label: '税前投资收益',                        values: [15261,  16748,  11581], bold: true },
    { label: '所得税',                              values: [2748,   3078,   2014]   },
    { label: '税后投资收益',                        values: [12513,  13670,  9567],  bold: true },
    { label: '有效税率',                            values: [18.0,   18.4,   17.4],  pct: true },
  ],
}

// 7. K-41 BNSF 经营明细
export const bnsfDetail = {
  years: ['2025', '2024', '2023'],
  rows: [
    { label: '铁路运营收入',                        values: [23350,  23355,  23474]  },
    { label: '铁路运营费用',                        values: [15295,  15886,  16059]  },
    { label: '铁路运营利润',                        values: [8055,   7469,   7415],  bold: true },
    { label: '其他收入（费用）净额',                values: [218,    257,    247]    },
    { label: '利息费用',                            values: [-1098,  -1078,  -1048]  },
    { label: '税前利润',                            values: [7175,   6648,   6614],  bold: true },
    { label: '所得税',                              values: [1699,   1617,   1527]   },
    { label: '净利润',                              values: [5476,   5031,   5087],  bold: true },
    { label: '有效税率',                            values: [23.7,   24.3,   23.1],  pct: true },
  ],
}

// 8. K-44 BHE 经营明细
export const bheDetail = {
  years: ['2025', '2024', '2023'],
  income: [
    { label: '能源运营收入',                        values: [21871,  21566,  21280]  },
    { label: '房地产运营收入',                      values: [4327,   4354,   4322]   },
    { label: '其他收入',                            values: [99,     428,    406]    },
    { label: '总收入',                              values: [26297,  26348,  26008], bold: true },
    { label: '能源销售成本',                        values: [6346,   6616,   7057],  indent: true },
    { label: '能源运营费用',                        values: [10665,  10403,  11412], indent: true },
    { label: '房地产运营成本',                      values: [4302,   4509,   4316],  indent: true },
    { label: '利息费用',                            values: [2642,   2528,   2283],  indent: true },
    { label: '总成本与费用',                        values: [23955,  24056,  25068], bold: true },
    { label: '税前利润',                            values: [2342,   2292,   940]    },
    { label: '所得税收益',                          values: [-1785,  -1871,  -2022]  },
    { label: '税后净利润',                          values: [4127,   4163,   2962],  bold: true },
    { label: 'BHE子公司非控股权益',                 values: [145,    137,    352]    },
    { label: '归属BHE净利润',                       values: [3982,   4026,   2610]   },
    { label: '非控股权益及优先股股息',              values: [3,      296,    279]    },
    { label: '归属伯克希尔股东净利润',              values: [3979,   3730,   2331],  bold: true },
  ],
  segments: [
    { label: '美国公用事业',                        values: [2097,   1961,   906]    },
    { label: '天然气管道',                          values: [1151,   1232,   1079]   },
    { label: '其他能源业务',                        values: [1175,   1334,   1024]   },
    { label: '房地产经纪',                          values: [24,     -107,   13]     },
    { label: '企业利息及其他',                      values: [-465,   -394,   -412]   },
    { label: '合计',                                values: [3982,   4026,   2610],  bold: true },
  ],
}

// 9. K-46 制造、服务与零售收入及利润汇总
export const mfgServiceRetailSummary = {
  years: ['2025', '2024', '2023'],
  rows: [
    { label: '制造业收入',                              values: [78487,  77231,  75405]  },
    { label: '服务与零售收入',                          values: [135843, 138672, 144342] },
    { label: '总收入',                                  values: [214330, 215903, 219747], bold: true },
  ],
  earnings: [
    { label: '制造业税前利润',                          values: [12571,  11895,  11445]  },
    { label: '服务与零售税前利润',                      values: [4905,   4948,   6144]   },
    { label: '税前利润合计',                            values: [17476,  16843,  17589], bold: true },
    { label: '所得税及非控股权益',                      values: [3829,   3771,   4227]   },
    { label: '税后净利润',                              values: [13647,  13072,  13362], bold: true },
    { label: '有效税率',                                values: [21.2,   21.7,   22.2],  pct: true },
    { label: '税前利润率',                              values: [8.2,    7.8,    8.0],   pct: true },
  ],
}

// 10. K-54 投资损益汇总
export const investmentGainsSummary = {
  years: ['2025', '2024', '2023'],
  rows: [
    { label: '投资损益（税前）',                        values: [39078,  52799,  74855]  },
    { label: '所得税及非控股权益',                      values: [8341,   11241,  15982]  },
    { label: '税后净利润（损失）',                      values: [30737,  41558,  58873], bold: true },
    { label: '有效税率',                                values: [21.3,   21.2,   21.3],  pct: true },
  ],
}

// 股票持仓明细（来源：年报致股东信第15-16页，单位：百万美元）
export const holdingsDetail = [
  { name: 'Apple Inc.',       ticker: 'AAPL', pctOwned: '1.6%',  cost: 6255,  market: 61962, dividend: 280  },
  { name: 'American Express', ticker: 'AXP',  pctOwned: '22.1%', cost: 1287,  market: 56088, dividend: 479  },
  { name: 'Bank of America',  ticker: 'BAC',  pctOwned: '—',     cost: null,  market: 28451, dividend: null, source: '13F' },
  { name: 'Coca-Cola',        ticker: 'KO',   pctOwned: '9.3%',  cost: 1299,  market: 27964, dividend: 816  },
  { name: "Moody's",          ticker: 'MCO',  pctOwned: '13.9%', cost: 248,   market: 12603, dividend: 93   },
]

// 日本五大商社明细（来源：年报致股东信第16页，单位：百万美元）
export const japanHoldings = [
  { name: '三菱商事 Mitsubishi', pctOwned: '10.8%', cost: 4248, market: 9207,  dividend: 273 },
  { name: '伊藤忠商事 ITOCHU',   pctOwned: '10.1%', cost: 4165, market: 8886,  dividend: 181 },
  { name: '三井物产 Mitsui',     pctOwned: '10.4%', cost: 3490, market: 8785,  dividend: 201 },
  { name: '丸红 Marubeni',       pctOwned: '9.8%',  cost: 1572, market: 4468,  dividend: 105 },
  { name: '住友商事 Sumitomo',   pctOwned: '9.7%',  cost: 1907, market: 4022,  dividend: 102 },
]

// 股票组合买卖活动（来源：现金流量表，单位：百万美元）
export const portfolioActivity = [
  { year: '2023', purchases: 16462,  sales: 40631  },
  { year: '2024', purchases: 9237,   sales: 143359 },
  { year: '2025', purchases: 16923,  sales: 30686  },
]

// 13F 持仓变动对比：Q4 2024 vs Q4 2025（来源：SEC EDGAR 13F-HR 原始XML）
// Q4 2024: filing 0000950123-25-002701, period 2024-12-31
// Q4 2025: filing 0001193125-26-054580, period 2025-12-31
// 同一公司多条记录（不同 manager）已合并
// value: Q4 2025 13F 市值（百万美元），来源：SEC EDGAR 13F XML 原始 value 字段汇总
export const holdings13FComparison = [
  // 卖出 / 减持
  { name: 'Bank of America',       ticker: 'BAC',   q4_2024: 680233587,  q4_2025: 517295934,  value: 28451, action: 'sell' as const },
  { name: 'Apple',                 ticker: 'AAPL',  q4_2024: 300000000,  q4_2025: 227917808,  value: 61962, action: 'sell' as const },
  { name: 'DaVita',                ticker: 'DVA',   q4_2024: 36095570,   q4_2025: 31759065,   value: 3608,  action: 'sell' as const },
  { name: 'VeriSign',              ticker: 'VRSN',  q4_2024: 13271457,   q4_2025: 8989880,    value: 2184,  action: 'sell' as const },
  { name: 'Capital One',           ticker: 'COF',   q4_2024: 7450000,    q4_2025: 7150000,    value: 1733,  action: 'sell' as const },
  { name: 'Aon',                   ticker: 'AON',   q4_2024: 4100000,    q4_2025: 3602995,    value: 1271,  action: 'sell' as const },
  { name: 'Amazon',                ticker: 'AMZN',  q4_2024: 10000000,   q4_2025: 2276000,    value: 525,   action: 'sell' as const },
  { name: 'Charter',               ticker: 'CHTR',  q4_2024: 1991759,    q4_2025: 1060882,    value: 221,   action: 'sell' as const },
  { name: 'Liberty Latin America', ticker: 'LILA',  q4_2024: 2630792,    q4_2025: 2396665,    value: 27,    action: 'sell' as const },
  { name: 'Atlanta Braves',        ticker: 'BATRK', q4_2024: 223645,     q4_2025: 115428,     value: 5,     action: 'sell' as const },
  // 清仓退出
  { name: 'Nu Holdings',           ticker: 'NU',    q4_2024: 40180168,   q4_2025: 0,          value: 0,     action: 'exit' as const },
  { name: 'Citigroup',             ticker: 'C',     q4_2024: 14639502,   q4_2025: 0,          value: 0,     action: 'exit' as const },
  { name: 'T-Mobile',              ticker: 'TMUS',  q4_2024: 4350000,    q4_2025: 0,          value: 0,     action: 'exit' as const },
  // 买入 / 增持
  { name: 'Chevron',               ticker: 'CVX',   q4_2024: 118610534,  q4_2025: 130156362,  value: 19837, action: 'buy' as const },
  { name: 'Chubb',                 ticker: 'CB',    q4_2024: 27033784,   q4_2025: 34249183,   value: 10690, action: 'buy' as const },
  { name: 'Occidental',            ticker: 'OXY',   q4_2024: 264178414,  q4_2025: 264941431,  value: 10894, action: 'buy' as const },
  { name: 'SiriusXM',              ticker: 'SIRI',  q4_2024: 117468573,  q4_2025: 124807117,  value: 2496,  action: 'buy' as const },
  { name: 'Constellation Brands',  ticker: 'STZ',   q4_2024: 5624324,    q4_2025: 13000000,   value: 1793,  action: 'buy' as const },
  { name: "Domino's Pizza",        ticker: 'DPZ',   q4_2024: 2382000,    q4_2025: 3350000,    value: 1396,  action: 'buy' as const },
  { name: 'Lennar',                ticker: 'LEN',   q4_2024: 152572,     q4_2025: 7231930,    value: 742,   action: 'buy' as const },
  { name: 'Pool Corp',             ticker: 'POOL',  q4_2024: 598689,     q4_2025: 3068885,    value: 702,   action: 'buy' as const },
  { name: 'HEICO',                 ticker: 'HEI.A', q4_2024: 1049687,    q4_2025: 1294612,    value: 327,   action: 'buy' as const },
  // 新建仓
  { name: 'Alphabet',              ticker: 'GOOGL', q4_2024: 0,          q4_2025: 17846142,   value: 5586,  action: 'new' as const },
  { name: 'UnitedHealth',          ticker: 'UNH',   q4_2024: 0,          q4_2025: 5039564,    value: 1664,  action: 'new' as const },
  { name: 'Nucor',                 ticker: 'NUE',   q4_2024: 0,          q4_2025: 6407749,    value: 1045,  action: 'new' as const },
  { name: 'New York Times',        ticker: 'NYT',   q4_2024: 0,          q4_2025: 5065744,    value: 352,   action: 'new' as const },
  { name: 'Lamar Advertising',     ticker: 'LAMR',  q4_2024: 0,          q4_2025: 1202410,    value: 152,   action: 'new' as const },
  { name: 'Allegion',              ticker: 'ALLE',  q4_2024: 0,          q4_2025: 780133,     value: 124,   action: 'new' as const },
  // 不变
  { name: 'American Express',      ticker: 'AXP',   q4_2024: 151610700,  q4_2025: 151610700,  value: 56088, action: 'hold' as const },
  { name: 'Coca-Cola',             ticker: 'KO',    q4_2024: 400000000,  q4_2025: 400000000,  value: 27964, action: 'hold' as const },
  { name: "Moody's",               ticker: 'MCO',   q4_2024: 24669778,   q4_2025: 24669778,   value: 12603, action: 'hold' as const },
  { name: 'Kraft Heinz',           ticker: 'KHC',   q4_2024: 325634818,  q4_2025: 325634818,  value: 7897,  action: 'hold' as const },
  { name: 'Kroger',                ticker: 'KR',    q4_2024: 50000000,   q4_2025: 50000000,   value: 3124,  action: 'hold' as const },
  { name: 'Visa',                  ticker: 'V',     q4_2024: 8297460,    q4_2025: 8297460,    value: 2910,  action: 'hold' as const },
  { name: 'Mastercard',            ticker: 'MA',    q4_2024: 3986648,    q4_2025: 3986648,    value: 2276,  action: 'hold' as const },
  { name: 'Ally Financial',        ticker: 'ALLY',  q4_2024: 29000000,   q4_2025: 29000000,   value: 1313,  action: 'hold' as const },
  { name: 'Louisiana-Pacific',     ticker: 'LPX',   q4_2024: 5664793,   q4_2025: 5664793,    value: 457,   action: 'hold' as const },
  { name: 'NVR',                   ticker: 'NVR',   q4_2024: 11112,      q4_2025: 11112,      value: 81,    action: 'hold' as const },
  { name: 'Jefferies',             ticker: 'JEF',   q4_2024: 433558,     q4_2025: 433558,     value: 27,    action: 'hold' as const },
  { name: 'Diageo',                ticker: 'DEO',   q4_2024: 227750,     q4_2025: 227750,     value: 20,    action: 'hold' as const },
]

// ── 风险因素详情（来源：Item 1A Risk Factors, K-24~K-28）──
// yoy: 与2024年报对比变化类型
export const riskDetails = [
  // ── 通用商业风险 ──
  {
    id: 'terrorism',
    group: 'general' as const,
    category: '恐怖袭击',
    level: 'low' as const,
    impact: 4, probability: 1,
    desc: '核/生/化攻击或武装恐怖行动可能造成重大人员伤亡和财产损失。',
    detail: '伯克希尔全球业务均面临此风险，包括人员生命损失、生产设施和信息系统破坏或其他财产损害。TRIA（恐怖主义风险保险法案）2027年底到期，2026年保险集团免赔额约$25亿。',
    page: 'K-24',
    yoy: 'unchanged' as const,
    yoyNote: null,
  },
  {
    id: 'cyber',
    group: 'general' as const,
    category: '网络安全',
    level: 'high' as const,
    impact: 4, probability: 4,
    desc: '网络攻击频率和复杂度持续上升，可能导致经济损失和声誉损害。',
    detail: '信息系统已遭受病毒、恶意代码、未授权访问、钓鱼、DDoS等攻击。重大中断可能导致服务中断、安全事故、监管违规。2025年新增强调对第三方服务商依赖的网络攻击风险。审计委员会负责网络安全风险管理监督。',
    page: 'K-24~K-25',
    yoy: 'changed' as const,
    yoyNote: '2025年新增"公司机密信息"泄露风险表述，强化第三方服务商攻击风险披露。',
  },
  {
    id: 'geopolitical',
    group: 'general' as const,
    category: '地缘政治与贸易',
    level: 'high' as const,
    impact: 4, probability: 4,
    desc: '武装冲突、外交对抗、贸易关税等地缘政治事件可能影响运营和投资组合价值。',
    detail: '政府政策和行动（包括制裁、供应链限制、关税壁垒）可能导致销售下降、运营成本增加、财产损毁、员工生命损失以及持有证券价值损失。国际贸易政策（含关税及其他壁垒）可能对经营业绩产生负面影响。',
    page: 'K-25',
    yoy: 'changed' as const,
    yoyNote: '2025年新增"制裁(sanctions)"表述，明确将供应链受限列为风险场景。',
  },
  {
    id: 'keyperson',
    group: 'general' as const,
    category: '关键人物依赖',
    level: 'medium' as const,
    impact: 3, probability: 3,
    desc: 'Greg Abel 2026年接任CEO，管理层换届期存在不确定性。',
    detail: '2025年5月，董事会任命Gregory E. Abel接替Warren E. Buffett任CEO（2026年1月1日生效）。Ajit Jain任保险业务副主席，Adam Johnson任消费品/服务/零售业务总裁，均直接向Abel汇报。关键人员不可用可能对运营产生重大不利影响。',
    page: 'K-25',
    yoy: 'changed' as const,
    yoyNote: '2024年：巴菲特（94岁）仍为CEO，Abel为"应继任者"。2025年：Abel已正式被任命为CEO，新增Adam Johnson作为关键管理层。',
  },
  {
    id: 'talent',
    group: 'general' as const,
    category: '人才与劳资关系',
    level: 'low' as const,
    impact: 2, probability: 2,
    desc: '去中心化管理模式下，各子公司需要合格管理人才执行业务计划。',
    detail: '全球约38.78万名员工，约80%在美国，19%为工会成员。无法招聘、培训和留住合格人才可能影响子公司及整体经营业绩。劳资纠纷或罢工可能降低销售、增加成本。',
    page: 'K-25',
    yoy: 'unchanged' as const,
    yoyNote: null,
  },
  {
    id: 'concentration',
    group: 'general' as const,
    category: '投资集中度',
    level: 'high' as const,
    impact: 4, probability: 3,
    desc: '股票投资高度集中于少数发行人，市值大幅下跌将严重影响净资产和保险偿付能力。',
    detail: 'AXP+苹果合计占股票组合约40%。保险子公司持有大量股票，市值大幅下跌将导致法定盈余大幅下降，影响理赔能力评级和新业务承接能力。KHC与OXY在2025年录得巨额减值损失$82.6亿。',
    page: 'K-25~K-26',
    yoy: 'unchanged' as const,
    yoyNote: null,
  },
  {
    id: 'competition',
    group: 'general' as const,
    category: '竞争与技术颠覆',
    level: 'medium' as const,
    impact: 3, probability: 3,
    desc: '技术变革和颠覆性创新可能侵蚀各子公司的竞争优势。',
    detail: '每个运营业务都面临所在市场的激烈竞争。技术变革、颠覆性创新以及知识产权保护困难等因素可能削弱竞争优势。未来经营业绩在一定程度上取决于各业务单元能否成功保护和增强其竞争优势。',
    page: 'K-26',
    yoy: 'changed' as const,
    yoyNote: '2025年新增"颠覆性创新(disruptive innovations)"和"知识产权保护困难"为风险因素。',
  },
  {
    id: 'macro',
    group: 'general' as const,
    category: '宏观经济与通胀',
    level: 'medium' as const,
    impact: 3, probability: 3,
    desc: '经济衰退或长期高通胀可能大幅降低营业利润，并影响资本市场融资能力。',
    detail: '运营业务受制于影响总体经济或特定行业的正常经济周期。长期高通胀可能对一个或多个重要业务产生重大不利影响。能源和铁路业务定期利用债务作为资本结构组成部分，依赖资本市场以合理成本获得融资。',
    page: 'K-26',
    yoy: 'unchanged' as const,
    yoyNote: null,
  },
  {
    id: 'pandemic',
    group: 'general' as const,
    category: '疫情/传染病',
    level: 'low' as const,
    impact: 4, probability: 1,
    desc: '疫情可能导致供应链中断、需求下降和股票组合波动。',
    detail: '政府强制关闭或限制措施、供应链和劳动力中断、产品和服务需求减少、客户信用损失以及全球股票市场波动等因素可能对运营和投资组合价值产生不利影响。',
    page: 'K-26',
    yoy: 'unchanged' as const,
    yoyNote: null,
  },
  {
    id: 'regulation',
    group: 'general' as const,
    category: '监管变化',
    level: 'medium' as const,
    impact: 3, probability: 4,
    desc: '金融监管、数据隐私和AI法规合规成本不断上升。',
    detail: '针对金融机构、产品服务、环境气候和税收政策的监管不断演变。2025年新增人工智能法律法规风险——各司法管辖区正在制定或已颁布AI相关法规，不合规可能导致声誉损害和重大经济处罚。数据隐私法规合规要求持续强化。',
    page: 'K-26~K-27',
    yoy: 'changed' as const,
    yoyNote: '2025年首次新增"人工智能法律法规(artificial intelligence laws and regulations)"风险披露，涵盖AI工具使用合规要求。',
  },
  {
    id: 'climate',
    group: 'general' as const,
    category: '气候变化与碳排放',
    level: 'high' as const,
    impact: 4, probability: 4,
    desc: '极端天气事件增加（洛杉矶山火等），BHE和BNSF碳排放合规压力巨大。',
    detail: '飓风、洪水、野火和其他极端天气事件可能增加运营物理风险。保险业务需要监测和定价气候风险。BNSF和BHE合计占伯克希尔直接排放的绝大部分。不合规可能对财务业绩产生重大不利影响。',
    page: 'K-27',
    yoy: 'changed' as const,
    yoyNote: '2024年表述为"超过90%的直接排放"，2025年改为"绝大部分(vast majority)"。',
  },
  // ── 受监管行业风险 ──
  {
    id: 'insurance_cat',
    group: 'regulated' as const,
    category: '保险巨灾承保',
    level: 'high' as const,
    impact: 5, probability: 3,
    desc: '单一巨灾事件承保上限$150亿，未决赔款$1,518亿，社会通胀趋势加剧理赔风险。',
    detail: '伯克希尔愿意承担比任何已知保险公司更高的单一事件风险。单一巨灾（自然灾害或恐怖/网络攻击）可能造成重大损失。2025年末未决赔款准备金$1,518亿（2024年末$1,476亿），小幅增加即可对利润产生重大影响。社会通胀趋势加剧：第三方诉讼融资增加推动诉讼频率上升，陪审团判赔金额持续走高。',
    page: 'K-27',
    yoy: 'changed' as const,
    yoyNote: '未决赔款从$1,476亿增至$1,518亿（+2.8%）。2025年首次新增"第三方诉讼融资(third-party litigation funding)"趋势作为社会通胀风险因素。',
  },
  {
    id: 'insurance_reg',
    group: 'regulated' as const,
    category: '保险监管',
    level: 'medium' as const,
    impact: 3, probability: 3,
    desc: '全球保险监管日趋严格，IAIS国际资本标准和NAIC集团资本工具影响资本配置能力。',
    detail: '保险业务受经营所在司法管辖区监管，涉及可承保业务类型、费率、资本要求和投资限制。2024年12月IAIS通过国际资本标准(ICS)，美国采用聚合方法(GCC)作为替代方案，已被认定为与ICS具有可比性。内布拉斯加州保险局担任集团主管。',
    page: 'K-27~K-28',
    yoy: 'unchanged' as const,
    yoyNote: null,
  },
  {
    id: 'bnsf',
    group: 'regulated' as const,
    category: 'BNSF铁路',
    level: 'medium' as const,
    impact: 3, probability: 3,
    desc: '煤炭需求下降、危险品运输和铁路行业整合带来运营风险。',
    detail: '能源相关大宗商品（含煤炭）运输收入面临政策限制。作为公共承运人必须运输有毒吸入危险化学品和其他危险材料，可能面临重大索赔和环境修复义务。铁路行业整合（包括主要铁路公司合并）可能导致全网运营中断和更广泛的供应链影响。需要持续巨额资本投资维护铁路网络。',
    page: 'K-28',
    yoy: 'changed' as const,
    yoyNote: '2025年新增"铁路行业重大整合或合并可能导致全网运营中断"风险表述。',
  },
  {
    id: 'bhe',
    group: 'regulated' as const,
    category: 'BHE能源',
    level: 'high' as const,
    impact: 4, probability: 3,
    desc: '电价审批制约、野火诉讼风险、可再生能源转型需要巨额资本投入。',
    detail: '受联邦、州、地方和外国政府多层级严格监管，法规复杂且持续变化。管理层在业务收购/处置、资产运营维护、费率制定、资本结构等方面的自主决策权受限。野火风险和相关诉讼/司法判决可能造成重大损失。电价基于成本并需监管批准，成本不可回收则利润受损。需要大量资本建设/维护发输配电系统。',
    page: 'K-28',
    yoy: 'unchanged' as const,
    yoyNote: null,
  },
]

// 风险矩阵坐标配置：用于 ECharts scatter 图
// impact: 影响程度（1-5），probability: 发生概率（1-5）
