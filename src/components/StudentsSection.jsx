import { useState } from "react";
import { X, MessageSquare, Play } from "lucide-react";
import { useLang } from "../i18n/lang";

const text = {
  sr: {
    title: "Polaznici",
    hint: "Kliknite na fotografiju da pročitate utisak",
    translated: "",
    badge: "Utisak",
    read: "Pročitaj utisak",
    student: "Polaznik škole",
    videos: "Snimci sa treninga",
    video: "Trening",
  },
  en: {
    title: "Students",
    hint: "Click a photo to read the review",
    translated: "Reviews translated from Serbian.",
    badge: "Review",
    read: "Read review",
    student: "Student",
    videos: "Training videos",
    video: "Training session",
  },
  ru: {
    title: "Ученики",
    hint: "Нажмите на фото, чтобы прочитать отзыв",
    translated: "Отзывы переведены с сербского.",
    badge: "Отзыв",
    read: "Прочитать отзыв",
    student: "Ученик школы",
    videos: "Видео с тренировок",
    video: "Тренировка",
  },
};
const imageModules = import.meta.glob(
  "../images/*.{jpg,jpeg,png,webp}",
  { eager: true }
);


/* ── Student data ─────────────────────────────────────────── */
const polaznici = [
    {
    id: "dragan",
    name: "Dragan",
    review:
      "Ogromno iskustvo za mene, dosao sam svestan da znam malo i naucio mnogo. Jedva cekam priliku da nastavimo tamo gde smo stali! 💪🏻",
    reviewEn:
      "A huge experience for me. I came knowing I knew little and learned a lot. Can't wait for the chance to pick up where we left off! 💪🏻",
    reviewRu:
      "Огромный опыт для меня: пришёл, понимая, что знаю мало, и научился многому. Жду не дождусь возможности продолжить с того места, где мы остановились! 💪🏻"
  },
    {
    id: "haris",
    name: "Haris",
    review:
      "Đorđe Pecelj je jedan od najboljih poznavalaca bilijara koje znam. Svi smo mnogo naučili od njega i on je čovek koji je podigao bilijar na viši nivo u Srbiji.",
    reviewEn:
      "Đorđe Pecelj is one of the greatest pool experts I know. We have all learned a lot from him, and he is the man who raised pool in Serbia to a higher level.",
    reviewRu:
      "Джордже Пецель — один из лучших знатоков бильярда, которых я знаю. Мы все многому у него научились, и именно он поднял бильярд в Сербии на новый уровень."
  },
    {
    id: "sara",
    name: "Sara",
    review:
      "Moja saradnja sa Đoletom je izvrsna! Treninzi su profesionalni, jasno strukturisani i prilagođeni mom nivou, uz odličnu atmosferu i puno strpljenja. Đole je izuzetan trener koji zna kako da prenese znanje i motiviše. Toplo bih preporučila njegove časove svakome ko želi da unapredi svoju igru, bez obzira na prethodno iskustvo.",
    reviewEn:
      "Working with Đole has been excellent! The training sessions are professional, clearly structured and adapted to my level, with a great atmosphere and lots of patience. Đole is an exceptional coach who knows how to pass on knowledge and motivate. I would warmly recommend his lessons to anyone who wants to improve their game, regardless of prior experience.",
    reviewRu:
      "Работать с Джоле — одно удовольствие! Тренировки профессиональные, чётко выстроенные и подстроенные под мой уровень, в отличной атмосфере и с большим терпением. Джоле — исключительный тренер, который умеет передать знания и мотивировать. Горячо рекомендую его уроки всем, кто хочет улучшить свою игру, независимо от опыта."
  },
    {
    id: "jovan",
    name: "Jovan",
    review:
      "Cast mi je sto radim sa najboljim trenerom, a i čovekom pre svega",
    reviewEn:
      "It's an honor to work with the best coach, and above all, the best person.",
    reviewRu:
      "Для меня честь работать с лучшим тренером и, прежде всего, человеком."
  },
  {
    id: "markol",
    name: "Marko",
    review:
      "Jako mi odgovara nacin objasnjavanja tehnicke a i mentalne strane igre (sto je mozda i jos bitnije), rezultati su evidentni jer sam uspeo vec nakon manje vise desetak zajednickih casova da osvojim prvi turnir, a igram tek godinu dana.. Drugim recima, odlicno otkrivas tacno sta mi fali i brzo te stvari ispravljamo,pa cak i kad je nesto van plana i programa, na zahtev resavamo sta me muci.. 😊 Mislim da nema sanse da bih bio tu gde sam trenutno da nije bilo tebe 💪🏻 Mozda ono sto mi je i najbitnije je sto cak i kad zamrzim bilijar na momente,ponovo ga zavolim nakon casova, zbog pristupa i nacina objasnjavanja sve izgleda mnogo mnogo lakse 😊",
    reviewEn:
      "His way of explaining both the technical and the mental side of the game (which may be even more important) really suits me. The results are obvious: after only about ten lessons together I won my first tournament, and I've only been playing for a year. In other words, you spot exactly what I'm missing and we fix it quickly, and even when something is outside the plan, we work on whatever is bothering me. 😊 I don't think there's any chance I'd be where I am now without you 💪🏻 Maybe the most important thing for me is that even when I start to hate pool at times, I fall in love with it again after our lessons, because with your approach and way of explaining, everything seems so much easier 😊",
    reviewRu:
      "Мне очень подходит его манера объяснять и техническую, и психологическую сторону игры (что, возможно, даже важнее). Результаты очевидны: примерно после десяти совместных занятий я выиграл свой первый турнир, а играю всего год. Другими словами, ты точно видишь, чего мне не хватает, и мы быстро это исправляем, а если что-то не по плану, по запросу разбираем то, что меня беспокоит. 😊 Думаю, без тебя у меня не было бы шансов оказаться там, где я сейчас 💪🏻 Пожалуй, самое важное для меня: даже когда я временами начинаю ненавидеть бильярд, после занятий я снова его люблю, потому что благодаря твоему подходу и объяснениям всё кажется намного проще 😊"
  },
    {
    id: "sajo",
    name: "Sajo",
    review:
      "Veliko hvala @Djordje Pecelj... ti znaš znanje da preneses ❤️",
    reviewEn:
      "Huge thanks to Djordje Pecelj... you really know how to pass on knowledge ❤️",
    reviewRu:
      "Огромное спасибо, Джордже Пецель... ты умеешь передавать знания ❤️"
  },
  {
    id: "darko",
    name: "Darko",
    review:
      "Kakva god da su vam očekivanja — Đorđe je tu da ih nadmaši. Dugogodišnje iskustvo u bilijaru kombinovano sa sjajnim prezentacionim veštinama garantuje super ishod bez obzira na nivo igre.",
    reviewEn:
      "Whatever your expectations are, Đorđe is there to exceed them. Years of experience in pool combined with great presentation skills guarantee a great outcome, whatever your level.",
    reviewRu:
      "Какими бы ни были ваши ожидания, Джордже их превзойдёт. Многолетний опыт в бильярде в сочетании с отличным умением объяснять гарантирует прекрасный результат, на каком бы уровне вы ни играли."
  },
  {
    id: "vulovic",
    name: "Vulović",
    review: "Od časova bilijara do jednog od najlepših prijateljstava.",
    reviewEn:
      "From pool lessons to one of the most beautiful friendships.",
    reviewRu:
      "От уроков бильярда — к одной из самых прекрасных дружб."
  },
  {
    id: "marko",
    name: "Marko",
    review:
      "Pozdrav svima. Moje ime je Marko Jovanović i član sam Škole bilijara Pecelj 4 i po godine. O Đoletu mogu da kažem samo reči hvale — pre svega bih rekao da je Đorđe kompletan kao osoba. Moj rad sa njim se nije svodio samo na bilijar, već i na mnoštvo drugih stvari. Kroz moju karijeru učio me je bitnim stvarima u životu, ponašanju, odlukama za stolom i van stola, određenim radnim navikama, raspoznavanju onoga što je dobro i onoga što nije. I najbitnije od svega — uvek se trudio da me nauči kako da pre svega budem gospodin za stolom, a i van njega.\n\nĐorđe kao trener ima sve predispozicije da od početnika napravi ozbiljnog igrača. Njegova posvećenost za vreme treninga je 101% — znanje, iskustvo, profesionalizam, detaljisanje su faktori koji ga čine kompletnim trenerom. Iz mog iskustva, za manje od godinu dana rada sa njim uspeo sam da osvojim drugo mesto na Regionalnom Državnom Prvenstvu, što je bio moj prvi veliki rezultat, a kasnije su došli i mnogo veći rezultati.\n\nSmatram da je Đorđe odličan za svaku dob igrača, bio početnik ili već oformljen igrač.",
    reviewEn:
      "Hello everyone. My name is Marko Jovanović and I have been a member of the Pecelj Pool School for four and a half years. I can only say words of praise about Đole. First of all, I would say that Đorđe is a complete person. My work with him was never just about pool, but about many other things too. Throughout my career he taught me important things about life, behavior, decisions at the table and away from it, good work habits, and telling apart what is good from what isn't. And most important of all, he always tried to teach me to be, above all, a gentleman at the table and away from it.\n\nAs a coach, Đorđe has everything it takes to turn a beginner into a serious player. His dedication during training is 101%: knowledge, experience, professionalism and attention to detail are what make him a complete coach. From my own experience, in less than a year of working with him I took second place at the Regional State Championship, which was my first big result, and much bigger results followed later.\n\nI think Đorđe is excellent for players of any age, whether a beginner or an established player.",
    reviewRu:
      "Всем привет. Меня зовут Марко Йованович, и я занимаюсь в Школе бильярда Пецель четыре с половиной года. О Джоле могу сказать только хорошее — прежде всего, Джордже цельный человек. Наша работа никогда не сводилась только к бильярду, а касалась и многого другого. За время моей карьеры он учил меня важным вещам в жизни: поведению, решениям за столом и вне его, рабочим привычкам, умению отличать хорошее от плохого. И самое главное — он всегда старался научить меня быть прежде всего джентльменом за столом и вне его.\n\nКак тренер Джордже обладает всем, чтобы сделать из новичка серьёзного игрока. Его самоотдача на тренировках — 101%: знания, опыт, профессионализм и внимание к деталям делают его тренером в полном смысле слова. По моему опыту, меньше чем за год работы с ним я занял второе место на региональном чемпионате страны, это был мой первый крупный результат, а потом пришли и гораздо большие.\n\nСчитаю, что Джордже отлично подходит игрокам любого возраста, будь то новичок или уже сложившийся игрок."
  },
  {
    id: "radonja",
    name: "Radonja",
    review:
      "Đorđe Pecelj je velik poznavalac tehnike i strategije bilijara, ali je ujedno i izuzetan pedagog koji u svakom učeniku nastoji da ostvari njegov maksimalni potencijal. Moji časovi sa Đoletom su mi otvorili oči po pitanju složenosti same tehnike bilijara, ali i pristupu igri. Svakako vredi izdvojiti vreme za čas sa Đoletom, jer time poboljšavate vašu igru i samim tim povećavate uživanje u bilijaru.",
    reviewEn:
      "Đorđe Pecelj has a deep knowledge of pool technique and strategy, but he is also an exceptional teacher who strives to bring out the full potential of every student. My lessons with Đole opened my eyes to how complex pool technique really is, and to how to approach the game. It is definitely worth making time for a lesson with Đole, because you will improve your game and, with it, enjoy pool more.",
    reviewRu:
      "Джордже Пецель — большой знаток техники и стратегии бильярда, а также исключительный педагог, который стремится раскрыть максимальный потенциал каждого ученика. Занятия с Джоле открыли мне глаза на то, насколько сложна сама техника бильярда и подход к игре. Определённо стоит найти время на урок с Джоле: вы улучшите игру и вместе с этим получите от бильярда больше удовольствия."
  },
  {
    id: "grada",
    name: "Grada",
    review:
      "Jedino mi je žao što nisam ranije krenuo sa časovima bilijara. Ma koliko čitao o tome, praktični trening je neuporedivo učinkovitiji. A malo je i do izbora trenera 😊",
    reviewEn:
      "My only regret is that I didn't start pool lessons sooner. No matter how much you read about it, practical training is incomparably more effective. And the choice of coach plays a part too 😊",
    reviewRu:
      "Жалею только о том, что не начал заниматься бильярдом раньше. Сколько ни читай об этом, практическая тренировка несравнимо эффективнее. Ну и выбор тренера тоже кое-что значит 😊"
  },
  {
    id: "aleksandar",
    name: "Aleksandar",
    review:
      "Saradnja sa Pecelj Đorđem je nešto što mi je omogućilo fundamentalno znanje u bilijaru i, još važnije, postalo je podloga za svaki moj dalji razvoj i napredak u igri. Prostim rečima rečeno, uz njegove instrukcije i usmeravanje savladao sam \u201ebilijarsku azbuku\u201c bez koje napredak u igri i samoj bilijarskoj logici jednostavno nije mogu\u0107.",
    reviewEn:
      "Working with Đorđe Pecelj gave me fundamental knowledge of pool and, even more importantly, became the foundation for all my further development and progress in the game. Simply put, with his instruction and guidance I mastered the \"ABCs of pool\", without which progress in the game and in pool thinking itself is simply not possible.",
    reviewRu:
      "Работа с Джордже Пецелем дала мне фундаментальные знания в бильярде и, что ещё важнее, стала основой для всего моего дальнейшего развития и прогресса в игре. Проще говоря, благодаря его указаниям и наставлениям я освоил «бильярдную азбуку», без которой прогресс в игре и в самой бильярдной логике просто невозможен."
  },
  {
    id: "nikola",
    name: "Nikola",
    review:
      "Saradnja sa njim ima posebno mesto jer sam upravo tu napravio svoje prve ozbiljne poteze u bilijaru. Pravi pristup, strpljenje i dobra energija od samog početka.",
    reviewEn:
      "Working with him has a special place for me, because that is exactly where I made my first serious steps in pool. The right approach, patience and good energy from the very start.",
    reviewRu:
      "Работа с ним занимает особое место, потому что именно здесь я сделал свои первые серьёзные шаги в бильярде. Правильный подход, терпение и хорошая энергия с самого начала."
  },
  {
    id: "miljan",
    name: "Miljan",
    review:
      "Zahvaljujući Đorđu uspeo sam da svoju igru podignem na jedan viši nivo. Znanje koje poseduje uspeva da prenese veoma lako na učenika, tako da dajem sve preporuke za rad sa njim.",
    reviewEn:
      "Thanks to Đorđe, I managed to take my game to a higher level. He passes on his knowledge to the student very easily, so I give him my full recommendation.",
    reviewRu:
      "Благодаря Джордже я смог поднять свою игру на новый уровень. Свои знания он очень легко передаёт ученику, поэтому рекомендую работать с ним."
  },
  {
    id: "trale",
    name: "Trale",
    review:
      "U svetu bilijara postoji mnogo ljudi koji znaju da ubace kuglu i to nije umetnost — prava umetnost je preneti znanje. Džordž je taj! Trener koji je meni bilijar razložio na atome, isecirao, analizirao i dočarao SVE rečima mnogo bolje nego što mnogi drugi ne mogu ni na stolu. Ustvari, šta da pričamo o čoveku koji je napravio Aleksu Pecelja, biološki gledano a i trenerski 😉",
    reviewEn:
      "In the world of pool there are many people who know how to pot a ball, and that is not an art. The real art is passing on knowledge. George is the one! A coach who broke pool down to atoms for me, dissected it, analyzed it and described EVERYTHING in words far better than many others can even show on the table. Actually, what more is there to say about the man who made Aleksa Pecelj, both biologically and as a coach 😉",
    reviewRu:
      "В мире бильярда много людей, которые умеют забить шар, и это не искусство — настоящее искусство в том, чтобы передать знания. Джордж — именно такой! Тренер, который разложил для меня бильярд на атомы, препарировал, проанализировал и описал ВСЁ словами гораздо лучше, чем многие другие не могут показать даже на столе. Да и что тут говорить о человеке, который создал Алексу Пецеля, и биологически, и как тренер 😉"
  },
  {
    id: "vladislav",
    name: "Vladislav",
    review:
      "Искрено, ово је моје најбоље искуство. Иако се часови одржавају на страном језику за мене, Георг и даље може да пренесе своје мисли. Његова љубазност и професионализам је 10/10. Надам се да ћу са њим бити још бољи у игри. Веома саветујем сваког почетника.",
    reviewEn:
      "Honestly, this is my best experience. Even though the lessons are in a foreign language for me, Georg still manages to get his thoughts across. His kindness and professionalism are 10/10. I hope that with him I will get even better at the game. I highly recommend him to every beginner.",
    reviewRu:
      "Честно говоря, это мой лучший опыт. Хотя занятия проходят на иностранном для меня языке, Георг всё равно умеет донести свои мысли. Его доброжелательность и профессионализм — 10/10. Надеюсь, с ним я буду играть ещё лучше. Очень советую каждому новичку."
  },
  {
    id: "aca",
    name: "Aca",
    review:
      "Profesionalna instruktaža prilagođena trenutnom nivou polaznika. Višegodišnje iskustvo se vidi već na prvom času, pogotovo za starije polaznike koji imaju dosta toga da koriguju u fundamentima igre. Za svaku preporuku!",
    reviewEn:
      "Professional instruction adapted to the student's current level. His years of experience show from the very first lesson, especially for older students who have a lot to correct in the fundamentals of the game. Highly recommended!",
    reviewRu:
      "Профессиональное обучение с учётом текущего уровня ученика. Многолетний опыт виден уже на первом занятии, особенно для взрослых учеников, которым многое нужно исправить в основах игры. Однозначно рекомендую!"
  },
  {
    id: "novak",
    name: "Novak",
    review:
      "U Đorđu se spajaju dve osobine koje se vrlo retko sreću na jednom mestu: velika strast za igrom i izražene pedagoške sposobnosti. Te dve stvari omogućuju svim polaznicima ove škole da vrlo brzo usvoje znanje koje im on prenosi. Zato budite sigurni da će i vaša tehnika i vaša igra napredovati od prvog časa koji budete imali s njim.",
    reviewEn:
      "Đorđe combines two qualities that are very rarely found in one place: a great passion for the game and a real talent for teaching. Together they allow every student of this school to absorb the knowledge he passes on very quickly. So you can be sure that both your technique and your game will improve from your very first lesson with him.",
    reviewRu:
      "В Джордже сочетаются два качества, которые очень редко встречаются вместе: большая страсть к игре и ярко выраженный талант педагога. Благодаря этому все ученики школы очень быстро усваивают знания, которые он передаёт. Так что будьте уверены: ваша техника и ваша игра будут улучшаться с первого же занятия с ним."
  },
  {
    id: "ivan",
    name: "Ivan",
    review:
      "Od samog početka saradnje pa do danas, Đoletova posvećenost je bila apsolutna. Svakom igraču pristupa individualno, pažljivo analizira svaki pedalj tehnike i mindset-a, i na osnovu toga daje najefikasnija rešenja za direktan i kontinuiran napredak.\n\nZa mene nikad gledan kao trener, već učitelj i mentor. Svojim bogatim iskustvom pomogao mi je u mnogim aspektima igre — od sistematskog građenja znanja i pravilnog razvoja tehnike, razumevanja igre na dubljem nivou i mentalne pripreme, tako i uzajamnog prenosa lekcija između bilijara i života, gledajući na ovu igru kao nešto više od iste.\n\nIskrena preporuka svima koji žele da zakorače u svet bilijara ili pak unaprede bilo koji segment svoje igre, tehnike ili mindset-a.",
    reviewEn:
      "From the very beginning of our work together until today, Đole's dedication has been absolute. He approaches every player individually, carefully analyzes every inch of their technique and mindset, and based on that gives the most effective solutions for direct and continuous progress.\n\nI have never seen him as just a coach, but as a teacher and mentor. With his rich experience he has helped me in many aspects of the game: from building knowledge systematically and developing proper technique, to understanding the game at a deeper level and mental preparation, as well as carrying lessons back and forth between pool and life, seeing this game as something more than just a game.\n\nMy sincere recommendation to everyone who wants to step into the world of pool or improve any part of their game, technique or mindset.",
    reviewRu:
      "С самого начала нашей работы и до сегодняшнего дня самоотдача Джоле была абсолютной. К каждому игроку он подходит индивидуально, внимательно анализирует каждую мелочь в технике и мышлении и на этой основе даёт самые эффективные решения для прямого и постоянного прогресса.\n\nДля меня он никогда не был просто тренером, а учителем и наставником. Своим богатым опытом он помог мне во многих аспектах игры — от системного накопления знаний и правильного развития техники до более глубокого понимания игры и психологической подготовки, а также взаимного переноса уроков между бильярдом и жизнью, ведь эта игра для нас — нечто большее, чем просто игра.\n\nИскренне рекомендую всем, кто хочет войти в мир бильярда или улучшить любую часть своей игры, техники или мышления."
  },
  {
    id: "srdjan",
    name: "Srđan",
    review:
      "Đole je pravi profesionalac koji zna kako da motiviše i izvuče maksimum iz svakog igrača.",
    reviewEn:
      "Đole is a true professional who knows how to motivate every player and get the most out of them.",
    reviewRu:
      "Джоле — настоящий профессионал, который умеет мотивировать и выжать максимум из каждого игрока."
  },
  {
    id: "bojan",
    name: "Bojan",
    review: 
    "Moje iskustvo rada sa Đorđem ne može biti pozitivnije. Kada sam počeo treninge, nisam bio početnik, ali sam iza sebe imao godine igranja tokom kojih sam usvojio veliki broj pogrešnih navika vezanih za stav, položaj tela, hvat i samu mehaniku udarca. Iskreno, u jednom trenutku sam verovao da je gotovo nemoguće promeniti tako duboko ukorenjene osnove.\nDanas, kada smo praktično na kraju tog procesa ispravljanja temelja moje igre, ne mogu da verujem koliku smo transformaciju napravili. Ono što mi je na početku delovalo kao izuzetno težak i možda čak nedostižan zadatak, pokazalo se kao jedna od najboljih odluka koje sam doneo u vezi sa bilijarom. Sada sa ponosom mogu da kažem da sam prošao taj put i da u potpunosti razumem koliko je bilo važno vratiti se na same osnove i izgraditi ih na pravi način.\nĐorđe je pre svega vrhunski pedagog. Njegova sposobnost da prenese znanje na jednostavan i razumljiv način je impresivna, a metodologija rada odlično osmišljena. Tokom treninga vrlo brzo stičete utisak da radite sa nekim ko ne poznaje samo tehničku stranu bilijara, već i način na koji igrači razmišljaju, uče i napreduju. To je rezultat ogromnog iskustva koje poseduje, kako kao igrač, tako i kao trener.\nOno što posebno cenim jeste činjenica da se njegov rad ne svodi samo na mehaniku i tehniku. Podjednako pažnje posvećuje i psihološkim aspektima igre – mirnoći, fokusu na udarac koji je trenutno ispred vas, kontroli emocija, kao i razumevanju i „čitanju“ protivnika. Upravo taj spoj tehničkog i mentalnog pristupa daje kompletnu sliku onoga što je potrebno za ozbiljan napredak.\nDodatno, pomaže i to što Đoleta poznajem dugi niz godina. Na treninzima se oseća prisnost i iskrena želja da svoje znanje prenese dalje. To nije nešto što se može odglumiti – vidi se u svakoj njegovoj rečenici, u svakom objašnjenju i u vremenu koje je spreman da posveti učeniku kako bi bio siguran da je određena stvar zaista usvojena.\nNjegova fleksibilnost, posvećenost i ogromno znanje izdvajaju ga kao trenera i mentora. Zbog svega što sam do sada naučio, sa velikim zadovoljstvom nastavljam saradnju i radujem se svakom narednom treningu. Svakome ko želi da unapredi svoju igru, bez obzira na trenutni nivo, mogu iskreno i bez rezerve da preporučim rad sa Đorđem Peceljom.",
    reviewEn:
      "My experience working with Đorđe could not be more positive. When I started training I wasn't a beginner, but I had years of playing behind me during which I had picked up a lot of bad habits in my stance, body position, grip and the mechanics of the stroke itself. Honestly, at one point I believed it was almost impossible to change such deeply rooted fundamentals.\nToday, now that we are practically at the end of the process of rebuilding the foundations of my game, I can't believe how much of a transformation we have made. What seemed at first like an extremely hard and maybe even unreachable task turned out to be one of the best decisions I have made in pool. I can now proudly say that I went through that process and that I fully understand how important it was to go back to the very basics and build them the right way.\nĐorđe is above all a first-class teacher. His ability to pass on knowledge in a simple and understandable way is impressive, and his methodology is very well thought out. During training you quickly get the feeling that you are working with someone who knows not only the technical side of pool, but also how players think, learn and improve. That is the result of the enormous experience he has, both as a player and as a coach.\nWhat I especially appreciate is that his work isn't limited to mechanics and technique. He gives equal attention to the psychological side of the game: calmness, focus on the shot in front of you, controlling emotions, and understanding and \"reading\" your opponent. It is exactly this combination of the technical and the mental approach that gives the complete picture of what serious progress requires.\nIt also helps that I have known Đole for many years. In training you can feel the closeness and a genuine wish to pass on his knowledge. That isn't something that can be faked: you see it in every sentence, every explanation, and in the time he is ready to give a student to make sure something has really been learned.\nHis flexibility, dedication and enormous knowledge set him apart as a coach and mentor. Because of everything I have learned so far, I am very happy to continue working with him and I look forward to every next session. To anyone who wants to improve their game, whatever their current level, I can honestly and wholeheartedly recommend working with Đorđe Pecelj.",
    reviewRu:
      "Мой опыт работы с Джордже не может быть более положительным. Когда я начал тренироваться, я не был новичком, но за плечами у меня были годы игры, за которые я приобрёл много неправильных привычек в стойке, положении тела, хвате и самой механике удара. Честно говоря, в какой-то момент я считал, что изменить такие глубоко укоренившиеся основы почти невозможно.\nСегодня, когда мы практически завершили процесс исправления фундамента моей игры, я не могу поверить, какую трансформацию мы совершили. То, что вначале казалось чрезвычайно трудной и, возможно, даже недостижимой задачей, оказалось одним из лучших решений, которые я принял в бильярде. Теперь я с гордостью могу сказать, что прошёл этот путь и полностью понимаю, насколько важно было вернуться к самым основам и выстроить их правильно.\nДжордже прежде всего первоклассный педагог. Его умение передавать знания просто и понятно впечатляет, а методика работы отлично продумана. На тренировках очень быстро складывается впечатление, что работаешь с человеком, который знает не только техническую сторону бильярда, но и то, как игроки думают, учатся и прогрессируют. Это результат огромного опыта, который у него есть и как у игрока, и как у тренера.\nОсобенно ценю то, что его работа не сводится только к механике и технике. Столько же внимания он уделяет психологической стороне игры — спокойствию, концентрации на ударе, который сейчас перед тобой, контролю эмоций, а также пониманию и «чтению» соперника. Именно это сочетание технического и психологического подхода даёт полную картину того, что нужно для серьёзного прогресса.\nВ дополнение помогает и то, что я знаю Джоле много лет. На тренировках чувствуется близость и искреннее желание передать свои знания дальше. Это невозможно сыграть — это видно в каждом его предложении, в каждом объяснении и во времени, которое он готов посвятить ученику, чтобы убедиться, что что-то действительно усвоено.\nЕго гибкость, самоотдача и огромные знания выделяют его как тренера и наставника. Благодаря всему, чему я уже научился, я с большим удовольствием продолжаю сотрудничество и радуюсь каждой следующей тренировке. Всем, кто хочет улучшить свою игру, независимо от текущего уровня, могу искренне и без оговорок рекомендовать работу с Джордже Пецелем."
  }
];

/* ── Video testimonials ───────────────────────────────────── */
// Add YouTube video IDs here when available (the part after ?v= in the URL)
const videos = [
  { id: "video1", title: "Trening", youtubeId: "mRGqFi_e2tk" },
  { id: "video2", title: "Trening", youtubeId: "dJUBMJLg8Zc" },
  { id: "video3", title: "Trening", youtubeId: "tTl05wf0MSA" },
  { id: "video4", title: "Trening", youtubeId: "Pz3JFvtbPws" },
  { id: "video6", title: "Trening", youtubeId: "EbW2qvH60lk" },
  { id: "video7", title: "Trening", youtubeId: "wfvnNenS6no" },
  { id: "video8", title: "Trening", youtubeId: "tekeBt3qoPY" },
  { id: "video9", title: "Trening", youtubeId: "BqLJZzs5JF0" },
  { id: "video10", title: "Trening", youtubeId: "WWlruiIFdrA" },
  { id: "video11", title: "Trening", youtubeId: "jttGe7Fa5SE" },
];

/* ── Avatar fallback ──────────────────────────────────────── */
function Avatar({ id, name }) {
  const initial = name.charAt(0).toUpperCase();
  const base = id;
  const src = ["jpg", "jpeg", "png", "webp"]
    .map((ext) => imageModules[`../images/${base}.${ext}`]?.default)
    .find(Boolean);

  if (!src) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-zinc-800 text-4xl font-bold text-green-400 select-none">
        {initial}
      </div>
    );
  }

  return <img src={src} alt={name} className="w-full h-full object-cover" />;
}

/* ── Student card ─────────────────────────────────────────── */
function StudentCard({ student, onClick }) {
  const t = text[useLang()];
  return (
    <button
      onClick={() => onClick(student)}
      className="group relative w-full aspect-square rounded-2xl overflow-hidden border border-zinc-800 hover:border-green-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-green-900/30 hover:-translate-y-1 focus:outline-none"
      aria-label={`${t.read} — ${student.name}`}
    >
      {/* Photo / Avatar */}
      <Avatar file={student.file} id={student.id} name={student.name} />

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      {/* Name */}
      <div className="absolute bottom-0 left-0 right-0 p-3">
        <p className="text-white font-semibold text-sm truncate">{student.name}</p>
      </div>

      {/* Click hint badge */}
      <div className="absolute top-2 right-2 flex items-center gap-1 bg-green-500 text-black text-[10px] font-bold px-2 py-1 rounded-full opacity-80 group-hover:opacity-100 transition-opacity">
        <MessageSquare size={10} />
        <span>{t.badge}</span>
      </div>
    </button>
  );
}

/* ── Testimonial modal ────────────────────────────────────── */
function TestimonialModal({ student, onClose }) {
  const lang = useLang();
  const t = text[lang];
  if (!student) return null;
  const review = { sr: student.review, en: student.reviewEn, ru: student.reviewRu }[lang];

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" />

      <div
        className="relative w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center gap-4 px-6 py-5 border-b border-zinc-800">
          <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-gren-500 shrink-0">
            <Avatar file={student.file} id={student.id} name={student.name} />
          </div>
          <div>
            <p className="text-zinc-100 font-bold text-lg">{student.name}</p>
            <p className="text-green-400 text-xs font-medium">{t.student}</p>
          </div>
          <button
            onClick={onClose}
            className="ml-auto flex items-center justify-center w-8 h-8 rounded-full text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-all"
          >
            <X size={18} />
          </button>
        </div>

        {/* Review text */}
        <div className="px-6 py-6 max-h-[65vh] overflow-y-auto">
          {review.split("\n\n").map((para, i) => (
            <p key={i} className="text-zinc-300 text-[15px] leading-relaxed mb-3 last:mb-0">
              {para}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Main section ─────────────────────────────────────────── */
export default function StudentsSection() {
  const [selected, setSelected] = useState(null);
  const t = text[useLang()];

  return (
    <>
      <section id="polaznici" className="bg-zinc-950 py-20 px-4 border-t border-zinc-800">
        <div className="max-w-5xl mx-auto">

          <h2 className="text-3xl md:text-4xl font-bold text-green-400 text-center mb-3">
            {t.title}
          </h2>
          <p className="text-zinc-400 text-center text-sm mb-10">
            {t.hint}
            {t.translated && <span className="block text-zinc-500 text-xs mt-1">{t.translated}</span>}
          </p>

          {/* Student grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {polaznici.map((p) => (
              <StudentCard key={p.id} student={p} onClick={setSelected} />
            ))}
          </div>

          {/* Video testimonials */}
          {videos.length > 0 && (
            <div id="treninzi" className="mt-16">
              <h3 className="text-xl font-bold text-green-400 mb-6 flex items-center gap-2">
                <span className="block w-1 h-5 bg-green-500 rounded-full" />
                {t.videos}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {videos.map((v) => (
                  <div key={v.id} className="rounded-xl overflow-hidden border border-zinc-800 aspect-video">
                    <iframe
                      src={`https://www.youtube.com/embed/${v.youtubeId}`}
                      title={t.video}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </section>

      {/* Modal */}
      <TestimonialModal student={selected} onClose={() => setSelected(null)} />
    </>
  );
}
