export type Locale = 'en' | 'zh';
export type ProductCategory = 'all' | 'spoon' | 'fork' | 'knife' | 'set' | 'custom';

type LocalizedText = Record<Locale, string>;

export interface ProductItem {
  id: string;
  slug: string;
  category: Exclude<ProductCategory, 'all'>;
  name: LocalizedText;
  description: LocalizedText;
  material: string;
  finish: string;
  moq: string;
  packaging: string;
  features: LocalizedText[];
  image: string;
  featured?: boolean;
}

const createImage = (prompt: string, imageSize: string) =>
  `https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=${encodeURIComponent(prompt)}&image_size=${imageSize}`;

export const companyProfile = {
  name: 'QIHENG Stainless',
  email: 'sales@qihengstainless.com',
  phone: '+86 138 0000 0000',
  whatsapp: '+8613800000000',
  address: {
    en: 'Jieyang, Guangdong, China',
    zh: '中国广东揭阳',
  },
};

export const navItems = [
  { to: '/', label: { en: 'Home', zh: '首页' } },
  { to: '/products', label: { en: 'Products', zh: '产品中心' } },
  { to: '/contact', label: { en: 'Contact', zh: '联系我们' } },
];

export const categoryLabels: Record<ProductCategory, LocalizedText> = {
  all: { en: 'All Categories', zh: '全部分类' },
  spoon: { en: 'Spoons', zh: '勺子' },
  fork: { en: 'Forks', zh: '叉子' },
  knife: { en: 'Knives', zh: '刀具' },
  set: { en: 'Gift Sets', zh: '套装' },
  custom: { en: 'Custom Packaging', zh: '定制包装' },
};

export const heroContent = {
  eyebrow: { en: 'Export-ready cutlery manufacturer', zh: '出口型不锈钢餐具制造商' },
  title: {
    en: 'Stainless steel cutlery designed for wholesale, hospitality, and private label buyers.',
    zh: '专为批发、酒店与自有品牌采购打造的不锈钢餐具解决方案。',
  },
  description: {
    en: 'From mirror-polished spoons to premium boxed sets, QIHENG helps buyers launch reliable tableware collections with stable quality, flexible MOQ, and fast sampling.',
    zh: '从高镜面勺子到精品礼盒套装，QIHENG 以稳定品质、灵活起订量与快速打样能力，帮助海外客户高效落地餐具采购项目。',
  },
  primaryCta: { en: 'Explore Product Lines', zh: '查看产品系列' },
  secondaryCta: { en: 'Request OEM Quote', zh: '获取定制报价' },
  metrics: [
    { value: '18+', label: { en: 'Export markets served', zh: '服务出口市场' } },
    { value: '7 days', label: { en: 'Sample lead time', zh: '打样周期' } },
    { value: '304/410', label: { en: 'Common steel grades', zh: '常用钢材等级' } },
  ],
  image: createImage(
    'luxury export catalog photography of polished stainless steel spoon fork knife set arranged on dark stone table, dramatic softbox lighting, refined reflections, premium industrial brand style, ultra realistic',
    'landscape_16_9',
  ),
};

export const brandStats = [
  {
    value: '12 years',
    title: { en: 'Production experience', zh: '生产经验' },
    description: {
      en: 'Structured production for retail brands, hotel sourcing teams, and wholesale importers.',
      zh: '长期服务零售品牌、酒店采购团队与批发进口商。',
    },
  },
  {
    value: 'OEM / ODM',
    title: { en: 'Customization modes', zh: '定制方式' },
    description: {
      en: 'Supports logo engraving, color coating, bespoke handles, and private packaging.',
      zh: '支持镭雕 Logo、彩色镀层、定制手柄与私标包装。',
    },
  },
  {
    value: 'AQL QC',
    title: { en: 'Quality process', zh: '质量体系' },
    description: {
      en: 'Inspection checkpoints cover polishing, edge smoothness, packing accuracy, and carton safety.',
      zh: '从抛光、边缘处理到包装准确率与外箱安全性均设有检验节点。',
    },
  },
];

export const capabilities = [
  {
    title: { en: 'Food-grade stainless steel', zh: '食品级不锈钢材质' },
    description: {
      en: '304 and 410 stainless options for dining, buffet, and promotional collections.',
      zh: '提供 304 与 410 不锈钢方案，适配日用餐饮、餐吧与促销场景。',
    },
  },
  {
    title: { en: 'Surface finish expertise', zh: '表面工艺成熟' },
    description: {
      en: 'Mirror polish, brushed satin, stone wash, and PVD gold finishes are production-ready.',
      zh: '镜面、拉丝、石洗与 PVD 钛金等工艺成熟稳定，可快速打样。',
    },
  },
  {
    title: { en: 'Fast sampling workflow', zh: '快速打样流程' },
    description: {
      en: 'Dedicated development path for new buyers needing finish validation and package confirmation.',
      zh: '针对新客户提供专门打样流程，便于确认工艺、包装与配套细节。',
    },
  },
  {
    title: { en: 'Retail-ready packaging', zh: '零售化包装支持' },
    description: {
      en: 'Color boxes, kraft sleeves, velvet gift boxes, and barcode-ready labels are available.',
      zh: '支持彩盒、牛皮纸套、绒盒礼盒与条码标签等零售包装方案。',
    },
  },
];

export const applications = [
  {
    title: { en: 'Hotel & restaurant supply', zh: '酒店与餐厅配套' },
    description: {
      en: 'Balanced weight, dishwasher-safe finishes, and consistent mass supply for hospitality projects.',
      zh: '适合酒店工程配套，兼顾配重、洗碗机适用性与稳定交付。',
    },
  },
  {
    title: { en: 'Private label retail', zh: '零售私标系列' },
    description: {
      en: 'Build your own branded cutlery line for department stores, e-commerce, or gifting.',
      zh: '适合商超、电商与礼赠渠道打造自有品牌餐具系列。',
    },
  },
  {
    title: { en: 'Promotional gift programs', zh: '礼品与促销项目' },
    description: {
      en: 'Flexible combination sets with custom inserts, sleeves, and engraved logos.',
      zh: '支持多件组合、内衬定制、外套设计与品牌雕刻。',
    },
  },
];

export const certifications = [
  'FDA',
  'LFGB',
  'BSCI',
  'ISO 9001',
  'Dishwasher Safe',
  'Food Contact Safe',
];

export const products: ProductItem[] = [
  {
    id: 'aurora-spoon',
    slug: 'aurora-spoon',
    category: 'spoon',
    name: { en: 'Aurora Dinner Spoon', zh: 'Aurora 晚餐勺' },
    description: {
      en: 'A polished 304 stainless spoon with smooth edge finishing for hotel and wholesale programs.',
      zh: '304 不锈钢镜面晚餐勺，边缘圆润，适合酒店与批发采购。',
    },
    material: '304 Stainless Steel',
    finish: 'Mirror Polish',
    moq: '3000 pcs',
    packaging: 'OPP bag / color box',
    features: [
      { en: 'Balanced hand feel', zh: '手感配重均衡' },
      { en: 'Dishwasher safe', zh: '可用于洗碗机' },
      { en: 'Logo engraving available', zh: '支持 Logo 雕刻' },
    ],
    image: createImage(
      'close-up studio photography of a polished stainless steel dinner spoon on matte charcoal background, crisp reflections, export catalog style, ultra realistic',
      'portrait_4_3',
    ),
    featured: true,
  },
  {
    id: 'harbor-fork',
    slug: 'harbor-fork',
    category: 'fork',
    name: { en: 'Harbor Table Fork', zh: 'Harbor 餐叉' },
    description: {
      en: 'A modern four-tine fork for restaurant collections with satin handle contrast.',
      zh: '现代四齿餐叉，适用于餐饮连锁系列，配有拉丝手柄质感。',
    },
    material: '410 Stainless Steel',
    finish: 'Mirror + Satin',
    moq: '5000 pcs',
    packaging: 'Bulk / kraft sleeve',
    features: [
      { en: 'Slim profile', zh: '线条纤细' },
      { en: 'Durable restaurant use', zh: '适合餐饮高频使用' },
      { en: 'Retail sleeve option', zh: '支持零售纸套' },
    ],
    image: createImage(
      'premium product photo of stainless steel table fork with satin handle detail on dark textured background, dramatic editorial lighting, realistic export brochure style',
      'portrait_4_3',
    ),
    featured: true,
  },
  {
    id: 'summit-knife',
    slug: 'summit-knife',
    category: 'knife',
    name: { en: 'Summit Steak Knife', zh: 'Summit 牛排刀' },
    description: {
      en: 'Serrated table knife tuned for steakhouse and hospitality orders with stable cutting feel.',
      zh: '锯齿牛排刀，适配西餐厅与酒店工程项目，切割体验稳定。',
    },
    material: '420 Stainless Steel',
    finish: 'Brushed Metallic',
    moq: '3000 pcs',
    packaging: 'OPP bag / gift box',
    features: [
      { en: 'Sharp serrated edge', zh: '锯齿锋利耐用' },
      { en: 'Modern angular shape', zh: '现代感几何外形' },
      { en: 'Custom box ready', zh: '支持礼盒配套' },
    ],
    image: createImage(
      'editorial studio image of brushed stainless steel steak knife on black stone slab, luxury restaurant supply mood, realistic metallic texture',
      'portrait_4_3',
    ),
    featured: true,
  },
  {
    id: 'regal-set',
    slug: 'regal-set',
    category: 'set',
    name: { en: 'Regal 16-Piece Gift Set', zh: 'Regal 16 件礼盒套装' },
    description: {
      en: 'A coordinated gift set with spoons, forks, knives, and teaspoons in a rigid presentation box.',
      zh: '包含勺、叉、刀与茶匙的礼盒套装，适合节庆礼赠和零售渠道。',
    },
    material: '304 Stainless Steel',
    finish: 'PVD Champagne Gold',
    moq: '1000 sets',
    packaging: 'Rigid gift box',
    features: [
      { en: 'Premium gift presentation', zh: '高端礼盒展示' },
      { en: 'Color coating option', zh: '支持多色镀层' },
      { en: 'Retail barcode support', zh: '支持零售条码' },
    ],
    image: createImage(
      'luxury boxed stainless steel cutlery gift set in champagne gold finish, elegant packaging, premium retail export presentation, ultra realistic',
      'landscape_4_3',
    ),
  },
  {
    id: 'craft-packaging',
    slug: 'craft-packaging',
    category: 'custom',
    name: { en: 'Craft Packaging Program', zh: 'Craft 定制包装方案' },
    description: {
      en: 'A custom packaging offer for buyers needing sleeves, inserts, logo cards, and carton optimization.',
      zh: '为有零售需求的客户提供纸套、内衬、吊卡与外箱优化等包装定制服务。',
    },
    material: 'Mixed Packaging Materials',
    finish: 'Matte / Foil / Print',
    moq: '1000 sets',
    packaging: 'Custom retail format',
    features: [
      { en: 'Color box mockup', zh: '支持彩盒打样' },
      { en: 'Insert customization', zh: '支持内衬定制' },
      { en: 'Brand assets matching', zh: '可匹配品牌视觉' },
    ],
    image: createImage(
      'retail packaging mockup for stainless steel cutlery export brand, elegant box sleeve insert cards on dark desk, premium realistic style',
      'landscape_4_3',
    ),
  },
  {
    id: 'nova-teaspoon',
    slug: 'nova-teaspoon',
    category: 'spoon',
    name: { en: 'Nova Teaspoon', zh: 'Nova 茶匙' },
    description: {
      en: 'A compact teaspoon designed for coffee bars, cafes, and premium homeware ranges.',
      zh: '适用于咖啡馆、茶饮吧与精品家居系列的轻巧型茶匙。',
    },
    material: '304 Stainless Steel',
    finish: 'Stone Washed',
    moq: '5000 pcs',
    packaging: 'Bulk / retail sleeve',
    features: [
      { en: 'Compact silhouette', zh: '小巧轮廓' },
      { en: 'Cafe-focused finish', zh: '适合咖啡馆风格' },
      { en: 'Private label support', zh: '支持私标定制' },
    ],
    image: createImage(
      'premium cafe teaspoon made of stainless steel with subtle stone washed finish on soft dark background, realistic lifestyle catalog mood',
      'portrait_4_3',
    ),
  },
];

export const productHighlights = [
  {
    title: { en: 'Material transparency', zh: '材质信息透明' },
    description: {
      en: 'Key grades, finish notes, and MOQ details are visible before buyers make contact.',
      zh: '客户在发起询盘前即可看到钢材等级、工艺与起订信息。',
    },
  },
  {
    title: { en: 'Fast inquiry path', zh: '询盘路径简洁' },
    description: {
      en: 'Every product card links directly to a prefilled inquiry flow on the contact page.',
      zh: '每个产品卡都可直接进入带预填产品信息的询盘流程。',
    },
  },
  {
    title: { en: 'Bilingual presentation', zh: '双语展示完整' },
    description: {
      en: 'English-first messaging keeps the export tone sharp while Chinese helps internal review.',
      zh: '以英文转化为主，中文辅助展示与内部确认。',
    },
  },
];

export const contactHighlights = [
  {
    label: { en: 'Email', zh: '邮箱' },
    value: companyProfile.email,
  },
  {
    label: { en: 'Phone', zh: '电话' },
    value: companyProfile.phone,
  },
  {
    label: { en: 'WhatsApp', zh: 'WhatsApp' },
    value: companyProfile.whatsapp,
  },
  {
    label: { en: 'Location', zh: '所在地' },
    value: companyProfile.address.en,
    valueZh: companyProfile.address.zh,
  },
];

export const faqItems = [
  {
    question: { en: 'What is your usual MOQ?', zh: '常规起订量是多少？' },
    answer: {
      en: 'Standard products usually start from 3000 to 5000 pieces, while gift sets can begin from 1000 sets depending on packaging complexity.',
      zh: '常规单品通常从 3000 到 5000 件起订，礼盒套装会根据包装复杂度从 1000 套起订。',
    },
  },
  {
    question: { en: 'Can you support OEM or private label orders?', zh: '是否支持 OEM 或私标定制？' },
    answer: {
      en: 'Yes. We support engraving, laser logo, custom color, special handle shape, and retail packaging development.',
      zh: '支持。我们可提供雕刻、激光 Logo、定制颜色、特殊手柄造型与零售包装开发。',
    },
  },
  {
    question: { en: 'How fast can you make samples?', zh: '样品多久可以完成？' },
    answer: {
      en: 'For existing items, samples typically ship within 5 to 7 days. New tooling or custom box development will need additional confirmation.',
      zh: '现有款样品通常 5 到 7 天可发出；若涉及开模或定制彩盒，则需额外确认时间。',
    },
  },
];

export const footerText = {
  en: 'Premium stainless steel cutlery for distributors, hospitality groups, and private label sourcing teams.',
  zh: '面向经销商、酒店集团与私标采购团队的高质感不锈钢餐具方案。',
};
