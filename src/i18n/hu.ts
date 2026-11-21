import {
  ABOUT_PARAGRAPHS,
  AREA_DETAILS,
  DISCLAIMER,
  HOME_INTRO,
  PRACTICE_AREAS,
  SOURCE_OPTIONS,
} from "@/content/site";
import { privacyParagraphs } from "@/content/privacy";

export const AREA_IDS = [
  "szerzodesek-joga",
  "ingatlanjog",
  "biztositasi-jog",
  "kozlekedesi-jog",
  "gazdasagi-es-tarsasagi-jog",
  "munkajog",
  "perkepviselet",
  "koveteleskezeles",
  "karterites",
] as const;
export type AreaId = (typeof AREA_IDS)[number];

const PRACTICE_IDS: AreaId[] = [
  "szerzodesek-joga",
  "ingatlanjog",
  "biztositasi-jog",
  "kozlekedesi-jog",
  "gazdasagi-es-tarsasagi-jog",
  "munkajog",
  "perkepviselet",
  "koveteleskezeles",
  "karterites",
];
const DETAIL_IDS: AreaId[] = [
  "szerzodesek-joga",
  "ingatlanjog",
  "gazdasagi-es-tarsasagi-jog",
  "kozlekedesi-jog",
  "munkajog",
  "perkepviselet",
  "koveteleskezeles",
  "biztositasi-jog",
  "karterites",
];

export type PageMeta = { title: string; description: string; ogTitle: string; ogDescription: string };

export const hu = {
  dateLocale: "hu-HU",
  nav: {
    home: "Kezdőoldal",
    about: "Rólam",
    areas: "Szakterületeim",
    posts: "Szakcikkek",
    contact: "Kapcsolat",
  },
  common: {
    consult: "Konzultálni szeretnék!",
    office: "Iroda",
    email: "Email",
    phone: "Telefon",
    kasz: "KASZ",
    logoAlt: "dr. Krizsán Zoltán ügyvéd",
    menu: "Menü",
    whatsapp: "Írjon WhatsApp üzenetet",
    language: "Nyelv",
  },
  meta: {
    home: {
      title: "dr. Krizsán Zoltán ügyvéd | Budapesti ügyvédi iroda",
      description:
        "Elhivatottság, szakértelem, eredmény – dr. Krizsán Zoltán egyéni ügyvéd Budapesten. Szerződések, ingatlanjog, biztosítási és közlekedési jog, perképviselet.",
      ogTitle: "dr. Krizsán Zoltán ügyvéd | Budapest",
      ogDescription:
        "Az Ön jogi partnere a biztos döntésekhez. Jogi tanácsadás és képviselet magánszemélyeknek és vállalkozásoknak.",
    },
    about: {
      title: "Rólam | dr. Krizsán Zoltán ügyvéd",
      description:
        "dr. Krizsán Zoltán egyéni ügyvéd bemutatkozása: jogi diploma, gazdasági jogi szakjogász (LL.M.), biztosítási és polgári jogi gyakorlat.",
      ogTitle: "Rólam | dr. Krizsán Zoltán ügyvéd",
      ogDescription: "Szakmai út, tapasztalat és nyelvtudás – ismerje meg ügyvédjét.",
    },
    areas: {
      title: "Szakterületeim | dr. Krizsán Zoltán ügyvéd",
      description:
        "Szerződések joga, ingatlanjog, cégjog, munkajog, közlekedési és biztosítási jog, kártérítés, követeléskezelés és perképviselet Budapesten.",
      ogTitle: "Szakterületeim | dr. Krizsán Zoltán ügyvéd",
      ogDescription:
        "Jogi tanácsadás és képviselet magánszemélyeknek és vállalkozásoknak kilenc jogterületen.",
    },
    posts: {
      title: "Szakcikkek | dr. Krizsán Zoltán ügyvéd",
      description:
        "Közérthető jogi szakcikkek: közlekedési jog, ingatlanjog, biztosítási jog, munkajog és kártérítés dr. Krizsán Zoltán ügyvédtől.",
      ogTitle: "Szakcikkek | dr. Krizsán Zoltán ügyvéd",
      ogDescription: "Jogi témájú írások közérthető megfogalmazásban.",
    },
    contact: {
      title: "Kapcsolat | dr. Krizsán Zoltán ügyvéd",
      description:
        "Vegye fel velem a kapcsolatot: 1061 Budapest, Andrássy út 5. II/5., office@drkrizsan.com, +36 30 724 0904.",
      ogTitle: "Kapcsolat | dr. Krizsán Zoltán ügyvéd",
      ogDescription: "Írja le röviden jogi kérdését, és hamarosan válaszolok.",
    },
    privacy: {
      title: "Adatkezelési szabályzat | dr. Krizsán Zoltán ügyvéd",
      description:
        "A drkrizsan.com honlap adatkezelési tájékoztatója: kezelt adatok köre, célja, jogalapja és az érintettek jogai.",
      ogTitle: "Adatkezelési szabályzat",
      ogDescription: "Adatkezelési tájékoztató dr. Krizsán Zoltán egyéni ügyvéd honlapjához.",
    },
  } satisfies Record<string, PageMeta>,
  home: {
    kicker: "Elhivatottság, szakértelem, eredmény",
    h1: "Az Ön jogi partnere a biztos döntésekhez",
    lead: "dr. Krizsán Zoltán egyéni ügyvéd – jogi tanácsadás és képviselet magánszemélyeknek és vállalkozásoknak, Budapesten és az ország egész területén.",
    welcome: "Üdvözlöm Önt!",
    intro: HOME_INTRO,
    values: [
      "Elhivatottság – minden ügyet sajátomként kezelek",
      "Szakértelem – naprakész jogi tudás és gyakorlat",
      "Eredményorientáltság – célom az Ön érdekeinek érvényesítése",
      "Érthetőség – jogi szakzsargon helyett világos válaszok",
    ],
    areasLead: "Az alábbi jogterületeken állok magánszemély és vállalati ügyfeleim rendelkezésére.",
    areasMore: "Részletes bemutatás",
    postsTitle: "Legfrissebb szakcikkek",
    postsEmpty: "Hamarosan új szakcikkekkel jelentkezem ezen az oldalon.",
    contactTitle: "Kapcsolatfelvétel",
    contactLead:
      "Írja le röviden jogi kérdését, és hamarosan válaszolok. Személyes konzultáció előre egyeztetett időpont alapján.",
  },
  practiceAreas: PRACTICE_AREAS.map((a, i) => ({ id: PRACTICE_IDS[i]!, ...a })),
  areaDetails: AREA_DETAILS.map((a, i) => ({ id: DETAIL_IDS[i]!, ...a })),
  about: {
    lead: "Ügyvédként a felelősségem, hogy egyszerűen és érthetően, a kockázatokat is ismertetve találjunk megoldást az Ön jogi kérdésére.",
    paragraphs: ABOUT_PARAGRAPHS,
  },
  areasPage: {
    lead: "Magánszemélyeknek és vállalkozásoknak egyaránt nyújtok jogi tanácsadást és képviseletet.",
  },
  contact: {
    lead: "Személyes konzultáció előre egyeztetett időpont alapján, budapesti irodámban.",
    imgAlt: "Budapesti ügyvédi iroda",
    details: "Elérhetőségeim",
    ctaKicker: "Vegye fel velem a kapcsolatot",
    ctaLead: "Írja le röviden ügyét, és hamarosan visszajelzek a legjobb megoldásról.",
    copied: "Vágólapra másolva",
    copyFailed: "A másolás nem sikerült",
  },
  posts: {
    lead: "Jogi kérdések közérthetően – aktuális témák a praxisomból.",
    empty: "Jelenleg nincs megjelent szakcikk. Hamarosan új írásokkal jelentkezem.",
    onlyHungarian: "",
    badge: "Szakcikk",
    minutes: "perc olvasás",
    readMore: "Tovább olvasom",
  },
  form: {
    name: "Név *",
    email: "Email cím *",
    phone: "Telefonszám *",
    source: "Honnan hallhatott rólam?",
    choose: "Kérem válasszon…",
    message: "Jogi kérdés összefoglalása *",
    consent: "Az űrlap elküldésével hozzájárul adatai kezeléséhez az adatkezelési szabályzat szerint.",
    submit: "Üzenet küldése",
    sending: "Küldés folyamatban…",
    errName: "Kérem adja meg a nevét",
    errEmail: "Érvénytelen email cím",
    errPhone: "Kérem adja meg a telefonszámát",
    errMessage: "Kérem foglalja össze röviden jogi kérdését (legalább 10 karakter)",
    successToast: "Köszönöm a megkeresést! Hamarosan válaszolok.",
    emailWarning:
      "Üzenetét rögzítettem, de az email értesítés küldése nem sikerült. Kérem, sürgős ügyben telefonon keressen.",
    serverConfigError:
      "A beküldés technikai hiba miatt nem sikerült. Kérem, próbálja újra később.",
    failToast: "A beküldés nem sikerült. Kérem próbálja újra később.",
    doneTitle: "Köszönöm a megkeresését!",
    doneBefore:
      "Üzenetét megkaptam, rövid időn belül felveszem Önnel a kapcsolatot. Sürgős esetben hívjon a",
    doneAfter: "számon.",
    again: "Új üzenet írása",
    sources: SOURCE_OPTIONS,
  },
  footer: {
    disclaimer: DISCLAIMER,
    chamberBefore:
      "Ezt a honlapot a Budapesti Ügyvédi Kamarába bejegyzett, {kasz} Kamarai Azonosító Szám (KASZ) alatt nyilvántartott dr. Krizsán Zoltán egyéni ügyvéd tartja fenn az ügyvédekre vonatkozó jogszabályok és belső szabályzatok szerint, amelyek az ügyféljogokra vonatkozó tájékoztatással együtt a",
    chamberAfter: "honlapon elérhetők.",
    privacy: "Adatkezelési szabályzat",
    consultation: "Személyes konzultáció előre egyeztetett időpont alapján.",
    rights: "© dr. Krizsán Zoltán ügyvéd. Minden jog fenntartva!",
  },
  privacy: {
    paragraphs: privacyParagraphs,
  },
};

export type Dict = typeof hu;
