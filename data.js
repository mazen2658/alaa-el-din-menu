/* ==========================================================================
   Alaa El Din Kababgy — Royal Oriental Edition Master Data (AR / EN / ZH)
   Verified Sheraton El Matar, Cairo info + Menu, 3D Showcase, Gallery, Reviews
   ========================================================================== */

window.ALAA_DEFAULT_CONFIG = {
  logoUrl: 'assets/images/alaa-el-din-logo.jpg?v=2',
  restaurantName: {
    ar: 'كبابجي ومشويات علاء الدين',
    en: 'Alaa El Din Kababgy',
    zh: '阿拉丁埃及炭烤餐厅'
  },
  tagline: {
    ar: 'ملوك الشواء على الفحم منذ سنوات في قلب شيراتون القاهرة',
    en: 'Royal Oriental Charcoal Grilling in the Heart of Sheraton, Cairo',
    zh: '开罗喜来登皇家东方炭火烤肉传奇'
  },
  address: {
    ar: '٥٧ عمارات صقر قريش، شارع النصر، مساكن شيراتون المطار، القاهرة (بجوار فندق راديسون بلو)',
    en: '57 Saqr Quraish, El Nasr St, Sheraton El Matar, Cairo (Next to Radisson Blu)',
    zh: '开罗喜来登机场区纳斯尔街萨克尔古莱什57号（丽笙酒店旁）'
  },
  hours: {
    ar: 'يومياً من ٩:٠٠ صباحاً حتى ١:٣٠ بعد منتصف الليل',
    en: 'Open Daily: 9:00 AM – 1:30 AM',
    zh: '每日营业：09:00 – 次日 01:30'
  },
  phones: ['0222687070', '0222685050', '01002509250', '01200011555'],
  whatsapp: '201002509250',
  googleReviewUrl: 'https://www.google.com/maps/search/?api=1&query=%D9%83%D8%A8%D8%A7%D8%A8%D8%AC%D9%8A+%D9%88%D9%85%D8%B4%D9%88%D9%8A%D8%A7%D8%AA+%D8%B9%D9%84%D8%A7%D8%A1+%D8%A7%D9%84%D8%AF%D9%8A%D9%86+%D8%B4%D9%8A%D8%B1%D8%A7%D8%AA%D9%88%D9%86+%D8%A7%D9%84%D9%85%D8%B7%D8%A7%D8%B1+%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=57+Saqr+Quraish+Sheraton+Al+Matar+Cairo+Alaa+El+Din',
  mapEmbedUrl: 'https://maps.google.com/maps?q=57%20Saqr%20Quraish%20Sheraton%20Al%20Matar%20Cairo&t=&z=15&ie=UTF8&iwloc=&output=embed',
  rates: { cnyPerEgp: 0.145, usdPerEgp: 0.020 },
  geniePromo: {
    enabled: true,
    code: 'GENIE-TEA',
    ar: 'أظهر هذه التذكرة الذهبية للنادل واحصل على شاي مصري بالنعناع ضيافة ملكية!',
    en: 'Show this Golden Ticket to your waiter for complimentary Royal Egyptian Mint Tea!',
    zh: '向服务员出示此神灯金券，点餐即免费获赠皇家埃及薄荷红茶一杯！'
  },
  adminPin: '1234'
};

// Exact category structure requested: Kebab, Kofta, Mixed Grill, Tarb, Sides, Drinks (+ All)
window.ALAA_CATEGORIES = [
  { id: 'all',         ar: 'الكل',        en: 'All',         zh: '全部' },
  { id: 'kebab',       ar: 'كباب',        en: 'Kebab',       zh: '炭烤羊肉' },
  { id: 'kofta',       ar: 'كفتة',        en: 'Kofta',       zh: '秘制肉串' },
  { id: 'mixed-grill', ar: 'ميكس جريل',    en: 'Mixed Grill', zh: '皇家拼盘' },
  { id: 'tarb',        ar: 'طرب وريش',    en: 'Tarb & Chops',zh: '网油卷羊排' },
  { id: 'sides',       ar: 'طواجن ومقبلات', en: 'Sides',       zh: '主食配菜' },
  { id: 'drinks',      ar: 'مشروبات وحلو', en: 'Drinks',      zh: '饮品甜点' }
];

window.ALAA_DEFAULT_MENU = [
  // === MIXED GRILL ===
  {
    id: 'aladdin-royal-platter',
    category: 'mixed-grill',
    price: 495,
    available: true,
    featured: true,
    image: 'assets/images/dish-aladdin-platter.jpg',
    tags: ['bestseller', 'tour-fav'],
    portion: { ar: 'صينية ملكية ١-٢ فرد', en: 'Royal Platter • 1–2 Guests', zh: '皇家拼盘 · 1–2人份' },
    name: { ar: 'طبق علاء الدين الملكي', en: 'Alaa El Din Royal Platter', zh: '阿拉丁神灯皇家拼盘' },
    desc: {
      ar: 'كباب ضاني، كفتة فحم، شيش طاووق، ربع فرخة مشوية، حواوشي مقرمش، ورق عنب، أرز بسمتي، بطاطس، طحينة وعيش بلدي.',
      en: 'Charcoal lamb kebab, juicy kofta, shish tawook, grilled chicken, crispy hawawshi, stuffed grape leaves, spiced rice, tahini & warm baladi bread.',
      zh: '炭烤嫩羊肉块、秘制牛肉串、炭烤鸡肉、埃及烤肉馅饼、葡萄叶卷，配香料米饭、芝麻酱与热烤饼。'
    },
    story: { ar: 'تاج المائدة المصرية في شيراتون — يجمع كل أسرار شوايتنا في طبق واحد.', en: 'Our crown jewel platter crafted to introduce every iconic Cairo grill flavor in one unforgettable presentation.', zh: '一次尝遍埃及经典炭烤的镇店招牌大拼盘！' }
  },
  {
    id: 'tour-group-feast',
    category: 'mixed-grill',
    price: 1850,
    available: true,
    featured: true,
    image: 'assets/images/hero-aladdin-feast.jpg',
    tags: ['bestseller', 'tour-fav'],
    portion: { ar: 'وليمة فاخرة ٤-٦ أفراد', en: 'Grand Feast • 4–6 Guests', zh: '旅游团 / 家庭盛宴 · 4–6人' },
    name: { ar: 'صينية علاء الدين للوفود والعائلات', en: 'Imperial Tour & Family Feast', zh: '阿拉丁帝王聚餐大烤盘' },
    desc: {
      ar: 'كيلو مشويات مشكل (كباب، كفتة، طرب، ريش) + فرخة كاملة على الفحم + ٢ حواوشي + محشي وممبار + أرز بالمكسرات وسلطات.',
      en: '1kg mixed charcoal grills (kebab, kofta, tarb, lamb chops) + whole charcoal chicken + 2 hawawshi + grape leaves & mombar + spiced nut rice & full mezze.',
      zh: '1公斤精选什锦炭烤 + 整只炭火烤鸡 + 2份牛肉馅饼 + 葡萄叶卷与米肠 + 坚果香米饭与全套凉菜。'
    },
    story: { ar: 'مصممة للمجموعات السياحية والعائلات — تصل ساخنة على الفحم لوسط المائدة.', en: 'Engineered for tour groups and family celebrations — arrives sizzling to the center of the table.', zh: '专为开罗旅行团与亲友聚餐定制，震撼上桌！' }
  },
  {
    id: 'cairo-mix-grill',
    category: 'mixed-grill',
    price: 385,
    available: true,
    featured: false,
    image: 'assets/images/dish-kebab-kofta.jpg',
    tags: ['bestseller'],
    portion: { ar: 'وجبة ميكس كاملة', en: 'Full Individual Mix', zh: '单人豪华拼盘' },
    name: { ar: 'ميكس جريل علاء الدين', en: 'Cairo Classic Mix Grill', zh: '开罗经典综合炭烤' },
    desc: {
      ar: 'تشكيلة كفتة بلدي، طرب ضاني مقرمش، شيش طاووق وممبار محمر مع طحينة وخبز ساخن.',
      en: 'Beef kofta, golden crispy tarb, marinated shish tawook and sizzling mombar with tahini & warm pita.',
      zh: '炭烤牛肉串、黄金网油烤肉卷、炭烤鸡肉串与香煎米肠，配芝麻酱与热饼。'
    }
  },

  // === KEBAB ===
  {
    id: 'lamb-kebab',
    category: 'kebab',
    price: 340,
    available: true,
    featured: true,
    image: 'assets/images/dish-kebab-kofta.jpg',
    tags: ['bestseller', 'tour-fav'],
    portion: { ar: 'ربع / نصف / كيلو', en: '¼ kg / ½ kg / 1 kg', zh: '250g / 500g / 1kg' },
    variants: [
      { label: { ar: 'ربع كيلو (250 جم)', en: '¼ kg (250g)', zh: '¼ 公斤 (250克)' }, price: 340 },
      { label: { ar: 'نصف كيلو (500 جم)', en: '½ kg (500g)', zh: '½ 公斤 (500克)' }, price: 660 },
      { label: { ar: 'كيلو كامل (1000 جم)', en: '1 kg (1000g)', zh: '1 公斤 (1000克)' }, price: 1280 }
    ],
    name: { ar: 'كباب ضاني بلدي على الفحم', en: 'Royal Baladi Lamb Kebab', zh: '炭烤鲜嫩埃及羊肉块' },
    desc: {
      ar: 'مكعبات لحم ضاني بلدي طازج يومياً، متبلة ٢٤ ساعة بماء البصل والتوابل الشرقية ومشوية على جمر الفحم الطبيعي.',
      en: 'Daily-cut Egyptian Baladi lamb cubes marinated 24 hours in onion juice & oriental spices, seared over glowing wood charcoal.',
      zh: '每日鲜切埃及本地羊腿肉，秘制洋葱香料腌制24小时后纯果木炭现烤，鲜嫩多汁。'
    },
    story: { ar: 'ملك المشويات في القاهرة — قشرة فحم مقرمشة وقلب طري يذوب في الفم.', en: 'The sovereign of Cairo grilling — smoky caramelized crust outside, butter-tender lamb inside.', zh: '开罗烤肉之王，外焦里嫩，炭香扑鼻。' }
  },
  {
    id: 'shish-tawook',
    category: 'kebab',
    price: 210,
    available: true,
    featured: false,
    image: 'assets/images/dish-chicken-grill.png'.replace('.png', '.jpg'),
    tags: ['tour-fav'],
    portion: { ar: 'ربع / نصف / كيلو', en: '¼ kg / ½ kg / 1 kg', zh: '250g / 500g / 1kg' },
    variants: [
      { label: { ar: 'ربع كيلو', en: '¼ kg', zh: '250克' }, price: 210 },
      { label: { ar: 'نصف كيلو', en: '½ kg', zh: '500克' }, price: 395 },
      { label: { ar: 'كيلو', en: '1 kg', zh: '1公斤' }, price: 760 }
    ],
    name: { ar: 'شيش طاووق مشوي على الفحم', en: 'Charcoal Shish Tawook', zh: '秘制炭烤鸡肉串' },
    desc: {
      ar: 'أوراك دجاج متبلة بالزبادي والليمون والبابريكا، مشوية مع الفلفل الألوان وتقدم مع ثومية وأرز بسمتي.',
      en: 'Yogurt, citrus & sweet-paprika marinated chicken skewers flame-grilled with charred bell peppers & garlic cream.',
      zh: '酸奶柠檬腌制的鲜嫩鸡腿肉串，配彩椒炭烤与绵密蒜泥酱（不吃羊肉首选）。'
    }
  },
  {
    id: 'half-chicken-meal',
    category: 'kebab',
    price: 215,
    available: true,
    featured: false,
    image: 'assets/images/dish-chicken-grill.jpg',
    tags: ['bestseller'],
    portion: { ar: 'نصف فرخة فحم + أرز وسلطات', en: 'Half Charcoal Chicken + Sides', zh: '半只炭烤嫩鸡套餐' },
    name: { ar: 'فراخ شيش مشوية على الفحم', en: 'Spatchcock Charcoal Chicken', zh: '埃及秘制炭火烤半鸡' },
    desc: {
      ar: 'نصف فرخة بلدي متبلة بالأعشاب والليمون ومشوية ببطء فوق الجمر، تقدم مع أرز مبهر وبطاطس وطحينة.',
      en: 'Half chicken marinated in Egyptian herbs & lemon, slow-grilled over embers. Served with spiced rice, fries & tahini.',
      zh: '埃及香草柠檬腌制嫩鸡，炭火慢烤外皮金黄焦香，配香料米饭与烤饼。'
    }
  },

  // === KOFTA ===
  {
    id: 'charcoal-kofta',
    category: 'kofta',
    price: 255,
    available: true,
    featured: true,
    image: 'assets/images/dish-kebab-kofta.jpg',
    tags: ['bestseller', 'tour-fav'],
    portion: { ar: 'ربع / نصف / كيلو', en: '¼ kg / ½ kg / 1 kg', zh: '250g / 500g / 1kg' },
    variants: [
      { label: { ar: 'ربع كيلو (250 جم)', en: '¼ kg (250g)', zh: '¼ 公斤 (250克)' }, price: 255 },
      { label: { ar: 'نصف كيلو (500 جم)', en: '½ kg (500g)', zh: '½ 公斤 (500克)' }, price: 495 },
      { label: { ar: 'كيلو كامل (1000 جم)', en: '1 kg (1000g)', zh: '1 公斤 (1000克)' }, price: 960 }
    ],
    name: { ar: 'كفتة علاء الدين (كندوز وضاني)', en: 'Alaa El Din Signature Kofta', zh: '阿拉丁招牌炭烤肉串 (Kofta)' },
    desc: {
      ar: 'لحم بلدي طازج مفروم يومياً مع البقدونس وخلطة بهارات علاء الدين السرية، مشوية على الأسياخ العريضة.',
      en: 'Fresh daily-minced beef & lamb blended with parsley and our secret oriental spice mix, hand-pressed onto broad iron skewers.',
      zh: '每日现剁鲜牛肉与羊肉混合欧芹与秘制香料，穿铁签纯炭火现烤，蘸芝麻酱一绝！'
    },
    story: { ar: 'الأكثر مبيعاً في شيراتون! لفّها في عيش بلدي ساخن مع طحينة وبقدونس.', en: 'Sheraton’s #1 bestseller — wrap inside hot baladi bread with parsley and roasted sesame tahini.', zh: '喜来登本地人气第一名！' }
  },
  {
    id: 'kofta-hawawshi',
    category: 'kofta',
    price: 115,
    available: true,
    featured: true,
    image: 'assets/images/dish-hawawshi.jpg',
    tags: ['bestseller', 'tour-fav'],
    portion: { ar: 'رغيف كامل على الفحم', en: 'Whole Charcoal Loaf', zh: '整张炭烤牛肉饼' },
    name: { ar: 'حواوشي علاء الدين على الفحم', en: 'Charcoal-Grilled Hawawshi', zh: '埃及炭烤牛肉馅饼 (Hawawshi)' },
    desc: {
      ar: 'عيش بلدي مقرمش محشو بلحم مفروم متبل بالبصل والفلفل، مشوي مباشرة على الفحم مع طحينة ومخلل.',
      en: 'Cairo’s legendary crispy pita stuffed with spiced minced beef, onions & peppers, toasted directly over hot charcoal.',
      zh: '埃及国民炭烤牛肉锅盔！外皮金黄酥脆、内馅鲜嫩多汁，中国游客一致好评！'
    }
  },

  // === TARB & LAMB CHOPS ===
  {
    id: 'lamb-tarb',
    category: 'tarb',
    price: 295,
    available: true,
    featured: true,
    image: 'assets/images/dish-tarb-chops.jpg',
    tags: ['bestseller', 'tour-fav'],
    portion: { ar: 'ربع / نصف / كيلو', en: '¼ kg / ½ kg / 1 kg', zh: '250g / 500g / 1kg' },
    variants: [
      { label: { ar: 'ربع كيلو (250 جم)', en: '¼ kg (250g)', zh: '¼ 公斤 (250克)' }, price: 295 },
      { label: { ar: 'نصف كيلو (500 جم)', en: '½ kg (500g)', zh: '½ 公斤 (500克)' }, price: 570 },
      { label: { ar: 'كيلو كامل (1000 جم)', en: '1 kg (1000g)', zh: '1 公斤 (1000克)' }, price: 1120 }
    ],
    name: { ar: 'طرب ضاني مشوي مقرمش', en: 'Golden Crispy Egyptian Tarb', zh: '埃及黄金网油烤肉卷 (Tarb)' },
    desc: {
      ar: 'أصابع كفتة بلدي ملفوفة في منديل الضاني الرقيق، مشوية حتى تصبح ذهبية مقرمشة وتذوب بالنكهة.',
      en: 'Egypt’s prized delicacy: spiced kofta rolls wrapped in delicate lamb caul fat, grilled over glowing embers until golden and crackling.',
      zh: '来埃及必尝的特色绝味！秘制肉卷裹上薄羊网油炭烤至金黄酥脆，咬下瞬间爆汁！'
    }
  },
  {
    id: 'lamb-chops',
    category: 'tarb',
    price: 360,
    available: true,
    featured: true,
    image: 'assets/images/dish-tarb-chops.jpg',
    tags: ['bestseller'],
    portion: { ar: 'ربع / نصف / كيلو', en: '¼ kg / ½ kg / 1 kg', zh: '250g / 500g / 1kg' },
    variants: [
      { label: { ar: 'ربع كيلو', en: '¼ kg', zh: '250克' }, price: 360 },
      { label: { ar: 'نصف كيلو', en: '½ kg', zh: '500克' }, price: 700 },
      { label: { ar: 'كيلو كامل', en: '1 kg', zh: '1公斤' }, price: 1360 }
    ],
    name: { ar: 'ريش ضاني بلدي (ريش فحم)', en: 'Charcoal Lamb Chops (Reesh)', zh: '炭烤精品埃及羊排' },
    desc: {
      ar: 'ريش ضاني صغيرة طرية متبلة بالملح البحري والفلفل والأعشاب مع بصل بالسماق المشوي.',
      en: 'Succulent young Egyptian lamb ribs seared over open wood charcoal, finished with tangy sumac onions.',
      zh: '精选鲜嫩小羊排，炭火现烤锁住丰盈肉汁，搭配酸香漆树粉洋葱丝。'
    }
  },

  // === SIDES ===
  {
    id: 'lamb-fattah',
    category: 'sides',
    price: 390,
    available: true,
    featured: true,
    image: 'assets/images/dish-fattah-tagine.jpg',
    tags: ['tour-fav'],
    portion: { ar: 'طبق ملكي كبير', en: 'Royal Sharing Dish', zh: '埃及国宴大份' },
    name: { ar: 'فتة موزة ضاني بالخل والثوم', en: 'Royal Lamb Shank Fattah', zh: '埃及蒜醋烤羊腿抓饭 (Fattah)' },
    desc: {
      ar: 'موزة ضاني محمرة فوق طبقات العيش المحمص بالسمن البلدي والأرز الأبيض وصلصة الثوم والخل المصرية.',
      en: 'Slow-braised lamb shank crowning crispy buttered bread, fluffy rice, and aromatic garlic-vinegar tomato sauce.',
      zh: '传承百年的埃及庆典主菜！脱骨软嫩羊小腿搭配酥脆黄油烤饼、香米与蒜醋番茄酱。'
    }
  },
  {
    id: 'oxtail-tagine',
    category: 'sides',
    price: 365,
    available: true,
    featured: false,
    image: 'assets/images/dish-fattah-tagine.jpg',
    tags: ['bestseller'],
    portion: { ar: 'طاجن فخار ساخن', en: 'Bubbling Clay Pot', zh: '陶土慢炖砂锅' },
    name: { ar: 'طاجن عكاوي بالبصل المكرمل', en: 'Braised Oxtail Clay Tagine', zh: '埃及慢炖焦糖洋葱牛尾砂锅' },
    desc: {
      ar: 'عكاوي مطهوة ببطء في الفخار بالفرن مع البصل المكرمل والتوابل الشرقية الدافئة.',
      en: 'Fall-off-the-bone oxtail slow-cooked in traditional Egyptian clay with caramelized onions & warm spices.',
      zh: '陶土砂锅低温慢焖牛尾，汤汁醇厚浓郁，配白米饭超符合中国胃！'
    }
  },
  {
    id: 'mezze-trio',
    category: 'sides',
    price: 85,
    available: true,
    featured: false,
    image: 'assets/images/dish-soups-mezze.jpg',
    tags: ['tour-fav'],
    portion: { ar: 'طحينة + بابا غنوج + ورق عنب + عيش', en: 'Dips + Grape Leaves + Pita', zh: '经典开胃拼盘 + 热烤饼' },
    name: { ar: 'تشكيلة مقبلات وشوربة لسان عصفور', en: 'Royal Mezze Trio & Orzo Soup', zh: '埃及经典开胃三拼与米型面汤' },
    desc: {
      ar: 'طحينة بالكمون، بابا غنوج مدخن على الفحم، ورق عنب بالليمون وشوربة لسان عصفور ساخنة مع عيش بلدي.',
      en: 'Velvety Tahini, smoky Baba Ghanoush, lemon stuffed grape leaves & golden Egyptian Orzo soup with puffed warm bread.',
      zh: '浓香芝麻酱、炭火烟熏烤茄泥、柠檬葡萄叶卷配暖胃米型面汤与刚出炉热饼。'
    }
  },

  // === DRINKS & SWEETS ===
  {
    id: 'iced-karkadeh',
    category: 'drinks',
    price: 55,
    available: true,
    featured: true,
    image: 'assets/images/dish-drinks-sweets.jpg',
    tags: ['bestseller', 'tour-fav'],
    portion: { ar: 'كأس مثلج بالنعناع', en: 'Chilled Ruby Glass', zh: '冰镇红宝石大杯' },
    name: { ar: 'كركديه أسواني مثلج بالنعناع', en: 'Iced Aswan Hibiscus (Karkadeh)', zh: '阿斯旺冰镇洛神花茶' },
    desc: {
      ar: 'مشروب الفراعنة الأحمر الياقوتي المنعش من زهور الكركديه الأسواني مع النعناع الطازج.',
      en: 'Egypt’s iconic ruby-red hibiscus flower infusion served over ice with fresh mint — bright, tangy & refreshing.',
      zh: '“法老之饮”天然洛神花冰茶，酸甜爽口、配炭烤超级解腻！'
    }
  },
  {
    id: 'fresh-mango',
    category: 'drinks',
    price: 75,
    available: true,
    featured: true,
    image: 'assets/images/dish-drinks-sweets.jpg',
    tags: ['bestseller', 'tour-fav'],
    portion: { ar: 'طبيعي ١٠٠٪ كثيف', en: '100% Pure Egyptian Mango', zh: '100% 鲜榨埃及浓芒果汁' },
    name: { ar: 'عصير مانجو مصري فريش', en: 'Pure Egyptian Mango Nectar', zh: '埃及鲜榨浓稠芒果汁' },
    desc: {
      ar: 'مانجو مصري طبيعي ١٠٠٪ كثيف وحلو بدون أي إضافات — أشهر مشروب يعشقه زوار القاهرة.',
      en: 'Spoon-thick 100% pure Egyptian mango juice — honeyed, vibrant, and world-famous among Cairo visitors.',
      zh: '小红书狂推的来埃必喝！100%纯果肉鲜榨，香甜绵密如奶昔。'
    }
  },
  {
    id: 'om-ali',
    category: 'drinks',
    price: 95,
    available: true,
    featured: true,
    image: 'assets/images/dish-drinks-sweets.jpg',
    tags: ['bestseller'],
    portion: { ar: 'طاجن فخار ساخن بالمكسرات', en: 'Warm Clay Bowl with Nuts', zh: '热烤陶碗坚果甜点' },
    name: { ar: 'طاجن أم علي الملكي بالمكسرات', en: 'Royal Warm Om Ali', zh: '埃及皇家温热坚果布丁 (Om Ali)' },
    desc: {
      ar: 'رقائق جلاش مقرمشة في الحليب والقشطة البلدي ومزينة بالفستق واللوز المحمص وجوز الهند.',
      en: 'Flaky pastry baked in warm sweetened milk and clotted cream, crowned with roasted pistachios, almonds & coconut.',
      zh: '千层酥皮浸泡温热鲜奶与奶油烤至金黄，撒满开心果与杏仁，埃及宫廷招牌甜点。'
    }
  }
];

// 4 Interactive 3D Signature Dishes (controls the Three.js Showcase stage!)
window.ALAA_SHOWCASE_DISHES = [
  {
    id: 'lamb-kebab',
    modelType: 'kebab',
    accentColor: '#E84A1A',
    badge: { ar: 'توقيع الشيف', en: 'Chef’s Crown', zh: '主厨镇店' },
    name: { ar: 'سيخ الكباب الضاني الملكي', en: 'Royal Baladi Lamb Skewer', zh: '皇家炭烤羊腿肉大串' },
    subtitle: { ar: 'تتبيلة ٢٤ ساعة • شواء على فحم طبيعي', en: '24-Hour Oriental Marinade • Wood Charcoal Seared', zh: '24小时秘制腌制 · 纯果木炭现烤' },
    desc: {
      ar: 'قطع منتقاة من لحم الضاني البلدي الطازج تُشوى ببطء فوق جمر الفحم لتحتفظ بعصارتها الغنية ونكهة الشواء الشرقية الأصيلة.',
      en: 'Hand-trimmed Egyptian Baladi lamb cubes threaded with charred peppers and roasted tomatoes, turned slowly over glowing hardwood embers.',
      zh: '精选埃及本地鲜嫩羊腿肉，搭配烤甜椒与樱桃番茄穿签，在炽热果木炭上缓慢翻烤至外焦里嫩。'
    },
    specs: [
      { label: { ar: 'درجة الفحم', en: 'Ember Heat', zh: '炭火温度' }, val: '380°C' },
      { label: { ar: 'التتبيل', en: 'Marinade', zh: '秘制腌制' }, val: '24 hrs' },
      { label: { ar: 'السعر يبدأ من', en: 'From', zh: '起售价' }, val: '340 EGP' }
    ]
  },
  {
    id: 'lamb-tarb',
    modelType: 'tarb',
    accentColor: '#DFAA42',
    badge: { ar: 'تراث مصري', en: 'Cairo Delicacy', zh: '埃及特色绝味' },
    name: { ar: 'طرب علاء الدين الذهبي المقرمش', en: 'Golden Crispy Egyptian Tarb', zh: '黄金酥脆网油烤肉卷 (Tarb)' },
    subtitle: { ar: 'قرمشة ذهبية من الخارج • طراوة لا تُقاوم من الداخل', en: 'Crackling Gold Exterior • Melt-in-Mouth Core', zh: '外皮金黄酥脆 · 内里鲜嫩爆汁' },
    desc: {
      ar: 'أيقونة الكبابجية المصريين: كفتة بلدي ملفوفة بمنديل الضاني الرقيق تذوب فوق الفحم لتمنحك طبقة ذهبية مقرمشة ونكهة أسطورية.',
      en: 'An authentic Cairo delicacy — hand-spiced kofta wrapped in delicate lamb caul fat that bastes itself over open fire into a crackling golden crust.',
      zh: '开罗烤肉行家最爱的传奇美味，羊网油在炭火中化作香脆金衣，牢牢锁住鲜美肉汁。'
    },
    specs: [
      { label: { ar: 'القوام', en: 'Texture', zh: '口感' }, val: 'Crispy Gold' },
      { label: { ar: 'النوع', en: 'Cut', zh: '选材' }, val: '100% Baladi' },
      { label: { ar: 'السعر يبدأ من', en: 'From', zh: '起售价' }, val: '295 EGP' }
    ]
  },
  {
    id: 'charcoal-kofta',
    modelType: 'kofta',
    accentColor: '#D95D24',
    badge: { ar: 'الأكثر طلباً', en: '#1 Best Seller', zh: '人气第一名' },
    name: { ar: 'كفتة علاء الدين على الأسياخ العريضة', en: 'Signature Broad-Skewer Kofta', zh: '阿拉丁招牌宽签炭烤肉串' },
    subtitle: { ar: 'مفرومة طازجة يومياً • توابل علاء الدين السرية', en: 'Fresh Daily Mince • Secret Sheraton Spice Blend', zh: '每日现剁鲜肉 · 喜来登秘制香料' },
    desc: {
      ar: 'تُفرم يومياً في مطبخنا مع البقدونس الطازج والبهارات الشرقية الدافئة وتُشكل يدوياً على أسياخ الحديد العريضة.',
      en: 'Prepared fresh every morning with aromatic herbs and warm Egyptian spices, thumb-ribbed onto broad iron skewers for maximum smoky char.',
      zh: '每天清晨新鲜现剁，手工捏压在宽铁签上炭火急烤，搭配芝麻酱与热饼堪称绝配。'
    },
    specs: [
      { label: { ar: 'الطزاجة', en: 'Freshness', zh: '新鲜度' }, val: 'Daily Cut' },
      { label: { ar: 'الضيافة', en: 'Served With', zh: '标配' }, val: 'Tahini + Pita' },
      { label: { ar: 'السعر يبدأ من', en: 'From', zh: '起售价' }, val: '255 EGP' }
    ]
  },
  {
    id: 'aladdin-royal-platter',
    modelType: 'platter',
    accentColor: '#22B8CF',
    badge: { ar: 'مفضل للسياح', en: 'Tourists’ Favorite', zh: '游客必点' },
    name: { ar: 'صينية علاء الدين الملكية المشكلة', en: 'Alaa El Din Royal Brass Platter', zh: '阿拉丁皇家铜盘什锦盛宴' },
    subtitle: { ar: 'تجربة القاهرة الكاملة في صينية نحاس فاخرة', en: 'The Complete Cairo Grill Experience on Hammered Brass', zh: '一盘尽享开罗炭烤精髓' },
    desc: {
      ar: 'وليمة متكاملة تجمع الكباب والكفتة والشيش طاووق والحواوشي وورق العنب لتجربة ضيافة علاء الدين بأبهى صورة.',
      en: 'A lavish royal tasting of lamb kebab, signature kofta, shish tawook, crispy hawawshi & grape leaves served on traditional brass.',
      zh: '汇聚羊肉块、肉串、烤鸡、烤肉馅饼与葡萄叶卷的丰盛铜盘盛宴，拍照发圈超震撼！'
    },
    specs: [
      { label: { ar: 'الأصناف', en: 'Variety', zh: '菜品数' }, val: '7+ Flavors' },
      { label: { ar: 'يكفي', en: 'Serves', zh: '分量' }, val: '1–2 Guests' },
      { label: { ar: 'السعر', en: 'Price', zh: '售价' }, val: '495 EGP' }
    ]
  }
];

window.ALAA_GALLERY = [
  {
    img: 'assets/images/hero-aladdin-feast.jpg',
    title: { ar: 'ولائم الفحم الملكية', en: 'Ember-Lit Royal Feasts', zh: '皇家炭火烤肉盛宴' },
    sub: { ar: 'شواء حي يومياً في شيراتون', en: 'Live charcoal fire daily in Sheraton', zh: '每日纯炭火现烤' }
  },
  {
    img: 'assets/images/dish-aladdin-platter.jpg',
    title: { ar: 'صينية علاء الدين النحاسية', en: 'Hammered Brass Royal Platter', zh: '阿拉丁标志性大拼盘' },
    sub: { ar: 'كباب، كفتة، حواوشي وورق عنب', en: 'Kebab, Kofta, Hawawshi & Grape Leaves', zh: '一次尝遍埃及风味' }
  },
  {
    img: 'assets/images/dish-kebab-kofta.jpg',
    title: { ar: 'أسياخ الكباب والكفتة الطازجة', en: 'Sizzling Kebab & Kofta Skewers', zh: '滋滋冒香羊肉串与肉丸串' },
    sub: { ar: 'لحوم بلدي طازجة ١٠٠٪ حلال', en: '100% Halal Daily Fresh Baladi Cuts', zh: '100%清真每日鲜切' }
  },
  {
    img: 'assets/images/dish-tarb-chops.jpg',
    title: { ar: 'الطرب الذهبي والريش الضاني', en: 'Golden Tarb & Lamb Chops', zh: '黄金网油卷与精品羊排' },
    sub: { ar: 'قرمشة الفحم ونكهة لا تُنسى', en: 'Crackling embers & sumac onions', zh: '炭火焦香满口爆汁' }
  },
  {
    img: 'assets/images/dish-hawawshi.jpg',
    title: { ar: 'حواوشي الفحم المقرمش', en: 'Crispy Charcoal Hawawshi', zh: '埃及国民炭烤牛肉馅饼' },
    sub: { ar: 'المفاجأة الأحب لضيوف القاهرة', en: 'Cairo’s beloved street-food legend', zh: '中国游客一致好评' }
  },
  {
    img: 'assets/images/dish-fattah-tagine.jpg',
    title: { ar: 'الفتة الملكية وطاجن العكاوي', en: 'Lamb Fattah & Clay Oxtail Tagine', zh: '国宴羊腿抓饭与牛尾砂锅' },
    sub: { ar: 'دفء المطبخ المصري الأصيل', en: 'Slow-cooked Egyptian heritage dishes', zh: '传统陶土慢炖鲜香' }
  },
  {
    img: 'assets/images/dish-drinks-sweets.jpg',
    title: { ar: 'كركديه، مانجو فريش وأم علي', en: 'Karkadeh, Mango & Warm Om Ali', zh: '洛神花茶、鲜榨芒果与布丁' },
    sub: { ar: 'ختام شرقي ساحر لسهرة القاهرة', en: 'A sweet Cairo finale with roasted nuts', zh: '开罗之夜完美甜蜜收尾' }
  }
];

window.ALAA_REVIEWS = [
  {
    name: 'أحمد المنشاوي',
    origin: { ar: 'شيراتون، القاهرة', en: 'Sheraton, Cairo', zh: '开罗本地食客' },
    stars: 5,
    quote: {
      ar: 'أحلى كباب وطرب في مساكن شيراتون! اللحمة بلدي طازجة فعلاً وطعم الفحم أصيل، والمنيو الجديد بالمصباح السحري خلى الأولاد والعائلة في قمة السعادة.',
      en: 'Hands down the best charcoal kebab and crispy tarb in Sheraton! Fresh Baladi meat, fast service, and the new Magic Lamp digital menu amazed our whole family.',
      zh: '喜来登区最正宗的炭烤羊肉和网油卷！肉质超级新鲜，全新的神灯互动菜单让全家人都玩得很开心。'
    }
  },
  {
    name: '林小满 (Lin Xiaoman)',
    origin: { ar: 'شنغهاي • زائرة للقاهرة', en: 'Shanghai • Cairo Tour Group', zh: '上海 · 开罗旅行团游客' },
    stars: 5,
    quote: {
      ar: 'كنا نازلين في فندق راديسون بلو ولقينا مطعم علاء الدين! انبهرنا إن المنيو فيه لغة صينية وأسعار تقريبية باليوان وبطاقة عربية نوريها للنادل. المانجو والحواوشي تحفة!',
      en: 'We stayed at Radisson Blu nearby and found Alaa El Din! Having a full Chinese menu with CNY estimates and the big Arabic Waiter Card made ordering effortless. The Hawawshi & Mango juice were unforgettable!',
      zh: '住在旁边丽笙酒店发现的宝藏餐厅！居然有超贴心的中文图文菜单、人民币参考价，还能一键生成阿语大字点单卡给服务员看！炭烤牛肉饼和鲜榨芒果汁绝了！'
    }
  },
  {
    name: 'Sarah & Mark H.',
    origin: { ar: 'لندن • المملكة المتحدة', en: 'London, UK', zh: '英国伦敦游客' },
    stars: 5,
    quote: {
      ar: 'أول عشاء لنا في مصر بعد المطار ولا يمكن نسيانه! فركنا المصباح السحري وطلع لنا الجني باختيار الفتة والمشويات والكركديه المثلج — ضيافة مصرية ٥ نجوم!',
      en: 'Our very first dinner in Egypt right after landing at Cairo Airport — rubbing the Magic Lamp recommended Lamb Fattah, Royal Platter & Iced Karkadeh. Warmest 5-star Cairo hospitality!',
      zh: '刚下开罗飞机在埃及吃的第一顿晚餐！擦亮神灯推荐的羊腿抓饭、皇家拼盘和洛神花茶都超惊艳，五星级埃及热情服务！'
    }
  },
  {
    name: '陈伟 (Chen Wei)',
    origin: { ar: 'بكين • مرشد سياحي', en: 'Beijing • Tour Leader', zh: '北京 · 埃及专线领队' },
    stars: 5,
    quote: {
      ar: 'كمرشد لمجموعات سياحية صينية في القاهرة، صينية علاء الدين للوفود والمنيو الصيني وفروا علينا وقتاً كبيراً والضيوف أحبوا صور التذكار والشاي بالنعناع!',
      en: 'As a tour leader bringing groups near Cairo Airport, the Grand Tour Feast platter and instant Chinese QR menu save so much time — guests love the Arabic phrasebook & free mint tea ticket!',
      zh: '作为常带中国团来开罗的领队，阿拉丁的旅游团大烤盘和中文扫码点餐太省心了，客人们都很喜欢小猴阿布的彩蛋和免费薄荷茶！'
    }
  }
];

window.ALAA_I18N = {
  ar: {
    dir: 'rtl',
    navStory: 'حكايتنا',
    navMenu: 'المنيو',
    navShowcase: 'العرض ثلاثي الأبعاد',
    navGallery: 'المعرض',
    navReviews: 'الآراء',
    navLocation: 'الموقع',
    badgeHalal: 'حلال ١٠٠٪ • لحوم بلدي يومياً',
    badgeNearAirport: 'شيراتون المطار • بجوار راديسون بلو',
    heroEyebrow: 'كبابجي ومشويات علاء الدين • القاهرة',
    heroTitle: 'سِحر الشواء الملكي على جمر الفحم الأصيل',
    heroSubtitle: 'حكاية شرقية من النار والتوابل والضيافة المصرية في قلب شيراتون المطار — تفاعل مع السيخ ثلاثي الأبعاد، افرك المصباح السحري، واطلب فوراً بالعربية أو الإنجليزية أو الصينية.',
    ctaOrderNow: 'اطلب الآن',
    ctaRubLamp: 'افرك المصباح السحري',
    scrollHint: 'اسحب للأسفل لاكتشاف السحر',
    storyEyebrow: 'حكاية النار والضيافة',
    storyTitle: 'لحوم بلدي طازجة يومياً، وشواء على فحم الخشب الطبيعي',
    storyP1: 'في ٥٧ صقر قريش بمساكن شيراتون، تبدأ حكاية كل صباح بانتقاء أجود قطع الضاني والكندوز البلدي الطازج، وتتبيلها بخلطة علاء الدين الشرقية السرية.',
    storyP2: 'نؤمن أن الكبابجي الحقيقي فنٌ يجمع بين حرارة الجمر المتوهج، الصبر في التسوية، وكرم الضيافة المصرية التي ترحب بأهل القاهرة وضيوفها من حول العالم — وخاصة الوفود الصينية والسياح القادمين عبر مطار القاهرة.',
    stat1Num: '100%', stat1Lbl: 'لحوم بلدي حلال طازجة يومياً',
    stat2Num: '380°C', stat2Lbl: 'جمر فحم طبيعي حي',
    stat3Num: '3 لغات', stat3Lbl: 'عربي • English • 中文 للسياح',
    lampEyebrow: 'مفاجأة علاء الدين التفاعلية',
    lampTitle: 'افرك المصباح السحري ليختار لك الجني وجبتك!',
    lampDesc: 'اسحب على المصباح (أو اضغط) لإيقاظ جني علاء الدين واكتشاف تشكيلة مثالية مع تذكرة ضيافة ذهبية!',
    lampSummonBtn: 'استدعاء الجني الآن',
    moodFirst: 'أول مرة أكل مصري',
    moodGroup: 'وليمة عائلة / وفد',
    moodMeat: 'عشاق الكباب والطرب',
    moodChicken: 'فراخ ومشويات خفيفة',
    genieAddCombo: 'أضف تشكيلة الجني لطلبك',
    menuEyebrow: 'قائمة الشواء الملكية',
    menuTitle: 'تذوّق أسرار شواية علاء الدين',
    searchPlaceholder: 'ابحث عن كباب، كفتة، طرب، حواوشي، مانجو...',
    abuPrompt: 'اضغط على «أبو» لسر الأكل المصري!',
    addToOrder: 'أضف للطلب',
    egp: 'ج.م',
    approx: 'تقريباً',
    soldOut: 'غير متوفر حالياً',
    showcaseEyebrow: 'مسرح الأطباق التفاعلي 3D',
    showcaseTitle: 'استكشف أطباق التوقيع بتقنية ثلاثية الأبعاد',
    showcaseHint: 'اسحب لتدوير الطبق ثلاثي الأبعاد أو اختر صنفاً بالأسفل',
    galleryEyebrow: 'معرض الجمر والنكهات',
    galleryTitle: 'لمحات من مطبخ علاء الدين الحي',
    reviewsEyebrow: 'قالوا عن علاء الدين',
    reviewsTitle: 'ضيوف من القاهرة والعالم يروون تجربتهم',
    reviewCta: 'اترك تقييماً ٥ نجوم على جوجل',
    locationEyebrow: 'زورونا في شيراتون المطار',
    locationTitle: 'الموقع، مواعيد العمل، والحجز السريع',
    hoursTitle: 'ساعات العمل',
    phonesTitle: 'أرقام التليفون والدليفري',
    directionsBtn: 'افتح في خرائط جوجل',
    adminBtn: 'لوحة تحكم الإدارة (لصاحب المطعم)',
    trayTitle: 'سجادة طلباتك',
    trayEmpty: 'سلتك فارغة حالياً — أضف أطباقاً من المنيو أو اسأل الجني!',
    tableNumberLabel: 'رقم الطاولة (اختياري)',
    spiceLabel: 'درجة الشطة',
    spiceNone: 'بدون شطة',
    spiceMild: 'متوسط',
    spiceHot: 'حار',
    notesLabel: 'ملاحظات خاصة',
    showWaiterBtn: 'بطاقة الطلب الكبيرة للنادل (عربي)',
    whatsappBtn: 'إرسال الطلب عبر واتساب',
    totalLabel: 'الإجمالي التقديري',
    clearTray: 'مسح السلة',
    waiterCardTitle: 'بطاقة الطلب للنادل',
    waiterCardHint: 'اعرض هذه الشاشة للنادل — مكتوبة بحجم كبير باللغة العربية',
    close: 'إغلاق',
    viewOrder: 'إتمام الطلب / واتساب',
    itemsCount: 'أصناف',
    loaderText: 'جاري إشعال الجمر السحري...'
  },
  en: {
    dir: 'ltr',
    navStory: 'Our Story',
    navMenu: 'Menu',
    navShowcase: '3D Showcase',
    navGallery: 'Gallery',
    navReviews: 'Reviews',
    navLocation: 'Location',
    badgeHalal: '100% Halal • Fresh Daily Baladi Meat',
    badgeNearAirport: 'Sheraton El Matar • Near Radisson Blu',
    heroEyebrow: 'Alaa El Din Kababgy • Cairo',
    heroTitle: 'Royal Oriental Charcoal Grilling Reimagined',
    heroSubtitle: 'An atmospheric symphony of glowing hardwood embers, daily fresh Egyptian Baladi cuts, and warm Cairo hospitality in Sheraton — spin the 3D skewer, rub the Magic Lamp, or order instantly via WhatsApp.',
    ctaOrderNow: 'Order Now',
    ctaRubLamp: 'Rub the Magic Lamp',
    scrollHint: 'Scroll to ignite the experience',
    storyEyebrow: 'Our Heritage & Fire',
    storyTitle: 'Fresh Baladi Meat Daily, Seared Over Living Wood Charcoal',
    storyP1: 'At 57 Saqr Quraish in Sheraton El Matar, every morning begins with hand-selecting the finest Egyptian Baladi lamb and beef cuts, marinated overnight in Alaa El Din’s secret oriental spice blend.',
    storyP2: 'True Kababgy craft lives in the glow of natural charcoal, patient fire-turning, and Cairo’s legendary warmth — welcoming local families and international travelers & tour groups arriving from Cairo Airport.',
    stat1Num: '100%', stat1Lbl: 'Halal Fresh Daily Cuts',
    stat2Num: '380°C', stat2Lbl: 'Living Wood Charcoal Embers',
    stat3Num: '3 Langs', stat3Lbl: 'Arabic • English • 中文 Ready',
    lampEyebrow: 'Interactive Aladdin Surprise',
    lampTitle: 'Rub the Magic Lamp for Chef Genie’s Feast!',
    lampDesc: 'Swipe across the brass lamp (or tap) to summon our Little Blue Genie, unlock a tailored Cairo feast, and claim a Golden Hospitality Ticket!',
    lampSummonBtn: 'Summon the Genie',
    moodFirst: 'First Time in Egypt',
    moodGroup: 'Tour Group / Family',
    moodMeat: 'Kebab & Tarb Lover',
    moodChicken: 'Chicken & Mild',
    genieAddCombo: 'Add Genie’s Combo to Order',
    menuEyebrow: 'The Royal Charcoal Menu',
    menuTitle: 'Savor the Fire of Alaa El Din',
    searchPlaceholder: 'Search kebab, kofta, tarb, hawawshi, mango...',
    abuPrompt: 'Tap Abu the Monkey for a Cairo food secret!',
    addToOrder: 'Add to Order',
    egp: 'EGP',
    approx: 'approx.',
    soldOut: 'Sold Out',
    showcaseEyebrow: 'Interactive 3D Dish Stage',
    showcaseTitle: 'Inspect Our Signatures in Live 3D',
    showcaseHint: 'Drag to rotate the 3D dish or switch signatures below',
    galleryEyebrow: 'Embers & Craft Gallery',
    galleryTitle: 'A Visual Feast From Our Sheraton Grill',
    reviewsEyebrow: 'Guest Testimonials',
    reviewsTitle: 'Loved by Cairo Locals & Global Travelers',
    reviewCta: 'Leave a 5-Star Google Review',
    locationEyebrow: 'Visit Us in Sheraton Cairo',
    locationTitle: 'Location, Hours & Instant Delivery',
    hoursTitle: 'Opening Hours',
    phonesTitle: 'Hotline & Delivery',
    directionsBtn: 'Open in Google Maps',
    adminBtn: 'Owner Admin Panel (PIN)',
    trayTitle: 'Your Magic Carpet Order',
    trayEmpty: 'Your order is empty — add dishes from the menu or ask the Genie!',
    tableNumberLabel: 'Table Number (optional)',
    spiceLabel: 'Spice Level',
    spiceNone: 'No Spicy',
    spiceMild: 'Medium',
    spiceHot: 'Spicy',
    notesLabel: 'Special Notes',
    showWaiterBtn: 'Show to Waiter (Giant Arabic Card)',
    whatsappBtn: 'Order via WhatsApp',
    totalLabel: 'Estimated Total',
    clearTray: 'Clear Order',
    waiterCardTitle: 'Show This Card to Your Waiter',
    waiterCardHint: 'Displayed in giant clear Arabic for effortless ordering',
    close: 'Close',
    viewOrder: 'View Order / WhatsApp',
    itemsCount: 'items',
    loaderText: 'Igniting the Royal Embers...'
  },
  zh: {
    dir: 'ltr',
    navStory: '品牌故事',
    navMenu: '炭烤菜单',
    navShowcase: '3D 招牌展示',
    navGallery: '美食画廊',
    navReviews: '食客评价',
    navLocation: '餐厅位置',
    badgeHalal: '100% 清真认证 · 每日鲜切',
    badgeNearAirport: '开罗喜来登机场区 · 丽笙酒店旁',
    heroEyebrow: '阿拉丁埃及炭烤餐厅 · 开罗',
    heroTitle: '皇家东方炭火烤肉 · 一千零一夜的开罗之夜',
    heroSubtitle: '坐落于开罗机场喜来登区，纯果木炭现烤牛羊肉串、黄金网油卷与皇家烤盘。滑动交互3D烤肉串、擦亮魔法神灯，一键生成阿语点单卡或 WhatsApp 下单！',
    ctaOrderNow: '立即点餐',
    ctaRubLamp: '擦亮魔法神灯',
    scrollHint: '向下滑动开启开罗炭火盛宴',
    storyEyebrow: '炭火匠心与传承',
    storyTitle: '每日清晨鲜切本地肉，纯天然果木炭慢火炽烤',
    storyP1: '在开罗喜来登萨克尔古莱什57号，每天清晨我们精选最新鲜的埃及本地羊腿肉与牛肉，用阿拉丁秘制东方香料腌制入味。',
    storyP2: '正宗埃及炭烤的灵魂在于炽热果木炭火与热情好客之道——热烈欢迎本地食客与经开罗机场抵埃的中国旅游团及自由行贵宾！',
    stat1Num: '100%', stat1Lbl: '清真每日鲜切牛羊肉',
    stat2Num: '380°C', stat2Lbl: '纯天然果木炭现烤',
    stat3Num: '3 种语言', stat3Lbl: '中文 · 英文 · 阿语无障碍',
    lampEyebrow: '阿拉丁独家神灯互动',
    lampTitle: '擦一擦神灯，让小蓝精灵为您推荐必吃组合！',
    lampDesc: '在神灯上滑动摩擦或轻点唤醒精灵，获取专属开罗必吃搭配与免费薄荷茶金券！',
    lampSummonBtn: '立即召唤神灯精灵',
    moodFirst: '第一次吃埃及菜',
    moodGroup: '旅游团 / 亲友聚餐',
    moodMeat: '羊肉与网油卷控',
    moodChicken: '不吃羊肉 · 嫩鸡推荐',
    genieAddCombo: '一键加入精灵推荐',
    menuEyebrow: '皇家炭火图文菜单',
    menuTitle: '地道开罗炭烤美食全览',
    searchPlaceholder: '搜索羊肉串、烤鸡、烤肉饼、芒果汁...',
    abuPrompt: '点一点小猴「阿布」，解锁开罗隐藏吃法！',
    addToOrder: '加入点单',
    egp: '埃镑',
    approx: '约合',
    soldOut: '今日售罄',
    showcaseEyebrow: '互动 3D 招牌菜舞台',
    showcaseTitle: '360° 3D 旋转赏味本店四大传奇菜品',
    showcaseHint: '可拖动旋转 3D 烤盘，或点击下方切换菜品',
    galleryEyebrow: '炭火视觉画廊',
    galleryTitle: '来自喜来登明火烤炉的诱人瞬间',
    reviewsEyebrow: '真实食客口碑',
    reviewsTitle: '开罗本地人与中国游客一致五星推荐',
    reviewCta: '前往 Google 留下五星好评',
    locationEyebrow: '开罗喜来登机场区门店',
    locationTitle: '地址导航、营业时间与快速预订',
    hoursTitle: '营业时间',
    phonesTitle: '订餐与外卖热线',
    directionsBtn: '打开谷歌地图导航',
    adminBtn: '餐厅老板管理后台 (PIN)',
    trayTitle: '我的魔毯点单车',
    trayEmpty: '点单车还是空的 — 在菜单点击「加入点单」或去擦亮神灯吧！',
    tableNumberLabel: '您的桌号（选填）',
    spiceLabel: '辣度选择',
    spiceNone: '不要辣',
    spiceMild: '微辣',
    spiceHot: '多加辣',
    notesLabel: '特别备注（如：不要羊肉、多加芝麻酱）',
    showWaiterBtn: '生成「向服务员展示」阿语大字点单卡',
    whatsappBtn: '通过 WhatsApp 发送订单',
    totalLabel: '预计总价',
    clearTray: '清空点单',
    waiterCardTitle: '请将此屏幕直接出示给服务员',
    waiterCardHint: '已自动转为超大号清晰阿拉伯语菜名，下单零误差',
    close: '关闭',
    viewOrder: '查看点单 / WhatsApp',
    itemsCount: '道菜',
    loaderText: '正在点燃皇家炭火...'
  }
};
