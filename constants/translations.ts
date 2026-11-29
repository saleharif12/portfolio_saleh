export type Language = "en" | "ar";

export const TRANSLATIONS = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      work: "Work",
      contact: "Contact",
      resume: "Resume ↗",
      hireMe: "Let's Collaborate",
    },
    hero: {
      availableBadge: "Available for new projects",
      openForWork: "Open for Work",
      greeting: "Hi, I'm",
      name: "Saleh Arif",
      role: "Software Engineer & Full Stack Developer",
      crafting: "crafting",
      flipWords: ["Scalable", "Modern", "Reliable"],
      subheading: "web & mobile applications.",
      hireMe: "Let's Collaborate",
      viewWork: "View My Work",
      scroll: "Scroll",
      terminal: {
        title: "software-engineer",
        comment: "// Developer Profile",
        status: "Production Ready · Available for Hire",
        hireAction: "collaborate()",
      },
    },
    about: {
      eyebrow: "Overview",
      heading: "Engineering Scalable Products with",
      headingAccent: "Purpose.",
      whoIAm: "Who I Am",
      location: "Aden, Yemen (Remote)",
      bioP1:
        "I'm a versatile Software Engineer & Full Stack Developer with 2+ years of professional experience crafting high-performance web platforms, mobile applications, and managing cloud server infrastructure. I engineer robust solutions with Clean Architecture, creative problem-solving, and a deep dedication to refined UI/UX design.",
      bioP2:
        "Currently, I engineer software and cloud systems at Balfaqih Security Solutions, leading full-stack development, server operations, and deploying scalable architectures built for enterprise stability and seamless user journeys.",
      startProject: "Start a project",
      seePastWork: "See past work",
      downloadCv: "Download CV",
      toolkit: "My Toolkit",
      stats: [
        { value: "3+", label: "Years building products" },
        { value: "4+", label: "Shipped projects" },
        { value: "1k+", label: "End users served" },
        { value: "40%", label: "Avg. productivity lift" },
      ],
    },
    services: {
      eyebrow: "Expertise",
      badge: "4 Core Areas",
      heading: "What I bring to the",
      headingAccent: "table.",
      startProject: "Start this project",
      items: [
        {
          id: 1,
          title: "Modern Web Applications",
          description:
            "Production-grade Next.js, React & Laravel (Blade) web apps that are fast, accessible, SEO-friendly, and built to scale.",
          bullets: [
            "High-converting landing pages & marketing sites",
            "Dynamic SSR web applications (Next.js & Laravel Blade)",
            "Scalable SaaS platforms & SEO-optimized portals",
          ],
        },
        {
          id: 2,
          title: "Mobile App Development",
          description:
            "Cross-platform iOS & Android mobile apps with Flutter & Dart, Clean Architecture, and native-grade 60/120 FPS performance.",
          bullets: [
            "Unified iOS & Android apps from one codebase via Flutter",
            "Clean Architecture & Bloc/Riverpod state management",
            "Push notifications, offline-first sync & native device features",
          ],
        },
        {
          id: 3,
          title: "Admin Panels & CMS",
          description:
            "Powerful internal tools, custom admin portals, and CMS dashboards built with Laravel Blade or React/Next.js.",
          bullets: [
            "Bespoke admin dashboards tailored to business operations",
            "Interactive data tables, filters & export reporting (Excel/PDF)",
            "Enterprise auth, granular RBAC & activity audit logging",
          ],
        },
        {
          id: 4,
          title: "APIs, Backends & Servers",
          description:
            "Robust RESTful APIs & real-time WebSockets using PHP (Laravel) and Node.js with MySQL, and cloud/server management (AWS, Hostinger, Bluehost & VPS).",
          bullets: [
            "Robust RESTful APIs & real-time WebSockets architecture",
            "Relational database schema design & query optimization (MySQL)",
            "Production server deployment & cloud infrastructure (AWS, Hostinger, Bluehost & VPS)",
          ],
        },
      ],
      ctaTitle: "Have a project in mind?",
      ctaText:
        "Whether you're starting from scratch or looking to refactor an existing product, let's talk about how to make it fast, stable and scalable.",
      ctaButton: "Get in touch",
    },
    projects: {
      eyebrow: "Featured",
      badge: "Selected Work",
      heading: "Projects that",
      headingAccent: "moved the needle.",
      filterAll: "All Projects",
      filterWeb: "Web Platforms",
      filterMobile: "Mobile Apps",
      filterFullStack: "Full Stack & APIs",
      visitLive: "Visit Live Site",
      viewProject: "View project",
      technologies: "Technologies",
      keyHighlights: "Key Highlights",
      prevProject: "Previous project",
      nextProject: "Next project",
      pauseAutoplay: "Pause autoplay",
      startAutoplay: "Start autoplay",
      items: [
        {
          id: 1,
          title: "Inverex Global",
          category: "Solar Energy · Pakistan",
          description:
            "Marketing & product site for Inverex, a renewable and scalable solar energy provider for homes and businesses worldwide.",
          subDescription: [
            "Designed and shipped a fast, SEO-friendly marketing site with crisp motion polish.",
            "Built reusable section components for products, services and customer stories.",
            "Tuned image delivery, fonts and route transitions for premium feel on every device.",
            "Implemented responsive layouts and accessibility from the ground up.",
          ],
        },
        {
          id: 2,
          title: "Getweys",
          category: "Digital Product Agency",
          description:
            "AI-first product agency shipping web platforms, mobile apps and growth systems. 1,000+ projects since 2020 across Austin, Karachi and Auckland.",
          subDescription: [
            "Built the agency site around a service catalogue spanning web, mobile, design and marketing.",
            "Structured case-study and sector sections covering fintech, healthcare, energy and government work.",
            "Implemented a clear discovery-to-launch process narrative with scroll-driven motion.",
            "Tuned performance, SEO and accessibility for B2B discovery at scale.",
          ],
        },
        {
          id: 3,
          title: "PromptStore",
          category: "AI Marketplace",
          description:
            "Marketplace for buying and selling AI prompts tuned for ChatGPT, Claude, Midjourney, Flux and Cursor.",
          subDescription: [
            "Built a curated, category-driven prompt library with trending and community feeds.",
            "Implemented one-click checkout across Stripe, PayPal and crypto with instant delivery.",
            "Shipped a creator dashboard for listing, pricing and tracking prompt sales.",
            "Designed dense browse and preview surfaces that stay fast at catalogue scale.",
          ],
        },
        {
          id: 4,
          title: "ClipSave",
          category: "Media Tools",
          description:
            "Browser-based video downloader supporting nine platforms in SD, HD and FHD. No account, no caps, nothing stored.",
          subDescription: [
            "Built a single-input flow that resolves and returns downloads in seconds.",
            "Supported nine sources including YouTube, Instagram, TikTok and Vimeo across quality tiers.",
            "Shipped companion utilities: URL shortener, subtitle downloader and thumbnail extractor.",
            "Designed for zero-retention: no download history and no activity tracking.",
          ],
        },
      ],
    },
    experience: {
      eyebrow: "Career",
      badge: "Experience",
      heading: "Where I've built and",
      headingAccent: "shipped software.",
      activeBadge: "Active",
      items: [
        {
          title: "Software Engineer & Full Stack Developer",
          job: "Balfaqih Security Solutions · Aden",
          date: "2024 - Present",
          contents: [
            "Architecting and delivering scalable mobile apps and web platforms with Flutter, Next.js and Node.js.",
            "Managing cloud server infrastructure, database performance, and DevOps deployment pipelines.",
            "Applying Clean Architecture, SOLID principles, and innovative problem-solving across all systems.",
            "Crafting intuitive UI/UX experiences with micro-interactions, responsive design, and enterprise reliability.",
          ],
        },
        {
          title: "Junior Team Lead",
          job: "Digital Graphiks · Karachi",
          date: "Feb 2023 - Jun 2023",
          contents: [
            "Led a team of developers to deliver complex projects on time with React, Next.js and Node.js.",
            "Streamlined workflows and code review standards across teams.",
            "Debugged and resolved production issues quickly to keep products running smoothly.",
            "Mentored junior developers and grew the team's overall skillset.",
          ],
        },
        {
          title: "Front-End Developer",
          job: "Lucid Web Solution · Karachi",
          date: "Sep 2022 - Feb 2023",
          contents: [
            "Built responsive, accessible UIs that improved user satisfaction.",
            "Developed dynamic web apps using React, Next.js, JavaScript, HTML and CSS.",
            "Integrated REST APIs and dynamic data visualisation to enhance interactivity.",
          ],
        },
      ],
    },
    testimonials: {
      eyebrow: "Trusted By",
      heading: "What clients",
      headingAccent: "say about working with me.",
      items: [
        {
          name: "Daniel Cole",
          role: "CTO · Arootah",
          body: "He doesn't just close tickets; he improves the architecture as he goes. Our investment dashboards are faster and far easier to maintain since he joined.",
        },
        {
          name: "Sara Whitman",
          role: "Product Lead · Getweys",
          body: "One of the most reliable engineers I've worked with. Sharp judgement, great communication, and the UI quality is consistently a level above what we asked for.",
        },
        {
          name: "Omar Siddiqui",
          role: "Engineering Manager",
          body: "Strong engineering instincts and a natural mentor. He lifted the whole team's standards on code review and shipped features that actually moved our metrics.",
        },
        {
          name: "Priya Nair",
          role: "Tech Lead",
          body: "We migrated a legacy stack to Next.js + Node with Saleh leading the effort. Fewer bugs, faster pages, and a much happier engineering team.",
        },
        {
          name: "Aisha Raza",
          role: "Product Manager",
          body: "Communicative, dependable and thoughtful about edge cases before they become problems. Planning a release around him is genuinely low-stress.",
        },
        {
          name: "Liam Foster",
          role: "Founder",
          body: "Calm under pressure and very deliberate about scale. He shipped our launch ahead of schedule and I'd hire him again in a heartbeat.",
        },
      ],
    },
    contact: {
      eyebrow: "Get In Touch",
      heading: "Let's build something",
      headingAccent: "scalable together.",
      subheading:
        "Have a project in mind, an engineering role to fill, or need a scalable architecture review? Send a message and let's talk.",
      directDetails: "Direct Details",
      emailLabel: "Email",
      locationLabel: "Location",
      locationValue: "Aden, Yemen (Remote)",
      availabilityLabel: "Availability",
      availabilityValue: "Open for full-time contracts & remote teams",
      form: {
        name: "Your Name",
        namePlaceholder: "Alex Morgan",
        email: "Your Email",
        emailPlaceholder: "alex@company.com",
        budget: "Estimated Budget",
        budgetOptions: [
          { value: "< $1k", label: "< $1k" },
          { value: "$1k - $5k", label: "$1k - $5k" },
          { value: "$5k - $15k", label: "$5k - $15k" },
          { value: "$15k+", label: "$15k+" },
          { value: "hourly", label: "Hourly / Contract" },
        ],
        message: "Project Details",
        messagePlaceholder:
          "Tell me about what you're building, the timeline, and the tech stack you're using...",
        submit: "Send Message",
        submitting: "Sending...",
        success: "Message sent! I'll reply within 24 hours.",
        error: "Something went wrong, please try again.",
      },
    },
    footer: {
      bio: "Building scalable web & mobile products with care. Reach out at",
      allRightsReserved: "All rights reserved.",
      karachiTime: "Aden Local Time (UTC+3)",
      availableForContracts: "Available for worldwide contracts",
    },
    ui: {
      backToTop: "Back to top",
      emailCopied: "Email copied to clipboard! ✓",
      brandBadge: {
        title: "Saleh Arif",
        role: "Software Engineer & Full Stack Developer",
        status: "Available for worldwide contracts",
        hireMe: "Let's Collaborate",
        cv: "CV ↗",
      },
    },
  },
  ar: {
    nav: {
      home: "الرئيسية",
      about: "نبذة عني",
      services: "الخدمات",
      work: "أعمالي",
      contact: "تواصل معي",
      resume: "السيرة الذاتية ↗",
      hireMe: "لنتعاون معاً",
    },
    hero: {
      availableBadge: "متاح للمشاريع الجديدة",
      openForWork: "جاهز للعمل الحر والتعاقد",
      greeting: "مرحباً، أنا",
      name: "صالح عارف",
      role: "مهندس برمجيات ومطور Full Stack",
      crafting: "أبتكر وأبني",
      flipWords: ["حلولاً قابلة للتوسع", "تطبيقات عصرية", "أنظمة فائقة الأداء"],
      subheading: "مواقع وتطبيقات استثنائية.",
      hireMe: "لنتعاون معاً",
      viewWork: "شاهد أعمالي",
      scroll: "مرر للأسفل",
      terminal: {
        title: "مهندس_ومطور_متكامل",
        comment: "// بروفايل المطور البرمجي",
        status: "جاهز للإنتاج · متاح للتوظيف والتعاقد",
        hireAction: "لنتعاون_معاً()",
      },
    },
    about: {
      eyebrow: "نبذة تعريفية",
      heading: "هندسة برمجيات وتطبيقات متكاملة بـ",
      headingAccent: "أعلى معايير الإتقان.",
      whoIAm: "من أنا",
      location: "عدن، اليمن",
      bioP1:
        "أنا مهندس برمجيات ومطور Full Stack مواقع وتطبيقات، أمتلك خبرة عملية تمتد لـ سنتين في بناء وتطوير تطبيقات الموبايل والمواقع الإلكترونية المتكاملة، وإدارة السيرفرات والبنى التحتية. أركز في عملي على المعمارية النظيفة (Clean Architecture)، حل المشكلات البرمجية المعقدة، وابتكار أفكار وحلول إبداعية مع شغف كبير بتصميم وتجربة وواجهة المستخدم (UI/UX) وسرعة الأداء العالية.",
      bioP2:
        "حالياً، أعمل كمهندس برمجيات ومطور مع شركة بلفقيه للحلول الأمنية (Balfaqih Security Solutions)، حيث أقوم بتطوير وهندسة الأنظمة والتطبيقات، وإدارة السيرفرات السحابية، وبناء معماريات برمجية متينة تضمن استقرار وتوسع المنتجات الرقمية بأعلى معايير الإتقان.",
      startProject: "ابدأ مشروعك معي",
      seePastWork: "شاهد مشاريعي السابقة",
      downloadCv: "تحميل السيرة الذاتية",
      toolkit: "حقيبتي التقنية وأدواتي",
      stats: [
        { value: "+3", label: "سنوات خبرة في بناء المنتجات" },
        { value: "+4", label: "مشاريع ناجحة تم إطلاقها" },
        { value: "+1k", label: "مستخدم يستفيد من تطبيقاتي" },
        { value: "40%", label: "متوسط رفع إنتاجية وكفاءة الفرق" },
      ],
    },
    services: {
      eyebrow: "مجالات التخصص",
      badge: "4 ركائز هندسية",
      heading: "ما أقدمه لـ",
      headingAccent: "نجاح مشروعك.",
      startProject: "ابدأ هذا المشروع",
      items: [
        {
          id: 1,
          title: "تطبيقات ومواقع الويب الحديثة",
          description:
            "بناء مواقع وتطبيقات ويب تفاعلية فائقة السرعة ومتجاوبة باستخدام Next.js و React.js أو أنظمة Laravel و Blade المتكاملة، مع التوافق التام مع محركات البحث (SEO) وتجربة مستخدم سلسة وقابلة للتوسع.",
          bullets: [
            "صفحات هبوط ومواقع تسويقية عالية التحويل",
            "تطبيقات ويب ديناميكية وتصيير خادم (Next.js SSR & Laravel Blade)",
            "منصات برمجية SaaS ولوحات متقدمة متوافقة مع الـ SEO",
          ],
        },
        {
          id: 2,
          title: "تطبيقات الهواتف الذكية",
          description:
            "تطوير تطبيقات موبايل متعددة المنصات فائقة السلاسة عبر Flutter و Dart، بمعمارية نظيفة (Clean Architecture) وأداء حقيقي يضاهي التطبيقات الأصلية بالكامل (60/120 FPS).",
          bullets: [
            "تطبيق موحد لنظامي iOS و Android بقاعدة كود واحدة عبر Flutter",
            "معمارية برمجية نظيفة (Clean Architecture & Bloc/Riverpod)",
            "تكامل الميزات المتقدمة (الإشعارات الفورية، Offline-First، والخرائط)",
          ],
        },
        {
          id: 3,
          title: "لوحات التحكم وإدارة الأنظمة (Admin Panels)",
          description:
            "تطوير لوحات تحكم متطورة وبوابات إدارة مخصصة باستخدام Laravel Blade أو React/Next.js، بمكونات قابلة لإعادة الاستخدام وإدارة دقيقة للأدوار والصلاحيات (RBAC).",
          bullets: [
            "لوحات تحكم وإدارة مخصصة لاحتياجات فريق العمل والشركات",
            "جداول بيانات تفاعلية مع فلاتر ذكية وتصدير التقارير (Excel/PDF)",
            "إدارة شاملة للأدوار والصلاحيات وتتبع سجلات العمليات (Audit Logs)",
          ],
        },
        {
          id: 4,
          title: "واجهات البرمجة، الخوادم وإدارة السيرفرات",
          description:
            "هندسة وبناء واجهات برمجية RESTful و WebSockets قوية بـ PHP (Laravel) و Node.js، مع قواعد بيانات MySQL، وإدارة وتهيئة السيرفرات السحابية والاستضافات (AWS, Hostinger, Bluehost & VPS).",
          bullets: [
            "تصميم وتوثيق واجهات برمجية معيارية (REST APIs & WebSockets)",
            "هيكلة وتحسين أداء قواعد البيانات العلائقية (MySQL)",
            "إدارة وتهيئة خوادم الإنتاج والبيئات السحابية (AWS, Hostinger, Bluehost & Cloud Deployments)",
          ],
        },
      ],
      ctaTitle: "هل لديك فكرة مشروع ترغب بتنفيذها؟",
      ctaText:
        "سواء كنت تبدأ من الصفر أو ترغب في إعادة بناء وتطوير منتج قائم، فلنتحدث عن كيفية جعله فائق السرعة، ومستقراً، وقابلاً للتوسع المستقبلي.",
      ctaButton: "تواصل معي الآن",
    },
    projects: {
      eyebrow: "أعمال مختارة",
      badge: "مشاريع مميزة",
      heading: "مشاريع أحدثت",
      headingAccent: "فارقاً حقيقياً في السوق.",
      filterAll: "جميع المشاريع",
      filterWeb: "مواقع ومنصات الويب",
      filterMobile: "تطبيقات الموبايل",
      filterFullStack: "أنظمة برمجية متكاملة",
      visitLive: "زيارة الموقع الحي",
      viewProject: "استعراض المشروع",
      technologies: "التقنيات المستخدمة",
      keyHighlights: "أبرز مميزات العمل",
      prevProject: "المشروع السابق",
      nextProject: "المشروع التالي",
      pauseAutoplay: "إيقاف التشغيل التلقائي",
      startAutoplay: "تشغيل التنقل التلقائي",
      items: [
        {
          id: 1,
          title: "Inverex Global",
          category: "الطاقة المتجددة والشمسية",
          description:
            "منصة تسويق رقمية متكاملة لشركة Inverex الرائدة في مجال الطاقة الشمسية المستدامة للمنازل والشركات عالمياً.",
          subDescription: [
            "تصميم وإطلاق موقع تسويقي فائق السرعة مع توافق كامل مع الـ SEO وحركات تفاعلية ناعمة.",
            "بناء مكونات برمجية قابلة لإعادة الاستخدام لعرض المنتجات والخدمات وقصص نجاح العملاء.",
            "تحسين جودة ونقل الصور والخطوط لتقديم تجربة فائقة الفخامة على كافة الأجهزة.",
            "تطبيق تصاميم متجاوبة ومعايير إمكانية الوصول العالمية من الصفر.",
          ],
        },
        {
          id: 2,
          title: "Getweys",
          category: "وكالة منتجات رقمية وتقنية",
          description:
            "وكالة برمجية متطورة تدعم الذكاء الاصطناعي أطلقت منصات ويب وتطبيقات موبايل لأكثر من 1000 مشروع منذ 2020 عبر أوستن، كراتشي، وأوكلاند.",
          subDescription: [
            "تطوير موقع الوكالة بكتالوج خدمات واسع يشمل الويب، وتطبيقات الموبايل، والتصميم.",
            "هيكلة دراسات الحالة لقطاعات الفنتك، والرعاية الصحية، والطاقة، والقطاعات الحكومية.",
            "تنفيذ مسار استكشاف وإطلاق تفاعلي يروي رحلة بناء المنتج مع التمرير السلس.",
            "ضبط مؤشرات الأداء والـ SEO لجذب الشركات الكبرى وحركة الزوار المستهدفة.",
          ],
        },
        {
          id: 3,
          title: "PromptStore",
          category: "سوق لأوامر الذكاء الاصطناعي",
          description:
            "سوق إلكتروني متخصص في شراء وبيع أوامر وبرومبتات الذكاء الاصطناعي لـ ChatGPT و Claude و Midjourney و Cursor.",
          subDescription: [
            "بناء مكتبة أوامر مصنفة بدقة مع تحديثات للأوامر الرائجة وتفاعلات المجتمع التقني.",
            "دمج بوابات الدفع الإلكتروني بنقرة واحدة عبر Stripe و PayPal والعملات الرقمية.",
            "إطلاق لوحة تحكم لصناع المحتوى لتسعير الأوامر وتتبع المبيعات والأرباح مباشرة.",
            "واجهات تصفح سريعة وخفيفة تتحمل مئات الآلاف من الزيارات والكتالوجات الضخمة.",
          ],
        },
        {
          id: 4,
          title: "ClipSave",
          category: "أدوات ميديا وتحميل",
          description:
            "أداة ويب فورية لتحميل مقاطع الفيديو من 9 منصات مختلفة بجودات SD و HD و FHD دون الحاجة لتسجيل حساب وبحماية تامة للخصوصية.",
          subDescription: [
            "بناء تجربة إدخال واحدة تعالج الرابط وتعيد روابط التحميل في أجزاء من الثانية.",
            "دعم 9 منصات عالمية تشمل YouTube و Instagram و TikTok و Vimeo بجودات متعددة.",
            "إضافة أدوات مساعدة: اختصار الروابط، تحميل الترجمات، واستخراج صور الغلاف.",
            "مصمم بنظام الأمان الصارم: عدم الاحتفاظ بأي سجلات أو تتبع لبيانات الزوار إطلاقاً.",
          ],
        },
      ],
    },
    experience: {
      eyebrow: "المسار المهني",
      badge: "الخبرات العملية",
      heading: "محطات بنيت وأطلقت فيها",
      headingAccent: "برمجيات ناجحة.",
      activeBadge: "العمل الحالي",
      items: [
        {
          title: "مهندس برمجيات ومطور Full Stack",
          job: "بلفقيه للحلول الأمنية · عدن",
          date: "2024 - حتى الآن",
          contents: [
            "تطوير وبناء تطبيقات الموبايل والويب المتكاملة وإدارة السيرفرات والبنى التحتية السحابية.",
            "تطبيق مبادئ المعمارية النظيفة (Clean Architecture) وأنماط MVVM و SOLID لضمان سهولة الصيانة والتوسع.",
            "بناء واجهات برمجية آمنة REST APIs وهندسة قواعد البيانات مع التركيز على تجربة وواجهة المستخدم (UI/UX).",
            "حل المشكلات التقنية المعقدة وابتكار حلول برمجية متقدمة في بيئات الإنتاج الفعلية.",
          ],
        },
        {
          title: "قائد فريق تقني واعد",
          job: "Digital Graphiks · كراتشي",
          date: "فبراير 2023 - يونيو 2023",
          contents: [
            "قيادة فريق تطوير برمجيات لتسليم مشاريع ويب متطورة بالموعد باستخدام Next.js و Node.js.",
            "تحسين مسارات العمل وتوحيد معايير مراجعة الكود البرمجي عبر فرق التطوير.",
            "استكشاف المشكلات البرمجية في بيئة الإنتاج وحلها بسرعة فائقة لضمان استقرار الأنظمة.",
            "توجيه وتطوير مهارات المبرمجين المبتدئين في الفريق ورفع كفاءاتهم التقنية.",
          ],
        },
        {
          title: "مطور واجهات أمامية",
          job: "Lucid Web Solution · كراتشي",
          date: "سبتمبر 2022 - فبراير 2023",
          contents: [
            "بناء واجهات مستخدم سريعة، متجاوبة ومتاحة للجميع أسهمت في رفع رضا المستخدمين.",
            "تطوير تطبيقات ويب ديناميكية بتوظيف React و JavaScript و Next.js مع CSS حديث.",
            "ربط واجهات الـ REST APIs وتضمين الرسوم البيانية التفاعلية لعرض البيانات المعقدة.",
          ],
        },
      ],
    },
    testimonials: {
      eyebrow: "موثوق من القادة",
      heading: "ماذا يقول شركاء النجاح",
      headingAccent: "عن العمل والتعاون معي.",
      items: [
        {
          name: "Daniel Cole",
          role: "المدير التقني (CTO) · Arootah",
          body: "إنه لا يكتفي بإنجاز المهام المطلوبة فحسب، بل يُحسّن الهيكلية والمعمارية البرمجية أثناء عمله. أصبحت لوحات الاستثمار لدينا أسرع بكثير وأسهل في الصيانة منذ انضمامه إلينا.",
        },
        {
          name: "Sara Whitman",
          role: "مديرة المنتج · Getweys",
          body: "من أكثر مهندسي البرمجيات موثوقية والتزاماً ممن عملت معهم. يمتلك حساً هندسياً حاداً، وتواصلاً ممتازاً، وجودة الواجهات التي يُنتجها دائماً تفوق ما نتوقعه بمراحل.",
        },
        {
          name: "Omar Siddiqui",
          role: "مدير هندسي (Engineering Manager)",
          body: "يمتلك بديهة هندسية قوية وشغفاً طبيعياً بالتدريب والتوجيه. رفع معايير مراجعة الكود للفريق بأكمله، وأطلق ميزات أحدثت فارقاً إيجابياً ملموساً في مؤشرات أداء الشركة.",
        },
        {
          name: "Priya Nair",
          role: "قائدة تقنية (Tech Lead)",
          body: "قمنا بنقل وترقية نظام قديم بالكامل إلى Next.js و Node بقيادة صالح. النتيجة كانت أخطاء أقل بكثير، وسرعة فائقة للصفحات، وفريق هندسي أكثر راحة وإنتاجية.",
        },
        {
          name: "Aisha Raza",
          role: "مديرة منتجات (Product Manager)",
          body: "متعاون للغاية، يُعتمد عليه في الأوقات الحرجة، ويفكر بذكاء في الحالات الاستثنائية قبل أن تتحول إلى مشكلات. التخطيط لإطلاق أي إصدار بوجوده تجربة مريحة وبلا ضغوط.",
        },
        {
          name: "Liam Foster",
          role: "مؤسس شركات ناشئة (Founder)",
          body: "هادئ تحت الضغط ويفكر بحكمة واعية في التوسع المستقبلي. أطلق منصتنا بنجاح قبل الموعد النهائي المحدد، وسأوظفه مرة أخرى دون أي تردد.",
        },
      ],
    },
    contact: {
      eyebrow: "ابدأ التواصل",
      heading: "فلنبنِ معاً منتجاً",
      headingAccent: "استثنائياً وقابلاً للتوسع.",
      subheading:
        "هل لديك فكرة مشروع ترغب بتنفيذها، أو فرصة هندسية في فريقك، أو ترغب في مراجعة معمارية مشروعك القائم؟ أرسل رسالتك ولنبدأ الحديث فوراً.",
      directDetails: "قنوات التواصل المباشر",
      emailLabel: "البريد الإلكتروني",
      locationLabel: "الموقع الجغرافي",
      locationValue: "عدن، اليمن",
      availabilityLabel: "حالة التوفر",
      availabilityValue: "متاح لعقود العمل والمشاريع",
      form: {
        name: "اسمك الكريم",
        namePlaceholder: "محمد الأحمد",
        email: "بريدك الإلكتروني",
        emailPlaceholder: "mohammed@example.com",
        budget: "الميزانية المتوقعة",
        budgetOptions: [
          { value: "< $1k", label: "أقل من 1,000$" },
          { value: "$1k - $5k", label: "1,000$ - 5,000$" },
          { value: "$5k - $15k", label: "5,000$ - 15,000$" },
          { value: "$15k+", label: "+15,000$ (مشاريع كبرى)" },
          { value: "hourly", label: "سعر بالساعة / عقد مفتوح" },
        ],
        message: "تفاصيل المشروع أو العرض",
        messagePlaceholder:
          "أخبرني عن فكرة مشروعك، الجدول الزمني المتوقع، والتقنيات التي تود استخدامها...",
        submit: "إرسال الرسالة",
        submitting: "جارٍ الإرسال...",
        success: "تم استلام رسالتك بنجاح! سأرد عليك خلال 24 ساعة.",
        error: "حدث خطأ أثناء الإرسال، يُرجى المحاولة مرة أخرى.",
      },
    },
    footer: {
      bio: "أبني منتجات ويب وموبايل استثنائية وقابلة للتوسع بأعلى معايير الإتقان. تواصل معي عبر",
      allRightsReserved: "جميع الحقوق محفوظة.",
      karachiTime: "التوقيت المحلي لعدن (UTC+3)",
      availableForContracts: "متاح للتعاقد وبدء المشاريع",
    },
    ui: {
      backToTop: "العودة للأعلى",
      emailCopied: "تم نسخ البريد الإلكتروني بنجاح! ✓",
      brandBadge: {
        title: "صالح عارف",
        role: "مهندس برمجيات ومطور Full Stack (مواقع وتطبيقات)",
        status: "متاح للمشاريع والعقود",
        hireMe: "لنتعاون معاً",
        cv: "السيرة الذاتية ↗",
      },
    },
  },
} as const;
