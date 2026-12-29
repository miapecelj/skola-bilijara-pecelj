import PageLayout, { TextLink } from "./PageLayout";
import { faq, faqEn } from "./faq";
import { useLang } from "../i18n/lang";

const text = {
  sr: {
    title: "Česta pitanja o časovima bilijara",
    lead: "Odgovori na pitanja koja nam polaznici najčešće postavljaju pre prvog časa.",
  },
  en: {
    title: "Frequently Asked Questions About Pool Lessons",
    lead: "Answers to the questions our students most often ask before their first lesson.",
  },
};

export default function FaqPage() {
  const lang = useLang();
  const t = text[lang];
  const items = lang === "en" ? faqEn : faq;
  return (
    <PageLayout title={t.title} lead={t.lead}>
      <section className="py-12 px-4 border-t border-zinc-800">
        <div className="max-w-3xl mx-auto space-y-4">
          {items.map(({ q, a }) => (
            <div key={q} className="bg-zinc-800/40 border border-zinc-800 rounded-2xl p-6">
              <h2 className="text-lg md:text-xl font-semibold text-green-400 mb-2">{q}</h2>
              <p className="text-zinc-300 leading-relaxed">{a}</p>
            </div>
          ))}
          {lang === "en" ? (
            <p className="text-zinc-400 pt-4">
              More information: <TextLink href="/en/pool-lessons-belgrade">pool lessons in Belgrade</TextLink>,{" "}
              <TextLink href="/en/pool-lessons-novi-sad">pool lessons in Novi Sad</TextLink> and{" "}
              <TextLink href="/en/pool-for-beginners">pool for beginners</TextLink>.
            </p>
          ) : (
            <p className="text-zinc-400 pt-4">
              Više informacija: <TextLink href="/casovi-bilijara-beograd">časovi bilijara u Beogradu</TextLink>,{" "}
              <TextLink href="/casovi-bilijara-novi-sad">časovi bilijara u Novom Sadu</TextLink> i{" "}
              <TextLink href="/bilijar-za-pocetnike">bilijar za početnike</TextLink>.
            </p>
          )}
        </div>
      </section>
    </PageLayout>
  );
}
