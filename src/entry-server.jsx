import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { routes } from "./routes";
import { LangContext, pageSets, htmlLang } from "./i18n/lang";

export { routes, pageSets, htmlLang };

export function render(route) {
  const { Component } = route;
  return renderToString(
    <StrictMode>
      <LangContext.Provider value={{ lang: route.lang, path: route.path }}>
        <Component />
      </LangContext.Provider>
    </StrictMode>
  );
}
