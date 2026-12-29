import { useState } from "react";
import emailjs from "@emailjs/browser";
import DatePicker, { registerLocale } from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Instagram, Facebook, CheckCircle, AlertCircle } from "lucide-react";
import { format } from "date-fns";
import { ru } from "date-fns/locale";
import { useLang } from "../i18n/lang";

registerLocale("ru", ru);

const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

function TikTokIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z" />
    </svg>
  );
}

// Values are what arrives in the booking email, so they stay in Serbian in both languages.
const nivoValues = ["", "Početnik", "Srednji nivo", "Napredni"];
const lokacijaValues = ["", "Beograd", "Novi Sad", "Online"];

const text = {
  sr: {
    title: "Zakaži Čas",
    intro: "Zakaži individualni čas ili grupni trening bilijara u Beogradu. Časovi bilijara za sve nivoe - od početnika do naprednih igrača.",
    sentTitle: "Zahtev je poslat!",
    sentText: "Kontaktiraćemo vas u najkraćem mogućem roku.",
    again: "Pošaljite novi zahtev",
    name: "Ime i prezime",
    contact: "Email ili telefon",
    level: "Nivo znanja",
    levels: ["Izaberi nivo...", "Početnik", "Srednji nivo", "Napredni"],
    location: "Lokacija",
    locations: ["Izaberi lokaciju...", "Beograd", "Novi Sad", "Online"],
    date: "Željeni datum i sat",
    datePlaceholder: "Izaberite datum i vreme...",
    message: "Dodatna poruka (opciono)",
    errName: "Unesite ime i prezime.",
    errContact: "Unesite email ili telefon.",
    errDate: "Izaberite datum i vreme.",
    errSend: "Greška pri slanju. Pokušajte ponovo ili nas kontaktirajte direktno.",
    sending: "Slanje...",
    send: "Pošaljite Zahtev",
    follow: "Pratite nas",
  },
  en: {
    title: "Book a Lesson",
    intro: "Book a private lesson or a group pool training session in Belgrade. Pool lessons for all levels, from beginners to advanced players.",
    sentTitle: "Request sent!",
    sentText: "We'll get back to you as soon as possible.",
    again: "Send another request",
    name: "Full name",
    contact: "Email or phone",
    level: "Skill level",
    levels: ["Choose a level...", "Beginner", "Intermediate", "Advanced"],
    location: "Location",
    locations: ["Choose a location...", "Belgrade", "Novi Sad", "Online"],
    date: "Preferred date and time",
    datePlaceholder: "Choose a date and time...",
    message: "Additional message (optional)",
    errName: "Please enter your full name.",
    errContact: "Please enter your email or phone number.",
    errDate: "Please choose a date and time.",
    errSend: "Something went wrong. Please try again or contact us directly.",
    sending: "Sending...",
    send: "Send Request",
    follow: "Follow us",
  },
  ru: {
    title: "Записаться на урок",
    intro: "Запишитесь на индивидуальный урок или групповую тренировку по бильярду в Белграде. Уроки для всех уровней, от начинающих до продвинутых игроков. Занятия проходят на английском или сербском языке.",
    sentTitle: "Заявка отправлена!",
    sentText: "Мы свяжемся с вами в ближайшее время.",
    again: "Отправить новую заявку",
    name: "Имя и фамилия",
    contact: "Email или телефон",
    level: "Уровень",
    levels: ["Выберите уровень...", "Начинающий", "Средний", "Продвинутый"],
    location: "Город",
    locations: ["Выберите город...", "Белград", "Нови-Сад", "Онлайн"],
    date: "Желаемая дата и время",
    datePlaceholder: "Выберите дату и время...",
    message: "Дополнительное сообщение (необязательно)",
    errName: "Введите имя и фамилию.",
    errContact: "Введите email или телефон.",
    errDate: "Выберите дату и время.",
    errSend: "Ошибка при отправке. Попробуйте ещё раз или свяжитесь с нами напрямую.",
    sending: "Отправка...",
    send: "Отправить заявку",
    follow: "Мы в соцсетях",
  },
};

// Marks requests from the other language versions, so the reply goes out in the right language.
const requestMarker = {
  en: "[Zahtev sa engleske verzije sajta]",
  ru: "[Zahtev sa ruske verzije sajta – odgovoriti na engleskom ili srpskom]",
};

const initialForm = {
  ime: "",
  kontakt: "",
  nivo: "",
  lokacija: "",
  poruka: "",
};

const initialErrors = { ime: "", kontakt: "", termin: "" };

export default function BookingSection() {
  const lang = useLang();
  const t = text[lang];
  const nivoOptions = nivoValues.map((value, i) => ({ value, label: t.levels[i] }));
  const lokacijaOptions = lokacijaValues.map((value, i) => ({ value, label: t.locations[i] }));
  const [form, setForm]       = useState(initialForm);
  const [termin, setTermin]   = useState(null);
  const [status, setStatus]   = useState("idle");
  const [errors, setErrors]   = useState(initialErrors);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  const validate = () => {
    const newErrors = { ime: "", kontakt: "", termin: "" };
    if (!form.ime.trim())     newErrors.ime     = t.errName;
    if (!form.kontakt.trim()) newErrors.kontakt = t.errContact;
    if (!termin)              newErrors.termin  = t.errDate;
    setErrors(newErrors);
    return !newErrors.ime && !newErrors.kontakt && !newErrors.termin;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    if (document.activeElement) document.activeElement.blur();
    setStatus("sending");
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          to_email:  "skolabilijarapecelj@gmail.com",
          from_name: form.ime,
          kontakt:   form.kontakt,
          nivo:      form.nivo,
          lokacija:  form.lokacija,
          termin:    termin ? format(termin, "dd.MM.yyyy HH:mm") : "—",
          poruka:    requestMarker[lang] ? `${requestMarker[lang]}\n${form.poruka}` : form.poruka,
        },
        EMAILJS_PUBLIC_KEY
      );
      setStatus("success");
      setForm(initialForm);
      setTermin(null);
      setErrors(initialErrors);
    } catch {
      setStatus("error");
    }
  };

  const inputClass = (hasError) =>
    `w-full bg-zinc-800 border ${hasError ? "border-red-500" : "border-zinc-700"} rounded-lg px-4 py-3 text-zinc-100 text-base placeholder-zinc-500 focus:outline-none focus:border-green-500 transition-colors`;

  const now = new Date();

  return (
    <section id="booking" className="bg-zinc-900 py-20 px-4">
      <div className="max-w-2xl mx-auto">

        <h2 className="text-3xl md:text-4xl font-bold text-green-400 text-center mb-3">
          {t.title}
        </h2>
        <p className="text-zinc-400 text-center text-base mb-10">
          {t.intro}
        </p>

        <div className="bg-zinc-900/80 rounded-2xl border border-zinc-800 p-6 md:p-8">
          {status === "success" ? (
            <div className="flex flex-col items-center gap-4 py-16 text-center">
              <CheckCircle size={56} className="text-green-400" />
              <p className="text-zinc-100 font-semibold text-xl">{t.sentTitle}</p>
              <p className="text-zinc-400">{t.sentText}</p>
              <button
                onClick={() => setStatus("idle")}
                className="mt-4 px-6 py-2.5 rounded-lg bg-green-500 hover:bg-green-400 text-black font-semibold text-sm transition-colors"
              >
                {t.again}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>

              {/* Row 1 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-zinc-300 text-sm mb-1.5">
                    {t.name} <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="ime"
                    value={form.ime}
                    onChange={handleChange}
                    className={inputClass(!!errors.ime)}
                  />
                  {errors.ime && (
                    <p className="flex items-center gap-1 text-red-400 text-xs mt-1">
                      <AlertCircle size={12} />{errors.ime}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-zinc-300 text-sm mb-1.5">
                    {t.contact} <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="kontakt"
                    value={form.kontakt}
                    onChange={handleChange}
                    className={inputClass(!!errors.kontakt)}
                  />
                  {errors.kontakt && (
                    <p className="flex items-center gap-1 text-red-400 text-xs mt-1">
                      <AlertCircle size={12} />{errors.kontakt}
                    </p>
                  )}
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-zinc-300 text-sm mb-1.5">{t.level}</label>
                  <div className="relative">
                    <select
                      name="nivo"
                      value={form.nivo}
                      onChange={handleChange}
                      className={inputClass(false) + " appearance-none pr-8"}
                    >
                      {nivoOptions.map((o) => (
                        <option key={o.value} value={o.value}>{o.label}</option>
                      ))}
                    </select>
                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 text-xs">▾</span>
                  </div>
                </div>
                <div>
                  <label className="block text-zinc-300 text-sm mb-1.5">{t.location}</label>
                  <div className="relative">
                    <select
                      name="lokacija"
                      value={form.lokacija}
                      onChange={handleChange}
                      className={inputClass(false) + " appearance-none pr-8"}
                    >
                      {lokacijaOptions.map((o) => (
                        <option key={o.value} value={o.value}>{o.label}</option>
                      ))}
                    </select>
                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 text-xs">▾</span>
                  </div>
                </div>
              </div>

              {/* Date & Time picker */}
              <div className="mb-4">
                <label className="block text-zinc-300 text-sm mb-1.5">
                  {t.date} <span className="text-red-400">*</span>
                </label>
                <DatePicker
                  selected={termin}
                  onChange={(date) => { setTermin(date); if (errors.termin) setErrors((prev) => ({ ...prev, termin: "" })); }}
                  showTimeSelect
                  timeFormat="HH:mm"
                  timeIntervals={60}
                  dateFormat="dd.MM.yyyy HH:mm"
                  minDate={now}
                  placeholderText={t.datePlaceholder}
                  locale={lang === "ru" ? "ru" : undefined}
                  popperPlacement="bottom-start"
                  wrapperClassName="w-full"
                  className={inputClass(!!errors.termin)}
                />
                {errors.termin && (
                  <p className="flex items-center gap-1 text-red-400 text-xs mt-1">
                    <AlertCircle size={12} />{errors.termin}
                  </p>
                )}
              </div>

              {/* Poruka */}
              <div className="mb-6">
                <label className="block text-zinc-300 text-sm mb-1.5">{t.message}</label>
                <textarea
                  name="poruka"
                  value={form.poruka}
                  onChange={handleChange}
                  rows={4}
                  className={inputClass(false) + " resize-y"}
                />
              </div>

              {/* Error */}
              {status === "error" && (
                <div className="flex items-center gap-2 text-red-400 text-sm mb-4">
                  <AlertCircle size={16} />
                  <span>{t.errSend}</span>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full py-3.5 rounded-lg bg-green-500 hover:bg-green-500 disabled:opacity-60 disabled:cursor-not-allowed text-black font-bold text-sm tracking-wide transition-colors"
              >
                {status === "sending" ? t.sending : t.send}
              </button>
            </form>
          )}

          {/* Social */}
          <div className="mt-8 pt-6 border-t border-zinc-800">
            <p className="text-zinc-300 text-sm font-medium text-center mb-4">{t.follow}</p>
            <div className="flex items-center justify-center gap-4">
              {[
                { href: "https://www.instagram.com/skolabilijara_pecelj?igsh=MWpibnR2YTN4cHVvaA%3D%3D&utm_source=qr", icon: <Instagram size={20} />, label: "Instagram" },
                { href: "https://www.facebook.com/share/19wxFZGaoQ/?mibextid=wwXIfr",  icon: <Facebook size={20} />,  label: "Facebook"  },
                { href: "https://tiktok.com",    icon: <TikTokIcon size={20} />, label: "TikTok"   },
              ].map(({ href, icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex items-center justify-center w-11 h-11 rounded-full bg-zinc-800 text-zinc-300 hover:bg-green-500/20 hover:text-green-400 transition-all"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
