import App from "./App";
import BeogradPage from "./pages/BeogradPage";
import NoviSadPage from "./pages/NoviSadPage";
import PocetniciPage from "./pages/PocetniciPage";
import FaqPage from "./pages/FaqPage";
import BelgradePageEn from "./pages/en/BelgradePageEn";
import NoviSadPageEn from "./pages/en/NoviSadPageEn";
import BeginnersPageEn from "./pages/en/BeginnersPageEn";
import BelgradPageRu from "./pages/ru/BelgradPageRu";
import NoviSadPageRu from "./pages/ru/NoviSadPageRu";
import NachinayushchiePageRu from "./pages/ru/NachinayushchiePageRu";
import { faq, faqEn, faqRu } from "./pages/faq";

const faqJsonLd = (items) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
});

// Every page the site serves. scripts/prerender.mjs writes one HTML file per route,
// using title and description for the <head>; the sitemap lists the same paths.
// The Serbian home page keeps the <head> of index.html as it is.
// The same page in each language is listed in pageSets in src/i18n/lang.js.
export const routes = [
  { path: "/", Component: App, lang: "sr" },
  {
    path: "/casovi-bilijara-beograd",
    Component: BeogradPage,
    lang: "sr",
    title: "Časovi bilijara Beograd | Škola bilijara Pecelj",
    description:
      "Časovi bilijara u Beogradu za početnike, rekreativce i takmičare. Individualni treninzi i rad u manjim grupama sa Đorđem Peceljom, selektorom reprezentacije Srbije.",
  },
  {
    path: "/casovi-bilijara-novi-sad",
    Component: NoviSadPage,
    lang: "sr",
    title: "Časovi bilijara Novi Sad | Škola bilijara Pecelj",
    description:
      "Časovi bilijara u Novom Sadu za početnike i napredne igrače. Treninzi po dogovoru sa Đorđem Peceljom, selektorom reprezentacije Srbije, i analiza igre na daljinu.",
  },
  {
    path: "/bilijar-za-pocetnike",
    Component: PocetniciPage,
    lang: "sr",
    title: "Bilijar za početnike | Škola bilijara Pecelj",
    description:
      "Naučite bilijar od nule: stav, držanje štapa, most, ciljanje i kontrola bele kugle. Časovi bilijara za početnike u Beogradu i Novom Sadu.",
  },
  {
    path: "/cesta-pitanja",
    Component: FaqPage,
    lang: "sr",
    title: "Česta pitanja o časovima bilijara | Škola bilijara Pecelj",
    description:
      "Koliko košta čas bilijara, gde se održavaju treninzi, da li mogu da počnem bez iskustva i da li mi treba štap. Odgovori na najčešća pitanja.",
    jsonLd: faqJsonLd(faq),
  },
  {
    path: "/en",
    Component: App,
    lang: "en",
    title: "Pecelj Pool School | Pool Lessons in Belgrade",
    description:
      "Pecelj Pool School: more than 30 years of experience. Private and group pool lessons in Belgrade and Novi Sad, for beginners and advanced players.",
    shareDescription:
      "A family tradition and more than 30 years of experience in pool. Private training for all levels in Belgrade and Novi Sad.",
  },
  {
    path: "/en/pool-lessons-belgrade",
    Component: BelgradePageEn,
    lang: "en",
    title: "Pool Lessons in Belgrade | Pecelj Pool School",
    description:
      "Pool lessons in Belgrade for beginners, recreational and competitive players. Private lessons and small-group training with Đorđe Pecelj, head coach of the Serbian national team.",
  },
  {
    path: "/en/pool-lessons-novi-sad",
    Component: NoviSadPageEn,
    lang: "en",
    title: "Pool Lessons in Novi Sad | Pecelj Pool School",
    description:
      "Pool lessons in Novi Sad for beginners and advanced players. Training by arrangement with Đorđe Pecelj, head coach of the Serbian national team, plus remote game analysis.",
  },
  {
    path: "/en/pool-for-beginners",
    Component: BeginnersPageEn,
    lang: "en",
    title: "Pool for Beginners | Pecelj Pool School",
    description:
      "Learn pool from scratch: stance, holding the cue, the bridge, aiming and cue ball control. Pool lessons for beginners in Belgrade and Novi Sad.",
  },
  {
    path: "/en/faq",
    Component: FaqPage,
    lang: "en",
    title: "Pool Lessons FAQ | Pecelj Pool School",
    description:
      "How much does a pool lesson cost, where does training take place, can I start with no experience and do I need my own cue? Answers to the most common questions.",
    jsonLd: faqJsonLd(faqEn),
  },
  {
    path: "/ru",
    Component: App,
    lang: "ru",
    title: "Школа бильярда Пецель | Уроки бильярда в Белграде",
    description:
      "Школа бильярда Пецель: более 30 лет опыта. Индивидуальные и групповые уроки бильярда в Белграде и Нови-Саде для начинающих и продвинутых игроков. Занятия на английском или сербском.",
    shareDescription:
      "Семейная традиция и более 30 лет опыта в бильярде. Индивидуальные тренировки для любого уровня в Белграде и Нови-Саде.",
  },
  {
    path: "/ru/uroki-bilyarda-belgrad",
    Component: BelgradPageRu,
    lang: "ru",
    title: "Уроки бильярда в Белграде | Школа бильярда Пецель",
    description:
      "Уроки бильярда в Белграде для начинающих, любителей и спортсменов. Индивидуальные занятия и тренировки в небольших группах с Джордже Пецелем, главным тренером сборной Сербии.",
  },
  {
    path: "/ru/uroki-bilyarda-novi-sad",
    Component: NoviSadPageRu,
    lang: "ru",
    title: "Уроки бильярда в Нови-Саде | Школа бильярда Пецель",
    description:
      "Уроки бильярда в Нови-Саде для начинающих и продвинутых игроков. Тренировки по договорённости с Джордже Пецелем, главным тренером сборной Сербии, и анализ игры на расстоянии.",
  },
  {
    path: "/ru/bilyard-dlya-nachinayushchih",
    Component: NachinayushchiePageRu,
    lang: "ru",
    title: "Бильярд для начинающих | Школа бильярда Пецель",
    description:
      "Научитесь играть в бильярд с нуля: стойка, хват кия, мост, прицеливание и контроль битка. Уроки бильярда для начинающих в Белграде и Нови-Саде.",
  },
  {
    path: "/ru/voprosy",
    Component: FaqPage,
    lang: "ru",
    title: "Частые вопросы об уроках бильярда | Школа бильярда Пецель",
    description:
      "Сколько стоит урок бильярда, где проходят тренировки, на каком языке занятия, можно ли начать без опыта и нужен ли свой кий. Ответы на частые вопросы.",
    jsonLd: faqJsonLd(faqRu),
  },
];

export function findRoute(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  return routes.find((r) => r.path === path) ?? routes[0];
}
