/* ==========================================================================
   Alaa El Din Kebabji & Grills — Master Trilingual Data & Default State
   Verified Sheraton El Matar, Cairo details + Authentic Egyptian Menu
   ========================================================================== */

window.ALAA_DEFAULT_CONFIG = {
  logoUrl: 'assets/images/alaa-el-din-logo.jpg',
  restaurantName: {
    ar: 'كبابجي ومشويات علاء الدين',
    en: 'Alaa El Din Kebabji & Grills',
    zh: '阿拉丁埃及炭烤餐厅'
  },
  tagline: {
    ar: 'ألف ليلة وليلة من طعم المشويات البلدي في شيراتون المطار',
    en: '1001 Flavors of Authentic Cairo Charcoal Grills',
    zh: '开罗机场喜来登 · 一千零一夜正宗埃及炭火烤肉'
  },
  address: {
    ar: '٥٧ عمارات صقر قريش، شارع النصر، مساكن شيراتون المطار، القاهرة (بجوار فندق راديسون بلو)',
    en: '57 Saqr Quraish, El Nasr St, Sheraton El Matar, Cairo (Near Radisson Blu)',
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
  rates: {
    cnyPerEgp: 0.145, // ~1 CNY ≈ 6.9 EGP (editable in Admin)
    usdPerEgp: 0.020  // ~1 USD ≈ 50 EGP (editable in Admin)
  },
  geniePromo: {
    enabled: true,
    code: 'GENIE-TEA',
    ar: 'أظهر هذه البطاقة الذهبية للنادل واحصل على شاي مصري بالنعناع ضيافة من علاء الدين مع وجبتك!',
    en: 'Show this Golden Lamp Ticket to your waiter for a complimentary Egyptian Mint Tea with your feast!',
    zh: '向服务员出示此神灯金券，点餐即免费获赠正宗埃及薄荷红茶一杯！'
  },
  adminPin: '1234'
};

window.ALAA_CATEGORIES = [
  { id: 'all',      ar: 'كل الأصناف',           en: 'All Dishes',        zh: '全部菜品' },
  { id: 'feasts',   ar: 'وجبات وصواني علاء الدين', en: 'Aladdin Feasts',    zh: '阿拉丁招牌盛宴' },
  { id: 'grills',   ar: 'مشويات على الفحم',      en: 'Charcoal Grills',   zh: '炭火现烤' },
  { id: 'tagines',  ar: 'الفتة والطواجن والمحاشي', en: 'Fattah & Tagines',  zh: '埃及砂锅与抓饭' },
  { id: 'hawawshi', ar: 'الحواوشي والسندوتشات',   en: 'Hawawshi & Wraps',  zh: '烤肉饼与卷饼' },
  { id: 'mezze',    ar: 'الشوربة والسلطات',      en: 'Soups & Mezze',     zh: '汤品与开胃菜' },
  { id: 'drinks',   ar: 'المشروبات والحلويات',    en: 'Drinks & Sweets',   zh: '饮品与甜点' }
];

window.ALAA_DEFAULT_MENU = [
  // === FEASTS & SIGNATURE PLATTERS ===
  {
    id: 'aladdin-royal-platter',
    category: 'feasts',
    price: 495,
    available: true,
    featured: true,
    image: 'assets/images/dish-aladdin-platter.jpg',
    tags: ['bestseller', 'tour-fav', 'halal'],
    portion: { ar: 'يكفي ١ - ٢ فرد', en: 'Serves 1–2', zh: '1–2人份' },
    name: {
      ar: 'طبق علاء الدين السحري',
      en: 'Alaa El Din Royal Platter',
      zh: '阿拉丁神灯皇家烤肉拼盘'
    },
    desc: {
      ar: 'تشكيلة المطعم الأشهر: كباب ضاني، كفتة مشوية، شيش طاووق، ربع فرخة فحم، حواوشي، ورق عنب، أرز بسمتي، بطاطس، عيش بلدي وسلطات.',
      en: 'Our signature royal feast: charcoal lamb kebab, juicy kofta, shish tawook, grilled chicken, crispy hawawshi, stuffed grape leaves, spiced rice, fries, baladi bread & salads.',
      zh: '本店镇店招牌：炭烤嫩羊肉串、秘制牛肉丸串、炭烤鸡肉串、炭烤鸡、埃及烤肉馅饼、葡萄叶卷，配香料米饭、薯条、埃及烤饼及沙拉。'
    },
    story: {
      ar: 'الطبق الذي يجمع أسرار شواية علاء الدين في صينية واحدة — مثالي لتجربة كل النكهات المصرية الأصيلة.',
      en: 'The ultimate single-platter tour of Egyptian charcoal grilling — created so first-time guests can taste every iconic flavor at once.',
      zh: '一次尝遍埃及经典炭烤的招牌大拼盘！最适合第一次来开罗的游客体验正宗本地风味。'
    }
  },
  {
    id: 'tour-group-feast',
    category: 'feasts',
    price: 1850,
    available: true,
    featured: true,
    image: 'assets/images/hero-aladdin-feast.jpg',
    tags: ['tour-fav', 'bestseller', 'group'],
    portion: { ar: 'صينية فاخرة تكفي ٤ - ٦ أفراد', en: 'Grand Tray • Serves 4–6', zh: '尊享大烤盘 · 4–6人份' },
    name: {
      ar: 'صينية علاء الدين للوفود والعائلات',
      en: 'Aladdin Grand Tour & Family Feast',
      zh: '阿拉丁旅游团 / 家庭尊享盛宴大烤盘'
    },
    desc: {
      ar: 'كيلو مشويات مشكل (كباب، كفتة، طرب، ريش ضاني) + فرخة كاملة على الفحم + ٢ حواوشي + محشي ورق عنب وممبار + أرز بالمكسرات + سلطات وعيش بلدي.',
      en: '1kg mixed charcoal grills (lamb kebab, kofta, tarb, lamb chops) + whole charcoal chicken + 2 hawawshi + grape leaves & mombar + nut basmati rice + full mezze spread & warm bread.',
      zh: '1公斤精选什锦炭烤（羊肉块、肉串、网油卷、羊排）+ 整只炭火烤鸡 + 2份埃及烤肉饼 + 葡萄叶卷与特色米肠 + 坚果米饭 + 全套埃及凉菜与热饼。'
    },
    story: {
      ar: 'مصممة خصيصاً للعائلات والمجموعات السياحية لتقديم وليمة مصرية لا تُنسى على مائدة واحدة.',
      en: 'Designed for families and tour groups visiting Cairo — arrives sizzling to the center of the table for an unforgettable shared feast.',
      zh: '专为来埃及的旅行团与亲友聚餐定制！整盘滋滋冒香端上桌，拍照超震撼，性价比极高。'
    }
  },
  {
    id: 'mix-grill-platter',
    category: 'feasts',
    price: 385,
    available: true,
    featured: false,
    image: 'assets/images/dish-kebab-kofta.jpg',
    tags: ['bestseller', 'halal'],
    portion: { ar: 'وجبة فردية مشبعة', en: 'Individual Platter', zh: '单人丰盛套餐' },
    name: {
      ar: 'طبق ميكس جريل مشويات',
      en: 'Cairo Classic Mix Grill',
      zh: '开罗经典综合炭烤套餐'
    },
    desc: {
      ar: 'تشكيلة لذيذة من الكفتة البلدي، الطرب الضاني، الشيش طاووق والممبار المحمر مع بطاطس وسلطة طحينة وخبز طازج.',
      en: 'Charcoal beef kofta, crispy lamb tarb, marinated shish tawook and golden mombar served with fries, creamy tahini & fresh baladi bread.',
      zh: '炭烤牛肉串、黄金网油烤肉卷、炭烤鸡肉串与香煎米肠，配薯条、芝麻酱及新鲜埃及烤饼。'
    },
    story: {
      ar: 'اختيار عشاق التنوع بين اللحم الضاني والكندوز والدجاج المشوي على الفحم الطبيعي.',
      en: 'A balanced sampler of Cairo’s most-ordered grill cuts, cooked over glowing natural wood charcoal.',
      zh: '牛、羊、鸡肉一网打尽的经典组合，全部采用天然果木炭现点现烤。'
    }
  },
  {
    id: 'half-chicken-meal',
    category: 'feasts',
    price: 215,
    available: true,
    featured: false,
    image: 'assets/images/dish-chicken-grill.jpg',
    tags: ['chicken', 'halal'],
    portion: { ar: 'نصف فرخة + أرز + بطاطس + سلطات', en: 'Half Chicken + Rice + Sides', zh: '半只烤鸡 + 米饭 + 配菜' },
    name: {
      ar: 'وجبة نصف فرخة مشوية على الفحم',
      en: 'Half Charcoal Chicken Meal',
      zh: '半只秘制炭烤嫩鸡套餐'
    },
    desc: {
      ar: 'نصف فرخة متبلة بالخلطة السرية ومشوية على الفحم، تقدم مع أرز بسمتي مبهر، بطاطس، ثومية، طحينة وعيش.',
      en: 'Half chicken marinated in Egyptian herbs & citrus, flame-grilled over charcoal. Served with spiced rice, fries, garlic dip, tahini & pita.',
      zh: '埃及香料腌制半只嫩鸡，炭火慢烤外焦里嫩，配香料米饭、薯条、蒜泥酱、芝麻酱与烤饼（不吃羊肉首选）。'
    },
    story: {
      ar: 'اختيار مثالي لمن يفضل الدجاج الطري المتبل بدون لحوم حمراء.',
      en: 'Juicy, smoky, and mildly spiced — a crowd-pleasing favorite for guests who prefer chicken over lamb.',
      zh: '风味温和鲜嫩，完全无膻味，深受不吃羊肉的客人与小朋友喜爱。'
    }
  },

  // === CHARCOAL GRILLS BY WEIGHT ===
  {
    id: 'lamb-kebab',
    category: 'grills',
    price: 340,
    available: true,
    featured: true,
    image: 'assets/images/dish-kebab-kofta.jpg',
    tags: ['lamb', 'bestseller', 'halal'],
    portion: { ar: 'ربع كيلو (متاح نصف / كيلو)', en: 'Quarter kg (250g)', zh: '250克（可选半公斤/1公斤）' },
    variants: [
      { label: { ar: 'ربع كيلو (250 جم)', en: '¼ kg (250g)', zh: '¼ 公斤 (250克)' }, price: 340 },
      { label: { ar: 'نصف كيلو (500 جم)', en: '½ kg (500g)', zh: '½ 公斤 (500克)' }, price: 660 },
      { label: { ar: 'كيلو كامل (1000 جم)', en: '1 kg (1000g)', zh: '1 公斤 (1000克)' }, price: 1280 }
    ],
    name: {
      ar: 'كباب ضاني بلدي على الفحم',
      en: 'Charcoal Lamb Kebab',
      zh: '炭烤鲜嫩埃及羊肉块'
    },
    desc: {
      ar: 'مكعبات لحم ضاني بلدي فاخرة متبلة بالبصل والبهارات المصرية ومشوية على الفحم الهادئ، تقدم مع الطماطم المشوية والطحينة والعيش.',
      en: 'Tender cuts of Egyptian Baladi lamb marinated overnight in onion juice and warm spices, char-grilled to smoky perfection with roasted tomatoes & tahini.',
      zh: '精选埃及本地鲜嫩羊腿肉，秘制洋葱香料腌制后纯炭火烤制，配烤番茄、芝麻酱及热烤饼。'
    },
    story: {
      ar: 'ملك المشويات المصرية — طري من الداخل ومشوي بنكهة الفحم الأصيلة.',
      en: 'The king of Cairo grill houses — extraordinarily tender inside with a fragrant charcoal crust.',
      zh: '埃及烤肉界的王者！肉质鲜嫩多汁，带有迷人的炭火焦香。'
    }
  },
  {
    id: 'charcoal-kofta',
    category: 'grills',
    price: 255,
    available: true,
    featured: true,
    image: 'assets/images/dish-kebab-kofta.jpg',
    tags: ['bestseller', 'tour-fav', 'halal'],
    portion: { ar: 'ربع كيلو (متاح نصف / كيلو)', en: 'Quarter kg (250g)', zh: '250克（可选半公斤/1公斤）' },
    variants: [
      { label: { ar: 'ربع كيلو (250 جم)', en: '¼ kg (250g)', zh: '¼ 公斤 (250克)' }, price: 255 },
      { label: { ar: 'نصف كيلو (500 جم)', en: '½ kg (500g)', zh: '½ 公斤 (500克)' }, price: 495 },
      { label: { ar: 'كيلو كامل (1000 جم)', en: '1 kg (1000g)', zh: '1 公斤 (1000克)' }, price: 960 }
    ],
    name: {
      ar: 'كفتة علاء الدين (كندوز وضاني)',
      en: 'Alaa El Din Signature Kofta',
      zh: '阿拉丁招牌炭烤牛肉丸串 (Kofta)'
    },
    desc: {
      ar: 'كفتة بلدي مفرومة طازجة بالبقدونس والتوابل الشرقية مشوية على الأسياخ فوق الفحم، تقدم مع سلطة الطحينة والعيش الساخن.',
      en: 'Hand-minced Egyptian beef & lamb kofta seasoned with parsley and aromatic spices, hand-pressed onto skewers and flame-grilled.',
      zh: '手工现剁牛羊肉混合欧芹与埃及香料，穿铁签炭火现烤，肉香浓郁，蘸芝麻酱配饼绝佳！'
    },
    story: {
      ar: 'الأكثر طلباً في شيراتون! جرب لفّها داخل العيش البلدي الساخن مع الطحينة والبقدونس.',
      en: 'Our #1 local favorite in Sheraton! Pro tip: wrap a hot kofta finger inside warm baladi bread with parsley and a generous dip of tahini.',
      zh: '喜来登本地回头客第一名！地道吃法：撕一块热烤饼夹上烤肉串和欧芹，蘸满芝麻酱一口咬下！'
    }
  },
  {
    id: 'lamb-tarb',
    category: 'grills',
    price: 295,
    available: true,
    featured: true,
    image: 'assets/images/dish-tarb-chops.jpg',
    tags: ['lamb', 'classic', 'tour-fav'],
    portion: { ar: 'ربع كيلو (متاح نصف / كيلو)', en: 'Quarter kg (250g)', zh: '250克（可选半公斤/1公斤）' },
    variants: [
      { label: { ar: 'ربع كيلو (250 جم)', en: '¼ kg (250g)', zh: '¼ 公斤 (250克)' }, price: 295 },
      { label: { ar: 'نصف كيلو (500 جم)', en: '½ kg (500g)', zh: '½ 公斤 (500克)' }, price: 570 },
      { label: { ar: 'كيلو كامل (1000 جم)', en: '1 kg (1000g)', zh: '1 公斤 (1000克)' }, price: 1120 }
    ],
    name: {
      ar: 'طرب ضاني مشوي مقرمش',
      en: 'Crispy Egyptian Tarb Rolls',
      zh: '埃及特色黄金网油烤肉卷 (Tarb)'
    },
    desc: {
      ar: 'أصابع كفتة بلدي ملفوفة بمنديل الضاني المشوي على الفحم حتى القرمشة الذهبية — نكهة مصرية لا تُقاوم.',
      en: 'A true Egyptian delicacy: spiced kofta rolls wrapped in delicate lamb caul fat that melts and crisps golden over hot charcoal.',
      zh: '来埃及必尝的特色美食！秘制肉馅包裹在薄如蝉翼的羊网油中炭火烤至金黄酥脆，咬开瞬间爆汁鲜香。'
    },
    story: {
      ar: 'من أشهر ابتكارات الكبابجية في مصر — مقرمش من الخارج ويذوب في الفم من الداخل.',
      en: 'An iconic Cairo specialty you rarely find outside Egypt — crispy golden outside, extraordinarily juicy inside.',
      zh: '开罗烤肉老饕最爱的隐藏王者，外层香脆不腻、内里鲜嫩爆汁，非常值得尝试！'
    }
  },
  {
    id: 'lamb-chops',
    category: 'grills',
    price: 360,
    available: true,
    featured: false,
    image: 'assets/images/dish-tarb-chops.jpg',
    tags: ['lamb', 'bestseller'],
    portion: { ar: 'ربع كيلو (متاح نصف / كيلو)', en: 'Quarter kg (250g)', zh: '250克（可选半公斤/1公斤）' },
    variants: [
      { label: { ar: 'ربع كيلو (250 جم)', en: '¼ kg (250g)', zh: '¼ 公斤 (250克)' }, price: 360 },
      { label: { ar: 'نصف كيلو (500 جم)', en: '½ kg (500g)', zh: '½ 公斤 (500克)' }, price: 700 },
      { label: { ar: 'كيلو كامل (1000 جم)', en: '1 kg (1000g)', zh: '1 公斤 (1000克)' }, price: 1360 }
    ],
    name: {
      ar: 'ريش ضاني بلدي (ريش بتلو/ضاني)',
      en: 'Charcoal Lamb Chops (Reesh)',
      zh: '炭烤精品埃及羊排'
    },
    desc: {
      ar: 'ريش ضاني صغيرة طرية متبلة بالملح البحري والفلفل والأعشاب ومشوية على الفحم مع بصل بالسماق.',
      en: 'Succulent young Egyptian lamb ribs kissed by wood charcoal fire, finished with sumac onions and fresh herbs.',
      zh: '精选鲜嫩小羊排，炭火现烤锁住肉汁，搭配酸香漆树粉洋葱丝解腻。'
    },
    story: {
      ar: 'أفخر قطع الضاني لمحبي الطعم الغني والشواء الأصلي.',
      en: 'Prized by meat connoisseurs across Cairo for its caramelized edges and melt-in-the-mouth tenderness.',
      zh: '焦香四溢的羊排边缘搭配嫩滑肉质，肉食爱好者必点。'
    }
  },
  {
    id: 'shish-tawook',
    category: 'grills',
    price: 210,
    available: true,
    featured: false,
    image: 'assets/images/dish-chicken-grill.jpg',
    tags: ['chicken', 'tour-fav'],
    portion: { ar: 'ربع كيلو مع أرز وثومية', en: '¼ kg with Rice & Garlic Dip', zh: '250克 配米饭与蒜泥酱' },
    variants: [
      { label: { ar: 'ربع كيلو (250 جم)', en: '¼ kg (250g)', zh: '¼ 公斤 (250克)' }, price: 210 },
      { label: { ar: 'نصف كيلو (500 جم)', en: '½ kg (500g)', zh: '½ 公斤 (500克)' }, price: 395 },
      { label: { ar: 'كيلو كامل (1000 جم)', en: '1 kg (1000g)', zh: '1 公斤 (1000克)' }, price: 760 }
    ],
    name: {
      ar: 'شيش طاووق مشوي',
      en: 'Marinated Shish Tawook',
      zh: '埃及秘制炭烤鸡肉串'
    },
    desc: {
      ar: 'مكعبات أوراك دجاج متبلة بالزبادي والليمون والبابريكا ومشوية على الفحم مع الفلفل الألوان.',
      en: 'Tender chicken thigh cubes marinated in yogurt, lemon, garlic & sweet paprika, char-grilled with bell peppers.',
      zh: '酸奶柠檬与甜椒粉腌制的鲜嫩鸡腿肉块，配彩椒炭烤，口感香嫩微酸开胃。'
    },
    story: {
      ar: 'نكهة خفيفة ولذيذة يعشقها الصغار والكبار.',
      en: 'Bright, juicy, and lightly charred — universally loved by guests of all ages.',
      zh: '口味清新百搭，老少皆宜，配香料黄米饭非常下饭。'
    }
  },

  // === FATTAH, TAGINES & MAHSHI ===
  {
    id: 'lamb-fattah',
    category: 'tagines',
    price: 390,
    available: true,
    featured: true,
    image: 'assets/images/dish-fattah-tagine.jpg',
    tags: ['classic', 'lamb', 'tour-fav'],
    portion: { ar: 'طبق ملكي كبير', en: 'Royal Ceramic Dish', zh: '皇家大份装' },
    name: {
      ar: 'فتة موزة ضاني بالخل والثوم',
      en: 'Royal Egyptian Lamb Shank Fattah',
      zh: '埃及国宴蒜醋烤羊腿抓饭 (Fattah)'
    },
    desc: {
      ar: 'موزة ضاني محمرة تذوب في الفم فوق طبقات العيش المحمص بالسمن البلدي والأرز الأبيض وصلصة الثوم والخل المصرية الأصيلة.',
      en: 'Egypt’s festive centerpiece: slow-braised lamb shank over crispy buttered pita, fluffy white rice, and tangy garlic-vinegar tomato sauce.',
      zh: '埃及最具代表性的传统节日名菜！慢炖至脱骨的嫩滑羊小腿，铺在酥脆黄油烤饼、香米饭与秘制蒜醋番茄酱之上。'
    },
    story: {
      ar: 'طبق الأعياد والولائم المصرية منذ مئات السنين — تجربة ثقافية بقدر ما هي وجبة شهية!',
      en: 'Served at Egyptian celebrations for centuries — a rich, aromatic dish every visitor to Cairo should experience at least once.',
      zh: '传承百年的埃及庆典主菜！咸香微酸的蒜醋酱与软烂羊腿完美融合，极具埃及风情。'
    }
  },
  {
    id: 'oxtail-tagine',
    category: 'tagines',
    price: 365,
    available: true,
    featured: false,
    image: 'assets/images/dish-fattah-tagine.jpg',
    tags: ['classic', 'halal'],
    portion: { ar: 'طاجن فخار ساخن', en: 'Bubbling Clay Pot', zh: '热气腾腾陶土砂锅' },
    name: {
      ar: 'طاجن عكاوي بالبصل المكرمل',
      en: 'Slow-Braised Oxtail Tagine (Akkawi)',
      zh: '埃及慢炖洋葱牛尾砂锅'
    },
    desc: {
      ar: 'عكاوي مطهوة ببطء في طاجن فخار بالفرن مع البصل المكرمل والطماطم والتوابل الدافئة حتى تمام النضج.',
      en: 'Rich, fall-off-the-bone oxtail slow-cooked in a traditional Egyptian clay pot with caramelized onions, tomatoes & warm spices.',
      zh: '传统陶土砂锅低温慢焖牛尾，配焦糖洋葱与秘制香料，汤汁浓稠醇厚，非常符合中国胃！'
    },
    story: {
      ar: 'يصل إلى طاولتك ساخناً يفور في الفخار المصري — مثالي مع الأرز الأبيض أو العيش البلدي.',
      en: 'Arrives bubbling straight from the brick oven — deeply comforting, savory, and rich in natural collagen.',
      zh: '刚出炉滋滋冒泡的红烧风味陶锅牛尾，软糯入味，配白米饭吃简直绝配！'
    }
  },
  {
    id: 'warak-enab-mombar',
    category: 'tagines',
    price: 165,
    available: true,
    featured: false,
    image: 'assets/images/dish-soups-mezze.jpg',
    tags: ['classic', 'tour-fav'],
    portion: { ar: 'طبق مشاركة ساخن', en: 'Sharing Plate', zh: '精选分享盘' },
    name: {
      ar: 'محشي ورق عنب وممبار بلدي',
      en: 'Stuffed Grape Leaves & Crispy Mombar',
      zh: '埃及葡萄叶米卷与黄金香煎米肠'
    },
    desc: {
      ar: 'ورق عنب ملفوف يدوياً بالأرز والأعشاب والليمون مع ممبار بلدي مقرمش محشو خلطة المحشي المصرية.',
      en: 'Hand-rolled grape leaves stuffed with herb-scented rice and lemon, paired with golden crispy Egyptian spiced rice sausages (Mombar).',
      zh: '手工卷制柠檬香草米饭葡萄叶卷，搭配埃及传统香煎香料米肠，酸香解腻、外脆里糯。'
    },
    story: {
      ar: 'أطباق ضيافة مصرية أصيلة لا تكتمل بدونها سفرة المشويات.',
      en: 'Two beloved Egyptian comfort classics that pair wonderfully alongside smoky charcoal meats.',
      zh: '埃及家庭聚餐灵魂配菜，葡萄叶卷清爽解腻，非常适合搭配烤肉一起吃。'
    }
  },

  // === HAWAWSHI & SANDWICHES ===
  {
    id: 'charcoal-hawawshi',
    category: 'hawawshi',
    price: 115,
    available: true,
    featured: true,
    image: 'assets/images/dish-hawawshi.jpg',
    tags: ['bestseller', 'classic', 'spicy', 'tour-fav'],
    portion: { ar: 'رغيف كامل مقرمش + طحينة ومخلل', en: 'Whole Crispy Loaf + Tahini', zh: '整张酥脆馅饼 + 芝麻酱' },
    name: {
      ar: 'حواوشي علاء الدين على الفحم',
      en: 'Charcoal-Grilled Egyptian Hawawshi',
      zh: '埃及炭烤牛肉馅饼 (Hawawshi)'
    },
    desc: {
      ar: 'عيش بلدي مقرمش محشو لحم بلدي مفروم بالبصل والفلفل والبهارات السرية، مشوي على الفحم ليصبح ذهبياً ومقرمشاً.',
      en: 'Egypt’s legendary street-food icon: crispy baladi pita stuffed with juicy spiced minced beef, onions & peppers, toasted over charcoal. (Available mild or spicy!)',
      zh: '埃及国民级美食！外皮烤得金黄酥脆的埃及口袋饼，内馅塞满鲜嫩多汁的五香洋葱牛肉碎（可选不辣/微辣）。'
    },
    story: {
      ar: 'أشهر أكلة مصرية يعشقها السياح من أول قضمة — يشبه فطيرة اللحم المقرمشة بروح القاهرة!',
      en: 'Think of it as Cairo’s smoky, crispy spiced meat pie — consistently the #1 surprise hit with international tourists!',
      zh: '被称为“埃及版炭烤牛肉锅盔/肉夹馍”，外酥里嫩香气扑鼻，中国游客吃过都赞不绝口！'
    }
  },
  {
    id: 'kofta-sandwich',
    category: 'hawawshi',
    price: 75,
    available: true,
    featured: false,
    image: 'assets/images/dish-kebab-kofta.jpg',
    tags: ['bestseller', 'halal'],
    portion: { ar: 'عيش بلدي أو شامي', en: 'Baladi or Shami Wrap', zh: '埃及饼或软卷饼' },
    name: {
      ar: 'سندوتش كفتة مشوية بالطحينة',
      en: 'Charcoal Kofta Wrap',
      zh: '炭烤牛肉串芝麻酱卷饼'
    },
    desc: {
      ar: 'كفتة مشوية طازجة مع سلطة الطحينة، البقدونس والبصل بالسماق داخل خبز طازج ساخن.',
      en: 'Freshly grilled kofta tucked into warm flatbread with creamy tahini, parsley, and sumac onions.',
      zh: '热腾腾的现烤牛肉串卷入软饼，淋上浓郁芝麻酱与鲜欧芹，快捷美味。'
    },
    story: {
      ar: 'سندوتش مصري سريع ومشبع بنكهة الفحم الطازج.',
      en: 'Quick, smoky, and deeply satisfying — perfect for a light bite.',
      zh: '地道开罗风味小食，分量扎实，适合作为轻食或加餐。'
    }
  },
  {
    id: 'shish-sandwich',
    category: 'hawawshi',
    price: 70,
    available: true,
    featured: false,
    image: 'assets/images/dish-chicken-grill.jpg',
    tags: ['chicken'],
    portion: { ar: 'عيش شامي محمص + ثومية', en: 'Toasted Wrap + Garlic Dip', zh: '香烤卷饼 + 蒜泥酱' },
    name: {
      ar: 'سندوتش شيش طاووق بالثومية',
      en: 'Shish Tawook Garlic Wrap',
      zh: '炭烤鸡肉蒜香卷饼'
    },
    desc: {
      ar: 'قطع شيش طاووق مشوية مع ثومية كريمي ومخلل خيار داخل عيش شامي محمص.',
      en: 'Flame-grilled marinated chicken pieces wrapped with creamy garlic sauce and crisp pickles.',
      zh: '炭火嫩鸡块配绵密蒜泥酱与爽脆酸黄瓜，风味清爽不油腻。'
    },
    story: {
      ar: 'توازن رائع بين الدجاج المشوي والثومية الكريمية.',
      en: 'A light, savory chicken wrap loved by guests on the go.',
      zh: '人气鸡肉卷饼，香嫩爽口。'
    }
  },

  // === SOUPS & MEZZE ===
  {
    id: 'orzo-beef-soup',
    category: 'mezze',
    price: 65,
    available: true,
    featured: false,
    image: 'assets/images/dish-soups-mezze.jpg',
    tags: ['classic', 'tour-fav'],
    portion: { ar: 'بولة ساخنة + ليمون', en: 'Hot Bowl + Fresh Lemon', zh: '热汤一碗 + 鲜柠檬' },
    name: {
      ar: 'شوربة لسان عصفور باللحم',
      en: 'Egyptian Orzo & Beef Broth Soup',
      zh: '埃及传统牛肉米型面暖胃汤'
    },
    desc: {
      ar: 'شوربة لسان عصفور محمص في مرق لحم بلدي غني مع قطع لحم طرية وعصرة ليمون مصري.',
      en: 'Toasted golden orzo simmered in rich homemade beef broth with tender meat bites and a squeeze of fresh Egyptian lime.',
      zh: '金黄炒香的米型面在慢炖牛骨高汤中煮至滑嫩，清鲜暖胃，特别适合中国游客饭前喝一碗！'
    },
    story: {
      ar: 'بداية دافئة مثالية قبل المشويات — خفيفة وغنية بالنكهة المنزلية.',
      en: 'The warmest Egyptian welcome to any meal — soothing, aromatic, and light.',
      zh: '清淡鲜美不油腻，像家常暖胃汤一样舒服，强烈推荐饭前来一碗。'
    }
  },
  {
    id: 'mezze-trio',
    category: 'mezze',
    price: 85,
    available: true,
    featured: false,
    image: 'assets/images/dish-soups-mezze.jpg',
    tags: ['classic', 'bestseller'],
    portion: { ar: 'طحينة + بابا غنوج + سلطة بلدي + عيش', en: '3 Classic Dips + Warm Bread', zh: '三拼经典蘸酱 + 热烤饼' },
    name: {
      ar: 'تشكيلة مقبلات علاء الدين (طحينة، بابا غنوج، سلطة بلدي)',
      en: 'Egyptian Mezze Trio & Warm Pita',
      zh: '埃及经典开胃三拼（芝麻酱、烤茄泥、鲜沙拉）'
    },
    desc: {
      ar: 'طحينة بالكمون والليمون، بابا غنوج باذنجان مشوي على الفحم، وسلطة بلدي طازجة بماء السلطة المنعش مع عيش ساخن.',
      en: 'Velvety roasted sesame Tahini, smoky charcoal Baba Ghanoush eggplant dip, and crisp Egyptian Baladi salad served with puffed warm pita.',
      zh: '香浓柠檬芝麻酱、炭火烟熏烤茄泥与清爽埃及蔬菜沙拉，配刚出炉的热腾腾空心烤饼。'
    },
    story: {
      ar: 'سر الاستمتاع بالمشويات المصرية: اغمس العيش الساخن في الطحينة والبابا غنوج مع كل لقمة!',
      en: 'Essential companions to every grill platter — scoop them up with torn warm baladi bread.',
      zh: '吃埃及烤肉的灵魂拍档！用烤饼蘸着烤茄泥和芝麻酱一起吃，风味瞬间升级。'
    }
  },
  {
    id: 'spiced-basmati-rice',
    category: 'mezze',
    price: 75,
    available: true,
    featured: false,
    image: 'assets/images/dish-chicken-grill.jpg',
    tags: ['tour-fav'],
    portion: { ar: 'طبق أرز كبير', en: 'Generous Bowl', zh: '大份香料米饭' },
    name: {
      ar: 'أرز بسمتي مبهر بالمكسرات والزبيب',
      en: 'Agrabah Spiced Basmati Rice',
      zh: '阿拉伯坚果葡萄干香料黄米饭'
    },
    desc: {
      ar: 'أرز بسمتي ذهبي مطهو بالقرفة والحبهان والزعفران، مزين باللوز المحمص والزبيب.',
      en: 'Fluffy golden basmati rice infused with cinnamon, cardamom & saffron notes, crowned with toasted almonds and sweet raisins.',
      zh: '肉桂与豆蔻焖煮的金黄长粒香米，点缀烤杏仁片与葡萄干，松软清香，非常适合配烤肉。'
    },
    story: {
      ar: 'مذاق شرقي ملكي يليق بمائدة علاء الدين.',
      en: 'Fragrant, colorful, and a wonderful comfort pairing for guests who love rice with grilled dishes.',
      zh: '颗粒分明、香气宜人，习惯配米饭吃烤肉的游客必点！'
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
    tags: ['classic', 'tour-fav', 'bestseller'],
    portion: { ar: 'كأس مثلج منعش', en: 'Chilled Tall Glass', zh: '冰镇大杯' },
    name: {
      ar: 'كركديه أسواني مثلج بالنعناع',
      en: 'Iced Aswan Hibiscus (Karkadeh)',
      zh: '埃及阿斯旺冰镇洛神花茶 (Karkadeh)'
    },
    desc: {
      ar: 'مشروب الفراعنة الأحمر الياقوتي المنعش من زهور الكركديه الأسواني الطبيعي مع أوراق النعناع الطازج.',
      en: 'Egypt’s iconic ruby-red hibiscus flower infusion from Aswan, served chilled over ice with fresh mint — crisp, tangy & deeply refreshing.',
      zh: '埃及法老传承的红宝石饮品！精选阿斯旺天然洛神花冲泡冰镇，酸甜爽口、解腻消暑，拍照超高颜值！'
    },
    story: {
      ar: 'أشهر مشروب مصري يطلبه السياح لتبريد حر القاهرة وموازنة نكهة المشويات!',
      en: 'Known as the Drink of the Pharaohs — its bright berry-like tartness pairs brilliantly with charcoal grills.',
      zh: '来埃及必喝的“法老之饮”，类似酸甜洛神花冰茶，配炭烤牛羊肉超级解腻！'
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
    portion: { ar: 'عصير طبيعي ١٠٠٪', en: '100% Pure Egyptian Mango', zh: '100% 埃及鲜榨浓芒果汁' },
    name: {
      ar: 'عصير مانجو مصري فريش',
      en: 'Pure Egyptian Fresh Mango Juice',
      zh: '埃及鲜榨浓稠芒果汁'
    },
    desc: {
      ar: 'مانجو مصري طبيعي ١٠٠٪ كثيف ولذيذ بدون أي إضافات صناعية — طعم مصر الحقيقي في كوب!',
      en: 'Velvety, spoon-thick 100% pure Egyptian mango juice — famous worldwide for its rich natural sweetness.',
      zh: '来到埃及绝对不能错过的超浓鲜榨芒果汁！100%纯果肉打制，香甜绵密像奶昔一样好喝！'
    },
    story: {
      ar: 'المانجو المصرية لها شهرة عالمية بين السياح، خاصة زوار القاهرة من آسيا وأوروبا!',
      en: 'Egyptian mangoes are legendary among travelers — rich, honeyed, and unforgettable.',
      zh: '小红书与携程赴埃游客疯狂安利的必喝饮品，纯正浓郁，喝一口就爱上！'
    }
  },
  {
    id: 'om-ali',
    category: 'drinks',
    price: 95,
    available: true,
    featured: true,
    image: 'assets/images/dish-drinks-sweets.jpg',
    tags: ['classic', 'bestseller'],
    portion: { ar: 'طاجن فخار ساخن بالمكسرات', en: 'Warm Clay Dish with Nuts', zh: '热烤陶碗坚果甜品' },
    name: {
      ar: 'طاجن أم علي الملكي بالمكسرات والقشطة',
      en: 'Royal Warm Om Ali Dessert',
      zh: '埃及皇家温热坚果布丁 (Om Ali)'
    },
    desc: {
      ar: 'رقائق جلاش مقرمشة مخبوزة في الحليب الدافئ والقشطة البلدي ومزينة بالفستق واللوز وجوز الهند والزبيب.',
      en: 'Egypt’s beloved royal dessert: flaky puff pastry baked in warm sweetened milk and clotted cream, crowned with roasted pistachios, almonds & coconut.',
      zh: '埃及最具代表性的宫廷热甜品！千层酥皮浸泡在温热奶香蛋奶与鲜奶油中烤至表面金黄，撒满开心果、杏仁与椰丝。'
    },
    story: {
      ar: 'ختام ساحر لعشاء مصري أصيل — دافئة، كريمية، ومليئة بالمكسرات المحمصة.',
      en: 'Warm, creamy, and lightly caramelized — the ultimate sweet finale to an Aladdin feast.',
      zh: '香甜温热不腻口，奶香与坚果香交织，为开罗之夜画上完美句号。'
    }
  },
  {
    id: 'egyptian-mint-tea',
    category: 'drinks',
    price: 35,
    available: true,
    featured: false,
    image: 'assets/images/dish-drinks-sweets.jpg',
    tags: ['classic'],
    portion: { ar: 'كوب شاي ساخن بالنعناع الطازج', en: 'Hot Glass with Fresh Mint', zh: '热杯配新鲜薄荷叶' },
    name: {
      ar: 'شاي مصري بالنعناع الفريش',
      en: 'Authentic Egyptian Mint Tea',
      zh: '埃及正宗薄荷红茶'
    },
    desc: {
      ar: 'شاي مصري تقليدي ساخن بأوراق النعناع الأخضر الطازج لهضم مريح بعد المشويات.',
      en: 'Traditional aromatic Egyptian black tea steeped with fresh garden mint leaves — soothing after a hearty grill meal.',
      zh: '正宗埃及红茶加入新鲜绿薄荷叶冲泡，清香舒缓，烤肉餐后解腻助消化绝佳。'
    },
    story: {
      ar: 'رمز الكرم والضيافة المصرية الأصيلة.',
      en: 'A timeless symbol of warm Cairo hospitality.',
      zh: '象征埃及热情好客的经典待客茶饮。'
    }
  }
];

window.ALAA_PHRASES = [
  {
    ar: 'شُكراً جزيلاً',
    en: 'Shukran Gazeelan',
    zhPhonetic: '舒克兰 · 加齐兰',
    meaning: { ar: 'شكراً جزيلاً', en: 'Thank you very much!', zh: '非常感谢！' },
    speakText: 'شكراً جزيلاً'
  },
  {
    ar: 'الأكل تُحفة!',
    en: 'El-Akl Tohfa!',
    zhPhonetic: '艾尔阿克勒 · 图赫法！',
    meaning: { ar: 'الأكل لذيذ جداً! (تسعد الشيف)', en: 'The food is amazing! (Makes the chef smile)', zh: '这菜太好吃了！（大厨听了超开心）' },
    speakText: 'الأكل تحفة'
  },
  {
    ar: 'بدون شَطّة لو سمحت',
    en: 'Bedoon Shatta, Law Samaht',
    zhPhonetic: '别敦 · 沙塔，劳萨马赫特',
    meaning: { ar: 'بدون شطة من فضلك', en: 'Not spicy, please', zh: '请不要放辣' },
    speakText: 'بدون شطة لو سمحت'
  },
  {
    ar: 'الحساب لو سمحت',
    en: 'El-Hesab, Law Samaht',
    zhPhonetic: '艾尔赫萨布 · 劳萨马赫特',
    meaning: { ar: 'الفاتورة من فضلك', en: 'Check / Bill please', zh: '请结账' },
    speakText: 'الحساب لو سمحت'
  }
];

window.ALAA_I18N = {
  ar: {
    dir: 'rtl',
    langCode: 'ar',
    navMenu: 'المنيو',
    navLamp: 'المصباح السحري',
    navGuide: 'دليل الزوار',
    navSouvenir: 'بطاقة الذكرى',
    badgeHalal: 'حلال ١٠٠٪',
    badgeNearAirport: 'شيراتون المطار • بجوار راديسون بلو',
    heroEyebrow: 'مرحباً بك في عالم النكهات المصرية الأصيلة',
    heroTitle: 'مذاق المشويات الملكية بلمسة علاء الدين',
    heroSubtitle: 'شواء على الفحم الطبيعي في قلب شيراتون القاهرة. افرك المصباح السحري لاكتشاف وجبتك المثالية، أو كوّن طلبك واعرضه للنادل فوراً.',
    ctaRubLamp: 'افرك المصباح السحري',
    ctaExploreMenu: 'تصفح المنيو التفاعلي',
    tourBanner: 'ترحب صالتنا بالوفود السياحية والعائلات • متاح بالعربية و English و 中文',
    lampSectionEyebrow: 'تجربة علاء الدين التفاعلية',
    lampSectionTitle: 'افرك المصباح السحري ليختار لك الجني وجبتك!',
    lampSectionDesc: 'اسحب إصبعك أو الفأرة على المصباح ذهاباً وإياباً (أو اضغط ٣ مرات) لإيقاظ شيف الجني واكتشاف تشكيلتك المثالية مع مفاجأة ضيافة!',
    lampHint: 'افرك المصباح هنا أو اضغط لإيقاظ الجني',
    lampSummonBtn: 'استدعاء الجني فوراً',
    lampChooseMood: 'ما هي أمنيتك اليوم على سفرة علاء الدين؟',
    moodFirst: 'أول مرة أجرب الأكل المصري',
    moodGroup: 'وليمة عائلة / وفد سياحي',
    moodMeat: 'عشاق الكباب والضاني',
    moodChicken: 'فراخ ومشويات خفيفة',
    moodSurprise: 'فاجئني يا جني!',
    genieSays: 'شبيك لبيك! شيف علاء الدين بين إيديك:',
    genieAddCombo: 'أضف تشكيلة الجني إلى سجادتي',
    genieTryAgain: 'أمنية أخرى',
    genieTicketTitle: 'تذكرة المصباح الذهبية',
    menuEyebrow: 'قائمة الطعام الحية',
    menuTitle: 'تصفح أطباقنا المشوية على الفحم',
    searchPlaceholder: 'ابحث عن كباب، كفتة، حواوشي، فتة...',
    filterAll: 'الكل',
    filterBestseller: 'الأكثر طلباً',
    filterTour: 'مفضل للسياح',
    filterLamb: 'ضاني',
    filterChicken: 'دجاج',
    filterClassic: 'مصري أصيل',
    addToTray: 'أضف لطلبك',
    added: 'تمت الإضافة',
    soldOut: 'غير متوفر حالياً',
    details: 'التفاصيل',
    egp: 'ج.م',
    approx: 'تقريباً',
    currencyNote: 'الأسعار بالجنيه المصري (مع عرض تقديري باليوان الصيني والدولار لراحة زوارنا)',
    guideEyebrow: 'ضيافة مصرية لضيوف القاهرة',
    guideTitle: 'دليل الزوار وكلمات مصرية ممتعة',
    guideSubtitle: 'اضغط على أي عبارة لسماع نطقها — قلها للنادل واستمتع بابتسامة مصرية دافئة!',
    tapToHear: 'استمع للنطق',
    souvenirEyebrow: 'ذكرى لا تُنسى من القاهرة',
    souvenirTitle: 'اصنع بطاقة ذكرى علاء الدين وشارك تجربتك',
    souvenirDesc: 'اكتب اسمك واختر طابعك السحري لتحميل بطاقة تذكارية فاخرة تنشرها على إنستجرام أو وي شات!',
    yourNameLabel: 'اسمك (عربي / English / 中文)',
    yourNamePlaceholder: 'مثال: أحمد / Wei / Sarah',
    stampLabel: 'اختر شعار بطاقتك',
    stamp1: 'تذوقت مشويات علاء الدين الملكية في القاهرة!',
    stamp2: 'أفضل كباب وحواوشي في شيراتون المطار!',
    stamp3: 'ضيافة مصرية ساحرة لا تُنسى!',
    styleLabel: 'تصميم البطاقة',
    styleMidnight: 'ليالي علاء الدين الذهبية',
    styleEmber: 'جمر القاهرة الدافئ',
    downloadCard: 'تحميل بطاقة الذكرى (PNG)',
    reviewTitle: 'هل استمتعت بسحر مشويات علاء الدين؟',
    reviewDesc: 'تقييمك بـ ٥ نجوم على خرائط جوجل يدعم مطعمنا العائلي ويساعد المسافرين من حول العالم على اكتشافنا!',
    reviewBtn: 'اترك تقييماً على خرائط جوجل',
    reviewQuickCopy: 'انسخ تعليقاً جاهزاً بضغطة:',
    reviewSamples: [
      'أحلى كباب وكفتة وحواوشي في شيراتون! خدمة ممتازة ومنيو سحري رائع.',
      'تجربة مصرية أصيلة وقريبة جداً من المطار والفنادق، الطعم والضيافة ٥ نجوم!'
    ],
    copied: 'تم النسخ!',
    trayTitle: 'سجادة طلباتك السحرية',
    trayEmpty: 'سجادتك فارغة حالياً — أضف أطباقاً من المنيو أو اسأل الجني!',
    tableNumberLabel: 'رقم الطاولة (اختياري)',
    spiceLabel: 'درجة الشطة',
    spiceNone: 'بدون شطة',
    spiceMild: 'متوسط',
    spiceHot: 'حار',
    notesLabel: 'ملاحظات خاصة (مثال: بدون ضاني، طحينة زيادة)',
    showWaiterBtn: 'اعرض الطلب للنادل (بطاقة كبيرة)',
    whatsappBtn: 'إرسال الطلب عبر واتساب',
    clearTray: 'مسح الطلب',
    totalLabel: 'الإجمالي التقديري',
    waiterCardTitle: 'بطاقة الطلب للنادل',
    waiterCardHint: 'أظهر هذه الشاشة للنادل — مكتوبة بوضوح باللغة العربية لسهولة الطلب',
    tableBadge: 'طاولة رقم',
    close: 'إغلاق',
    callUs: 'اتصل بنا',
    directions: 'الموقع على الخريطة',
    adminBtn: 'لوحة تحكم الإدارة (لصاحب المطعم)',
    itemsCount: 'أصناف',
    viewTray: 'عرض الطلب للنادل',
    chefStory: 'حكاية الطبق',
    chooseSize: 'اختر الوزن / الحجم',
    noResults: 'لم نجد أصنافاً مطابقة لبحثك. جرب كلمة أخرى!',
    abuPrompt: 'اضغط على «أبو» لسر الأكل المصري!'
  },
  en: {
    dir: 'ltr',
    langCode: 'en',
    navMenu: 'Menu',
    navLamp: 'Magic Lamp',
    navGuide: 'Cairo Guide',
    navSouvenir: 'Souvenir Card',
    badgeHalal: '100% Halal',
    badgeNearAirport: 'Sheraton El Matar • Near Radisson Blu',
    heroEyebrow: 'Welcome to Cairo’s Enchanted Charcoal Grill',
    heroTitle: 'Royal Egyptian Grills, Aladdin’s Magic',
    heroSubtitle: 'Authentic wood-charcoal kebabs, kofta, hawawshi & sizzling platters in Sheraton Cairo. Rub the Magic Lamp for a Genie recommendation or build a bilingual Waiter Card in seconds.',
    ctaRubLamp: 'Rub the Magic Lamp',
    ctaExploreMenu: 'Explore Interactive Menu',
    tourBanner: 'Welcoming Cairo Travelers & Tour Groups • Instant العربية / English / 中文 Switching',
    lampSectionEyebrow: 'Interactive Aladdin Experience',
    lampSectionTitle: 'Rub the Magic Lamp for the Genie’s Feast!',
    lampSectionDesc: 'Swipe back and forth across the brass lamp (or tap 3 times) to awaken Chef Genie, discover a tailored Egyptian combo, and unlock a hospitality treat!',
    lampHint: 'Rub across the lamp or tap 3× to summon the Genie',
    lampSummonBtn: 'Summon the Genie Now',
    lampChooseMood: 'What is your culinary wish tonight?',
    moodFirst: 'First Time in Egypt',
    moodGroup: 'Tour Group / Family Feast',
    moodMeat: 'Charcoal Lamb Lover',
    moodChicken: 'Chicken & Mild Flavors',
    moodSurprise: 'Surprise Me, Genie!',
    genieSays: 'Your wish is my command! Chef Genie recommends:',
    genieAddCombo: 'Add Genie’s Combo to My Tray',
    genieTryAgain: 'Another Wish',
    genieTicketTitle: 'Golden Lamp Hospitality Ticket',
    menuEyebrow: 'Live Digital Menu',
    menuTitle: 'Fresh Off the Charcoal Grill',
    searchPlaceholder: 'Search kebab, kofta, hawawshi, mango...',
    filterAll: 'All',
    filterBestseller: 'Best Seller',
    filterTour: 'Tourist Favorite',
    filterLamb: 'Lamb',
    filterChicken: 'Chicken',
    filterClassic: 'Egyptian Classic',
    addToTray: 'Add',
    added: 'Added',
    soldOut: 'Sold Out',
    details: 'Story',
    egp: 'EGP',
    approx: 'approx.',
    currencyNote: 'Prices in Egyptian Pounds (EGP) with live USD & CNY estimates for international visitors.',
    guideEyebrow: 'Cairo Hospitality Helper',
    guideTitle: 'Speak Like a Local in Cairo',
    guideSubtitle: 'Tap any Egyptian Arabic phrase to hear how it sounds — try saying it to your waiter for an instant warm smile!',
    tapToHear: 'Tap to Hear',
    souvenirEyebrow: 'Take Cairo Home With You',
    souvenirTitle: 'Create Your Aladdin Souvenir Postcard',
    souvenirDesc: 'Type your name, pick your Cairo memory stamp, and download a gorgeous keepsake card for Instagram, WeChat, or Xiaohongshu!',
    yourNameLabel: 'Your Name (Any Language)',
    yourNamePlaceholder: 'e.g. Sarah / Wei / Ahmed',
    stampLabel: 'Choose Your Souvenir Quote',
    stamp1: 'I Feasted Like Royalty at Alaa El Din, Cairo!',
    stamp2: 'Best Charcoal Kebab & Hawawshi in Sheraton!',
    stamp3: 'Magical Egyptian Hospitality in Cairo!',
    styleLabel: 'Card Theme',
    styleMidnight: 'Agrabah Midnight Gold',
    styleEmber: 'Cairo Charcoal Sunset',
    downloadCard: 'Download Souvenir PNG',
    reviewTitle: 'Loved the Magic at Alaa El Din?',
    reviewDesc: 'A quick 5-star Google Review supports our local family grill in Sheraton and helps travelers around the world find authentic Cairo food!',
    reviewBtn: 'Leave a 5-Star Google Review',
    reviewQuickCopy: 'Tap to copy a quick review starter:',
    reviewSamples: [
      'Amazing authentic Egyptian charcoal kebab, kofta & crispy hawawshi! Super easy multilingual QR menu and warm Cairo hospitality near Sheraton Airport.',
      'Our favorite Cairo meal! Loved the Magic Lamp recommender, fresh mango juice, and super friendly staff. Highly recommended for travelers!'
    ],
    copied: 'Copied!',
    trayTitle: 'Your Magic Carpet Tray',
    trayEmpty: 'Your tray is empty — tap + Add on any dish or ask the Genie!',
    tableNumberLabel: 'Table Number (optional)',
    spiceLabel: 'Spice Preference',
    spiceNone: 'No Spicy',
    spiceMild: 'Medium',
    spiceHot: 'Spicy',
    notesLabel: 'Special Notes (e.g. No lamb, extra tahini)',
    showWaiterBtn: 'Show to Waiter (Arabic Card)',
    whatsappBtn: 'Send via WhatsApp',
    clearTray: 'Clear',
    totalLabel: 'Estimated Total',
    waiterCardTitle: 'Show This Card to Your Waiter',
    waiterCardHint: 'Displayed in giant, crystal-clear Arabic so your waiter takes your order accurately in seconds.',
    tableBadge: 'Table #',
    close: 'Close',
    callUs: 'Call Restaurant',
    directions: 'Google Maps',
    adminBtn: 'Owner Admin Panel',
    itemsCount: 'items',
    viewTray: 'Show Order to Waiter',
    chefStory: 'Cultural Story',
    chooseSize: 'Choose Weight / Portion',
    noResults: 'No dishes match your search. Try another keyword!',
    abuPrompt: 'Tap Abu the Monkey for a secret Cairo food tip!'
  },
  zh: {
    dir: 'ltr',
    langCode: 'zh',
    navMenu: '点餐菜单',
    navLamp: '互动神灯',
    navGuide: '埃及攻略',
    navSouvenir: '开罗明信片',
    badgeHalal: '100% 清真认证',
    badgeNearAirport: '开罗喜来登机场区 · 丽笙酒店旁',
    heroEyebrow: '欢迎来到开罗阿拉丁神灯炭烤餐厅',
    heroTitle: '一千零一夜 · 正宗埃及炭火烤肉',
    heroSubtitle: '坐落于开罗机场喜来登区，纯果木炭现烤牛羊肉串、黄金烤饼与皇家烤盘。擦亮互动神灯让精灵为您推荐地道美食，一键生成「中阿双语点单卡」直接出示给服务员！',
    ctaRubLamp: '擦一擦魔法神灯',
    ctaExploreMenu: '浏览中文实图菜单',
    tourBanner: '热烈欢迎中国旅游团与自由行宾客 · 一键生成阿拉伯语点单卡，沟通零障碍！',
    lampSectionEyebrow: '阿拉丁独家趣味体验',
    lampSectionTitle: '擦亮神灯，召唤厨师精灵为您选菜！',
    lampSectionDesc: '用手指在神灯上来回摩擦（或轻点3次）唤醒神灯大厨，获取专属埃及必吃搭配，还能解锁神灯迎宾好礼！',
    lampHint: '在神灯上来回滑动摩擦，或点击3次召唤精灵',
    lampSummonBtn: '立即召唤神灯精灵',
    lampChooseMood: '今晚想许下什么美食愿望？',
    moodFirst: '第一次吃埃及菜（必点入门）',
    moodGroup: '旅游团 / 亲友丰盛大聚餐',
    moodMeat: '炭烤牛羊肉狂热爱好者',
    moodChicken: '不吃羊肉 · 嫩鸡与清爽口味',
    moodSurprise: '精灵帮我随机惊喜搭配！',
    genieSays: '遵命，尊贵的开罗贵宾！神灯大厨为您甄选：',
    genieAddCombo: '一键将精灵推荐加入点单车',
    genieTryAgain: '换一个愿望',
    genieTicketTitle: '神灯贵宾黄金礼券',
    menuEyebrow: '实时在线图文菜单',
    menuTitle: '地道开罗炭火美食全览',
    searchPlaceholder: '搜索羊肉串、烤鸡、烤肉饼、芒果汁...',
    filterAll: '全部菜品',
    filterBestseller: '人气招牌',
    filterTour: '中国游客最爱',
    filterLamb: '精选羊肉',
    filterChicken: '嫩滑鸡肉',
    filterClassic: '埃及必吃经典',
    addToTray: '加入点单',
    added: '已加入',
    soldOut: '今日售罄',
    details: '美食故事',
    egp: '埃镑',
    approx: '约合',
    currencyNote: '菜品以埃及镑 (EGP) 结算，已贴心为您换算参考人民币 (¥) 价格，放心点单！',
    guideEyebrow: '开罗美食文化小百科',
    guideTitle: '现学4句地道埃及语，拉满旅行仪式感',
    guideSubtitle: '点击卡片即可聆听纯正发音，附带中文谐音！对服务员说一句，收获开罗最热情的笑容。',
    tapToHear: '点击听发音',
    souvenirEyebrow: '把开罗美味记忆带回家',
    souvenirTitle: '免费定制「开罗阿拉丁美食纪念明信片」',
    souvenirDesc: '输入您的名字，一键生成高颜值开罗专属明信片图片，发朋友圈、小红书打卡超赞！',
    yourNameLabel: '您的名字（支持中文 / 英文）',
    yourNamePlaceholder: '例如：林小满 / Wei',
    stampLabel: '选择明信片打卡印章语',
    stamp1: '在开罗阿拉丁餐厅打卡了超正宗埃及皇家烤肉！',
    stamp2: '开罗机场喜来登必吃炭烤与牛肉馅饼！',
    stamp3: '一千零一夜般的开罗难忘美食之夜！',
    styleLabel: '明信片风格',
    styleMidnight: '神灯星夜鎏金',
    styleEmber: '开罗炭火落日',
    downloadCard: '保存高清明信片 (PNG)',
    reviewTitle: '喜欢阿拉丁的炭烤与神灯体验吗？',
    reviewDesc: '如果您吃得开心，欢迎在 Google Maps 留下五星好评！您的认可将帮助更多来埃及旅游的中国朋友找到这里！',
    reviewBtn: '前往 Google 留下五星好评',
    reviewQuickCopy: '点击一键复制好评灵感：',
    reviewSamples: [
      '开罗机场喜来登附近超棒的正宗埃及炭烤餐厅！居然有超贴心的中文图文菜单和互动神灯，烤羊肉、牛肉馅饼和鲜榨芒果汁都太绝了，强烈推荐给中国游客！',
      '服务热情，双语点单卡沟通毫无压力！招牌阿拉丁烤肉拼盘分量超足，洛神花茶和埃及布丁也很好吃，五星好评！'
    ],
    copied: '已复制！',
    trayTitle: '我的魔毯点单车',
    trayEmpty: '点单车还是空的 — 在菜单点击「加入点单」，或去擦亮神灯吧！',
    tableNumberLabel: '您的桌号（选填）',
    spiceLabel: '辣度要求',
    spiceNone: '不要辣',
    spiceMild: '微辣',
    spiceHot: '多加辣',
    notesLabel: '特别备注（如：不要羊肉、多加芝麻酱）',
    showWaiterBtn: '生成「向服务员展示」阿语大字点单卡',
    whatsappBtn: '通过 WhatsApp 发送订单',
    clearTray: '清空',
    totalLabel: '预计总价',
    waiterCardTitle: '请直接将此屏幕出示给服务员',
    waiterCardHint: '已自动转为超大号清晰阿拉伯语菜名与要求，服务员一眼就能精准下单！',
    tableBadge: '桌号',
    close: '关闭',
    callUs: '致电餐厅',
    directions: '谷歌地图导航',
    adminBtn: '餐厅老板管理后台',
    itemsCount: '道菜',
    viewTray: '查看点单 / 出示给服务员',
    chefStory: '文化小科普',
    chooseSize: '选择分量 / 规格',
    noResults: '没有找到相关菜品，试试别的关键词吧！',
    abuPrompt: '点一点小猴「阿布」，解锁开罗隐藏吃法！'
  }
};
