import { Target, Brain, Shield, BarChart2, Layers, Users, Video } from "lucide-react";

import { useLang } from "../i18n/lang";

const topicIcons = [
    <Shield size={20} />,
    <Target size={20} />,
    <Layers size={20} />,
    <BarChart2 size={20} />,
    <Brain size={20} />,
    <BarChart2 size={20} />,
];

const text = {
    sr: {
        title: "Program rada",
        levelsTitle: "Prilagođen svima",
        levelsText: "Uvek se uzme u obzir početni nivo polaznika, kao i to šta polaznik želi.",
        levels: ["Početnici", "Rekreativci", "Napredni igrači", "Profesionalci"],
        topicsTitle: "Glavne teme",
        topics: ["Pravilne osnove", "Tehnike udarca", "Filozofija bilijara", "Taktika", "Mentalni pristup", "Analitika"],
        formatTitle: "Format rada",
        format: [
            "Rad se odvija ",
            "individualno ili u manjim grupama",
            ", uz stalno praćenje napretka. Organizuju se i grupni kursevi na više nivoa kada se steknu uslovi.",
        ],
        analysisTitle: "Analiza mečeva",
        analysis: ["Škola bilijara se bavi i ", "analizom mečeva", ". Pošaljete snimak i dobijete detaljnu analizu."],
    },
    en: {
        title: "Training program",
        levelsTitle: "Tailored to everyone",
        levelsText: "We always take into account each student's starting level and what they want to achieve.",
        levels: ["Beginners", "Recreational players", "Advanced players", "Professionals"],
        topicsTitle: "Main topics",
        topics: ["Solid fundamentals", "Shot technique", "Philosophy of pool", "Tactics", "Mental approach", "Analytics"],
        formatTitle: "How we work",
        format: [
            "Lessons are ",
            "one-on-one or in small groups",
            ", with progress tracked throughout. Group courses at several levels are also organized when there is enough interest.",
        ],
        analysisTitle: "Match analysis",
        analysis: ["The school also offers ", "match analysis", ". Send us a recording and get a detailed analysis."],
    },
    ru: {
        title: "Программа обучения",
        levelsTitle: "Подходит каждому",
        levelsText: "Мы всегда учитываем начальный уровень ученика и то, чего он хочет достичь.",
        levels: ["Начинающие", "Любители", "Продвинутые игроки", "Профессионалы"],
        topicsTitle: "Основные темы",
        topics: ["Правильная база", "Техника удара", "Философия бильярда", "Тактика", "Психологический подход", "Аналитика"],
        formatTitle: "Формат занятий",
        format: [
            "Занятия проходят ",
            "индивидуально или в небольших группах",
            ", с постоянным отслеживанием прогресса. При наборе группы проводятся и групповые курсы разных уровней. Занятия проходят на английском или сербском языке.",
        ],
        analysisTitle: "Анализ матчей",
        analysis: ["Школа также делает ", "анализ матчей", ". Пришлите видео и получите подробный разбор."],
    },
};

function SectionTitle({ children }) {
    return (
        <h3 className="text-xl font-bold text-green-400 mb-4 flex items-center gap-2">
            <span className="block w-1 h-5 bg-green-500 rounded-full" />
            {children}
        </h3>
    );
}

export default function ProgramSection() {
    const t = text[useLang()];
    return (
        <section id="program-rada" className="bg-zinc-900 py-20 px-4 border-t border-zinc-800 scroll-mt-20">
            <div className="max-w-5xl mx-auto" data-aos="fade-up">
                <h2 className="text-2xl md:text-3xl font-bold text-green-400 text-center mb-10">
                    {t.title}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {/* Levels */}
                    <div className="bg-zinc-800/40 border border-zinc-800 rounded-2xl p-6">
                        <SectionTitle>{t.levelsTitle}</SectionTitle>
                        <p className="text-zinc-400 text-sm mb-4 leading-relaxed">
                            {t.levelsText}
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {t.levels.map((l) => (
                                <span
                                    key={l}
                                    className="px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/25 text-green-300 text-sm font-medium"
                                >
                                    {l}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Topics */}
                    <div className="bg-zinc-800/40 border border-zinc-800 rounded-2xl p-6">
                        <SectionTitle>{t.topicsTitle}</SectionTitle>
                        <div className="grid grid-cols-2 gap-3">
                            {t.topics.map((label, i) => (
                                <div key={label} className="flex items-center gap-2 text-zinc-300 text-sm">
                                    <span className="text-green-400">{topicIcons[i]}</span>
                                    {label}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Format */}
                    <div className="bg-zinc-800/40 border border-zinc-800 rounded-2xl p-6">
                        <SectionTitle>{t.formatTitle}</SectionTitle>
                        <div className="flex items-start gap-3">
                            <Users size={18} className="text-green-400 mt-0.5 shrink-0" />
                            <p className="text-zinc-300 text-sm leading-relaxed">
                                {t.format[0]}<span className="text-zinc-100 font-medium">{t.format[1]}</span>{t.format[2]}
                            </p>
                        </div>
                    </div>

                    {/* Video analysis */}
                    <div className="bg-zinc-800/40 border border-zinc-800 rounded-2xl p-6">
                        <SectionTitle>{t.analysisTitle}</SectionTitle>
                        <div className="flex items-start gap-3">
                            <Video size={18} className="text-green-400 mt-0.5 shrink-0" />
                            <p className="text-zinc-300 text-sm leading-relaxed">
                                {t.analysis[0]}<span className="text-zinc-100 font-medium">{t.analysis[1]}</span>{t.analysis[2]}
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
