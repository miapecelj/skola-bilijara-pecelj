import { Trophy } from "lucide-react";
import aleksaImg from "../images/aleksa.jpeg";
import aleksaImg1 from "../images/aleksa1.jpeg";
import djordjeImg from "../images/galerija.jpeg";
import nikolaImg from "../images/nikola.jpeg";
import logoImg from "../images/logo.png";
import trenerImg from "../images/trener.jpeg";


import { useLang } from "../i18n/lang";

/* ── Data ─────────────────────────────────────────────────── */
// Names and tournament names stay the same in both languages.

const text = {
    sr: {
        aboutTitle: "O školi",
        about1: "Škola je zasnovana na porodičnoj tradiciji i dugogodišnjem iskustvu u svetu bilijara. Đorđe Pecelj, osnivač škole, je dugogodišnji selektor reprezentacije Srbije, sa kojom je postigao dosta uspeha i vratio Srbiju na mapu Evrope i Sveta. Više od 3 decenije iskustva je aktivno prisutan u ovom sportu - u početku kao igrač, a kasnije i kao neko ko želi da podeli znanja i iskustva koje je sticao tokom godina.",
        about2: "Bilijar je sastavni deo porodice Pecelj - sinovi Aleksa i Nikola su uz oca stekli ljubav prema bilijaru. Aleksa se već proslavio na svetskom nivou, dok Nikola kreće tim putem i na nacionalnom i regionalnom nivou postiže zapažene rezultate. Upravo ta kombinacija iskustva, strasti, savremenog pristupa i razumevanja ovog sporta iz različitih perspektiva čini osnov rada škole i odvaja je od drugih.",
        about3: "U školi se uči pristup, odnos prema sportu, disciplina, osnove i tehnika bilijara, ali takođe i filozofija igre, taktika, psihologija. Bilijar trening je prilagođen svakom polazniku — od bilijara za početnike do naprednih igrača.",
        philosophyTitle: "Filozofija",
        philosophy1: "Pre svega, u školi se gaji ideja da je bilijar džentlmenski sport. Ozbiljno se pristupa čoveku sa njegovim predispozicijama, kvalitetima, ali i ograničenjima. Na osnovu toga je građen sistem koji obuhvata ne samo osnove i tehnike, već se dosta obraća pažnja i na mentalni i psihološki pristup - metodološki, korak po korak.",
        philosophy2: "Insistira se na disciplini i radu, bez kojih nema velikih rezultata i uspeha. Svakako da nismo okrenuti samo profesionalnom bavljenju bilijarom - znamo kako i početnicima da približimo ovaj sport i pre svega da im \"skratimo vreme\". Godine igranja bez stručne pomoći se mogu svesti na par meseci, te tako i početnik relativno brzo počinje da razume i više uživa u bilijaru.",
        school: "Škola bilijara Pecelj",
        altDjordjeCoach: "Đorđe Pecelj - trener bilijara Beograd",
        altAleksa: "Aleksa Pecelj - bilijar igrač",
        altNikola: "Nikola Pecelj - bilijar igrač",
        altDjordjeFounder: "Đorđe Pecelj - osnivač škole bilijara Beograd",
        achievementsTitle: "Postignuća",
        djordjeRole: "Osnivač · Trener · Selektor",
        playerTitle: "Igrački uspesi",
        selectorTitle: "Kao selektor reprezentacije Srbije",
        aleksaRole: "Evropski šampion · Trener",
        aleksaTitle: "Uspesi",
        djordjePlayerTrophies: [
            "Višestruki vicešampion Srbije",
            "Višestruki osvajač međunarodnih turnira u regionu",
            "3. mesto na listi Balkan Pool Tour-a 2019.",
        ],
        selectorResults: [
            {
                athlete: "Aleksa Pecelj",
                medals: [
                    "EP do 19 god - dve bronze i srebro",
                    "EP do 23 god - Evropski šampion",
                    "EP seniori - Bronza"
                ],
            },
            {
                athlete: "Bojana Šarac",
                medals: ["Evropsko juniorsko za devojčice - Srebro"],
            },
            {
                athlete: "Lazar Kostić",
                medals: [
                    "EP do 17 god - šampion",
                    "EP do 19 god - srebro",
                    "EP do 23 god - Bronza"
                ],
            },
            {
                athlete: "Luka Bugarski",
                medals: ["EP do 17 god - dve bronze", "EP do 19 god - bronza"],
            },
            {
                athlete: "Haris Trtovac",
                medals: ["EP do 23 god - bronza"],
            },
        ],
        aleksaTrophies: [
            "Višestruki državni šampion - juniorska i seniorska konkurencija",
            "Višestruki osvajač medalja sa Evropskih juniorskih i seniorskih šampionata",
            "Evropski šampion do 23 god.",
            "Više puta u završnicama najvećih svetskih turnira",
            "Bronza na Evropskom šampionatu 2026.",
            "US Tour 2026 - finale u Arizoni",
            "US Tour 2026 - šampion u Phoenixu",
            "US Tour 2026 - 1/2 finale US Open-a",
            "Član pobedničkog tima na Reyes Cup-u 2026.",
            "Član pobedničkog tima na Mosconi Cup-u 2026.",
        ],
    },
    en: {
        aboutTitle: "About the school",
        about1: "The school is built on a family tradition and many years of experience in the world of pool. Đorđe Pecelj, the school's founder, has long been the head coach of the Serbian national team, leading it to many successes and putting Serbia back on the European and world map. For more than three decades he has been active in the sport, first as a player and later as someone who wants to share the knowledge and experience he has gained over the years.",
        about2: "Pool is part of the Pecelj family. His sons Aleksa and Nikola grew up loving the game alongside their father. Aleksa has already made his name on the world stage, while Nikola is following the same path and achieving notable results at national and regional level. It is exactly this combination of experience, passion, a modern approach and an understanding of the sport from different perspectives that forms the foundation of the school and sets it apart.",
        about3: "At the school you learn the right approach and attitude towards the sport, discipline, and the fundamentals and technique of pool, but also the philosophy of the game, tactics and psychology. Training is tailored to every student, from complete beginners to advanced players.",
        philosophyTitle: "Philosophy",
        philosophy1: "Above all, the school nurtures the idea that pool is a gentleman's sport. Each person is approached seriously, with their own aptitudes and strengths, but also their limitations. On that basis we have built a system that covers not only fundamentals and technique, but also puts a lot of attention on the mental and psychological side of the game, methodically, step by step.",
        philosophy2: "We insist on discipline and hard work, without which there are no big results or success. But we are not only about professional pool. We know how to bring the sport closer to beginners and, above all, how to \"save them time\". Years of playing without expert guidance can be condensed into a few months, so even a beginner quickly starts to understand pool and enjoy it more.",
        school: "Pecelj Pool School",
        altDjordjeCoach: "Đorđe Pecelj, pool coach in Belgrade",
        altAleksa: "Aleksa Pecelj, pool player",
        altNikola: "Nikola Pecelj, pool player",
        altDjordjeFounder: "Đorđe Pecelj, founder of the pool school in Belgrade",
        achievementsTitle: "Achievements",
        djordjeRole: "Founder · Coach · National team head coach",
        playerTitle: "Playing career",
        selectorTitle: "As head coach of the Serbian national team",
        aleksaRole: "European Champion · Coach",
        aleksaTitle: "Achievements",
        djordjePlayerTrophies: [
            "Multiple-time Serbian runner-up",
            "Multiple international tournament wins in the region",
            "3rd place in the Balkan Pool Tour 2019 rankings",
        ],
        selectorResults: [
            {
                athlete: "Aleksa Pecelj",
                medals: [
                    "European Championships U19: two bronze and one silver",
                    "European Championships U23: European Champion",
                    "European Championships (seniors): bronze"
                ],
            },
            {
                athlete: "Bojana Šarac",
                medals: ["European Junior Championships (girls): silver"],
            },
            {
                athlete: "Lazar Kostić",
                medals: [
                    "European Championships U17: champion",
                    "European Championships U19: silver",
                    "European Championships U23: bronze"
                ],
            },
            {
                athlete: "Luka Bugarski",
                medals: ["European Championships U17: two bronze", "European Championships U19: bronze"],
            },
            {
                athlete: "Haris Trtovac",
                medals: ["European Championships U23: bronze"],
            },
        ],
        aleksaTrophies: [
            "Multiple-time national champion, junior and senior",
            "Multiple medals at European junior and senior championships",
            "European U23 Champion",
            "Reached the final stages of the biggest world tournaments many times",
            "Bronze at the 2026 European Championships",
            "US Tour 2026: finalist in Arizona",
            "US Tour 2026: champion in Phoenix",
            "US Tour 2026: US Open semifinalist",
            "Member of the winning team at the 2026 Reyes Cup",
            "Member of the winning team at the 2026 Mosconi Cup",
        ],
    },
    ru: {
        aboutTitle: "О школе",
        about1: "Школа основана на семейной традиции и многолетнем опыте в мире бильярда. Основатель школы Джордже Пецель много лет является главным тренером сборной Сербии, с которой добился больших успехов и вернул Сербию на карту Европы и мира. Более трёх десятилетий он активно работает в этом виде спорта: сначала как игрок, а затем как человек, который хочет передать знания и опыт, накопленные за эти годы.",
        about2: "Бильярд — неотъемлемая часть семьи Пецель. Сыновья Алекса и Никола полюбили бильярд рядом с отцом. Алекса уже прославился на мировом уровне, а Никола идёт тем же путём и добивается заметных результатов на национальном и региональном уровне. Именно сочетание опыта, страсти, современного подхода и понимания этого спорта с разных сторон лежит в основе работы школы и отличает её от других.",
        about3: "В школе учат правильному подходу и отношению к спорту, дисциплине, основам и технике бильярда, а также философии игры, тактике и психологии. Тренировки подстраиваются под каждого ученика — от новичков до продвинутых игроков.",
        philosophyTitle: "Философия",
        philosophy1: "Прежде всего, в школе культивируется идея, что бильярд — это джентльменский вид спорта. К каждому человеку подходят серьёзно, с учётом его склонностей, сильных сторон и ограничений. На этой основе построена система, которая охватывает не только основы и технику, но и уделяет много внимания ментальной и психологической подготовке — методично, шаг за шагом.",
        philosophy2: "Мы настаиваем на дисциплине и труде, без которых нет больших результатов и успеха. Но мы работаем не только с профессионалами — мы знаем, как приблизить этот спорт к новичкам и, главное, «сэкономить им время». Годы игры без помощи специалиста можно сократить до нескольких месяцев, и даже новичок довольно быстро начинает понимать бильярд и больше получать от него удовольствия.",
        school: "Школа бильярда Пецель",
        altDjordjeCoach: "Джордже Пецель, тренер по бильярду в Белграде",
        altAleksa: "Алекса Пецель, игрок в бильярд",
        altNikola: "Никола Пецель, игрок в бильярд",
        altDjordjeFounder: "Джордже Пецель, основатель школы бильярда в Белграде",
        achievementsTitle: "Достижения",
        djordjeRole: "Основатель · Тренер · Главный тренер сборной",
        playerTitle: "Игровая карьера",
        selectorTitle: "Как главный тренер сборной Сербии",
        aleksaRole: "Чемпион Европы · Тренер",
        aleksaTitle: "Достижения",
        djordjePlayerTrophies: [
            "Многократный вице-чемпион Сербии",
            "Многократный победитель международных турниров в регионе",
            "3-е место в рейтинге Balkan Pool Tour 2019",
        ],
        selectorResults: [
            {
                athlete: "Алекса Пецель",
                medals: [
                    "Чемпионат Европы U19: две бронзы и серебро",
                    "Чемпионат Европы U23: чемпион Европы",
                    "Чемпионат Европы (взрослые): бронза"
                ],
            },
            {
                athlete: "Бояна Шарац",
                medals: ["Юниорский чемпионат Европы (девушки): серебро"],
            },
            {
                athlete: "Лазар Костич",
                medals: [
                    "Чемпионат Европы U17: чемпион",
                    "Чемпионат Европы U19: серебро",
                    "Чемпионат Европы U23: бронза"
                ],
            },
            {
                athlete: "Лука Бугарски",
                medals: ["Чемпионат Европы U17: две бронзы", "Чемпионат Европы U19: бронза"],
            },
            {
                athlete: "Харис Тртовац",
                medals: ["Чемпионат Европы U23: бронза"],
            },
        ],
        aleksaTrophies: [
            "Многократный чемпион страны среди юниоров и взрослых",
            "Многократный призёр юниорских и взрослых чемпионатов Европы",
            "Чемпион Европы U23",
            "Многократно выходил в решающие стадии крупнейших мировых турниров",
            "Бронза на чемпионате Европы 2026",
            "US Tour 2026: финал в Аризоне",
            "US Tour 2026: победа в Финиксе",
            "US Tour 2026: полуфинал US Open",
            "Член команды-победителя Reyes Cup 2026",
            "Член команды-победителя Mosconi Cup 2026",
        ],
    },
};


// Names are written in Cyrillic on the Russian page.
const namesByLang = {
    sr: { djordje: "Đorđe Pecelj", aleksa: "Aleksa Pecelj", nikola: "Nikola Pecelj" },
    en: { djordje: "Đorđe Pecelj", aleksa: "Aleksa Pecelj", nikola: "Nikola Pecelj" },
    ru: { djordje: "Джордже Пецель", aleksa: "Алекса Пецель", nikola: "Никола Пецель" },
};

/* ── Sub-components ───────────────────────────────────────── */

function SectionTitle({ children }) {
    return (
        <h3 className="text-xl font-bold text-green-400 mb-4 flex items-center gap-2">
            <span className="block w-1 h-5 bg-green-500 rounded-full" />
            {children}
        </h3>
    );
}

function TrophyList({ items }) {
    return (
        <ul className="space-y-2">
            {items.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-zinc-300 text-sm leading-relaxed">
                    <Trophy size={14} className="text-green-400 mt-0.5 shrink-0" />
                    {item}
                </li>
            ))}
        </ul>
    );
}

/* ── Main component ───────────────────────────────────────── */

export default function AboutSection() {
    const lang = useLang();
    const t = text[lang];
    const names = namesByLang[lang];
    return (
        <section id="about" className="bg-zinc-900 py-20 px-4 border-t border-zinc-800">
            <div className="max-w-5xl mx-auto space-y-16">

                {/* ── O školi ─────────────────────────────────────── */}
                <div data-aos="fade-up">
                    <h2 className="text-3xl md:text-4xl font-bold text-green-400 text-center mb-10">
                        {t.aboutTitle}
                    </h2>
                    <div className="bg-zinc-800/40 border border-zinc-800 rounded-2xl p-6 md:p-8">

                        <p className="text-zinc-300 leading-relaxed text-base">
                            {t.about1}
                        </p>

                        <div className="mt-5 relative w-full h-[700px] rounded-xl overflow-hidden">
                            <img
                                src={trenerImg}
                                alt={t.altDjordjeCoach}
                                className="w-full h-full object-cover object-top"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                            <p className="absolute bottom-3 left-3 text-white font-semibold text-sm">{names.djordje}</p>
                        </div>

                        <p className="text-zinc-300 leading-relaxed text-base mt-5">
                            {t.about2}
                        </p>

                        <div className="mt-6 flex flex-col sm:flex-row gap-4">
                            <div className="relative flex-1 h-85 rounded-xl overflow-hidden">
                                <img
                                    src={aleksaImg1}
                                    alt={t.altAleksa}
                                    className="w-full h-full object-cover object-top"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                                <p className="absolute bottom-3 left-3 text-white font-semibold text-sm">{names.aleksa}</p>
                            </div>
                            <div className="relative flex-1 h-85 rounded-xl overflow-hidden">
                                <img
                                    src={nikolaImg}
                                    alt={t.altNikola}
                                    className="w-full h-full object-cover object-top"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                                <p className="absolute bottom-3 left-3 text-white font-semibold text-sm">{names.nikola}</p>
                            </div>
                        </div>
                        <p className="text-zinc-300 leading-relaxed text-base mt-4">
                            {t.about3}
                        </p>
                    </div>
                </div>
                {/* ── Filozofija ──────────────────────────────────── */}
                <div data-aos="fade-up">
                    <div className="relative bg-zinc-950 border border-green-900/50 rounded-2xl p-6 md:p-8 overflow-hidden">
                        {/* accent bar */}
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-green-500 rounded-l-2xl" />
                        <h2 className="text-2xl md:text-3xl font-bold text-green-400 mb-5">{t.philosophyTitle}</h2>
                        <p className="text-zinc-300 leading-relaxed text-base">
                            {t.philosophy1}
                        </p>
                        <p className="text-zinc-300 leading-relaxed text-base mt-4">
                            {t.philosophy2}
                        </p>
                        <div className="mt-6 flex justify-center">
                            <img
                                src={logoImg}
                                alt={t.school}
                                className="max-h-40 w-auto object-contain opacity-90"
                            />
                        </div>
                    </div>
                </div>

                {/* ── Postignuća ──────────────────────────────────── */}
                <div data-aos="fade-up">
                    <h2 className="text-2xl md:text-3xl font-bold text-green-400 text-center mb-10">
                        {t.achievementsTitle}
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {/* Đorđe Pecelj */}
                        <div className="bg-zinc-800/40 border border-zinc-800 rounded-2xl overflow-hidden space-y-6">
                            <div className="relative h-56 w-full">
                                <img
                                    src={djordjeImg}
                                    alt={t.altDjordjeFounder}
                                    className="w-full h-full object-cover object-top"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/90 to-transparent" />
                                <div className="absolute bottom-0 left-0 p-4">
                                    <h3 className="text-lg font-bold text-zinc-100 mb-0.5">{names.djordje}</h3>
                                    <p className="text-green-400 text-sm font-medium">{t.djordjeRole}</p>
                                </div>
                            </div>
                            <div className="px-6 pb-6 space-y-6">

                                <div>
                                    <SectionTitle>{t.playerTitle}</SectionTitle>
                                    <TrophyList items={t.djordjePlayerTrophies} />
                                </div>

                                <div>
                                    <SectionTitle>{t.selectorTitle}</SectionTitle>
                                    <div className="space-y-4">
                                        {t.selectorResults.map(({ athlete, medals }) => (
                                            <div key={athlete}>
                                                <p className="text-zinc-200 text-sm font-semibold mb-1">{athlete}</p>
                                                <TrophyList items={medals} />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Aleksa Pecelj */}
                        <div className="bg-zinc-800/40 border border-zinc-800 rounded-2xl overflow-hidden space-y-6">
                            <div className="relative h-56 w-full">
                                <img
                                    src={aleksaImg}
                                    alt={t.altAleksa}
                                    className="w-full h-full object-cover object-top"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/90 to-transparent" />
                                <div className="absolute bottom-0 left-0 p-4">
                                    <h3 className="text-lg font-bold text-zinc-100 mb-0.5">{names.aleksa}</h3>
                                    <p className="text-green-400 text-sm font-medium">{t.aleksaRole}</p>
                                </div>
                            </div>
                            <div className="px-6 pb-6">

                                <div>
                                    <SectionTitle>{t.aleksaTitle}</SectionTitle>
                                    <TrophyList items={t.aleksaTrophies} />
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
}
