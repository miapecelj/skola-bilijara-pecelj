import heroImage from "../images/hero1.jpeg";
import { useLang } from "../i18n/lang";

const text = {
  sr: {
    title: "Škola bilijara Pecelj",
    tagline: "Porodična tradicija. Strast. Preciznost. Ljubav prema bilijaru.",
    book: "Zakaži čas",
  },
  en: {
    title: "Pecelj Pool School",
    tagline: "Family tradition. Passion. Precision. A love for pool.",
    book: "Book a lesson",
  },
  ru: {
    title: "Школа бильярда Пецель",
    tagline: "Семейная традиция. Страсть. Точность. Любовь к бильярду.",
    book: "Записаться на урок",
  },
};

export default function HeroSection() {
  const t = text[useLang()];
  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex items-center justify-center"
      style={{
        backgroundImage: `url(${heroImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 text-center px-6 flex flex-col items-center gap-5 py-24">
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-green-400 drop-shadow-lg">
          {t.title}
        </h1>
        <p className="text-base sm:text-lg md:text-2xl text-zinc-200 max-w-2xl">
          {t.tagline}
        </p>
        <a
          href="#booking"
          className="mt-2 px-8 py-3.5 rounded-xl bg-green-500 hover:bg-green-500 text-black font-bold text-base tracking-wide shadow-lg shadow-green-900/40 hover:shadow-green-900/60 transition-all duration-200 hover:-translate-y-0.5 inline-block"
        >
          {t.book}
        </a>
      </div>
    </section>
  );
}
