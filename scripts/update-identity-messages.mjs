import fs from 'fs';
import path from 'path';

const dir = path.resolve('messages');

const identity = {
  en: {
    role: 'Frontend Engineering · Design · Product Thinking',
    hero1: 'I understand complexity.',
    hero2: 'I build simplicity.',
    sculptureTitle: 'Simplicity Is No Accident',
    sculptureCaption: 'Behind every simple experience is a series of thoughtful, carefully considered decisions.',
    heroText: 'I enjoy understanding complex problems, designing solutions, and building experiences so intuitive that users never have to deal with the complexity behind them.',
    workAction: 'View My Work',
    contactAction: "Let's Connect",
    scroll: 'More About Me',
    aboutLabel: 'About Me',
    aboutTitle: 'I turn complex product problems into clear experiences.',
    aboutText: "I'm not only a frontend engineer. My work sits at the intersection of frontend engineering, product thinking, and UI/UX design. I analyze complex product needs, design solutions for them, and implement those solutions myself — so users can reach their goals without ever confronting the complexity behind the system.",
    aboutAreas: 'Understand deeply. Simplify thoughtfully. Build with purpose.',
    workTitle: 'Selected work',
    workText: 'Projects where complex systems become clear, usable interfaces.',
    careerTitle: 'Professional experience',
    careerText: 'From interface design and frontend development to leading delivery on complex product systems.',
    contactTitle: "Let's make complexity feel simple.",
    contactText: 'I care about products where engineering, design, and product thinking work as one — and where the final experience feels effortless.',
    labTitle: 'Beyond the Interface',
    labText: 'Explore the systems and states that shape the interface.',
    playTitle: 'The Playground',
    playText: 'Small experiments in how interfaces respond to people.',
    approach: 'Approach',
    approachLabel: 'How I work',
    approachTitle: 'From complexity to clarity',
    approachMotto: 'Understand deeply. Simplify thoughtfully. Build with purpose.',
    understandTitle: 'Understand',
    understandText: 'I dig into product needs, user behavior, and system complexity until the real problem is clear.',
    simplifyTitle: 'Simplify',
    simplifyText: 'I design interfaces and workflows that remove unnecessary friction and feel natural to use.',
    buildTitle: 'Build',
    buildText: 'I architect and ship frontend systems that turn those decisions into durable, scalable products.',
    skillsText: 'The practices I use across engineering, design, and product thinking.',
  },
  fa: {
    role: 'مهندسی فرانت‌اند، طراحی و تفکر محصول',
    hero1: 'پیچیدگی را درک می‌کنم،',
    hero2: 'سادگی می‌سازم.',
    sculptureTitle: 'سادگی اتفاقی نیست',
    sculptureCaption: 'پشت هر تجربه ساده، مجموعه‌ای از تصمیم‌های پیچیده و حساب‌شده وجود دارد.',
    heroText: 'دوست دارم مسائل پیچیده را بفهمم، برایشان راه‌حل طراحی کنم و آن‌قدر ساده پیاده‌سازی‌شان کنم که کاربر هیچ‌وقت متوجه پیچیدگی پشت آن‌ها نشود.',
    workAction: 'مشاهده پروژه‌ها',
    contactAction: 'در تماس باشیم',
    scroll: 'بیشتر درباره من',
    aboutLabel: 'درباره من',
    aboutTitle: 'مسائل پیچیده محصول را به تجربه‌هایی واضح تبدیل می‌کنم.',
    aboutText: 'من فقط یک مهندس فرانت‌اند نیستم. کارم در تقاطع مهندسی فرانت‌اند، تفکر محصول و طراحی رابط کاربری شکل می‌گیرد. نیازهای پیچیده محصول را تحلیل می‌کنم، برایشان راه‌حل طراحی می‌کنم و خودم آن راه‌حل‌ها را پیاده‌سازی می‌کنم؛ طوری که کاربر بدون سردرگمی و بدون مواجهه با پیچیدگی پشت سیستم، به هدفش برسد.',
    aboutAreas: 'عمیق بفهم، آگاهانه ساده کن و هدفمند بساز.',
    workTitle: 'پروژه‌های منتخب',
    workText: 'نمونه‌هایی از کارهایی که پیچیدگی سیستم را به رابطی روشن و قابل‌استفاده تبدیل کرده‌اند.',
    careerTitle: 'سوابق حرفه‌ای',
    careerText: 'از طراحی رابط و توسعه فرانت‌اند تا هدایت تحویل در سیستم‌های محصول پیچیده.',
    contactTitle: 'بیایید پیچیدگی را ساده کنیم.',
    contactText: 'به محصولاتی علاقه دارم که مهندسی، طراحی و تفکر محصول در آن‌ها یکپارچه کار می‌کنند و تجربه نهایی ساده و روان حس می‌شود.',
    labTitle: 'پشت رابط کاربری',
    labText: 'سیستم‌ها و وضعیت‌هایی را که رابط را شکل می‌دهند امتحان کنید.',
    playTitle: 'زمین بازی',
    playText: 'چند آزمایش کوچک دربارهٔ واکنش رابط به رفتار کاربر.',
    approach: 'رویکرد',
    approachLabel: 'نحوه‌ی کار من',
    approachTitle: 'از پیچیدگی تا وضوح',
    approachMotto: 'عمیق بفهم، آگاهانه ساده کن و هدفمند بساز.',
    understandTitle: 'درک',
    understandText: 'نیازهای محصول، رفتار کاربر و پیچیدگی سیستم را آن‌قدر عمیق می‌کاوم تا مسئلهٔ واقعی روشن شود.',
    simplifyTitle: 'ساده‌سازی',
    simplifyText: 'رابط‌ها و گردش‌کارهایی طراحی می‌کنم که اصطکاک غیرضروری را حذف کنند و برای کاربر طبیعی به نظر برسند.',
    buildTitle: 'ساخت',
    buildText: 'سیستم‌های فرانت‌اند را طوری معماری و پیاده‌سازی می‌کنم که آن تصمیم‌ها به محصولی پایدار و مقیاس‌پذیر تبدیل شوند.',
    skillsText: 'روش‌هایی که در مهندسی، طراحی و تفکر محصول به کار می‌برم.',
  },
  ar: {
    role: 'هندسة الواجهات · التصميم · التفكير المنتج',
    hero1: 'أفهم التعقيد،',
    hero2: 'وأبني البساطة.',
    sculptureTitle: 'البساطة ليست مصادفة',
    sculptureCaption: 'خلف كل تجربة بسيطة سلسلة من قرارات معقدة ومدروسة.',
    heroText: 'أحب فهم المشكلات المعقدة، وتصميم حلول لها، وبناء تجارب بديهية لدرجة أن المستخدم لا يحتاج أبدًا إلى التعامل مع التعقيد الكامن خلفها.',
    workAction: 'اطلع على أعمالي',
    contactAction: 'لنتواصل',
    scroll: 'المزيد عني',
    aboutLabel: 'عني',
    aboutTitle: 'أحوّل مشكلات المنتج المعقدة إلى تجارب واضحة.',
    aboutText: 'لست مهندسة واجهات فحسب. عملي يقع عند تقاطع هندسة الواجهات والتفكير المنتج وتصميم تجربة المستخدم. أحلل احتياجات المنتج المعقدة، وأصمم حلولًا لها، وأنفّذها بنفسي — حتى يصل المستخدم إلى هدفه دون أن يواجه تعقيد النظام.',
    aboutAreas: 'افهم بعمق. بسّط بوعي. وابنِ بهدف.',
    workTitle: 'أعمال مختارة',
    workText: 'مشاريع حوّلت أنظمة معقدة إلى واجهات واضحة وقابلة للاستخدام.',
    careerTitle: 'الخبرة المهنية',
    careerText: 'من تصميم الواجهات وتطويرها إلى قيادة التسليم في أنظمة منتجات معقدة.',
    contactTitle: 'لنجعل التعقيد يبدو بسيطًا.',
    contactText: 'أهتم بالمنتجات التي تتوحد فيها الهندسة والتصميم والتفكير المنتج — وحيث تبدو التجربة النهائية سلسة بلا جهد.',
    labTitle: 'ما وراء الواجهة',
    labText: 'استكشف الأنظمة والحالات التي تشكّل الواجهة.',
    playTitle: 'ساحة التجارب',
    playText: 'تجارب صغيرة حول استجابة الواجهة لسلوك المستخدم.',
    approach: 'المنهج',
    approachLabel: 'كيف أعمل',
    approachTitle: 'من التعقيد إلى الوضوح',
    approachMotto: 'افهم بعمق. بسّط بوعي. وابنِ بهدف.',
    understandTitle: 'الفهم',
    understandText: 'أغوص في احتياجات المنتج وسلوك المستخدم وتعقيد النظام حتى يتضح جوهر المشكلة.',
    simplifyTitle: 'التبسيط',
    simplifyText: 'أصمم واجهات ومسارات عمل تزيل الاحتكاك غير الضروري وتبدو طبيعية للاستخدام.',
    buildTitle: 'البناء',
    buildText: 'أبني أنظمة واجهات تحوّل تلك القرارات إلى منتجات متينة وقابلة للتوسع.',
    skillsText: 'ممارسات أستخدمها عبر الهندسة والتصميم والتفكير المنتج.',
  },
  de: {
    role: 'Frontend Engineering · Design · Product Thinking',
    hero1: 'Ich verstehe Komplexität.',
    hero2: 'Ich baue Einfachheit.',
    sculptureTitle: 'Einfachheit ist kein Zufall',
    sculptureCaption: 'Hinter jeder einfachen Erfahrung steht eine Reihe durchdachter, sorgfältig abgewogener Entscheidungen.',
    heroText: 'Ich analysiere gern komplexe Probleme, entwerfe Lösungen und baue Erlebnisse so intuitiv, dass Nutzerinnen und Nutzer die Komplexität dahinter nie spüren müssen.',
    workAction: 'Arbeit ansehen',
    contactAction: 'Lass uns sprechen',
    scroll: 'Mehr über mich',
    aboutLabel: 'Über mich',
    aboutTitle: 'Ich verwandle komplexe Produktprobleme in klare Erlebnisse.',
    aboutText: 'Ich bin nicht nur Frontend-Ingenieurin. Meine Arbeit verbindet Frontend Engineering, Product Thinking und UI/UX Design. Ich analysiere komplexe Produktanforderungen, entwerfe Lösungen und setze sie selbst um — damit Nutzerinnen und Nutzer ihr Ziel erreichen, ohne der Komplexität des Systems zu begegnen.',
    aboutAreas: 'Tief verstehen. Bewusst vereinfachen. Zielgerichtet bauen.',
    workTitle: 'Ausgewaehlte Projekte',
    workText: 'Projekte, in denen komplexe Systeme zu klaren, nutzbaren Interfaces werden.',
    careerTitle: 'Berufserfahrung',
    careerText: 'Vom Interface-Design und Frontend-Development bis zur Fuehrung von Lieferungen in komplexen Produktsystemen.',
    contactTitle: 'Lass uns Komplexitaet einfach wirken lassen.',
    contactText: 'Mich interessieren Produkte, in denen Engineering, Design und Product Thinking zusammenspielen — und das Ergebnis muehelos wirkt.',
    labTitle: 'Hinter der Oberflaeche',
    labText: 'Erkunde die Systeme und Zustaende, die das Interface formen.',
    playTitle: 'Spielwiese',
    playText: 'Kleine Experimente dazu, wie Interfaces auf Menschen reagieren.',
    approach: 'Ansatz',
    approachLabel: 'Wie ich arbeite',
    approachTitle: 'Von Komplexitaet zu Klarheit',
    approachMotto: 'Tief verstehen. Bewusst vereinfachen. Zielgerichtet bauen.',
    understandTitle: 'Verstehen',
    understandText: 'Ich tauche in Produktbedarf, Nutzungsverhalten und Systemkomplexitaet ein, bis das eigentliche Problem klar ist.',
    simplifyTitle: 'Vereinfachen',
    simplifyText: 'Ich gestalte Interfaces und Abelaeufe, die unnoetige Reibung entfernen und natuerlich wirken.',
    buildTitle: 'Bauen',
    buildText: 'Ich architekte und liefere Frontend-Systeme, die diese Entscheidungen in belastbare Produkte verwandeln.',
    skillsText: 'Praktiken, die ich ueber Engineering, Design und Product Thinking hinweg nutze.',
  },
  es: {
    role: 'Frontend Engineering · Design · Product Thinking',
    hero1: 'Entiendo la complejidad.',
    hero2: 'Construyo simplicidad.',
    sculptureTitle: 'La simplicidad no es casualidad',
    sculptureCaption: 'Detras de cada experiencia simple hay una serie de decisiones complejas y bien pensadas.',
    heroText: 'Me gusta entender problemas complejos, disenar soluciones y construir experiencias tan intuitivas que las personas nunca tengan que lidiar con la complejidad que hay detras.',
    workAction: 'Ver mi trabajo',
    contactAction: 'Hablemos',
    scroll: 'Mas sobre mi',
    aboutLabel: 'Sobre mi',
    aboutTitle: 'Convierto problemas complejos de producto en experiencias claras.',
    aboutText: 'No soy solo una ingeniera frontend. Mi trabajo esta en la interseccion de ingenieria frontend, pensamiento de producto y diseno UI/UX. Analizo necesidades complejas de producto, diseno soluciones e implemento esas soluciones yo misma — para que las personas lleguen a su objetivo sin enfrentarse a la complejidad del sistema.',
    aboutAreas: 'Entender en profundidad. Simplificar con criterio. Construir con proposito.',
    workTitle: 'Trabajo seleccionado',
    workText: 'Proyectos donde sistemas complejos se vuelven interfaces claras y usables.',
    careerTitle: 'Experiencia profesional',
    careerText: 'Desde el diseno de interfaces y el desarrollo frontend hasta liderar la entrega en sistemas de producto complejos.',
    contactTitle: 'Hagamos que la complejidad se sienta simple.',
    contactText: 'Me interesan los productos donde ingenieria, diseno y pensamiento de producto trabajan juntos — y donde la experiencia final se siente sencilla.',
    labTitle: 'Mas alla de la interfaz',
    labText: 'Explora los sistemas y estados que dan forma a la interfaz.',
    playTitle: 'El playground',
    playText: 'Pequenos experimentos sobre como las interfaces responden a las personas.',
    approach: 'Enfoque',
    approachLabel: 'Como trabajo',
    approachTitle: 'De la complejidad a la claridad',
    approachMotto: 'Entender en profundidad. Simplificar con criterio. Construir con proposito.',
    understandTitle: 'Entender',
    understandText: 'Profundizo en las necesidades del producto, el comportamiento de las personas y la complejidad del sistema hasta que el problema real queda claro.',
    simplifyTitle: 'Simplificar',
    simplifyText: 'Diseno interfaces y flujos que eliminan friccion innecesaria y se sienten naturales.',
    buildTitle: 'Construir',
    buildText: 'Arquitecto e implemento sistemas frontend que convierten esas decisiones en productos durables y escalables.',
    skillsText: 'Practicas que uso entre ingenieria, diseno y pensamiento de producto.',
  },
  fr: {
    role: 'Frontend Engineering · Design · Product Thinking',
    hero1: 'Je comprends la complexite.',
    hero2: 'Je construis la simplicite.',
    sculptureTitle: 'La simplicite nest pas un hasard',
    sculptureCaption: 'Derriere chaque experience simple se trouve une serie de decisions complexes et reflechies.',
    heroText: 'Jaime comprendre des problemes complexes, concevoir des solutions et construire des experiences si intuitives que les utilisateurs nont jamais a affronter la complexite sous-jacente.',
    workAction: 'Voir mon travail',
    contactAction: 'Restons en contact',
    scroll: 'En savoir plus sur moi',
    aboutLabel: 'A propos',
    aboutTitle: 'Je transforme des problemes produit complexes en experiences claires.',
    aboutText: 'Je ne suis pas seulement une ingenieure frontend. Mon travail se situe a la croisee de lingenierie frontend, de la pensee produit et du design UI/UX. Janalyse des besoins produit complexes, je concis des solutions et je les implemente moi-meme — pour que les utilisateurs atteignent leur objectif sans jamais rencontrer la complexite du systeme.',
    aboutAreas: 'Comprendre en profondeur. Simplifier avec intention. Construire avec dessein.',
    workTitle: 'Travaux selectionnes',
    workText: 'Des projets ou des systemes complexes deviennent des interfaces claires et utilisables.',
    careerTitle: 'Experience professionnelle',
    careerText: 'Du design dinterface et du developpement frontend a la conduite de livraisons sur des systemes produit complexes.',
    contactTitle: 'Rendons la complexite simple a vivre.',
    contactText: 'Je minteresse aux produits ou ingenierie, design et pensee produit travaillent ensemble — et ou lexperience finale parait fluide.',
    labTitle: 'Au-dela de linterface',
    labText: 'Explorez les systemes et etats qui faconnent linterface.',
    playTitle: 'Le terrain de jeu',
    playText: 'Petites experiences sur la facon dont les interfaces reagissent aux personnes.',
    approach: 'Approche',
    approachLabel: 'Comment je travaille',
    approachTitle: 'De la complexite a la clarte',
    approachMotto: 'Comprendre en profondeur. Simplifier avec intention. Construire avec dessein.',
    understandTitle: 'Comprendre',
    understandText: 'Je plonge dans les besoins produit, le comportement utilisateur et la complexite systeme jusqua ce que le vrai probleme soit clair.',
    simplifyTitle: 'Simplifier',
    simplifyText: 'Je concis des interfaces et des parcours qui retirent les frictions inutiles et semblent naturels.',
    buildTitle: 'Construire',
    buildText: 'Jarchitecte et livre des systemes frontend qui transforment ces decisions en produits durables et evolutifs.',
    skillsText: 'Des pratiques que jutilise a travers lingenierie, le design et la pensee produit.',
  },
  ja: {
    role: 'Frontend Engineering · Design · Product Thinking',
    hero1: '複雑さを理解し、',
    hero2: 'シンプルさをつくる。',
    sculptureTitle: 'シンプルさは偶然ではない',
    sculptureCaption: 'すべてのシンプルな体験の背後には、熟考された複雑な判断の積み重ねがある。',
    heroText: '複雑な課題を理解し、解決策を設計し、背後の複雑さをユーザーが感じなくていいほど直感的な体験をつくることが好きです。',
    workAction: '作品を見る',
    contactAction: 'つながりましょう',
    scroll: '私についてもっと',
    aboutLabel: '私について',
    aboutTitle: '複雑なプロダクト課題を、明快な体験へ変えます。',
    aboutText: '私は単なるフロントエンドエンジニアではありません。仕事はフロントエンドエンジニアリング、プロダクト思考、UI/UXデザインの交差点にあります。複雑なプロダクト要件を分析し、解決策を設計し、自ら実装します。ユーザーがシステムの複雑さに直面することなく、目的にたどり着けるように。',
    aboutAreas: '深く理解する。意識して簡素化する。目的をもってつくる。',
    workTitle: '選んだ仕事',
    workText: '複雑なシステムを、明快で使いやすいインターフェースに変えたプロジェクト。',
    careerTitle: '職歴',
    careerText: 'インターフェースデザインとフロントエンド開発から、複雑なプロダクトシステムのデリバリー推進まで。',
    contactTitle: '複雑さを、シンプルに感じられるものに。',
    contactText: 'エンジニアリング、デザイン、プロダクト思考が一体となり、最終体験が無理なく感じられるプロダクトに関心があります。',
    labTitle: 'インターフェースの向こう側',
    labText: 'インターフェースを形づくるシステムと状態を試してみてください。',
    playTitle: 'プレイグラウンド',
    playText: 'インターフェースが人にどう応答するかについての小さな実験。',
    approach: 'アプローチ',
    approachLabel: '働き方',
    approachTitle: '複雑さから明快さへ',
    approachMotto: '深く理解する。意識して簡素化する。目的をもってつくる。',
    understandTitle: '理解する',
    understandText: 'プロダクト要件、ユーザー行動、システム複雑性を掘り下げ、本質的な課題が明らかになるまで考えます。',
    simplifyTitle: '簡素化する',
    simplifyText: '不要な摩擦を取り除き、自然に使えるインターフェースと導線を設計します。',
    buildTitle: 'つくる',
    buildText: 'その判断を、持続可能で拡張できるプロダクトへ変えるフロントエンドシステムを設計・実装します。',
    skillsText: 'エンジニアリング、デザイン、プロダクト思考にわたって使う実践。',
  },
  ru: {
    role: 'Frontend Engineering · Design · Product Thinking',
    hero1: 'Я понимаю сложность.',
    hero2: 'Я создаю простоту.',
    sculptureTitle: 'Простота — не случайность',
    sculptureCaption: 'За каждым простым опытом стоит ряд сложных и продуманных решений.',
    heroText: 'Мне нравится разбираться в сложных задачах, проектировать решения и создавать опыт настолько интуитивный, что пользователю не приходится сталкиваться со сложностью системы.',
    workAction: 'Смотреть работы',
    contactAction: 'Давайте на связи',
    scroll: 'Больше обо мне',
    aboutLabel: 'Обо мне',
    aboutTitle: 'Я превращаю сложные продуктовые задачи в ясный опыт.',
    aboutText: 'Я не только frontend-инженер. Моя работа находится на пересечении frontend-разработки, продуктового мышления и UI/UX-дизайна. Я анализирую сложные потребности продукта, проектирую решения и сама их реализую — чтобы пользователь достигал цели, не сталкиваясь со сложностью системы.',
    aboutAreas: 'Понимать глубоко. Упрощать осознанно. Строить целенаправленно.',
    workTitle: 'Избранные проекты',
    workText: 'Проекты, где сложные системы становятся ясными и удобными интерфейсами.',
    careerTitle: 'Профессиональный опыт',
    careerText: 'От дизайна интерфейсов и frontend-разработки до ведения поставки в сложных продуктовых системах.',
    contactTitle: 'Сделаем так, чтобы сложность ощущалась просто.',
    contactText: 'Мне интересны продукты, где инженерия, дизайн и продуктовое мышление работают вместе — и итоговый опыт ощущается лёгким.',
    labTitle: 'За пределами интерфейса',
    labText: 'Изучите системы и состояния, которые формируют интерфейс.',
    playTitle: 'Песочница',
    playText: 'Небольшие эксперименты о том, как интерфейсы реагируют на людей.',
    approach: 'Подход',
    approachLabel: 'Как я работаю',
    approachTitle: 'От сложности к ясности',
    approachMotto: 'Понимать глубоко. Упрощать осознанно. Строить целенаправленно.',
    understandTitle: 'Понимание',
    understandText: 'Я погружаюсь в потребности продукта, поведение пользователей и сложность системы, пока настоящая проблема не станет ясной.',
    simplifyTitle: 'Упрощение',
    simplifyText: 'Я проектирую интерфейсы и сценарии, которые убирают лишнее трение и ощущаются естественно.',
    buildTitle: 'Создание',
    buildText: 'Я проектирую и реализую frontend-системы, которые превращают эти решения в устойчивые и масштабируемые продукты.',
    skillsText: 'Практики, которые я использую на стыке инженерии, дизайна и продуктового мышления.',
  },
  tr: {
    role: 'Frontend Engineering · Design · Product Thinking',
    hero1: 'Karmasikligi anlarim.',
    hero2: 'Sadelik insa ederim.',
    sculptureTitle: 'Sadelik tesaduf degildir',
    sculptureCaption: 'Her sade deneyimin arkasinda dusunulmus, ozenle verilmis kararlar vardir.',
    heroText: 'Karmasik sorunlari anlamayi, cozum tasarlamayi ve kullanicilarin arkadaki karmasiklikla hic ugrasmak zorunda kalmadigi kadar sezgisel deneyimler uretmeyi seviyorum.',
    workAction: 'Calismalarimi gor',
    contactAction: 'Baglantida kalalim',
    scroll: 'Hakkimda daha fazla',
    aboutLabel: 'Hakkimda',
    aboutTitle: 'Karmasik urun problemlerini net deneyimlere donustururum.',
    aboutText: 'Yalnizca bir frontend muhendisi degilim. Isim frontend muhendisligi, urun dusuncesi ve UI/UX tasariminin kesisiminde. Karmasik urun ihtiyaclarini analiz eder, cozumler tasarlar ve bu cozumleri kendim uygularim — boylece kullanici, sistemin karmasikligiyla yuzlesmeden hedefine ulasir.',
    aboutAreas: 'Derinlemesine anla. Bilincli sadelestir. Amacla insa et.',
    workTitle: 'Secilmis calismalar',
    workText: 'Karmasik sistemlerin net, kullanilabilir arayuzlere donustugu projeler.',
    careerTitle: 'Profesyonel deneyim',
    careerText: 'Arayuz tasarimi ve frontend gelistirmeden, karmasik urun sistemlerinde teslimati yonlendirmeye.',
    contactTitle: 'Karmasikligi basit hissettirelim.',
    contactText: 'Muhendislik, tasarim ve urun dusuncesinin birlikte calistigi — ve nihai deneyimin zahmetsiz hissettirdigi urunlerle ilgileniyorum.',
    labTitle: 'Arayuzun otesi',
    labText: 'Arayuzu sekillendiren sistemleri ve durumlari kesfedin.',
    playTitle: 'Oyun alani',
    playText: 'Arayuzlerin insanlara nasil yanit verdigine dair kucuk deneyler.',
    approach: 'Yaklasim',
    approachLabel: 'Nasil calisirim',
    approachTitle: 'Karmasikliktan netlige',
    approachMotto: 'Derinlemesine anla. Bilincli sadelestir. Amacla insa et.',
    understandTitle: 'Anlamak',
    understandText: 'Urun ihtiyaclarini, kullanici davranisini ve sistem karmasikligini, asil sorun netlesene kadar derinlemesine incelerim.',
    simplifyTitle: 'Sadelestirmek',
    simplifyText: 'Gereksiz surtunmeyi kaldiran ve dogal hissettiren arayuzler ile is akislari tasarlarim.',
    buildTitle: 'Insa etmek',
    buildText: 'Bu kararlari dayanakli ve olceklenebilir urunlere donusturen frontend sistemleri mimarlayip hayata geciririm.',
    skillsText: 'Muhendislik, tasarim ve urun dusuncesi boyunca kullandigim pratikler.',
  },
  zh: {
    role: 'Frontend Engineering · Design · Product Thinking',
    hero1: '我理解复杂，',
    hero2: '并构建简单。',
    sculptureTitle: '简单并非偶然',
    sculptureCaption: '每一次简单体验的背后，都是一系列经过深思熟虑的复杂决策。',
    heroText: '我喜欢理解复杂问题、设计解决方案，并构建足够直觉的体验，让用户永远不必面对背后的复杂性。',
    workAction: '查看作品',
    contactAction: '保持联系',
    scroll: '了解更多',
    aboutLabel: '关于我',
    aboutTitle: '我把复杂的产品问题，变成清晰的体验。',
    aboutText: '我不只是一名前端工程师。我的工作处于前端工程、产品思维与 UI/UX 设计的交汇处。我分析复杂的产品需求，设计解决方案，并亲自实现它们——让用户在不必面对系统复杂性的情况下达成目标。',
    aboutAreas: '深入理解。审慎简化。有目的地构建。',
    workTitle: '精选作品',
    workText: '那些把复杂系统变成清晰、可用界面的项目。',
    careerTitle: '职业经历',
    careerText: '从界面设计与前端开发，到在复杂产品系统中推动交付。',
    contactTitle: '让我们把复杂变得简单可感。',
    contactText: '我关注那些工程、设计与产品思维协同一致的产品——最终体验应当轻松自然。',
    labTitle: '界面之外',
    labText: '探索塑造界面的系统与状态。',
    playTitle: '实验场',
    playText: '关于界面如何回应用户的小实验。',
    approach: '方法',
    approachLabel: '我如何工作',
    approachTitle: '从复杂到清晰',
    approachMotto: '深入理解。审慎简化。有目的地构建。',
    understandTitle: '理解',
    understandText: '我会深入产品需求、用户行为与系统复杂性，直到真正的问题变得清晰。',
    simplifyTitle: '简化',
    simplifyText: '我设计能去除多余摩擦、用起来自然的界面与流程。',
    buildTitle: '构建',
    buildText: '我架构并实现前端系统，把这些决策变成可扩展、可持续的产品。',
    skillsText: '我在工程、设计与产品思维中使用的实践方法。',
  },
};

// Fix German/French/Spanish diacritics properly
identity.de.workTitle = 'Ausgewählte Projekte';
identity.de.careerText = 'Vom Interface-Design und Frontend-Development bis zur Führung von Lieferungen in komplexen Produktsystemen.';
identity.de.contactTitle = 'Lass uns Komplexität einfach wirken lassen.';
identity.de.contactText = 'Mich interessieren Produkte, in denen Engineering, Design und Product Thinking zusammenspielen — und das Ergebnis mühelos wirkt.';
identity.de.labTitle = 'Hinter der Oberfläche';
identity.de.labText = 'Erkunde die Systeme und Zustände, die das Interface formen.';
identity.de.approachTitle = 'Von Komplexität zu Klarheit';
identity.de.understandText = 'Ich tauche in Produktbedarf, Nutzungsverhalten und Systemkomplexität ein, bis das eigentliche Problem klar ist.';
identity.de.simplifyText = 'Ich gestalte Interfaces und Abläufe, die unnötige Reibung entfernen und natürlich wirken.';
identity.de.skillsText = 'Praktiken, die ich über Engineering, Design und Product Thinking hinweg nutze.';

identity.es.sculptureCaption = 'Detrás de cada experiencia simple hay una serie de decisiones complejas y bien pensadas.';
identity.es.heroText = 'Me gusta entender problemas complejos, diseñar soluciones y construir experiencias tan intuitivas que las personas nunca tengan que lidiar con la complejidad que hay detrás.';
identity.es.scroll = 'Más sobre mí';
identity.es.aboutLabel = 'Sobre mí';
identity.es.aboutText = 'No soy solo una ingeniera frontend. Mi trabajo está en la intersección de ingeniería frontend, pensamiento de producto y diseño UI/UX. Analizo necesidades complejas de producto, diseño soluciones e implemento esas soluciones yo misma — para que las personas lleguen a su objetivo sin enfrentarse a la complejidad del sistema.';
identity.es.aboutAreas = 'Entender en profundidad. Simplificar con criterio. Construir con propósito.';
identity.es.careerText = 'Desde el diseño de interfaces y el desarrollo frontend hasta liderar la entrega en sistemas de producto complejos.';
identity.es.labTitle = 'Más allá de la interfaz';
identity.es.playText = 'Pequeños experimentos sobre cómo las interfaces responden a las personas.';
identity.es.approachLabel = 'Cómo trabajo';
identity.es.approachMotto = 'Entender en profundidad. Simplificar con criterio. Construir con propósito.';
identity.es.simplifyText = 'Diseño interfaces y flujos que eliminan fricción innecesaria y se sienten naturales.';
identity.es.skillsText = 'Prácticas que uso entre ingeniería, diseño y pensamiento de producto.';

identity.fr.hero1 = 'Je comprends la complexité.';
identity.fr.hero2 = 'Je construis la simplicité.';
identity.fr.sculptureTitle = "La simplicité n'est pas un hasard";
identity.fr.sculptureCaption = 'Derrière chaque expérience simple se trouve une série de décisions complexes et réfléchies.';
identity.fr.heroText = "J'aime comprendre des problèmes complexes, concevoir des solutions et construire des expériences si intuitives que les utilisateurs n'ont jamais à affronter la complexité sous-jacente.";
identity.fr.aboutLabel = 'À propos';
identity.fr.aboutTitle = 'Je transforme des problèmes produit complexes en expériences claires.';
identity.fr.aboutText = "Je ne suis pas seulement une ingénieure frontend. Mon travail se situe à la croisée de l'ingénierie frontend, de la pensée produit et du design UI/UX. J'analyse des besoins produit complexes, je conçois des solutions et je les implémente moi-même — pour que les utilisateurs atteignent leur objectif sans jamais rencontrer la complexité du système.";
identity.fr.workTitle = 'Travaux sélectionnés';
identity.fr.workText = 'Des projets où des systèmes complexes deviennent des interfaces claires et utilisables.';
identity.fr.careerTitle = 'Expérience professionnelle';
identity.fr.careerText = "Du design d'interface et du développement frontend à la conduite de livraisons sur des systèmes produit complexes.";
identity.fr.contactTitle = 'Rendons la complexité simple à vivre.';
identity.fr.contactText = "Je m'intéresse aux produits où ingénierie, design et pensée produit travaillent ensemble — et où l'expérience finale paraît fluide.";
identity.fr.labTitle = "Au-delà de l'interface";
identity.fr.labText = "Explorez les systèmes et états qui façonnent l'interface.";
identity.fr.playText = 'Petites expériences sur la façon dont les interfaces réagissent aux personnes.';
identity.fr.approachTitle = 'De la complexité à la clarté';
identity.fr.understandText = "Je plonge dans les besoins produit, le comportement utilisateur et la complexité système jusqu'à ce que le vrai problème soit clair.";
identity.fr.simplifyText = 'Je conçois des interfaces et des parcours qui retirent les frictions inutiles et semblent naturels.';
identity.fr.buildText = "J'architecte et livre des systèmes frontend qui transforment ces décisions en produits durables et évolutifs.";
identity.fr.skillsText = "Des pratiques que j'utilise à travers l'ingénierie, le design et la pensée produit.";

identity.tr.hero1 = 'Karmaşıklığı anlarım.';
identity.tr.hero2 = 'Sadelik inşa ederim.';
identity.tr.sculptureTitle = 'Sadelik tesadüf değildir';
identity.tr.sculptureCaption = 'Her sade deneyimin arkasında düşünülmüş, özenle verilmiş kararlar vardır.';
identity.tr.heroText = 'Karmaşık sorunları anlamayı, çözüm tasarlamayı ve kullanıcıların arkadaki karmaşıklıkla hiç uğraşmak zorunda kalmadığı kadar sezgisel deneyimler üretmeyi seviyorum.';
identity.tr.workAction = 'Çalışmalarımı gör';
identity.tr.contactAction = 'Bağlantıda kalalım';
identity.tr.scroll = 'Hakkımda daha fazla';
identity.tr.aboutLabel = 'Hakkımda';
identity.tr.aboutTitle = 'Karmaşık ürün problemlerini net deneyimlere dönüştürürüm.';
identity.tr.aboutText = 'Yalnızca bir frontend mühendisi değilim. İşim frontend mühendisliği, ürün düşüncesi ve UI/UX tasarımının kesişiminde. Karmaşık ürün ihtiyaçlarını analiz eder, çözümler tasarlar ve bu çözümleri kendim uygularım — böylece kullanıcı, sistemin karmaşıklığıyla yüzleşmeden hedefine ulaşır.';
identity.tr.aboutAreas = 'Derinlemesine anla. Bilinçli sadeleştir. Amaçla inşa et.';
identity.tr.workTitle = 'Seçilmiş çalışmalar';
identity.tr.workText = 'Karmaşık sistemlerin net, kullanılabilir arayüzlere dönüştüğü projeler.';
identity.tr.careerText = 'Arayüz tasarımı ve frontend geliştirmeden, karmaşık ürün sistemlerinde teslimatı yönlendirmeye.';
identity.tr.contactTitle = 'Karmaşıklığı basit hissettirelim.';
identity.tr.contactText = 'Mühendislik, tasarım ve ürün düşüncesinin birlikte çalıştığı — ve nihai deneyimin zahmetsiz hissettirdiği ürünlerle ilgileniyorum.';
identity.tr.labTitle = 'Arayüzün ötesi';
identity.tr.labText = 'Arayüzü şekillendiren sistemleri ve durumları keşfedin.';
identity.tr.playTitle = 'Oyun alanı';
identity.tr.playText = 'Arayüzlerin insanlara nasıl yanıt verdiğine dair küçük deneyler.';
identity.tr.approach = 'Yaklaşım';
identity.tr.approachLabel = 'Nasıl çalışırım';
identity.tr.approachTitle = 'Karmaşıklıktan netliğe';
identity.tr.approachMotto = 'Derinlemesine anla. Bilinçli sadeleştir. Amaçla inşa et.';
identity.tr.simplifyTitle = 'Sadeleştirmek';
identity.tr.simplifyText = 'Gereksiz sürtünmeyi kaldıran ve doğal hissettiren arayüzler ile iş akışları tasarlarım.';
identity.tr.buildTitle = 'İnşa etmek';
identity.tr.buildText = 'Bu kararları dayanıklı ve ölçeklenebilir ürünlere dönüştüren frontend sistemleri mimarlayıp hayata geçiririm.';
identity.tr.skillsText = 'Mühendislik, tasarım ve ürün düşüncesi boyunca kullandığım pratikler.';
identity.tr.understandText = 'Ürün ihtiyaçlarını, kullanıcı davranışını ve sistem karmaşıklığını, asıl sorun netleşene kadar derinlemesine incelerim.';

for (const locale of Object.keys(identity)) {
  const file = path.join(dir, `${locale}.json`);
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  const patch = identity[locale];
  const {skillsText, ...rest} = patch;
  Object.assign(data, rest);
  if (data.portfolio && skillsText) data.portfolio.skillsText = skillsText;
  fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
}

console.log('updated', Object.keys(identity).join(','));
