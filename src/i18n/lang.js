import { createContext, useContext } from "react";

// The current route's language ("sr" or "en") and path. Each route in src/routes.js
// says which language it is in; main.jsx and entry-server.jsx provide both to every component.
export const LangContext = createContext({ lang: "sr", path: "/" });

export function useLang() {
  return useContext(LangContext).lang;
}

export function usePath() {
  return useContext(LangContext).path;
}

// Serbian page -> its English twin. The language switch in the header uses this.
export const pagePairs = [
  ["/", "/en"],
  ["/casovi-bilijara-beograd", "/en/pool-lessons-belgrade"],
  ["/casovi-bilijara-novi-sad", "/en/pool-lessons-novi-sad"],
  ["/bilijar-za-pocetnike", "/en/pool-for-beginners"],
  ["/cesta-pitanja", "/en/faq"],
];

export function counterpart(path, toLang) {
  const pair = pagePairs.find(([sr, en]) => sr === path || en === path);
  if (!pair) return toLang === "en" ? "/en" : "/";
  return toLang === "en" ? pair[1] : pair[0];
}
