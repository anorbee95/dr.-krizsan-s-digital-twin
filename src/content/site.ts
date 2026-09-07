export const SITE = {
  name: "Dr. Krizsán Zoltán egyéni ügyvéd",
  short: "dr. Krizsán Zoltán",
  address: "1061 Budapest, Andrássy út 5. II/5.",
  email: "office@drkrizsan.com",
  phone: "+36 30 724 0904",
  phoneHref: "tel:+36307240904",
  whatsapp: "https://wa.me/36307240904",
  kasz: "36082000",
};

export const NAV = [
  { to: "/", label: "Kezdőoldal" },
  { to: "/bemutatkozas", label: "Rólam" },
  { to: "/szakteruletek", label: "Szakterületeim" },
  { to: "/szakcikkek", label: "Szakcikkek" },
  { to: "/kapcsolat", label: "Kapcsolat" },
] as const;

export const SOURCE_OPTIONS = [
  "Google keresés",
  "Ismerős ajánlása",
  "Közösségi média",
  "Korábbi ügyfél vagyok",
  "Sajtó, cikk, interjú",
  "Egyéb",
];

export type PracticeArea = {
  title: string;
  items: string[];
};

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    title: "Szerződések joga",
    items: [
      "Klasszikus polgári jogi szerződések",
      "Megbízási és vállalkozási szerződések",
      "Együttműködési és titoktartási megállapodások",
      "Általános szerződési feltételek (ÁSZF)",
      "Fogyasztóvédelmi jog (szavatosság, jótállás)",
    ],
  },
  {
    title: "Ingatlanjog",
    items: [
      "Ingatlan tulajdonjog átruházási szerződések (adásvétel, ajándékozás)",
      "Ingatlant érintő szavatosság, jótállás; birtokvédelem",
      "Bérleti jogviszony; közös tulajdon",
      "Használati jogok (haszonélvezet, építményi jog)",
      "Ingatlan-nyilvántartás",
    ],
  },
  {
    title: "Biztosítási jog",
    items: [
      "Kárigény érvényesítése",
      "Kárigény elutasítása elleni fellépés",
      "Biztosítási díjat, fedezetlenséget érintő kérdések",
    ],
  },
  {
    title: "Közlekedési jog (gépjárműjogviták)",
    items: [
      "Közlekedési baleset – jogi eljárás (balesetet okozó vagy elszenvedő alanyként is)",
      "Büntetőeljárás közlekedési baleset következtében",
      "Jogosítvány bevonása",
      "Szabálysértési eljárások",
      "Külföldi közlekedési ügyek",
    ],
  },
  {
    title: "Gazdasági- és társasági jog (cégjog)",
    items: [
      "Gazdasági társaságok alapítása, módosítása, átalakítása, végelszámolása",
      "Csőd- és felszámolási eljárás, kényszertörlés",
      "Egyesület, alapítvány",
      "Társasági jogi iratok (pl. tulajdonosi, részvényesi megállapodások, szindikátusi szerződések)",
    ],
  },
  {
    title: "Munkajog",
    items: [
      "Munkaszerződés- és módosítása (munkavállalói- és munkáltatói oldalon is)",
      "Versenytilalmi megállapodások, tanulmányi szerződések",
      "Munkaviszony (jogellenes) megszüntetése",
      "Munkajogi szabályzatok",
      "Üzemi megállapodás, kollektív szerződés",
    ],
  },
  {
    title: "Perképviselet",
    items: [
      "Polgári peres - és peren kívüli - eljárások",
      "Közigazgatási jogviták (közigazgatási per)",
      "Büntetőeljárás",
      "Alternatív vitarendezés",
    ],
  },
  {
    title: "Követeléskezelés",
    items: [
      "Fizetési felszólítás, fizetési meghagyás",
      "Egyezség és tartozáselismerés",
      "Végrehajtási eljárásban követelés érvényesítése",
    ],
  },
  {
    title: "Kártérítés",
    items: [
      "Károkozó- vagy károsult oldali jogi tanács és képviselet",
      "Sérelemdíj (nem vagyoni kártérítés)",
      "Személyiségi jogok sérelme",
      "Balesetek, felelősségbiztosítás",
    ],
  },
];

export type AreaDetail = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
  closing?: string;
};

export const AREA_DETAILS: AreaDetail[] = [
  {
    title: "Szerződések joga",
    paragraphs: [
      "Szerződésekkel a mindennapi életben számtalanszor találkozunk. Hiszem, hogy a megfelelően előkészített szerződés biztosítja leginkább az Ügyfél érdekeit, és minimalizálja a kockázatokat, akár magánszemély vagy vállalat áll a jogviszony másik oldalán. Legyen szó egy szerződés megírásáról, vagy csak az átnézéséről, ügyvédként fontos számomra, hogy egy dokumentum ne csupán jogilag legyen helytálló, hanem érthető és egyértelmű is legyen.",
      "Szolgáltatásaim közé tartoznak többek között:",
    ],
    bullets: [
      "szerződéses dokumentumok, titoktartási- és együttműködési megállapodások előkészítése, megfogalmazása",
      "szerződéses jogviták kezelése, peren kívüli- és peres képviselet",
      "szerződések módosítása és megszüntetése",
      "általános szerződési feltételek (ÁSZF) kidolgozása",
    ],
  },
  {
    title: "Ingatlanjog",
    paragraphs: [
      "Ügyfeleim számára átfogó jogi támogatást nyújtok az ingatlanjog területén, amely magában foglalja az ingatlan:",
    ],
    bullets: [
      "adásvételével (eladói és vevői oldalon egyaránt),",
      "ajándékozásával,",
      "bérletével (bérlői és bérbeadói oldalon egyaránt),",
      "fejlesztésével (pl. kivitelezés, telekalakítás),",
      "birtokával (birtokháborítás, birtokvédelem) és",
      "tulajdonjogával kapcsolatos valamennyi kérdést (pl. közös tulajdon, haszonélvezet).",
    ],
    closing: "Ingatlanjogi kérdésével forduljon hozzám bizalommal!",
  },
  {
    title: "Gazdasági- és társasági jog (cégjog)",
    paragraphs: [
      "Jogi tanácsadást és képviseletet is nyújtok a gazdasági társaságokat, egyesületeket, alapítványokat, egyéni vállalkozásokat és egyéb jogi személyeket érintő ügyekben (pl. cégalapítás, változásbejegyzés).",
      "Cégjogi viszonylatban a gazdasági jog pontos ismerete leginkább a cég bármilyen okból történő megszűnésénél köszön vissza: csőd- és felszámolási, végelszámolásos, kényszertörlési eljárások. Nem mindegy a hitelezőkkel történő „bánásmód”, illetve a vezető tisztségviselő magatartása, felelőssége sem egy cég megszűnésénél, megszüntetésénél.",
      "Gazdasági jogi elemeket találunk egyébiránt a biztosítási jogi és kártérítési jogi kérdések intézése során is. A területen a szakjogász (LL.M.) végzettségemmel szerzett tudás birtokában kínálok Önnek személyre szabott jogi megoldásokat ezen a jogterületen.",
    ],
  },
  {
    title: "Közlekedési jog (gépjárműjogviták)",
    paragraphs: [
      "Igen széles jogterület, amelynek valamennyi szegmensében tapasztalatot gyűjtöttem eddigi joggyakorlatom során. A több tucat közlekedési jogi témájú cikk- és interjúim alapját többek között az alábbi, gyakorlatban megoldott élethelyzetek adták:",
    ],
    bullets: [
      "használt gépjármű hibás teljesítése – szavatosság és jótállás határideje, terjedelme",
      "koccanásos balesetek, teendők a baleset következtében",
      "tudni kell nemet mondani egy büntető- vagy szabálysértési eljárásban a rendőrnek – akár utólag is",
      "a helyszíni bírság alapja és következményei",
      "fedezetlenségi díj jogalapja",
      "mikor veszi a biztosító a gépjárművet totálkárra – muszáj elfogadni?",
      "büntetőpontok és azok csökkentése, jogosítvány bevonása esetén teendők",
      "járművezetéstől eltiltás – nemcsak közúti kategória",
      "szabálysértés, közigazgatási szabályszegés – pénzbírság alaptalan cselekmények folytán; elzárás, szabadságvesztés esetén mik a lehetőségek?",
    ],
    closing:
      "Néha elég egy levél a károkozóhoz/biztosítóhoz/eladóhoz/hatósághoz a jogi ügy lezárására. Sokszor azonban rögös út vezet az igazunk érvényesítéséhez. Nemzetközi kiterjedésű ügyeket is vállalok, és a fenti eseteken kívüli büntető- vagy szabálysértési eljárásban is fordulhat hozzám bizalommal.",
  },
  {
    title: "Munkajog",
    paragraphs: [
      "Nagyon sok félreértés kering a munkáltató és a munkavállaló egyes jogai és kötelezettségei kapcsán. Mind a munkaviszony létrehozása, annak fenntartása vagy módosulása, mind annak megszüntetése (megszűnése) során érdemes tisztán látni, és röviden konzultálni a lehetőségekről, a felek helyzetéről. Számíthat rám a fontos döntések, aláírások meghozatala előtt.",
      "Ha nagyobb a baj, szintén segítek Önnek, akár a munkajogi peres eljárásban is!",
    ],
  },
  {
    title: "Perképviselet",
    paragraphs: [
      "Nem szabad megijedni egy peres eljárástól. Ami biztos, hogy egy tárgyalótermi világban jártas, felkészült, lelkiismeretes ügyvéddel a háta mögött kevesebb macerája lesz az eljárásban. Híve vagyok az innovatív, peren kívüli (nemperes) eljárásoknak, az alternatív vitarendezésnek (pl. békéltető testület, közjegyzői eljárások), amelyeket egyre inkább az online világ adta lehetőségekhez is igazítanak.",
      "A büntető- és közigazgatási ügyekben is előtérbe kerül a gyorsabb, „ügyfélbarátabb” eljárási metódus – nem árt tudni, hogy ezt sok esetben Ön tudja elindítani, de sokkal jobban jár vele.",
      "Határidők észben tartása, beadványok megfelelő elkészítése, szigorú formai és tartalmi követelmények, jogorvoslati lehetőségek: ne Ön küszködjön ezekkel! Bízhat a tapasztalatomban mind a polgári jogi, közigazgatási jogi, munkajogi, büntetőjogi és egyéb nemperes eljárásokban!",
    ],
  },
  {
    title: "Követeléskezelés",
    paragraphs: [
      "Muszáj rögtön a bírósághoz fordulnom, ha követelésem van a másikkal szemben? Tíz éve elévült követelés behajtásával fenyegetnek – ez jogszerű? Kaptam egy papírt a közjegyzőtől, bizonyos fizetési meghagyásról – mit tegyek?",
      "Biztosítom, hogy az adott helyzetben Ön a legkedvezőbb, leggyorsabb és legolcsóbb utat válassza! Nem biztos, hogy végrehajtásról beszélnünk kell, de lehet hogy egy fizetési felszólítás sem az utolsó lépcsőfoka az ügynek. Ismerje meg jogait és kötelezettségeit bármilyen követelést illetően, keressen bizalommal még ma!",
    ],
  },
  {
    title: "Biztosítási jog",
    paragraphs: [
      "A praxisomban nyújtott szolgáltatások közül az egyik speciális jogterület. Mind a biztosítói, mind a károsulti oldalt megismerve, a saját bőrömön tapasztaltam egy kárrendezési eljárás menetét és fortélyait, a szakértők felelősségét, a felek kifogásait, az eljárás buktatóit stb.",
      "Amiben számíthat rám az érdekei határozott képviselete során:",
    ],
    bullets: [
      "a biztosítási szerződés feltételeinek pontos értelmezése – érdemes perelni vagy sem?",
      "peres eljárást megelőzően alternatív vitarendezés (pl. békéltető testület) igénybevétele a gyors, költségkímélő igényérvényesítés céljából",
      "követelhető biztosítási összeg pontos meghatározása",
      "a jogos kárigény maradéktalan érvényesítése, akár a legvégső fórumig eljuttatva az ügyet.",
    ],
    closing:
      "Legyen szó magánszemélyként vagy vállalkozóként felmerülő biztosítási problémájáról, célom, hogy Ön a lehető legjobb eredményt érje el a biztosítási jogi kérdésekben!",
  },
  {
    title: "Kártérítés",
    paragraphs: [
      "Sokszor összefüggésben áll a biztosítási joggal, de tisztában kell lenni azzal, hogy nem minden esetben áll a másik oldalon egy biztosító, amely fedezi a károkozó helyett a kárt. Szintén fontos, hogy kár alatt nemcsak a vagyontárgyakban keletkezett sérülés megtérítendő, de nagyon sok költség is beletartozik (pl. gyógyszer, kötszer, munkából kiesett időszak, tréler, bérjármű).",
      "Az ember személyét ért kár önmagában kártérítésért kiált sok esetben. Ismerem a bíróság alakította gyakorlatot a sérelemdíj (nem vagyoni kártérítés) megállapítása során is, állok rendelkezésére.",
    ],
  },
];

export const ABOUT_PARAGRAPHS = [
  'Jogi diplomámat 2020-ban szereztem meg a Pázmány Péter Katolikus Egyetemen. Az oklevélszerzést követően, "ügyvédbojtári" joggyakorlatomat kárrendező jogászként kezdtem el egy neves biztosító társaságnál. A biztosítási jogon kívül a polgári jog szerteágazó területein szereztem sok tapasztalatot, valamint többek között ingatlanjogi, kártérítési, munkajogi és közlekedési jogi kérdésekben segítettem hozzá ügyfeleinket az igazságossághoz, peren kívüli és peres jogi eljárásokban egyaránt.',
  "Addigi szaktudásomat tovább bővítve, 2022-től termékmenedzseri pozíciót láttam el vállalaton belül. Én feleltem az egyes biztosítások jogi megfelelőségéért, az új ötletek megvalósításának jogi támogatásáért, a termékfejlesztési projektek vezetéséért. Ezen feladatköröm ellátása mellett a céges ügyek intézésében is közreműködtem.",
  "2022-ben szakjogász diplomát szereztem (LL.M.) gazdasági jogi szakirányon. Az ott szerzett tudást a mindennapi munkám során többszörösen tudom alkalmazni, elsősorban a társasági jog, biztosítási jog, kártérítés és ingatlanjogi területeken, azok gazdasági aspektusai révén.",
  "Jogi szakvizsgám letételét követően, 2025-től egyéni ügyvédként tevékenykedem budapesti székhellyel.",
  "Hazai- és nemzetközi kiterjedésű ügyekben is segítem Megbízóimat. A jogi tanácsadást, illetve jogi képviseletet alapos szakmai háttérmunkával, eredményorientáltan végzem.",
  "Szolgáltatásaimat anyanyelvem mellett szakmai angol és német nyelven is nyújtom. Franciául társalgási szinten, orosz nyelven alapszinten kommunikálok meglévő- és leendő Ügyfeleimmel.",
];

export const HOME_INTRO = [
  "Vallom, hogy az ügyfél érdekeinek érvényesítése az egyik legfontosabb feladatom. Ezt nem a jogi szakzsargon szószerinti visszaadásával kell elérni, amely lássuk be, kacifántos és nehezen emészthető. Ügyvédként a felelősségem, hogy egyszerűen és érthetően, ugyanakkor a kockázatokat is ismertetve, megoldást találjunk az Ön jogi kérdésére.",
  "Készséggel állok magánszemély- és vállalati ügyfelek rendelkezésére egyaránt. Budapesti székhelyem mellett az ország bármely területén felmerülő jogi kérdésben segítem ügyfeleimet peren kívüli és peres eljárásokban. Hazai- és nemzetközi kiterjedésű ügyekben is vállalok jogi tanácsadást, illetve jogi képviseletet megbízóim részére. Szolgáltatásomat anyanyelvem mellett szakmai angol és német nyelven is nyújtom. Franciául társalgási szinten, orosz nyelven alapszinten beszélek.",
  "A tisztelt Érdeklődő megbízásával, az alábbi értékek mentén látom el munkámat:",
];

export const DISCLAIMER =
  "Az oldal kizárólag tájékoztató jellegű általános információkat tartalmaz, semelyik tartalom nem minősül jogi tanácsadásnak, ajánlattételnek vagy ajánlattételre történő felhívásnak! Az oldal fenntartója nem vállal felelősséget olyan döntésért, illetve annak következményéért, amelyet az oldal látogatója kizárólag az oldalon található tartalomra alapozottan hozott. Az oldal tartalma szerzői jogvédelem hatálya alatt áll.";
