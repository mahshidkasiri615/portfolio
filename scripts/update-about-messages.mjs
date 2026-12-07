import {readFile, writeFile} from 'node:fs/promises';

const locales = ['en','fa','ar','de','es','fr','ja','ru','tr','zh'];
const remove = [
  'aboutTitle','aboutAreas',
  'approach','approachLabel','approachTitle','approachMotto',
  'understandTitle','understandText','simplifyTitle','simplifyText','buildTitle','buildText',
  'aboutP4','aboutP5','aboutP6','aboutP7',
];

const content = {
  fa: {
    aboutLabel: 'کمی درباره‌ی من',
    aboutTitle1: 'همیشه برام مهم بوده',
    aboutTitle2: 'که چرا، نه فقط چطور.',
    aboutText: 'من مهندس فرانت‌اند هستم و چیزی که کارم رو برام جذاب می‌کنه، فرصت فکر کردن به محصول از جنبه‌های مختلفه.',
    aboutP1: 'من مهندس فرانت‌اند هستم و چیزی که کارم رو برام جذاب می‌کنه، فرصت فکر کردن به محصول از جنبه‌های مختلفه. دوست دارم منطق پشت یک سیستم رو بفهمم، نیازهای آدم‌هایی که ازش استفاده می‌کنن رو بشناسم و در شکل‌گیری تجربه‌ای که براشون ساخته می‌شه نقش داشته باشم. <em>نگاه تحلیلی و کنجکاوی برای فهمیدن ارتباط بین چیزها</em> بخش مهمی از شخصیت و شیوه کار منه.',
    aboutP2: 'از درک مسائل پیچیده و پیدا کردن راه‌های ساده برای حل اون‌ها لذت می‌برم. برام جذابه که چطور می‌شه مجموعه‌ای از نیازها، اطلاعات و محدودیت‌های مختلف رو به تجربه‌ای روان، زیبا و قابل‌فهم تبدیل کرد. به جزئیات طراحی، هماهنگی اجزا و کیفیت پیاده‌سازی اهمیت می‌دم و یکی از رضایت‌بخش‌ترین بخش‌های کارم اینه که نتیجه یک فرآیند پیچیده، برای کاربر کاملاً ساده و طبیعی به نظر برسه.',
    aboutP3: 'چیزی که در مسیر حرفه‌ایم خیلی دوست دارم، <em>ترکیب تفکر محصول، خلاقیت در طراحی و مهندسی نرم‌افزاره</em>. این ترکیب بهم اجازه می‌ده از شکل‌گیری یک ایده تا تبدیل شدنش به یک محصول واقعی، در فرآیند ساختن نقش داشته باشم. از یاد گرفتن، شنیدن دیدگاه‌های متفاوت و کشف راه‌های تازه لذت می‌برم و برام ارزشمنده که در کنار آدم‌های دیگه، چیزهایی بسازم که با فکر و توجه شکل گرفتن و استفاده از اون‌ها برای دیگران لذت‌بخش باشه.',
  },
  en: {
    aboutLabel: 'A little about me',
    aboutTitle1: "I've always cared about why,",
    aboutTitle2: 'not just how.',
    aboutText: "I'm a frontend engineer, and what makes my work exciting is the chance to think about a product from many angles.",
    aboutP1: "I'm a frontend engineer, and what makes my work exciting is the chance to think about a product from many angles. I like understanding the logic behind a system, getting to know the needs of the people who use it, and taking part in shaping the experience built for them. <em>An analytical eye and curiosity about how things connect</em> are a big part of who I am and how I work.",
    aboutP2: 'I enjoy understanding complex problems and finding simple ways to solve them. I find it compelling how a mix of needs, information, and constraints can become an experience that feels fluid, beautiful, and clear. I care about design details, how parts fit together, and the quality of the implementation—and one of the most satisfying parts of my work is when the result of a complex process feels completely simple and natural to the user.',
    aboutP3: 'What I love most in my career is the <em>blend of product thinking, design creativity, and software engineering</em>. That mix lets me take part in building from the birth of an idea to its becoming a real product. I enjoy learning, hearing different viewpoints, and discovering new paths, and I value making things with others that are shaped with care and thought—and that feel good for people to use.',
  },
  ar: {
    aboutLabel: 'قليلٌ عني',
    aboutTitle1: 'لطالما اهتممتُ بالسبب،',
    aboutTitle2: 'لا بالطريقة فقط.',
    aboutText: 'أنا مهندسة واجهات أمامية، وما يجعل عملي ممتعًا لي هو فرصة التفكير في المنتج من جوانب متعددة.',
    aboutP1: 'أنا مهندسة واجهات أمامية، وما يجعل عملي ممتعًا لي هو فرصة التفكير في المنتج من جوانب متعددة. أحب أن أفهم المنطق خلف النظام، وأتعرّف على احتياجات من يستخدمونه، وأن أشارك في تشكيل التجربة التي تُبنى لهم. <em>النظرة التحليلية والفضول لفهم الروابط بين الأشياء</em> جزء مهم من شخصيتي وأسلوب عملي.',
    aboutP2: 'أستمتع بفهم المسائل المعقّدة وإيجاد طرق بسيطة لحلّها. يجذبني كيف يمكن تحويل مجموعة من الاحتياجات والمعلومات والقيود إلى تجربة سلسة وجميلة ومفهومة. أهتم بتفاصيل التصميم، وتناغم الأجزاء، وجودة التنفيذ، ومن أكثر ما يرضيني في العمل أن تبدو نتيجة عملية معقّدة بسيطة وطبيعية تمامًا للمستخدم.',
    aboutP3: 'ما أحبّه كثيرًا في مساري المهني هو <em>الجمع بين التفكير في المنتج والإبداع في التصميم وهندسة البرمجيات</em>. هذا المزيج يتيح لي المشاركة في البناء من تشكّل الفكرة حتى تحوّلها إلى منتج حقيقي. أستمتع بالتعلّم وسماع وجهات نظر مختلفة واكتشاف طرق جديدة، ويهمّني أن أصنع مع الآخرين أشياءً تشكّلت بفكر واهتمام، وأن يكون استخدامها ممتعًا للآخرين.',
  },
  de: {
    aboutLabel: 'Ein wenig über mich',
    aboutTitle1: 'Mir ging es immer um das Warum,',
    aboutTitle2: 'nicht nur um das Wie.',
    aboutText: 'Ich bin Frontend-Ingenieurin, und was meine Arbeit spannend macht, ist die Chance, über ein Produkt aus vielen Blickwinkeln nachzudenken.',
    aboutP1: 'Ich bin Frontend-Ingenieurin, und was meine Arbeit spannend macht, ist die Chance, über ein Produkt aus vielen Blickwinkeln nachzudenken. Ich mag es, die Logik hinter einem System zu verstehen, die Bedürfnisse der Menschen kennenzulernen, die es nutzen, und an der Erfahrung mitzuwirken, die für sie entsteht. <em>Ein analytischer Blick und Neugier darauf, wie Dinge zusammenhängen</em>, sind ein wichtiger Teil meiner Persönlichkeit und Arbeitsweise.',
    aboutP2: 'Ich genieße es, komplexe Probleme zu verstehen und einfache Wege zu ihrer Lösung zu finden. Mich fasziniert, wie sich Bedürfnisse, Informationen und Einschränkungen in eine Erfahrung verwandeln lassen, die flüssig, schön und verständlich wirkt. Mir sind Designdetails, das Zusammenspiel der Teile und die Qualität der Umsetzung wichtig – und einer der befriedigendsten Momente ist, wenn das Ergebnis eines komplexen Prozesses für Nutzerinnen und Nutzer völlig einfach und natürlich wirkt.',
    aboutP3: 'Was ich an meinem Weg besonders mag, ist die <em>Verbindung aus Produktdenken, gestalterischer Kreativität und Software Engineering</em>. Diese Mischung lässt mich vom Entstehen einer Idee bis zu einem echten Produkt am Bau mitwirken. Ich mag Lernen, unterschiedliche Perspektiven und neue Wege zu entdecken, und mir ist wichtig, mit anderen Dinge zu schaffen, die mit Sorgfalt und Aufmerksamkeit entstehen – und deren Nutzung anderen Freude macht.',
  },
  es: {
    aboutLabel: 'Un poco sobre mí',
    aboutTitle1: 'Siempre me importó el porqué,',
    aboutTitle2: 'no solo el cómo.',
    aboutText: 'Soy ingeniera frontend, y lo que hace atractivo mi trabajo es la oportunidad de pensar el producto desde muchos ángulos.',
    aboutP1: 'Soy ingeniera frontend, y lo que hace atractivo mi trabajo es la oportunidad de pensar el producto desde muchos ángulos. Me gusta entender la lógica detrás de un sistema, conocer las necesidades de quienes lo usan y participar en la experiencia que se construye para ellos. <em>Una mirada analítica y la curiosidad por entender cómo se conectan las cosas</em> son una parte importante de mi carácter y de cómo trabajo.',
    aboutP2: 'Disfruto comprender problemas complejos y encontrar caminos simples para resolverlos. Me fascina cómo un conjunto de necesidades, información y límites puede convertirse en una experiencia fluida, bella y comprensible. Cuido los detalles de diseño, la armonía entre las partes y la calidad de la implementación, y una de las partes más satisfactorias es cuando el resultado de un proceso complejo se siente simple y natural para quien lo usa.',
    aboutP3: 'Lo que más me gusta de mi camino profesional es la <em>combinación de pensamiento de producto, creatividad en el diseño e ingeniería de software</em>. Esa mezcla me permite participar desde que nace una idea hasta que se convierte en un producto real. Disfruto aprender, escuchar otras miradas y descubrir caminos nuevos, y valoro construir con otras personas cosas hechas con cuidado y atención, cuyo uso resulte agradable para los demás.',
  },
  fr: {
    aboutLabel: 'Un peu à propos de moi',
    aboutTitle1: "J'ai toujours tenu au pourquoi,",
    aboutTitle2: 'pas seulement au comment.',
    aboutText: "Je suis ingénieure frontend, et ce qui rend mon travail stimulant, c'est de pouvoir penser le produit sous plusieurs angles.",
    aboutP1: "Je suis ingénieure frontend, et ce qui rend mon travail stimulant, c'est de pouvoir penser le produit sous plusieurs angles. J'aime comprendre la logique d'un système, connaître les besoins de celles et ceux qui l'utilisent, et participer à l'expérience qui se construit pour eux. <em>Un regard analytique et la curiosité de comprendre les liens entre les choses</em> font partie importante de ma personnalité et de ma façon de travailler.",
    aboutP2: "J'aime comprendre des problèmes complexes et trouver des voies simples pour les résoudre. Ce qui m'attire, c'est de transformer besoins, informations et contraintes en une expérience fluide, belle et claire. Je soigne les détails de design, la cohérence des parties et la qualité de l'implémentation — et l'un des moments les plus satisfaisants, c'est quand le résultat d'un processus complexe paraît tout à fait simple et naturel pour l'utilisateur.",
    aboutP3: "Ce que j'aime beaucoup dans mon parcours, c'est le <em>mélange de pensée produit, de créativité design et d'ingénierie logicielle</em>. Ce mélange me permet d'être présente de la naissance d'une idée jusqu'à un produit réel. J'aime apprendre, entendre d'autres points de vue et découvrir de nouvelles voies, et j'attache de la valeur à construire avec d'autres des choses faites avec soin et attention, dont l'usage soit agréable pour les autres.",
  },
  ja: {
    aboutLabel: '私について少し',
    aboutTitle1: 'いつも大切にしてきたのは、',
    aboutTitle2: 'どうやるかだけでなく、なぜか。',
    aboutText: '私はフロントエンドエンジニアで、仕事を魅力的にしているのは、プロダクトをさまざまな側面から考えられることです。',
    aboutP1: '私はフロントエンドエンジニアで、仕事を魅力的にしているのは、プロダクトをさまざまな側面から考えられることです。システムの背後にある論理を理解し、使う人のニーズを知り、その人たちのために作られる体験の形成に関わるのが好きです。<em>分析的な視点と、物事のつながりを理解しようとする好奇心</em>は、私の性格と働き方の大切な部分です。',
    aboutP2: '複雑な課題を理解し、それを解くためのシンプルな道を見つけることが好きです。ニーズ・情報・制約の集まりが、なめらかで美しくわかりやすい体験になる過程に惹かれます。デザインの細部、部分同士の調和、実装の質を大切にしており、複雑なプロセスの結果が使う人にとってまったく自然でシンプルに感じられるときが、仕事のなかでいちばん満たされます。',
    aboutP3: 'キャリアのなかで特に好きなのは、<em>プロダクト思考・デザインの創造性・ソフトウェアエンジニアリングの組み合わせ</em>です。その組み合わせのおかげで、アイデアの芽生えから本物のプロダクトになるまで、つくる過程に関われます。学び、異なる視点を聞き、新しい道を見つけることが好きで、考えと注意をもって形づくられ、使う人にとって心地よいものを、他の人と一緒につくることを大切にしています。',
  },
  ru: {
    aboutLabel: 'Немного обо мне',
    aboutTitle1: 'Мне всегда было важно почему,',
    aboutTitle2: 'а не только как.',
    aboutText: 'Я frontend-инженер, и то, что делает работу для меня живой, — возможность думать о продукте с разных сторон.',
    aboutP1: 'Я frontend-инженер, и то, что делает работу для меня живой, — возможность думать о продукте с разных сторон. Мне нравится понимать логику системы, узнавать потребности людей, которые ею пользуются, и участвовать в формировании опыта, который для них создаётся. <em>Аналитический взгляд и любопытство к связям между вещами</em> — важная часть моего характера и способа работать.',
    aboutP2: 'Мне нравится разбираться в сложных задачах и находить простые пути их решения. Меня увлекает, как набор потребностей, информации и ограничений превращается в опыт, который ощущается плавным, красивым и понятным. Я внимательна к деталям дизайна, согласованности частей и качеству реализации — и одно из самых приятных ощущений в работе, когда результат сложного процесса кажется пользователю совершенно простым и естественным.',
    aboutP3: 'То, что я особенно люблю в своём пути, — это <em>сочетание продуктового мышления, креативности в дизайне и программной инженерии</em>. Такая смесь позволяет участвовать в создании от рождения идеи до настоящего продукта. Мне нравится учиться, слышать разные точки зрения и открывать новые пути, и для меня ценно вместе с другими делать вещи, которые складываются с вниманием и мыслью — и которыми приятно пользоваться.',
  },
  tr: {
    aboutLabel: 'Hakkımda biraz',
    aboutTitle1: 'Hep neden önemli oldu,',
    aboutTitle2: 'sadece nasıl değil.',
    aboutText: 'Frontend mühendisiyim ve işimi çekici kılan şey, ürüne farklı açılardan bakabilme fırsatı.',
    aboutP1: 'Frontend mühendisiyim ve işimi çekici kılan şey, ürüne farklı açılardan bakabilme fırsatı. Bir sistemin arkasındaki mantığı anlamayı, onu kullanan insanların ihtiyaçlarını tanımayı ve onlar için kurulan deneyimin şekillenmesine katkı vermeyi seviyorum. <em>Analitik bakış ve şeyler arasındaki bağları anlama merakı</em>, kişiliğimin ve çalışma biçimimin önemli bir parçası.',
    aboutP2: 'Karmaşık sorunları anlamaktan ve onları çözmek için basit yollar bulmaktan keyif alırım. İhtiyaçlar, bilgiler ve kısıtların akıcı, güzel ve anlaşılır bir deneyime dönüşmesi bana çok çekici geliyor. Tasarım detaylarına, parçaların uyumuna ve uygulama kalitesine önem veririm; işimin en tatmin edici yanlarından biri, karmaşık bir sürecin sonucunun kullanıcı için tamamen basit ve doğal görünmesidir.',
    aboutP3: 'Kariyerimde en sevdiğim şey, <em>ürün düşüncesi, tasarım yaratıcılığı ve yazılım mühendisliğinin birleşimi</em>. Bu birleşim, bir fikrin doğuşundan gerçek bir ürüne dönüşmesine kadar yapım sürecinde yer almama izin veriyor. Öğrenmekten, farklı bakışları dinlemekten ve yeni yollar keşfetmekten keyif alıyorum; başkalarıyla birlikte, düşünülerek ve özenle şekillenen, kullanımı keyifli şeyler yapmak benim için değerli.',
  },
  zh: {
    aboutLabel: '关于我一点',
    aboutTitle1: '我一直在意为什么，',
    aboutTitle2: '而不只是怎么做。',
    aboutText: '我是前端工程师，让工作对我有吸引力的，是能从多个角度思考产品。',
    aboutP1: '我是前端工程师，让工作对我有吸引力的，是能从多个角度思考产品。我喜欢理解系统背后的逻辑，认识使用者的需求，并参与塑造为他们构建的体验。<em>分析的眼光，以及弄清事物之间关联的好奇心</em>，是我性格与工作方式的重要部分。',
    aboutP2: '我享受理解复杂问题，并找到简单的解决路径。让我着迷的是，怎样把需求、信息与约束，变成流畅、美观又好懂的体验。我在意设计细节、各部分的协调与实现质量；工作里最令人满足的一点，是复杂过程的结果，对用户来说却显得完全简单自然。',
    aboutP3: '职业生涯里我很喜欢的，是<em>产品思维、设计创造力与软件工程的结合</em>。这样的组合让我能从想法成形，一路参与到成为真实产品。我享受学习、聆听不同观点、发现新的路径；也珍视与他人一起，做出带着思考与用心的事物，让别人用起来也愉快。',
  },
};

for (const locale of locales) {
  const path = `messages/${locale}.json`;
  const data = JSON.parse(await readFile(path, 'utf8'));
  for (const key of remove) delete data[key];
  Object.assign(data, content[locale]);
  await writeFile(path, JSON.stringify(data, null, 2) + '\n');
  console.log('updated', locale);
}
