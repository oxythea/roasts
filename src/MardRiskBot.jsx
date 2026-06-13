import { useState, useRef, useEffect, useCallback } from "react";

// ─── ՌՈԱՍԹ ՏՎՅԱԼՆԵՐԻ ԲԱԶԱ (ԱՌԱՎԵԼԱԳՈՒՅՆՍ ԸՆԴԼԱՅՆՎԱԾ ՈՒ ՀԱՅԱՖԻԿԱՑՎԱԾ) ───────────
const ROAST_DB = [
  {
    id: "greetings",
    keywords: ["բարև", "barev", "ողջույն", "սալամ", "привет", "չաո", "հայ", "hi", "hello", "ուրբաթ", "կիրակի"],
    roasts: [
      "👋 Բարև-բարև... Դե ասա տեսնեմ, էլի ի՞նչ ես ուզում գնել, որ բանկային հաշվիդ վերջին շունչը փչի: 💸🤡",
      "🙌 Ողջույն, իմ ֆինանսապես անպատասխանատու ընկեր: Բարևելու փոխարեն գնա հաշվիր, թե էս ամիս ինչքան փող ես քամուն տվել: 📉",
      "🧠 Սալամ! Մտածեցիր բարևես ու ես քեզ կխնայե՞մ: Չէ՛, անցնենք գործին՝ ո՞ր անիմաստ գնմանդ վրա ես ուզում ծիծաղեմ: 🔥",
      "👋 Բարև! Քո բարևն այնքան անվճար է, որքան քո խնայողությունների հաշիվը: Դե շուտ գրիր, տեսնեմ էլի ուր ես տանում փողերդ: 💸",
      "⚡ Ողջո՜ւյն: Ուղեղդ վերջապես միացա՞վ, թե՞ էլի եկել ես, որ ապառիկներիդ մասին պատմես ու ինձ զվարճացնես: 🤡💀"
    ]
  },
  {
    id: "iphone",
    keywords: ["iphone", "apple", "այֆոն", "հեռախոս", "phone", "smartphone", "հայֆոն", "ipad", "ափլ", "սմարթֆոն", "ios", "սիրի", "siri", "macbook", "մակբուք"],
    roasts: [
      "📱 Ուզում ես նո՞ր Այֆոն: Քո բանկային հաշիվը նայելիս նույնիսկ Սիրին է սկսում լաց լինել 😭📉. Ավելի լավ է սպասես մինչև կյանքդ բարելավվի, ոչ թե հեռախոսդ:",
      "💸 Եղբայր, դու երեք ամսվա տաքսու վարձ ես պարտք, բայց Ափլի նորույթներից ես խոսում 🤡: Քո միակ 'Պրո' բանը կյանքում լինելու է վարկի տակ մնալու պրոֆեսիոնալիզմը:",
      "❌ Այֆոնդ կլինի վերջին մոդելի, իսկ գրպանիդ պարունակությունը՝ անցյալ դարի աղքատության պատմություն: Կողմնորոշվիր՝ հաց ես ուզում ուտել, թե՞ երեք տեսախցիկով նկարվել 📸💀",
      "📱 Հեռախոսի ապառիկը հազիվ փակած՝ նորն ես ուզում՞: Դու տեղեկատվական տեխնոլոգիաների ոլորտի գլխավոր հովանավորն ես, բայց սեփական գրպանիդ թշնամին 🤡📉",
      "📱 Գնում ես 120 հազար դրամանոց պատյան ու ապակի, բայց հեռախոսիդ առաջին մուծումը չես արել: Գերազանց տնտեսագիտություն: 📉🛑"
    ],
  },
  {
    id: "crypto",
    keywords: ["crypto", "bitcoin", "btc", "ethereum", "eth", "կրիպտո", "բիթքոյն", "nft", "ալտքոյն", "մետաղադրամ", "թոքեն", "invest", "ներդրում", "trading", "տրեյդ", "binance", "բայնանս", "հեմստեր", "hamster", "խամյակ"],
    roasts: [
      "🤡📉 Կրիպտո՞: Դու բաց թողնելու վախով եկար, ընկնող շուկայի ժամանակ դուրս ելար, ու հիմա որպես կրիպտո-միլիոնատեր պիցցան ապառիկով ես ուտում:",
      "💸 Թվային նկարներ գնե՞լ։ Ուղղակի բացիր Գուգլ Լուսանկարները ու էկրանի նկար արա — ԱՆՎՃԱՐ ՀԱՎԱՔԱԾՈՒ 😂: Ծախսերը զրո, հուսահատությունը՝ անսահմանափակ:",
      "🌾💀 Ապակենտրոնացված ֆինանսներ... Եղբայր, դու կյանքում ոչ մի բանից եկամուտ չե′ս ստանում, ու քո ֆինանսական դաշտում միայն դատարկություն է աճում: Կանգնիր ու մտածիր:",
      "🪙 Նստած սպասում ես, որ քո 50 դոլարը դառնալու է միլիոն՞: Քո սպասելիքներն ավելի շուտ կմահանան, քան այդ անհայտ մետաղադրամը կթանկանա: 🤡📉"
    ],
  },
  {
    id: "loan",
    keywords: ["loan", "փոխառու", "վարկ", "credit", "բանկ", "bank", "debt", "պարտք", "installment", "ապառիկ", "mortgage", "հիփոթեք", "կրեդիտ", "գրավ", "ակբա", "ինեկո", "ամերիա", "vtb", "vark", "aparik"],
    roasts: [
      "🤡💸 Վա՜յ, նոր վարկ ես ուզում? Արի մի հատ ֆինանսական հարցարան անենք՝ «Ո՞ւր ես գնում»: Ա) Պարտք, Բ) Ավելի շատ պարտք, Գ) Սնանկացում: Ճիշտ է, բոլորը միասին!",
      "📉❌ 18 տոկոս, 36 ամիս... Եղբայր, դու մեքենա չես գնում, դու բանկի տնօրենի ամառանոցի փողն ես տալիս: Մաթեմատիկան անողոք է:",
      "😂💀 «Ապառիկ — ամեն ամիս ընդամենը 30,000 դրամ»: Հո չե՞ս մոռանում, որ 3 տարի ստրուկ ես դառնալու: Հաշվիչն ավելի ազնիվ ընկեր է, քան բանկի աշխատակիցը:",
      "📉 Քո վարկային պատմությունն այնքան ցածր է, որ բանկի դռներին մոտենալիս անվտանգության ազդանշաններն ավտոմատ միանում են 😂",
      "💸 Հարսանիքի համար վարկ վերցնել՞: Շնորհավորում եմ, կոնֆետներն ուտելու են ու գնան, իսկ դու ու կինդ 5 տարի բանկին եք կերակրելու: 🍾❌"
    ],
  },
  {
    id: "shopping",
    keywords: ["shopping", "գնել", "buy", "shop", "sale", "discount", "զեղչ", "առնել", "store", "market", "zara", "h&m", "wildberries", "amazon", "շոփինգ", "տոնավաճառ", "վայլդբերիզ", "wb", "պլատյե", "կոշիկ"],
    roasts: [
      "🧠❌ «Զեղչ» բառը լսեցիր ու ուղեղդ ավտոմատ անջատվեց՞: Դու 40% զեղչով անպետք բան ես գնում, որն առաջ երբեք չեիր գնի: Հանճարեղ մաթեմատիկա է: 🤡",
      "💸😂 Օնլայն խանութներից էլի պատվեր ես տվել՞: Բյուջեդ սպառված է, գրպանդ՝ դատարկ: Այս գնումների թերապիան քեզ հոգեբանից թանկ է նստում:",
      "📦❌ «Ինձ սա պետք է» — ասում ես գնելիս: 3 ամիս հետո՝ «Այս աղբը ինչի՞ համար եմ առել»: Քո պահարանը հայկական իմպուլսիվ գնումների թանգարանն է 🏛️",
      "🛍️ Գնեցիր հագուստ, որը հագնելու ես ընդամենը մեկ անգամ՝ նկարվելու համար: Քո լուսանկարը թանկ է նստում, բայց տեսքդ միևնույն է աղքատիկ է: ❌"
    ],
  },
  {
    id: "salary",
    keywords: ["salary", "աշխատավ", "income", "zarp", "pay", "paycheck", "raise", "work", "job", "աշխատանք", "աշխատավարձ", "փող", "եկամուտ", "պարգևավճար", "գործի", "gործ"],
    roasts: [
      "😂💸 «Ուզում եմ բարձրացնել ֆինանսական գիտելիքներս»... Եղբայր, նախ աշխատավարձդ բարձրացրու, նոր խելքից կխոսես:",
      "🤡📉 Տնօրենիցդ աշխատավարձի բարձրացում ես ուզել ու մերժվել՞: Դե ոչինչ, նա քեզ բամբասել է ժողովի ժամանակ, իսկ մենք այստեղ ավելի ազնիվ ենք:",
      "📱💀 Փոխանցումից փոխանցում ես ապրում: Բյուջեդ՝ դատարկ, Ինստագրամդ՝ լիքը, իսկ ֆինանսական խելքդ՝ ընդհանրապես գոյություն չունի:",
      "💸 Աշխատավարձդ ստանալու նույն օրը պարտքերդ ես տալիս ու մնում 5000 դրամով: Դու աշխատում ես ոչ թե քեզ համար, այլ քո պարտատերերի բարեկեցության: 📉"
    ],
  },
  {
    id: "car",
    keywords: ["car", "մեքենա", "auto", "vehicle", "drive", "bmw", "mercedes", "toyota", "hyundai", "kia", "lexus", "ավտո", "բմվ", "մերսեդես", "լադա", "գազ", "լիզինգ", "opel", "օպել", "պրավա", "գոլդ", "թիվ"],
    roasts: [
      "😂💀 ԲՄՎ-ն կարգավիճակ է, բայց սպասարկումը — ՍՆԱՆԿԱՑՄԱՆ ԾՐԱԳԻՐ: ԲՄՎ = Սնանկ Մարդու Երազանք, հաստատված է:",
      "🇦🇲🤡 «Լավ մեքենա» ու «դատարկ գրպան» — Հայկական հզոր զույգ! Մեքենայիդ չեկերը վառվում են, բանկային հաշիվդ՝ խորտակվում:",
      "📉❌ Լիզինգով ավտո՞: 5 տարի վճարելու ես մի բանի համար, որն ընդհանրապես քոնը չի դառնալու: Դու ուղղակի վարձով երազանք ես քշում:",
      "🚗 Հին Մերսեդես ես առել, որ աղջիկներին տպավորե՞ս: Միակ բանը, որով կտպավորես՝ քարշակի վարորդն է, ում ամեն շաբաթ զանգում ես: 🛠️😂",
      "🎫 Գոլդ համարներ ես առնում ավտոյիդ համար, որ Երևանի փողոցներում քեզ ճանաչե՞ն: Ճանաչում են՝ որպես թաղամասի ամենավարկավորված տղա: 🤡"
    ],
  },
  {
    id: "restaurant",
    keywords: ["restaurant", "cafe", "ռեստորան", "coffee", "սուրճ", "food", "eat", "ուտել", "delivery", "wolt", "yandex", "լանչ", "սրճարան", "վոլտ", "պիցցա", "շաուրմա", "յանդեքս", "սուշի", "սարյան", "կապուչինո"],
    roasts: [
      "🤡💸 Վոլտից պատվեր, 15% սպասարկման վճար, փաթեթավորում... Քո ուտելիքը 3 անգամ թանկացավ, բայց դու քեզ թագավոր ես զգում: Խոհարարը հարստանում է քո ալարկոտության հաշվին:",
      "💸😂 Օրական 2 անգամ դրսում սուրճ խմելը ամսական 60,000 դրամ է: Խնայողություններդ՝ զրո, բայց կոֆեինդ՝ առավելագույն մակարդակի: Գնա տանը պատրաստիր:",
      "📸💀 Թրենդային սրճարանում թանկ լատտե ես խմում միայն նրա համար, որ սիրուն նկար գցես՞: ԼՈՒՍԱՆԿԱՐ ԻՆՍՏԱԳՐԱՄԻ ՀԱՄԱՐ, ԱՓՍՈՍԱՆՔ ԴՐԱՄԱՊԱՆԱԿԻՆ!",
      "🌯 Ամեն օր շաուրմա ու բուրգեր ես ուտում դրսում, հետո էլ բողոքում ես, թե փողը ջրի պես գնում է: Ջրի պես չի գնում, ուղղակի դու ես ամբողջը խսխսացնում: 🐷💸"
    ],
  },
  {
    id: "gambling",
    keywords: ["կազինո", "casino", "բուքմեյքեր", "տոտո", "վիվառո", "vbet", "խաղադրույք", "ստավկա", "խաղալ", "slots", "սլոթ", "1xbet", "poker", "պոկեր", "ապարատ"],
    roasts: [
      "🎰 Էլի սլոթեր ես պտտում՞: Միակ բանը, որ հաստատ շահելու ես՝ հերթական հուսահատությունն ու դատարկ գրպանն է: Բուքմեյքերները քո հաշվին նոր կայքեր են բացում: 🤡💸",
      "📉 «Էս մեկը հաստատ գալու է»... Այս ֆրազան ասելով արդեն կես միլիոն պարտք ես կուտակել: Դադարեցրու քեզ հաջողակ կարծել, դու ուղղակի նվեր ես իրենց համար: ❌",
      "💸 Խաղադրույք ես անում, որ հարստանա՞ս: Դու ավելի արագ կհարստացնես քո վարկատուներին, քան քո տոմսը կշահի: Գնա մի հատ նորմալ գործ գտիր: 💀"
    ]
  },
  {
    id: "rent_housing",
    keywords: ["տուն", "վարձ", "բնակարան", "house", "rent", "կենտրոն", "կոմունալ", "apartment"],
    roasts: [
      "🏠 Կենտրոնում վարձով տուն ես ման գալի՞ս: Քո բյուջեով մենակ Երրորդ Մասում պադվալ կտան, այն էլ՝ առանց պատուհանի ու կոմունալները վրան: 🤡📉",
      "💸 Աշխատավարձիդ 70%-ը տալիս ես տան վարձին, բայց քեզ անկախ ու հաջողակ երիտասարդ ես համարում: Տանտիրոջդ վարկն ես փակում, ապրե՛ս: 🏚️"
    ]
  },
  {
    id: "taxi",
    keywords: ["տաքսի", "taxi", "gg", "yandex taxi", "ջիջի", "յանդեքս", "էկոնոմ", "կոմֆորտ"],
    roasts: [
      "🚖 2 կիլոմետր քայլելու փոխարեն Յանդեքս Կոմֆորտ+ ես պատվիրում «պիկ ժամին»՞: Դե հիմա սպասիր, մինչև բանկը քեզ վարկային գիծ բացի տաքսու փողը փակելու համար: 💸🤡",
      "🏃‍♂️ Ոտքերդ Աստված տվել է, որ քայլես, ոչ թե օրական 4 անգամ GG կանչես: Գրպանիցդ ավելի շատ փող է գնում տաքսուն, քան ուտելիքին:"
    ]
  },
  {
    id: "general_ai",
    keywords: ["ինչպես", "ինչու", "ով", "երբ", "ինչ", "ինչի", "ինչ անեմ", "օգնիր", "պատմիր", "ինչքան"],
    roasts: [
      "🧩 Ինձնից խելացի հարցեր մի՛ հարցրու: Քո միակ պրոբլեմը կյանքում Էքսել բացելն ու ծախսերդ գրելն է, բայց դու եկել ես փիլիսոփայություն ես անում: 💀",
      "🧠 Ես Արհեստական Բանականություն եմ, բայց նույնիսկ իմ պրոցեսորը տաքանում ու կախում է քո անիմաստ հարցերից ու ֆինանսական ապուշությունից: 📉"
    ]
  }
];

const FALLBACK_ROASTS = [
  "Չհասկացա ինչ ես ասում, բայց վստահ եմ՝ էլի անիմաստ փող ես ծախսել 🤦‍♂️💸",
  "Ավելի պարզ գրիր հայերենով, ուղեղս կոտրվեց քո ֆինանսական տգիտությունից 🤡",
  "Եղբայր, բյուջեդ բաց արա, ոչ թե չատը 😂📉: Ֆինանսական պլանն առաջինը, ծաղրը՝ երկրորդը:",
  "Այս հարցին պատասխանել չեմ կարող, բայց ՔՈ ԲԱՆԿԱՅԻՆ ՀԱՇԻՎԸ ԳԻՏԵՄ, որ ԶՐՈ Է 🤣💀",
  "Շատ լավ հարցեր ես տալիս, բայց կյանքումդ ավելի վատ ֆինանսական որոշումներ ես կայացնում… 🤡📉",
  "Ես տեքստդ հազիվ կարդացի, բայց քո դատարկ դրամապանակը հեռվից երևում է 💸😂",
  "Սխալ հարց է, բայց քո աղքատությունը 100% իրական է 🤔💰❌",
  "Շատ մտածմունքներ, զրո խնայողություններ — դասական հայկական ֆինանսական ռազմավարություն 🇦🇲🤡",
  "Այնքան անկապ գրեցիր, որ նույնիսկ Ապառիկ տվող աղջիկները քեզ չէին հասկանա: 📝❌"
];

// ─── ՈՐՈՆՄԱՆ ՈՒ ԽԵԼԱՑԻ ԳԵՆԵՐԱՑՄԱՆ ՀԱՄԱԿԱՐԳ ───────────────────────────────────────
function findRoast(input) {
  const lower = input.toLowerCase().trim();
  const tokens = lower.split(/\s+/);

  let bestMatch = null;
  let bestScore = 0;

  for (const entry of ROAST_DB) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (lower.includes(kw)) score += 3; // Ուղիղ համընկնումը ստանում է բարձր միավոր
      else if (tokens.some((t) => kw.includes(t) && t.length > 2)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = entry;
    }
  }

  // Դինամիկ Շաբլոնավորում (Template Injection)՝ Ավելի անհատականացված դարձնելու համար
  // Սա թույլ է տալիս 100 տեքստով ստեղծել 5000+ տարբերակ
  const personalTouches = [
    ` Լսի՛ր, «${input.substring(0, 20)}${input.length > 20 ? "..." : ""}» գրելու տեղը գնա գրպաններդ ստուգիր:`,
    " Ի դեպ, Բանկից արդեն զանգել էին, քեզ էին ման գալիս:",
    " Հարևաններն էլ են զարմացած քո շռայլությունից:",
    ""
  ];

  const randomTouch = personalTouches[Math.floor(Math.random() * personalTouches.length)];

  if (bestMatch && bestScore >= 1) {
    const pool = bestMatch.roasts;
    const baseRoast = pool[Math.floor(Math.random() * pool.length)];
    return baseRoast + randomTouch;
  }

  return FALLBACK_ROASTS[Math.floor(Math.random() * FALLBACK_ROASTS.length)];
}

// ─── ԵՆԹԱԲԱՂԱԴՐԻՉՆԵՐ ───────────────────────────────────────────────────────────

function BotAvatar({ pulse = false }) {
  return (
    <div className={`relative flex-shrink-0 w-9 h-9 ${pulse ? "animate-pulse" : ""}`}>
      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-600 via-fuchsia-500 to-red-500 flex items-center justify-center shadow-lg shadow-purple-900/60 border border-purple-400/30">
        <span className="text-lg select-none">🧠</span>
      </div>
      <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-[#0f0f13] animate-pulse" />
    </div>
  );
}

function TypingBubble() {
  return (
    <div className="flex gap-3 items-end">
      <BotAvatar pulse />
      <div className="bg-[#1e1b2e] border border-purple-500/20 rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-2 shadow-lg shadow-purple-950/30">
        <span className="text-xs text-purple-300 font-medium tracking-wide">🤖 ԱԲ-ն հաշվում է քո կոպեկները</span>
        <span className="flex gap-1 items-center ml-1">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-purple-400"
              style={{ animation: `bounce 1s ease-in-out ${i * 0.15}s infinite` }}
            />
          ))}
        </span>
      </div>
    </div>
  );
}

function MessageBubble({ msg, onCopy }) {
  const [copied, setCopied] = useState(false);
  const [shake, setShake] = useState(false);

  useEffect(() => {
    if (msg.role === "bot") {
      setShake(true);
      const t = setTimeout(() => setShake(false), 600);
      return () => clearTimeout(t);
    }
  }, [msg.role]);

  const handleCopy = () => {
    navigator.clipboard.writeText(msg.text);
    setCopied(true);
    onCopy?.();
    setTimeout(() => setCopied(false), 2000);
  };

  if (msg.role === "user") {
    return (
      <div className="flex justify-end">
        <div className="max-w-[75%] bg-gradient-to-br from-purple-700 to-fuchsia-700 text-white rounded-2xl rounded-br-sm px-4 py-3 shadow-lg shadow-purple-900/40 text-sm leading-relaxed">
          {msg.text}
        </div>
      </div>
    );
  }

  return (
    <div className={`flex gap-3 items-end group ${shake ? "animate-[wiggle_0.5s_ease-in-out]" : ""}`}>
      <BotAvatar />
      <div className="max-w-[78%] relative">
        <div className="bg-[#1a1726] border border-purple-500/25 rounded-2xl rounded-bl-sm px-4 py-3 shadow-xl shadow-purple-950/30">
          <p className="text-sm text-gray-100 leading-relaxed">{msg.text}</p>
          <button
            onClick={handleCopy}
            className="mt-2 text-[10px] text-purple-400 hover:text-purple-200 transition-colors flex items-center gap-1 group/btn"
          >
            <span>{copied ? "✅" : "📋"}</span>
            <span className="opacity-60 group-hover/btn:opacity-100 transition-opacity">
              {copied ? "Պատճենված է!" : "Պատճենել Ծաղրը"}
            </span>
          </button>
        </div>
        <div className="absolute -bottom-1 -left-1 w-full h-full rounded-2xl bg-purple-600/10 blur-md -z-10" />
      </div>
    </div>
  );
}

// ─── ԳԼԽԱՎՈՐ ԲԱՂԱԴՐԻՉ ───────────────────────────────────────────────────────────
export default function MardRiskBot() {
  const [messages, setMessages] = useState([
    {
      id: 0,
      role: "bot",
      text: "Բարև! 👋 Ես ՄարդՌիսկի ԱԲ-ն եմ — քո ֆինանսական դաժան քննադատը: 😈💸 Ասա՛ ինչ ես ուզում գնել, ինչ անկապ հարց ունես կամ ինչ վարկ ես վերցրել, ու ես քեզ կասեմ դաժան ճշմարտությունը 🔥📉",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [ripple, setRipple] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const idRef = useRef(1);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSend = useCallback(async () => {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg = { id: idRef.current++, role: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    await new Promise((r) => setTimeout(r, 1000));

    const roast = findRoast(text);
    const botMsg = { id: idRef.current++, role: "bot", text: roast };
    setMessages((prev) => [...prev, botMsg]);
    setLoading(false);
    setRipple(true);
    setTimeout(() => setRipple(false), 400);
  }, [input, loading]);

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0b10] flex flex-col items-center justify-center p-2 sm:p-4 font-sans">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute top-[-15%] left-[30%] w-[500px] h-[500px] rounded-full bg-purple-700/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[20%] w-[400px] h-[400px] rounded-full bg-fuchsia-700/8 blur-[100px]" />
      </div>

      <div className="relative w-full max-w-2xl flex flex-col h-[90vh] sm:h-[85vh] bg-[#0f0f16] rounded-2xl border border-purple-500/15 shadow-2xl shadow-purple-950/50 overflow-hidden">

        {/* ── ԳԼԽԱՄԱՍ ── */}
        <header className="flex items-center gap-3 px-5 py-4 border-b border-purple-500/15 bg-[#0d0d14]/80 backdrop-blur-sm flex-shrink-0">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 via-fuchsia-600 to-red-500 flex items-center justify-center shadow-lg shadow-purple-900/50 border border-purple-400/20">
              <span className="text-xl">🧠</span>
            </div>
            <span className="absolute -top-0.5 -right-0.5 text-sm animate-bounce">⚡</span>
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-white font-bold text-sm tracking-tight truncate">ՄարդՌիսկ Դաժան Ծաղրի Բոտ</h1>
            <p className="text-purple-400/70 text-xs font-medium">Ֆինանսական Ոչնչացման Ռեժիմ • Առցանց</p>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-medium hidden sm:inline">Ակտիվ</span>
          </div>
        </header>

        {/* ── ՆԱՄԱԿՆԵՐ ── */}
        <div className="flex-1 overflow-y-auto px-4 py-5 space-y-4 scrollbar-thin scrollbar-thumb-purple-700/30 scrollbar-track-transparent">
          {messages.map((msg) => (
            <MessageBubble
              key={msg.id}
              msg={msg}
              onCopy={() => {
                setRipple(true);
                setTimeout(() => setRipple(false), 300);
              }}
            />
          ))}
          {loading && <TypingBubble />}
          <div ref={bottomRef} />
        </div>

        {/* ── ԱՐԱԳ ԿՈՃԱԿՆԵՐ ── */}
        <div className="px-4 pb-2 flex gap-2 overflow-x-auto scrollbar-none flex-shrink-0">
          {[
            { label: "👋 Բարևել բոտին", value: "Բարև ձեզ, ի՞նչ կա չկա" },
            { label: "📱 Այֆոն գնել", value: "Ուզում եմ նոր այֆոն առնել ապառիկով" },
            { label: "🚖 Տաքսի կանչել", value: "Ամեն օր Յանդեքս ու GG տաքսիով եմ գնում գործի" },
            { label: "🏠 Տան Վարձ", value: "Կենտրոնում վարձով տուն եմ փնտրում" },
            { label: "📉 Կրիպտո", value: "Բիթքոյն ու կրիպտո եմ ուզում ներդնեմ" },
            { label: "🎰 Կազինո", value: "Սլոթեր եմ խաղացել ու փող կորցրել" }
          ].map((p) => (
            <button
              key={p.label}
              onClick={() => setInput(p.value)}
              className="flex-shrink-0 text-[11px] font-medium text-purple-300 border border-purple-500/25 bg-purple-900/15 hover:bg-purple-800/25 hover:border-purple-400/40 rounded-full px-3 py-1.5 transition-all duration-150 whitespace-nowrap"
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* ── ՄՈՒՏՔԱԳՐՄԱՆ ԴԱՇՏ ── */}
        <div className="px-4 pb-4 pt-2 flex-shrink-0">
          <div className={`flex items-end gap-2 bg-[#16131f] border rounded-xl transition-all duration-200 ${ripple ? "border-fuchsia-400/60 shadow-lg shadow-fuchsia-500/20" : "border-purple-500/20 focus-within:border-purple-400/50 focus-within:shadow-lg focus-within:shadow-purple-900/30"}`}>
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Հարցրու կամ ասա ինչ ես առել... 💸"
              disabled={loading}
              rows={1}
              className="flex-1 bg-transparent text-sm text-gray-100 placeholder-purple-500/50 resize-none outline-none px-4 py-3 max-h-32 leading-relaxed disabled:opacity-50"
              style={{ scrollbarWidth: "none" }}
              onInput={(e) => {
                e.target.style.height = "auto";
                e.target.style.height = Math.min(e.target.scrollHeight, 128) + "px";
              }}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || loading}
              className="m-2 flex-shrink-0 w-9 h-9 rounded-lg bg-gradient-to-br from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition-all duration-150 shadow-md shadow-purple-900/40 active:scale-95"
              aria-label="Send"
            >
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
          <p className="text-center text-[10px] text-purple-500/40 mt-2 tracking-wide">
            Սեղմիր ENTER ուղարկելու համար • Բոտը պատրաստ է քեզ ոչնչացնելու 🔥
          </p>
        </div>
      </div>

      <style>{`
        @keyframes wiggle {
          0%,100% { transform: translateX(0); }
          20% { transform: translateX(-6px); }
          40% { transform: translateX(6px); }
          60% { transform: translateX(-4px); }
          80% { transform: translateX(4px); }
        }
        @keyframes bounce {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .scrollbar-thin::-webkit-scrollbar { width: 4px; }
        .scrollbar-thin::-webkit-scrollbar-thumb { background: rgba(147,51,234,0.25); border-radius: 99px; }
        .scrollbar-none::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
}