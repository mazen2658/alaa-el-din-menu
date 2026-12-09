/* ==========================================================================
   Alaa El Din — Animated Cartoon Companions (Genie, Aladdin & Abu the Monkey)
   Hand-crafted expressive SVG illustrations + interactive pop-up director
   ========================================================================== */

(function (global) {
  /* -------------------- BESPOKE CARTOON SVG CHARACTERS -------------------- */

  // 1. LITTLE BLUE GENIE — Cheerful turquoise-blue cartoon genie with golden cuffs & smoke tail
  function genieSVG(size = 110) {
    return `<svg class="char-svg char-genie-svg" width="${size}" height="${size}" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Little Blue Genie">
      <defs>
        <radialGradient id="gSkin" cx="42%" cy="34%" r="65%">
          <stop offset="0%" stop-color="#7EE8FA"/>
          <stop offset="55%" stop-color="#22B8CF"/>
          <stop offset="100%" stop-color="#0C7792"/>
        </radialGradient>
        <linearGradient id="gTail" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stop-color="#22B8CF"/>
          <stop offset="65%" stop-color="#38D9E8" stop-opacity="0.85"/>
          <stop offset="100%" stop-color="#F7D783" stop-opacity="0.25"/>
        </linearGradient>
        <linearGradient id="gGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFF0A8"/>
          <stop offset="50%" stop-color="#E8B84B"/>
          <stop offset="100%" stop-color="#A66D0D"/>
        </linearGradient>
        <linearGradient id="gSash" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#D63026"/>
          <stop offset="100%" stop-color="#9E1B14"/>
        </linearGradient>
      </defs>

      <!-- Magic Sparkle Stars around Genie -->
      <g class="char-sparkles" fill="#FFF0A8">
        <path d="M26 42 l3 8 l8 3 l-8 3 l-3 8 l-3-8 l-8-3 l8-3z"/>
        <path d="M154 36 l2.5 6.5 l6.5 2.5 l-6.5 2.5 l-2.5 6.5 l-2.5-6.5 l-6.5-2.5 l6.5-2.5z"/>
        <circle cx="148" cy="116" r="3.5" fill="#F7D783"/>
        <circle cx="34" cy="118" r="3" fill="#5EEAD4"/>
      </g>

      <!-- Swirling Blue Smoke Tail -->
      <path d="M68 122 C66 146, 98 144, 92 162 C88 172, 62 170, 56 176 C74 180, 114 176, 116 154 C118 136, 108 130, 112 120 Z" fill="url(#gTail)"/>

      <!-- Broad Cheerful Torso -->
      <path d="M54 88 C52 72, 68 64, 90 64 C112 64, 128 72, 126 88 C124 106, 114 118, 108 122 L72 122 C66 118, 56 106, 54 88 Z" fill="url(#gSkin)" stroke="#0A5A70" stroke-width="2.2"/>

      <!-- Red Royal Sash Belt -->
      <path d="M68 114 Q90 122 112 114 L110 127 Q90 134 70 127 Z" fill="url(#gSash)" stroke="#6B100B" stroke-width="1.8"/>
      <circle cx="90" cy="122" r="5" fill="url(#gGold)"/>

      <!-- Left Waving Arm + Golden Cuff -->
      <path d="M58 84 C38 82, 28 66, 36 52 C41 44, 52 49, 48 59 C46 66, 52 72, 62 74" fill="url(#gSkin)" stroke="#0A5A70" stroke-width="2.2" stroke-linecap="round"/>
      <rect x="33" y="55" width="14" height="8" rx="3" transform="rotate(-24 33 55)" fill="url(#gGold)" stroke="#7B4F08" stroke-width="1.5"/>

      <!-- Right Arm Presenting Mini Glowing Kebab Skewer + Golden Cuff -->
      <path d="M122 84 C142 82, 152 68, 146 54 C142 46, 130 50, 134 60 C136 66, 130 72, 120 74" fill="url(#gSkin)" stroke="#0A5A70" stroke-width="2.2" stroke-linecap="round"/>
      <rect x="132" y="52" width="14" height="8" rx="3" transform="rotate(22 132 52)" fill="url(#gGold)" stroke="#7B4F08" stroke-width="1.5"/>
      <!-- Little Sizzling Kebab Skewer in Genie's Hand -->
      <g transform="translate(142, 46) rotate(18)">
        <line x1="0" y1="12" x2="0" y2="-24" stroke="#F7D783" stroke-width="2.8" stroke-linecap="round"/>
        <rect x="-5" y="-20" width="10" height="7" rx="3" fill="#8C3318" stroke="#4D1808" stroke-width="1.2"/>
        <rect x="-5" y="-11" width="10" height="6" rx="3" fill="#B9451E" stroke="#4D1808" stroke-width="1.2"/>
        <circle cx="0" cy="-2" r="4" fill="#E04F26"/>
      </g>

      <!-- Genie Ears + Golden Earring -->
      <path d="M62 46 C54 44, 54 56, 62 56" fill="url(#gSkin)" stroke="#0A5A70" stroke-width="2"/>
      <path d="M118 46 C126 44, 126 56, 118 56" fill="url(#gSkin)" stroke="#0A5A70" stroke-width="2"/>
      <circle cx="122" cy="57" r="4.2" fill="none" stroke="url(#gGold)" stroke-width="2.4"/>

      <!-- Expressive Cartoon Head -->
      <ellipse cx="90" cy="48" rx="28" ry="26" fill="url(#gSkin)" stroke="#0A5A70" stroke-width="2.2"/>

      <!-- Black Topknot Ponytail with Golden Band -->
      <path d="M84 23 C82 8, 98 4, 108 12 C100 13, 96 18, 96 23 Z" fill="#0B1026"/>
      <rect x="83" y="19" width="14" height="5" rx="2.5" fill="url(#gGold)"/>

      <!-- Playful Expressive Eyebrows & Big Joyful Eyes -->
      <path d="M72 36 Q79 31 85 36" stroke="#0B1026" stroke-width="3" stroke-linecap="round"/>
      <path d="M95 36 Q101 31 108 36" stroke="#0B1026" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="79" cy="45" rx="5.5" ry="6.5" fill="#FFFFFF"/>
      <ellipse cx="101" cy="45" rx="5.5" ry="6.5" fill="#FFFFFF"/>
      <circle cx="80.5" cy="45.5" r="3" fill="#0B1026"/>
      <circle cx="102.5" cy="45.5" r="3" fill="#0B1026"/>
      <circle cx="81.5" cy="43.5" r="1.2" fill="#FFFFFF"/>
      <circle cx="103.5" cy="43.5" r="1.2" fill="#FFFFFF"/>

      <!-- Cute Round Nose & Big Bright Smile + Curled Goatee -->
      <path d="M87 51 Q90 54 93 51" stroke="#0A5A70" stroke-width="2" stroke-linecap="round"/>
      <path d="M75 56 Q90 69 105 56 Z" fill="#FFFFFF" stroke="#0B1026" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M87 72 C87 79, 95 81, 98 75 C94 76, 92 74, 92 71 Z" fill="#0B1026"/>
    </svg>`;
  }

  // 2. ALADDIN ON FLYING MAGIC CARPET — Young Arabian hero in purple vest & red fez
  function aladdinSVG(size = 112) {
    return `<svg class="char-svg char-aladdin-svg" width="${size}" height="${size}" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aladdin on Magic Carpet">
      <defs>
        <linearGradient id="carpetGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#5B21B6"/>
          <stop offset="50%" stop-color="#991B1B"/>
          <stop offset="100%" stop-color="#5B21B6"/>
        </linearGradient>
        <linearGradient id="aGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFF0A8"/>
          <stop offset="100%" stop-color="#C98A1C"/>
        </linearGradient>
        <linearGradient id="aSkin" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#F2BA8E"/>
          <stop offset="100%" stop-color="#D89262"/>
        </linearGradient>
      </defs>

      <!-- Magic Carpet Glow Underneath -->
      <ellipse cx="90" cy="154" rx="64" ry="10" fill="#E8B84B" fill-opacity="0.28"/>

      <!-- Flying Magic Carpet with Golden Tassels -->
      <g class="carpet-wave">
        <path d="M18 134 Q54 120 90 128 Q126 136 162 122 L152 146 Q120 156 90 148 Q56 140 28 150 Z" fill="url(#carpetGrad)" stroke="#F7D783" stroke-width="2.5"/>
        <path d="M34 137 Q62 128 90 135 Q118 142 146 131" stroke="#F7D783" stroke-width="2" stroke-dasharray="6 4"/>
        <!-- Golden Corner Tassels -->
        <circle cx="18" cy="134" r="4.5" fill="url(#aGold)"/>
        <circle cx="162" cy="122" r="4.5" fill="url(#aGold)"/>
        <circle cx="28" cy="150" r="4.5" fill="url(#aGold)"/>
        <circle cx="152" cy="146" r="4.5" fill="url(#aGold)"/>
      </g>

      <!-- Baggy Cream Trousers Seated on Carpet -->
      <path d="M62 118 C54 126, 62 138, 86 136 C112 136, 124 126, 114 116 Z" fill="#FDF3D7" stroke="#8A6B4A" stroke-width="2"/>
      <!-- Red Waist Sash -->
      <path d="M70 108 Q90 116 110 108 L108 119 Q90 125 72 119 Z" fill="#C83226" stroke="#7A1812" stroke-width="1.6"/>

      <!-- Cream Shirt + Iconic Purple Vest -->
      <path d="M68 76 C68 68, 112 68, 112 76 L110 110 L70 110 Z" fill="#FFFDF7" stroke="#A68B6B" stroke-width="1.6"/>
      <path d="M68 74 L82 74 L80 108 L68 106 Z" fill="#6D28D9" stroke="#3B0764" stroke-width="1.8"/>
      <path d="M112 74 L98 74 L100 108 L112 106 Z" fill="#6D28D9" stroke="#3B0764" stroke-width="1.8"/>

      <!-- Left Welcoming Hand Holding Glowing Brass Lamp -->
      <path d="M68 82 C52 84, 44 92, 48 102" stroke="url(#aSkin)" stroke-width="9" stroke-linecap="round"/>
      <g transform="translate(30, 86)">
        <path d="M2 14 C8 18, 22 18, 26 12 L30 9 L24 8 C20 5, 10 5, 6 9 L0 7 Z" fill="url(#aGold)" stroke="#7A4B06" stroke-width="1.4"/>
        <circle cx="4" cy="5" r="3" fill="#5EEAD4"/>
      </g>

      <!-- Right Waving Arm -->
      <path d="M112 82 C128 76, 138 66, 134 54" stroke="url(#aSkin)" stroke-width="9" stroke-linecap="round"/>

      <!-- Head & Dark Flowing Cartoon Hair -->
      <ellipse cx="90" cy="50" rx="22" ry="23" fill="url(#aSkin)" stroke="#8F5530" stroke-width="2"/>
      <path d="M68 48 C65 26, 82 18, 102 22 C116 26, 118 44, 112 52 C110 38, 102 32, 92 34 C82 36, 74 34, 68 48 Z" fill="#181224"/>
      <!-- Iconic Little Red Fez Cap with Gold Tassel -->
      <path d="M84 22 L87 10 Q96 8 104 12 L106 24 Q95 27 84 22 Z" fill="#C83226" stroke="#F7D783" stroke-width="1.8"/>
      <path d="M96 10 Q108 10 112 20" stroke="#F7D783" stroke-width="2.2" stroke-linecap="round"/>

      <!-- Warm Confident Eyes & Smile -->
      <ellipse cx="82" cy="49" rx="4" ry="4.8" fill="#FFFFFF"/>
      <ellipse cx="99" cy="49" rx="4" ry="4.8" fill="#FFFFFF"/>
      <circle cx="83" cy="49.5" r="2.4" fill="#181224"/>
      <circle cx="100" cy="49.5" r="2.4" fill="#181224"/>
      <path d="M77 42 Q82 39 87 42" stroke="#181224" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M94 42 Q99 39 104 42" stroke="#181224" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M81 59 Q90 67 100 59" stroke="#6B3018" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`;
  }

  // 3. ABU THE MONKEY — Cheeky little monkey wearing purple vest & tiny fez holding a golden treat!
  function abuSVG(size = 96) {
    return `<svg class="char-svg char-abu-svg" width="${size}" height="${size}" viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Abu the Little Monkey">
      <defs>
        <linearGradient id="mFur" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#9C643B"/>
          <stop offset="100%" stop-color="#6B3F20"/>
        </linearGradient>
        <linearGradient id="mFace" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#F5D3B3"/>
          <stop offset="100%" stop-color="#DEB087"/>
        </linearGradient>
      </defs>

      <!-- Curled Playful Monkey Tail -->
      <path class="abu-tail" d="M108 118 C134 118, 146 94, 134 78 C126 68, 114 76, 122 86" stroke="#7A4926" stroke-width="8" stroke-linecap="round" fill="none"/>

      <!-- Cute Monkey Body + Iconic Little Purple Gold-Trimmed Vest -->
      <ellipse cx="80" cy="110" rx="28" ry="30" fill="url(#mFur)" stroke="#4A2912" stroke-width="2.2"/>
      <ellipse cx="80" cy="114" rx="16" ry="18" fill="url(#mFace)"/>
      <!-- Purple Vest -->
      <path d="M55 96 C56 84, 68 82, 74 86 L72 118 L54 114 Z" fill="#6D28D9" stroke="#F7D783" stroke-width="1.8"/>
      <path d="M105 96 C104 84, 92 82, 86 86 L88 118 L106 114 Z" fill="#6D28D9" stroke="#F7D783" stroke-width="1.8"/>

      <!-- Monkey Feet -->
      <ellipse cx="66" cy="140" rx="11" ry="7" fill="url(#mFace)" stroke="#4A2912" stroke-width="1.8"/>
      <ellipse cx="94" cy="140" rx="11" ry="7" fill="url(#mFace)" stroke="#4A2912" stroke-width="1.8"/>

      <!-- Left Arm Holding a Juicy Golden Egyptian Mango / Hawawshi Bite -->
      <path d="M56 102 C38 100, 32 88, 38 78" stroke="#7A4926" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="36" cy="70" rx="10" ry="13" transform="rotate(-18 36 70)" fill="#F59E0B" stroke="#B45309" stroke-width="1.8"/>
      <path d="M34 57 Q42 50 45 57" fill="#16A34A"/>

      <!-- Right Waving Arm -->
      <path d="M104 102 C118 96, 122 84, 116 76" stroke="#7A4926" stroke-width="9" stroke-linecap="round"/>

      <!-- Big Cute Monkey Ears -->
      <circle cx="48" cy="56" r="13" fill="url(#mFur)" stroke="#4A2912" stroke-width="2"/>
      <circle cx="48" cy="56" r="7.5" fill="url(#mFace)"/>
      <circle cx="112" cy="56" r="13" fill="url(#mFur)" stroke="#4A2912" stroke-width="2"/>
      <circle cx="112" cy="56" r="7.5" fill="url(#mFace)"/>

      <!-- Monkey Head -->
      <circle cx="80" cy="58" r="28" fill="url(#mFur)" stroke="#4A2912" stroke-width="2.2"/>
      <!-- Heart-shaped Light Face Mask -->
      <path d="M62 48 C62 38, 76 38, 80 46 C84 38, 98 38, 98 48 C102 58, 98 76, 80 78 C62 76, 58 58, 62 48 Z" fill="url(#mFace)"/>

      <!-- Tiny Iconic Red & Gold Fez Cap Tilted on Abu's Head -->
      <g transform="translate(80, 26) rotate(10)">
        <path d="M-12 6 L-9 -10 Q0 -13 9 -10 L12 6 Q0 10 -12 6 Z" fill="#C83226" stroke="#F7D783" stroke-width="2"/>
        <path d="M0 -11 Q10 -12 14 -2" stroke="#F7D783" stroke-width="2" stroke-linecap="round"/>
      </g>

      <!-- Big Sparkling Mischievous Eyes -->
      <ellipse cx="71" cy="54" rx="5" ry="6" fill="#FFFFFF"/>
      <ellipse cx="89" cy="54" rx="5" ry="6" fill="#FFFFFF"/>
      <circle cx="72" cy="54.5" r="3" fill="#1E130A"/>
      <circle cx="90" cy="54.5" r="3" fill="#1E130A"/>
      <circle cx="73" cy="52.5" r="1.3" fill="#FFFFFF"/>
      <circle cx="91" cy="52.5" r="1.3" fill="#FFFFFF"/>

      <!-- Cheeky Grin -->
      <circle cx="77" cy="63" r="1.6" fill="#4A2912"/>
      <circle cx="83" cy="63" r="1.6" fill="#4A2912"/>
      <path d="M69 68 Q80 77 91 68" stroke="#4A2912" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`;
  }

  /* -------------------- CHARACTER LINES (AR / EN / ZH) -------------------- */
  const LINES = {
    welcomeGenie: {
      ar: 'شبيك لبيك! جني علاء الدين بين إيديك — افرك المصباح السحري عشان أختارلك أحلى أكلة!',
      en: 'Poof! Your Cairo Genie is here — rub my Magic Lamp for a sizzling Egyptian combo!',
      zh: '咻！开罗神灯精灵来啦！快去擦一擦魔法神灯，我帮您挑最正宗的埃及炭烤！'
    },
    langZh: {
      ar: 'أهلاً بأصدقائنا من الصين!',
      en: 'Welcome Chinese friends!',
      zh: '欢迎来自中国的朋友！点完菜一键生成「阿语大字点单卡」给服务员看就行！'
    },
    langEn: {
      ar: 'أهلاً بك في علاء الدين شيراتون!',
      en: 'Welcome to Alaa El Din Cairo! Tap any dish or rub my lamp for an instant Egyptian feast!',
      zh: '欢迎来到阿拉丁开罗炭烤！'
    },
    langAr: {
      ar: 'نورت كبابجي علاء الدين! افرك المصباح وخد كود الشاي بالنعناع هدية!',
      en: 'Welcome back to Arabic mode!',
      zh: '已切换回阿拉伯语模式！'
    },
    dishAdded: [
      {
        char: 'genie',
        ar: 'اختيار ملكي! 🔥 ريحة الفحم وصلت عندي في المصباح!',
        en: 'Royal choice! 🔥 I can smell that sizzling charcoal from inside my lamp!',
        zh: '神灯点赞！🔥 炭火香气都飘进我的神灯里啦！'
      },
      {
        char: 'abu',
        ar: 'أبو متحمس! 🐒 ما تنساش تجرب الحواوشي وعصير المانجو الفريش!',
        en: 'Abu approves! 🐒 Don’t forget to add crispy Hawawshi or fresh Egyptian Mango!',
        zh: '阿布拍手叫好！🐒 别忘了加一份埃及炭烤牛肉馅饼和鲜榨芒果汁哦！'
      },
      {
        char: 'aladdin',
        ar: 'على السجادة السحرية! لما تخلص اضغط «عرض الطلب للنادل» فوراً.',
        en: 'Loaded onto the Magic Carpet! Tap “Show Order to Waiter” whenever you’re ready.',
        zh: '已装上魔毯！选好后点击底部「查看点单 / 出示给服务员」即可轻松下单！'
      }
    ],
    lampSummon: {
      ar: 'شبيك لبيك! خرجتلك من المصباح بأقوى تشكيلة مشويات في شيراتون!',
      en: 'BAM! Out of the lamp with Cairo’s most legendary charcoal grill feast!',
      zh: '砰！神灯精灵闪亮登场！为您奉上开罗喜来登最强炭烤组合！'
    },
    phraseBravo: {
      ar: 'برافو! النطق تحفة — النادل هيفرح بيك جداً!',
      en: 'Bravo! Say that to your waiter and watch Cairo’s biggest smile!',
      zh: '发音太棒啦！快跟服务员说一句，收获开罗最热情的笑容！'
    },
    abuClick: [
      {
        ar: 'هيهي! أنا أبو 🐒 سِر صغير: الطرب الضاني والفتة هنا حكاية تانية!',
        en: 'Hehe! I’m Abu 🐒 Secret tip: Try the crispy Egyptian Tarb & iced Karkadeh!',
        zh: '嘻嘻！我是小猴阿布 🐒 偷偷告诉你：这里的网油烤肉卷和洛神花茶超绝！'
      },
      {
        ar: 'أبو بيحب المانجو المصري وأم علي بالمكسرات — جربهم بعد المشويات!',
        en: 'Abu’s favorite combo: Fresh Egyptian Mango Juice + warm Om Ali dessert!',
        zh: '阿布私藏推荐：鲜榨埃及浓芒果汁 + 热乎乎的皇家坚果布丁 (Om Ali)！'
      },
      {
        ar: 'لو جاي مع جروب سياحي، صينية علاء الدين للوفود هتبهر الكل!',
        en: 'Here with friends or a tour group? Check out the Grand Tour Feast platter!',
        zh: '如果是和朋友或旅行团一起来，点「阿拉丁尊享大烤盘」超划算又出片！'
      }
    ],
    aladdinClick: {
      ar: 'أهلاً بك في مملكة علاء الدين! ٥٧ صقر قريش، شيراتون — مشويات على الفحم من القلب!',
      en: 'Welcome aboard! I’m Aladdin — let’s fly through 1001 flavors of authentic Cairo grills!',
      zh: '欢迎登上魔毯！我是阿拉丁，带你开启一千零一夜的开罗炭烤美食之旅！'
    },
    postcardYay: {
      ar: 'بطاقة تحفة! شاركها مع أصحابك وما تنساش تقييم ٥ نجوم لعلاء الدين ⭐',
      en: 'Awesome Cairo postcard! Share it on Instagram or WeChat & leave us a 5★ review!',
      zh: '开罗明信片太好看啦！快发小红书或朋友圈打卡，顺便送我们一个五星好评吧 ⭐'
    }
  };

  /* -------------------- SIDE-EDGE PEEKING SPEECH BUBBLE DIRECTOR -------------------- */
  let popTimer = null;
  let lastPopTime = 0;
  let lastSpot = 'peek-left';
  let dishAddIdx = 0;
  let abuTipIdx = 0;
  // Strictly LEFT or RIGHT side edges so companions NEVER block the middle of the phone screen!
  const SPOTS = ['peek-right', 'peek-left'];

  function pickRandomSpot(preferred) {
    if (preferred && SPOTS.includes(preferred)) {
      lastSpot = preferred;
      return preferred;
    }
    // Alternate neatly between left edge and right edge!
    const chosen = lastSpot === 'peek-right' ? 'peek-left' : 'peek-right';
    lastSpot = chosen;
    return chosen;
  }

  function currentLang() {
    return (global.AlaaApp && global.AlaaApp.state && global.AlaaApp.state.lang) || 'ar';
  }

  function pickText(obj) {
    const l = currentLang();
    return obj[l] || obj.en || obj.ar || '';
  }

  function getCharMarkup(who, size = 94) {
    if (who === 'aladdin') return aladdinSVG(size);
    if (who === 'abu') return abuSVG(size);
    return genieSVG(size);
  }

  function getCharName(who) {
    const l = currentLang();
    const names = {
      genie:   { ar: 'جني علاء الدين ✨', en: 'Chef Genie ✨', zh: '神灯精灵 ✨' },
      aladdin: { ar: 'علاء الدين 🧞‍♂️',    en: 'Aladdin',       zh: '阿拉丁' },
      abu:     { ar: 'أبو (صديق علاء الدين) 🐒', en: 'Abu the Monkey 🐒', zh: '小猴阿布 🐒' }
    };
    return (names[who] && names[who][l]) || who;
  }

  function pop(who, messageObj, opts = {}) {
    const now = Date.now();
    if (!opts.force && now - lastPopTime < 1300) return;
    lastPopTime = now;

    const host = document.getElementById('companionPopup');
    if (!host) return;

    const avatarEl = document.getElementById('companionAvatar');
    const nameEl = document.getElementById('companionName');
    const textEl = document.getElementById('companionText');

    const spot = pickRandomSpot(opts.spot);
    host.dataset.character = who;
    host.dataset.spot = spot;

    // Dock neatly along the lower side edge (144px–210px from bottom) so center reading area stays 100% clear!
    const randBottom = Math.floor(144 + Math.random() * 68);
    host.style.setProperty('--peek-bottom', `${randBottom}px`);

    avatarEl.innerHTML = getCharMarkup(who, 74);
    nameEl.textContent = getCharName(who);
    textEl.textContent = typeof messageObj === 'string' ? messageObj : pickText(messageObj);

    host.hidden = false;
    host.classList.remove('pop-enter');
    void host.offsetWidth; // trigger animation reflow
    host.classList.add('pop-enter');

    clearTimeout(popTimer);
    popTimer = setTimeout(() => {
      host.hidden = true;
    }, opts.duration || 4200);
  }

  function summonLampGeniePopup() {
    // Animate the Genie bursting out of the lamp stage!
    const popStage = document.getElementById('lampGenieBurst');
    if (popStage) {
      popStage.innerHTML = genieSVG(168);
      popStage.hidden = false;
      popStage.classList.remove('genie-emerge');
      void popStage.offsetWidth;
      popStage.classList.add('genie-emerge');
    }
    pop('genie', LINES.lampSummon, { force: true, duration: 5400 });
  }

  function onDishAdded() {
    const item = LINES.dishAdded[dishAddIdx % LINES.dishAdded.length];
    dishAddIdx += 1;
    pop(item.char, item);
  }

  function onLanguageChanged(lang) {
    if (lang === 'zh') pop('genie', LINES.langZh, { force: true });
    else if (lang === 'en') pop('aladdin', LINES.langEn, { force: true });
    else pop('genie', LINES.langAr, { force: true });
  }

  function onPhraseSpoken() {
    pop('genie', LINES.phraseBravo, { force: true });
  }

  function onPostcardDownloaded() {
    pop('aladdin', LINES.postcardYay, { force: true });
  }

  function mountStaticCharacters() {
    // 1. Aladdin on Magic Carpet in Hero Spotlight corner
    const heroAladdin = document.getElementById('heroAladdinBadge');
    if (heroAladdin) {
      heroAladdin.innerHTML = aladdinSVG(92);
      heroAladdin.addEventListener('click', () => {
        pop('aladdin', LINES.aladdinClick, { force: true });
      });
    }

    // 2. Abu the Monkey perched playfully in Menu Section
    const menuAbu = document.getElementById('menuAbuMascot');
    if (menuAbu) {
      menuAbu.innerHTML = abuSVG(74);
      const abuBtn = menuAbu.closest('button') || menuAbu;
      abuBtn.addEventListener('click', () => {
        const line = LINES.abuClick[abuTipIdx % LINES.abuClick.length];
        abuTipIdx += 1;
        abuBtn.classList.remove('abu-jump');
        void abuBtn.offsetWidth;
        abuBtn.classList.add('abu-jump');
        pop('abu', line, { force: true });
      });
    }

    // 3. Little Abu peeking inside Cairo Guide header
    const guideAbu = document.getElementById('guideAbuSlot');
    if (guideAbu) {
      guideAbu.innerHTML = abuSVG(64);
      guideAbu.addEventListener('click', () => {
        const line = LINES.abuClick[abuTipIdx % LINES.abuClick.length];
        abuTipIdx += 1;
        pop('abu', line, { force: true });
      });
    }

    // 4. Aladdin on Magic Carpet icon inside Tray Modal Title
    const trayAladdin = document.getElementById('trayAladdinSlot');
    if (trayAladdin) {
      trayAladdin.innerHTML = aladdinSVG(52);
    }

    // 5. Floating Quick-Summon Genie Peek Orb (always reachable while scrolling!)
    const fab = document.getElementById('geniePeekFab');
    if (fab) {
      fab.addEventListener('click', () => {
        const roll = Math.floor(Math.random() * 3);
        if (roll === 0) pop('genie', LINES.welcomeGenie, { force: true });
        else if (roll === 1) {
          const line = LINES.abuClick[abuTipIdx % LINES.abuClick.length];
          abuTipIdx += 1;
          pop('abu', line, { force: true });
        } else {
          pop('aladdin', LINES.aladdinClick, { force: true });
        }
      });
    }

    // Close button on floating companion popup
    const closeBtn = document.getElementById('companionCloseBtn');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        document.getElementById('companionPopup').hidden = true;
      });
    }

    // Tapping the peeking character himself makes him hop to a brand-new random edge with a fresh tip!
    const avatarTap = document.getElementById('companionAvatar');
    if (avatarTap) {
      avatarTap.addEventListener('click', () => {
        const roll = Math.floor(Math.random() * 3);
        if (roll === 0) pop('genie', LINES.welcomeGenie, { force: true });
        else if (roll === 1) {
          const line = LINES.abuClick[abuTipIdx % LINES.abuClick.length];
          abuTipIdx += 1;
          pop('abu', line, { force: true });
        } else {
          pop('aladdin', LINES.aladdinClick, { force: true });
        }
      });
    }

    // Subtle scroll-triggered surprise peeks when reaching Menu or Souvenir for the first time
    const seenSections = new Set();
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting || seenSections.has(entry.target.id)) return;
          if (document.querySelector('.modal-backdrop:not([hidden])')) return;
          seenSections.add(entry.target.id);
          if (entry.target.id === 'menu') {
            pop('abu', LINES.abuClick[0], { duration: 4800 });
          } else if (entry.target.id === 'showcase') {
            pop('aladdin', LINES.aladdinClick, { duration: 4800 });
          }
        });
      }, { threshold: 0.22 });
      const menuEl = document.getElementById('menu');
      const showEl = document.getElementById('showcase');
      if (menuEl) obs.observe(menuEl);
      if (showEl) obs.observe(showEl);
    }

    // Hero "Rub the Magic Lamp" CTA also bursts the Genie out dramatically!
    const heroLampCta = document.querySelector('a[href="#magic-lamp"]');
    if (heroLampCta) {
      heroLampCta.addEventListener('click', () => {
        setTimeout(() => {
          if (global.AlaaApp && global.AlaaApp.awakenGenie) {
            global.AlaaApp.awakenGenie();
          } else {
            summonLampGeniePopup();
          }
        }, 380);
      });
    }

    // Friendly first-visit Genie pop-up 2.2s after scanning the QR code!
    setTimeout(() => {
      if (!document.querySelector('.modal-backdrop:not([hidden])')) {
        pop('genie', LINES.welcomeGenie, { duration: 5200 });
      }
    }, 2200);
  }

  document.addEventListener('DOMContentLoaded', mountStaticCharacters);

  global.AlaaChars = {
    genieSVG,
    aladdinSVG,
    abuSVG,
    pop,
    summonLampGeniePopup,
    onDishAdded,
    onLanguageChanged,
    onPhraseSpoken,
    onPostcardDownloaded
  };
})(window);
