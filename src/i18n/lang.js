import { createContext, useContext } from "react";

// The current route's language ("sr", "en" or "ru") and path. Each route in src/routes.js
// says which language it is in; main.jsx and entry-server.jsx provide both to every component.
export const LangContext = createContext({ lang: "sr", path: "/" });

export function useLang() {
  return useContext(LangContext).lang;
}

export function usePath() {
  return useContext(LangContext).path;
}

export const languages = ["sr", "en", "ru"];

// Value for the lang / hreflang attributes.
export const htmlLang = { sr: "sr-Latn", en: "en", ru: "ru" };

// The same page in each language. The language switch in the header and the
// hreflang links in scripts/prerender.mjs use this.
export const pageSets = [
  { sr: "/", en: "/en", ru: "/ru" },
  { sr: "/casovi-bilijara-beograd", en: "/en/pool-lessons-belgrade", ru: "/ru/uroki-bilyarda-belgrad" },
  { sr: "/casovi-bilijara-novi-sad", en: "/en/pool-lessons-novi-sad", ru: "/ru/uroki-bilyarda-novi-sad" },
  { sr: "/bilijar-za-pocetnike", en: "/en/pool-for-beginners", ru: "/ru/bilyard-dlya-nachinayushchih" },
  { sr: "/cesta-pitanja", en: "/en/faq", ru: "/ru/voprosy" },
];

export function counterpart(path, toLang) {
  const set = pageSets.find((s) => Object.values(s).includes(path)) ?? pageSets[0];
  return set[toLang];
}
