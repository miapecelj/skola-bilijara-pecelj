import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import logoImg from "../images/logo.png";
import { useLang, usePath, counterpart, languages, htmlLang } from "../i18n/lang";

const navHrefs = ["#hero", "#about", "#program-rada", "#polaznici", "#treninzi", "#contact"];

const text = {
  sr: {
    school: "Škola bilijara Pecelj",
    nav: ["Početna", "O nama", "Program rada", "Polaznici", "Treninzi", "Kontakt"],
    book: "Zakaži čas",
    menu: "Meni",
    openMenu: "Otvori meni",
    closeMenu: "Zatvori meni",
    switchLang: "Jezik",
    copyright: "© 2025 Škola bilijara Pecelj",
  },
  en: {
    school: "Pecelj Pool School",
    nav: ["Home", "About us", "Program", "Students", "Training videos", "Contact"],
    book: "Book a lesson",
    menu: "Menu",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    switchLang: "Language",
    copyright: "© 2025 Pecelj Pool School",
  },
  ru: {
    school: "Школа бильярда Пецель",
    nav: ["Главная", "О нас", "Программа", "Ученики", "Видео тренировок", "Контакты"],
    book: "Записаться",
    menu: "Меню",
    openMenu: "Открыть меню",
    closeMenu: "Закрыть меню",
    switchLang: "Язык",
    copyright: "© 2025 Школа бильярда Пецель",
  },
};

// SR | EN | RU links to the same page in another language.
// Shown in the header bar on wide screens; on phones and tablets it lives in the menu drawer (MobileLangSwitch),
// because the bar has no room for it next to the logo and the school name.
function LangSwitch({ className = "" }) {
  const lang = useLang();
  const path = usePath();
  const t = text[lang];
  return (
    <div className={`flex items-center text-xs font-semibold tracking-wide ${className}`} role="group" aria-label={t.switchLang}>
      {languages.map((code, i) => (
        <span key={code} className="flex items-center">
          {i > 0 && <span className="text-zinc-600 px-1">|</span>}
          {code === lang ? (
            <span className="text-green-400 px-1 py-1" aria-current="true">{code.toUpperCase()}</span>
          ) : (
            <a
              href={counterpart(path, code)}
              hrefLang={htmlLang[code]}
              lang={htmlLang[code]}
              className="text-zinc-400 hover:text-green-400 transition-colors px-1 py-1"
            >
              {code.toUpperCase()}
            </a>
          )}
        </span>
      ))}
    </div>
  );
}

function MobileLangSwitch() {
  const lang = useLang();
  const path = usePath();
  const t = text[lang];
  return (
    <div className="px-5 py-4 border-b border-zinc-800">
      <p className="text-zinc-500 text-xs mb-2">{t.switchLang}</p>
      <div className="grid grid-cols-3 gap-2" role="group" aria-label={t.switchLang}>
        {languages.map((code) =>
          code === lang ? (
            <span
              key={code}
              aria-current="true"
              className="py-2 rounded-lg text-center text-sm font-semibold bg-green-500/15 text-green-400 border border-green-500/25"
            >
              {code.toUpperCase()}
            </span>
          ) : (
            <a
              key={code}
              href={counterpart(path, code)}
              hrefLang={htmlLang[code]}
              lang={htmlLang[code]}
              className="py-2 rounded-lg text-center text-sm font-semibold text-zinc-300 border border-zinc-800 hover:bg-zinc-800/60 hover:text-zinc-100 transition-colors"
            >
              {code.toUpperCase()}
            </a>
          )
        )}
      </div>
    </div>
  );
}

// On subpages `base` is "/", so section links point back to the home page.
export default function Header({ base = "" }) {
  const t = text[useLang()];
  const navLinks = navHrefs.map((href, i) => ({ href, label: t.nav[i] }));
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#hero");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    if (base) return;
    navHrefs.forEach((href) => {
      const el = document.querySelector(href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [base]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${
          scrolled
            ? "bg-zinc-950/95 backdrop-blur-md shadow-[0_2px_20px_rgba(0,0,0,0.5)] border-b border-zinc-800/80"
            : "bg-zinc-950/70 backdrop-blur-sm border-b border-transparent"
        }`}
      >
        <div className="h-16 px-4 sm:px-6 flex items-center justify-between xl:grid xl:grid-cols-3 xl:max-w-7xl xl:mx-auto">

          {/* LEFT — logo + name */}
          <div className="flex items-center">
            <a href={`${base}#hero`} onClick={() => setActive("#hero")} className="flex items-center gap-2.5">
              <img
                src={logoImg}
                alt={t.school}
                className="h-16 w-auto object-contain"
              />
              <span className="text-zinc-100 font-semibold text-base sm:text-lg whitespace-nowrap">
                {t.school}
              </span>
            </a>
          </div>

          {/* CENTER — desktop nav */}
          <nav className="hidden xl:flex items-center justify-center gap-5">
            {navLinks.map(({ href, label }) => (
              <a
                key={href}
                href={`${base}${href}`}
                onClick={() => setActive(href)}
                className={`relative text-sm font-medium tracking-wide py-1 whitespace-nowrap transition-colors duration-200
                  after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-green-400 after:rounded-full after:transition-all after:duration-300
                  ${active === href
                    ? "text-green-400 after:w-full"
                    : "text-zinc-300 hover:text-green-400 after:w-0 hover:after:w-full"
                  }`}
              >
                {label}
              </a>
            ))}
          </nav>

          {/* RIGHT — hamburger (mobile) + CTA (desktop) */}
          <div className="flex items-center justify-end gap-3">
            <LangSwitch className="hidden xl:flex" />
            <a
              href="#booking"
              className="hidden xl:inline-flex px-4 py-2 rounded-lg bg-green-500 hover:bg-green-400 text-black font-semibold text-sm transition-colors whitespace-nowrap"
            >
              {t.book}
            </a>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="xl:hidden flex items-center justify-center w-10 h-10 rounded-lg text-zinc-300 hover:text-green-400 hover:bg-zinc-800/60 transition-all duration-200"
              aria-label={isOpen ? t.closeMenu : t.openMenu}
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-[99] xl:hidden transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />

        <div
          className={`absolute top-0 right-0 h-full w-72 max-w-[85vw] bg-zinc-950 border-l border-zinc-800 flex flex-col shadow-2xl transition-transform duration-300 ease-in-out ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between px-5 h-16 border-b border-zinc-800">
            <span className="text-zinc-200 font-semibold text-sm tracking-wide">{t.menu}</span>
            <button
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center w-9 h-9 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-all"
              aria-label={t.closeMenu}
            >
              <X size={20} />
            </button>
          </div>

          <MobileLangSwitch />

          <nav className="flex flex-col px-3 py-4 gap-1 flex-grow">
            {navLinks.map(({ href, label }, i) => (
              <a
                key={href}
                href={`${base}${href}`}
                onClick={() => { setIsOpen(false); setActive(href); }}
                className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 border
                  ${active === href
                    ? "bg-green-500/15 text-green-400 border-green-500/25"
                    : "text-zinc-300 hover:bg-zinc-800/60 hover:text-zinc-100 border-transparent"
                  }`}
                style={{ transitionDelay: isOpen ? `${i * 35}ms` : "0ms" }}
              >
                {label}
              </a>
            ))}

            <a
              href="#booking"
              onClick={() => setIsOpen(false)}
              className="mt-3 px-4 py-3 rounded-xl bg-green-500 hover:bg-green-400 text-black font-semibold text-sm transition-colors text-center"
            >
              {t.book}
            </a>
          </nav>

          <div className="px-5 py-4 border-t border-zinc-800">
            <p className="text-zinc-600 text-xs text-center">{t.copyright}</p>
          </div>
        </div>
      </div>
    </>
  );
}
