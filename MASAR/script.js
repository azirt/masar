/* MASAR landing page interactions */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  const i18n = {
    en: {
      "a11y.skip": "Skip to content",
      "common.tagline": "From Idea to Impact",
      "meta.title": "MASAR | Youth-Led Tech Initiative in Maoussa, Mascara",
      "meta.description": "MASAR (مَسار) is a youth-led community tech initiative in Maoussa, Mascara, Algeria — hands-on AI and digital training, awareness campaigns and projects that turn local ideas into lasting impact.",
      "nav.about": "About Masar",
      "nav.focus": "Our Focus Areas",
      "nav.categories": "Categories",
      "nav.expansion": "Future Expansion",
      "nav.programs": "Programs",
      "nav.faq": "FAQ",
      "nav.contact": "Contact Us",
      "nav.join": "Join Us",
      "nav.lang": "العربية",

      "hero.eyebrow": "Youth-led from Maoussa, Mascara — Algeria",
      "hero.line1": "Creating Tech Initiatives...",
      "hero.line2": "Transforming Ideas into Impact.",
      "hero.desc": "A youth-driven tech hub launching high-quality initiatives — hands-on training in AI and technology, digital awareness campaigns, and sustainable projects for every segment of society. Born in Maoussa, Mascara.",
      "hero.ctaPrimary": "Propose an Idea or Initiative",
      "hero.ctaSecondary": "Discover Our Programs",
      "hero.meta1": "Youth-led",
      "hero.meta2": "Community-first",
      "hero.meta3": "Tech-driven",
      "hero.journeyLabel": "The MASAR journey",
      "hero.step1": "01 — IDEA",
      "hero.card1Title": "A spark from the community",
      "hero.card1Text": "We listen, spot a real need, and shape the first outline of an idea.",
      "hero.step2": "02 — TRAINING",
      "hero.card2Title": "Skills turn it into a plan",
      "hero.card2Text": "Courses, workshops and mentors give the idea the tools to grow.",
      "hero.step3": "03 — IMPACT",
      "hero.card3Title": "A project that stays",
      "hero.card3Text": "We build, measure and scale a solution that keeps serving people.",
      "hero.journeyFooter": "From Idea to Impact — every time.",

      "about.eyebrow": "ABOUT MASAR",
      "about.title": "A space where local ideas meet modern tools.",
      "about.text": "MASAR is a modern youth and community initiative with a tech mindset. We connect energetic people, practical skills and real community needs — then stay with an idea until it becomes a project with visible impact.",
      "pillars.eyebrow": "OUR FOCUS AREAS",
      "pillars.title": "Three pillars, one clear path.",
      "pillars.desc": "Technical excellence at the core, community responsibility at the foundation.",
      "pillars.coreTag": "Core priority",

      "pillar1.title": "Technical Training, AI & Computer Science",
      "pillar1.desc": "Hands-on courses and workshops in artificial intelligence, programming, computing and everyday digital tools — designed for real learners, not just slides.",
      "pillar2.title": "Digital Awareness & Education",
      "pillar2.desc": "We demystify technology and promote safe, responsible use — from online safety and privacy to everyday AI literacy for families and seniors.",
      "pillar3.title": "Project & Initiative Development",
      "pillar3.desc": "Idea labs, small working teams and digital solutions that address local needs and grow into sustainable, scalable community projects.",

      "baseline.kicker": "THE FOUNDATION",
      "baseline.title": "Volunteering, culture & recreation are part of the journey.",
      "baseline.desc": "Solidarity actions, cultural competitions, open days and educational trips keep MASAR human, grounded and close to the people it serves.",
      "baseline.badge": "Baseline pillar",

      "audiences.eyebrow": "CROSS-GENERATIONAL IMPACT",
      "audiences.title": "Technology for every age.",
      "audiences.desc": "One initiative, four ways to touch a life — each program shaped around the people it serves.",
      "audience1.title": "Children & Adolescents",
      "audience1.desc": "Playful coding, logical thinking and safe technology habits that make curiosity feel limitless.",
      "audience1.tag": "Start early",
      "audience2.title": "Youth & Students",
      "audience2.desc": "Advanced AI training, project teams and a real space to build, test and launch ideas together.",
      "audience2.tag": "Build & launch",
      "audience3.title": "Families & Parents",
      "audience3.desc": "Clear awareness sessions on digital developments, online protection and supporting children confidently.",
      "audience3.tag": "Stay safe",
      "audience4.title": "The Elderly",
      "audience4.desc": "Patient digital literacy and simplified smartphone guidance — delivered with care that protects dignity.",
      "audience4.tag": "Accessible to all",

      "ecosystem.eyebrow": "FUTURE EXPANSION ECOSYSTEM",
      "ecosystem.title": "One brand. Many ways to grow.",
      "ecosystem.desc": "MASAR is designed as a scalable master brand — ready to expand from Maoussa to the province and beyond.",
      "eco1.title": "Masar Impact",
      "eco1.ar": "مَسار للأثر",
      "eco1.desc": "The core association: initiatives, digital awareness and structured volunteering with measurable community outcomes.",
      "eco1.tag": "Today",
      "eco2.title": "Masar Club",
      "eco2.ar": "نادي مَسار",
      "eco2.desc": "Youth and student chapters in schools and universities, spreading tech and AI culture from within.",
      "eco2.tag": "Next",
      "eco3.title": "Masar Academy",
      "eco3.ar": "أكاديمية مَسار",
      "eco3.desc": "A training arm with structured programs and professional workshops in technology and digital skills.",
      "eco3.tag": "Next",
      "eco4.title": "Masar Labs",
      "eco4.ar": "مَسار لاب",
      "eco4.desc": "An innovation lab building prototypes, digital solutions and AI projects for real community challenges.",
      "eco4.tag": "Later",

      "events.eyebrow": "UPCOMING PROGRAMS",
      "events.title": "What's next at MASAR.",
      "events.desc": "Workshops, awareness sessions and meetups — open to the community. Registration opens before each date.",
      "events.note": "Dates may change. Follow MASAR's official channels for the latest schedule.",
      "events.register": "Register",
      "events.type1": "Workshop",
      "events.type2": "Awareness",
      "events.type3": "Meetup",
      "events.m1": "DEC",
      "events.m2": "DEC",
      "events.m3": "JAN",
      "events.e1.title": "AI for Beginners — Session 1",
      "events.e1.desc": "A practical first step into artificial intelligence: key concepts, useful tools and a small hands-on exercise.",
      "events.e1.place": "Maoussa Youth House",
      "events.e1.time": "14:00 – 16:30",
      "events.e2.title": "Digital Safety for Families",
      "events.e2.desc": "Passwords, scams, privacy and protecting children online — a clear session for parents and caregivers.",
      "events.e2.place": "Maoussa Community Hall",
      "events.e2.time": "10:00 – 11:30",
      "events.e3.title": "Idea Café: Local Challenges",
      "events.e3.desc": "Share a local problem, meet other young builders and shape the first version of a project team.",
      "events.e3.place": "Mascara — partner space",
      "events.e3.time": "15:00 – 17:00",

      "faq.eyebrow": "FAQ",
      "faq.title": "Questions, answered.",
      "faq.desc": "Everything you need to know before joining a course, proposing an idea, or partnering with MASAR.",
      "faq.cta": "Still curious? Talk to us",
      "faq.q1": "Who can join MASAR?",
      "faq.a1": "MASAR is open to youth, students, professionals and volunteers who want to learn or contribute. Many activities are also designed for children, families and seniors — each program states its target age group.",
      "faq.q2": "Do I need previous tech experience?",
      "faq.a2": "No. Introductory tracks start from zero and focus on practice. Advanced programs have clear prerequisites that are announced before registration.",
      "faq.q3": "Are the courses free?",
      "faq.a3": "It depends on the program. Community and introductory sessions are often free, while longer tracks may include a modest contribution to cover materials and venue costs. Fees are always stated clearly before registration.",
      "faq.q4": "How do I propose an idea or initiative?",
      "faq.a4": "Use the contact form and choose “Propose an initiative”. Describe the need, the people it serves and the impact you imagine. Ideas are reviewed through MASAR’s six-step workflow, and we will contact you to discuss the next step.",
      "faq.q5": "Where do activities take place?",
      "faq.a5": "Most activities are held in Maoussa, Mascara Province, in partnership with local spaces. Some workshops and awareness sessions can also be delivered online when the format allows it.",
      "faq.q6": "How can an institution partner with MASAR?",
      "faq.a6": "Choose “Request a partnership” in the contact form and tell us about your organization and the collaboration you have in mind — hosting a workshop, providing a space, sponsoring a program, or co-building a project.",
      "faq.q7": "How is my personal data handled?",
      "faq.a7": "We only use the details you send to reply to your request and organize our programs. We never sell or share them for marketing. Read our Privacy Policy for the full details and your rights.",

      "contact.eyebrow": "CONTACT US",
      "contact.title": "Where will your idea begin?",
      "contact.desc": "Pick the path that fits you. Tell us a little about yourself, and we'll take it from there.",
      "contact.point1": "A real person reads every message.",
      "contact.point2": "Ideas are reviewed through our six-step workflow.",
      "contact.point3": "Privacy and consent come first — always.",
      "contact.location": "Maoussa, Mascara Province, Algeria",

      "form.title": "Choose your path",
      "form.subtitle": "One form, four ways to get involved.",
      "form.pathLabel": "I want to...",
      "form.opt1": "Register for a course",
      "form.opt2": "Propose an initiative",
      "form.opt3": "Join the team",
      "form.opt4": "Request a partnership",
      "form.errorPath": "Please choose a path first.",
      "form.name": "Full name",
      "form.namePh": "Your name",
      "form.email": "Email address",
      "form.emailPh": "you@example.com",
      "form.phone": "Phone",
      "form.optional": "(optional)",
      "form.phonePh": "+213 ...",
      "form.message": "Tell us more",
      "form.messagePh": "Your idea, skills, or what you'd like to build together...",
      "form.course": "Course",
      "form.coursePh": "Choose a course",
      "course.ai": "AI for Beginners",
      "course.coding": "Programming & logical thinking",
      "course.digital": "Digital skills & safety",
      "course.other": "Not sure yet",
      "form.age": "Age group",
      "age.under12": "Under 12",
      "age.teen": "12 – 17",
      "age.youth": "18 – 25",
      "age.adult": "26 – 59",
      "age.senior": "60+",
      "form.ideaTitle": "Idea title",
      "form.ideaTitlePh": "A short name for your idea",
      "form.audience": "Target audience",
      "audience.kids": "Children",
      "audience.youth": "Youth & students",
      "audience.families": "Families",
      "audience.seniors": "Seniors",
      "audience.all": "Everyone",
      "form.skills": "Skills or areas you'd like to help with",
      "form.skillsPh": "Design, media, teaching, logistics...",
      "form.availability": "Availability",
      "avail.weekends": "Weekends",
      "avail.weekdays": "Weekdays",
      "avail.flexible": "Flexible",
      "form.org": "Organization name",
      "form.orgPh": "Your organization",
      "form.partnerType": "Partnership type",
      "partner.space": "Venue or equipment",
      "partner.funding": "Sponsorship or funding",
      "partner.program": "Co-designed program",
      "partner.other": "Other",
      "form.submit": "Send my request",
      "form.sending": "Sending...",
      "form.note": "By sending, you agree that MASAR may contact you about your request. We never sell your details.",
      "form.privacy": "Privacy Policy",
      "form.success": "Thank you — your request was sent. Our team will be in touch soon.",
      "form.error": "Something went wrong. Please try again, or reach us on WhatsApp.",
      "form.errorSetup": "Online sending isn't connected yet. Please reach us on WhatsApp.",

      "footer.desc": "A youth-led community tech initiative turning local ideas into training, awareness and lasting projects.",
      "footer.location": "Maoussa, Mascara Province, Algeria",
      "footer.explore": "Explore",
      "footer.getInvolved": "Get involved",
      "footer.follow": "Follow MASAR",
      "footer.socialNote": "Official channels — follow us for updates.",
      "footer.rights": "All rights reserved.",

      "whatsapp.label": "Chat on WhatsApp",
      "whatsapp.aria": "Chat on WhatsApp — MASAR"
    },

    ar: {
      "a11y.skip": "تخطَّ إلى المحتوى",
      "common.tagline": "من الفكرة إلى الأثر",
      "meta.title": "مَسار | مبادرة تقنية شبابية في ماوسة، مسكرة",
      "meta.description": "مَسار مبادرة مجتمعية تقنية يقودها الشباب في ماوسة بولاية مسكرة، الجزائر — تدريب عملي في الذكاء الاصطناعي والتقنية، وحملات توعية رقمية، ومشاريع تحوّل الأفكار المحلية إلى أثر مستدام.",
      "nav.about": "عن مَسار",
      "nav.focus": "مجالات تركيزنا",
      "nav.categories": "الفئات",
      "nav.expansion": "التوسع المستقبلي",
      "nav.programs": "البرامج",
      "nav.faq": "الأسئلة الشائعة",
      "nav.contact": "تواصل معنا",
      "nav.join": "انضم إلينا",
      "nav.lang": "English",

      "hero.eyebrow": "مبادرة شبابية من ماوسة، مسكرة — الجزائر",
      "hero.line1": "نصنع مبادرات تقنية...",
      "hero.line2": "ونحوّل الأفكار إلى أثر.",
      "hero.desc": "مركز شبابي تقني يُطلق مبادرات عالية الجودة: دورات عملية في الذكاء الاصطناعي والتقنية، وحملات توعية رقمية، ومشاريع مستدامة تخدم مختلف فئات المجتمع. من ماوسة في مسكرة.",
      "hero.ctaPrimary": "اقترح فكرة أو مبادرة",
      "hero.ctaSecondary": "اكتشف برامجنا",
      "hero.meta1": "قيادة شبابية",
      "hero.meta2": "المجتمع أولاً",
      "hero.meta3": "روح تقنية",
      "hero.journeyLabel": "مسار مَسار",
      "hero.step1": "٠١ — الفكرة",
      "hero.card1Title": "شرارة من المجتمع",
      "hero.card1Text": "نستمع إلى حاجة حقيقية ونصوغ الخطوط الأولى للفكرة.",
      "hero.step2": "٠٢ — التدريب",
      "hero.card2Title": "المهارات تحوّلها إلى خطة",
      "hero.card2Text": "دورات وورش ومرشدون يمنحون الفكرة أدوات النمو.",
      "hero.step3": "٠٣ — الأثر",
      "hero.card3Title": "مشروع يبقى",
      "hero.card3Text": "نبني ونقيس ونوسّع حلاً يواصل خدمة الناس.",
      "hero.journeyFooter": "من الفكرة إلى الأثر — في كل مرة.",

      "about.eyebrow": "عن مَسار",
      "about.title": "مساحة تلتقي فيها الأفكار المحلية بالأدوات الحديثة.",
      "about.text": "مَسار مبادرة مجتمعية شبابية بروح تقنية. نربط طاقة الشباب والمهارات العملية بحاجات المجتمع الحقيقية، ثم نبقى مع الفكرة حتى تصبح مشروعاً بأثر مرئي.",
      "pillars.eyebrow": "مجالات تركيزنا",
      "pillars.title": "ثلاث ركائز، ومسار واحد واضح.",
      "pillars.desc": "تميّز تقني في الصميم، ومسؤولية مجتمعية في الأساس.",
      "pillars.coreTag": "أولوية أساسية",

      "pillar1.title": "التدريب التقني والذكاء الاصطناعي وعلوم الحاسوب",
      "pillar1.desc": "دورات وورش عملية في الذكاء الاصطناعي والبرمجة والحوسبة والأدوات الرقمية اليومية — مصممة للمتعلمين الحقيقيين لا للعروض فقط.",
      "pillar2.title": "التوعية الرقمية والتثقيف",
      "pillar2.desc": "نُبسّط التقنية ونعزّز الاستخدام الآمن والمسؤول — من الأمان الإلكتروني والخصوصية إلى الثقافة اليومية بالذكاء الاصطناعي للأسر وكبار السن.",
      "pillar3.title": "تطوير المشاريع والمبادرات",
      "pillar3.desc": "مختبرات أفكار وفرق عمل صغيرة وحلول رقمية تعالج حاجات محلية وتنمو إلى مشاريع مجتمعية مستدامة وقابلة للتوسّع.",

      "baseline.kicker": "الأساس",
      "baseline.title": "التطوع والثقافة والترفيه جزء من المسار.",
      "baseline.desc": "مبادرات تضامنية ومسابقات ثقافية وأيام مفتوحة ورحلات تعليمية تُبقي مَسار إنسانياً وقريباً من الناس الذين يخدمهم.",
      "baseline.badge": "ركيزة أساسية",

      "audiences.eyebrow": "أثر عبر الأجيال",
      "audiences.title": "تقنية لكل الأعمار.",
      "audiences.desc": "مبادرة واحدة، وأربع طرق للمساس بحياة الناس — وكل برنامج مصمّم لمن يخدمه.",
      "audience1.title": "الأطفال والمراهقون",
      "audience1.desc": "برمجة مرحة وتفكير منطقي وعادات استخدام آمن تجعل الفضول بلا حدود.",
      "audience1.tag": "ابدأ مبكراً",
      "audience2.title": "الشباب والطلاب",
      "audience2.desc": "تدريب متقدم في الذكاء الاصطناعي وفرق مشاريع ومساحة حقيقية للبناء والاختبار والإطلاق معاً.",
      "audience2.tag": "ابنِ وأطلق",
      "audience3.title": "الأسر والأهالي",
      "audience3.desc": "جلسات توعية واضحة حول التحولات الرقمية وحماية الأطفال ودعمهم بثقة.",
      "audience3.tag": "ابقَ آمناً",
      "audience4.title": "كبار السن",
      "audience4.desc": "محو أمية رقمية صبور وإرشاد مبسط للهاتف الذكي — برعاية تحفظ الكرامة.",
      "audience4.tag": "متاح للجميع",

      "ecosystem.eyebrow": "منظومة التوسع المستقبلي",
      "ecosystem.title": "علامة واحدة، وطرق كثيرة للنمو.",
      "ecosystem.desc": "مَسار مصمّم كعلامة أم قابلة للتوسّع — جاهز للانطلاق من ماوسة إلى الولاية وما بعدها.",
      "eco1.title": "Masar Impact",
      "eco1.ar": "مَسار للأثر",
      "eco1.desc": "الكيان الأساسي: مبادرات وتوعية رقمية وتطوع منظّم بنتائج مجتمعية قابلة للقياس.",
      "eco1.tag": "اليوم",
      "eco2.title": "Masar Club",
      "eco2.ar": "نادي مَسار",
      "eco2.desc": "فروع شبابية وطلابية في المدارس والجامعات تنشر ثقافة التقنية والذكاء الاصطناعي من الداخل.",
      "eco2.tag": "التالي",
      "eco3.title": "Masar Academy",
      "eco3.ar": "أكاديمية مَسار",
      "eco3.desc": "جناح تدريبي ببرامج منظّمة وورش مهنية في التقنية والمهارات الرقمية.",
      "eco3.tag": "التالي",
      "eco4.title": "Masar Labs",
      "eco4.ar": "مَسار لاب",
      "eco4.desc": "مختبر ابتكار يبني نماذج أولية وحلولاً رقمية ومشاريع ذكاء اصطناعي لتحديات مجتمعية واقعية.",
      "eco4.tag": "لاحقاً",

      "events.eyebrow": "البرامج القادمة",
      "events.title": "ما القادم في مَسار.",
      "events.desc": "ورش وجلسات توعية ولقاءات — مفتوحة للمجتمع. يفتح التسجيل قبل كل موعد.",
      "events.note": "قد تتغيّر المواعيد. تابع القنوات الرسمية لمَسار لمعرفة أحدث جدول.",
      "events.register": "سجّل",
      "events.type1": "ورشة",
      "events.type2": "توعية",
      "events.type3": "لقاء",
      "events.m1": "ديسمبر",
      "events.m2": "ديسمبر",
      "events.m3": "جانفي",
      "events.e1.title": "الذكاء الاصطناعي للمبتدئين — الجلسة الأولى",
      "events.e1.desc": "خطوة عملية أولى في الذكاء الاصطناعي: المفاهيم الأساسية، أدوات مفيدة، وتمرين تطبيقي قصير.",
      "events.e1.place": "دار الشباب — ماوسة",
      "events.e1.time": "14:00 – 16:30",
      "events.e2.title": "الأمان الرقمي للأسر",
      "events.e2.desc": "كلمات المرور، الاحتيال، الخصوصية، وحماية الأطفال على الإنترنت — جلسة واضحة للأهالي ومقدمي الرعاية.",
      "events.e2.place": "قاعة المجتمع — ماوسة",
      "events.e2.time": "10:00 – 11:30",
      "events.e3.title": "مقهى الأفكار: تحديات محلية",
      "events.e3.desc": "شارك مشكلة محلية، تعرّف على شباب بنّائين، وساهم في تشكيل أول فريق مشروع.",
      "events.e3.place": "مسكرة — فضاء شريك",
      "events.e3.time": "15:00 – 17:00",

      "faq.eyebrow": "الأسئلة الشائعة",
      "faq.title": "إجابات عن أسئلتكم.",
      "faq.desc": "كل ما تحتاج معرفته قبل التسجيل في دورة، أو اقتراح فكرة، أو التعاون مع مَسار.",
      "faq.cta": "لديك سؤال آخر؟ تواصل معنا",
      "faq.q1": "من يمكنه الانضمام إلى مَسار؟",
      "faq.a1": "مَسار مفتوح للشباب والطلبة والمهنيين والمتطوعين الذين يرغبون في التعلّم أو المساهمة. كثير من الأنشطة مصمّمة أيضاً للأطفال والعائلات وكبار السن — ويوضّح كل برنامج الفئة العمرية المستهدفة.",
      "faq.q2": "هل أحتاج إلى خبرة تقنية مسبقة؟",
      "faq.a2": "لا. المسارات التمهيدية تبدأ من الصفر وتركّز على التطبيق العملي. أما البرامج المتقدمة فلها متطلبات واضحة تُعلن قبل التسجيل.",
      "faq.q3": "هل الدورات مجانية؟",
      "faq.a3": "يعتمد ذلك على البرنامج. الجلسات المجتمعية والتمهيدية غالباً مجانية، بينما قد تتضمّن المسارات الأطول مساهمة رمزية لتغطية المواد وتكاليف القاعة. تُعلن الرسوم دائماً بوضوح قبل التسجيل.",
      "faq.q4": "كيف أقترح فكرة أو مبادرة؟",
      "faq.a4": "استخدم نموذج التواصل واختر «اقتراح مبادرة». صف الحاجة، والفئة التي تخدمها، والأثر الذي تتخيله. تُراجع الأفكار وفق منهجية مَسار ذات الخطوات الست، وسنتواصل معك لمناقشة الخطوة التالية.",
      "faq.q5": "أين تُنظَّم الأنشطة؟",
      "faq.a5": "تُنظَّم معظم الأنشطة في ماوسة بولاية مسكرة، بالتعاون مع فضاءات محلية. بعض الورش وجلسات التوعية يمكن تقديمها عن بُعد عندما يسمح شكل النشاط بذلك.",
      "faq.q6": "كيف يمكن لمؤسسة أن تتعاون مع مَسار؟",
      "faq.a6": "اختر «طلب شراكة» في نموذج التواصل وأخبرنا عن مؤسستك والتعاون الذي تفكر فيه — استضافة ورشة، توفير فضاء، رعاية برنامج، أو بناء مشروع مشترك.",
      "faq.q7": "كيف تُعالَج بياناتي الشخصية؟",
      "faq.a7": "نستخدم البيانات التي ترسلها فقط للرد على طلبك وتنظيم برامجنا. لا نبيعها ولا نشاركها لأغراض تسويقية. راجع سياسة الخصوصية لمعرفة التفاصيل الكاملة وحقوقك.",

      "contact.eyebrow": "تواصل معنا",
      "contact.title": "من أين تبدأ فكرتك؟",
      "contact.desc": "اختر المسار الذي يناسبك، أخبرنا قليلاً عنك، وسنكمل الطريق معاً.",
      "contact.point1": "كل رسالة يقرأها شخص حقيقي.",
      "contact.point2": "تُراجع الأفكار وفق منهجيتنا ذات الخطوات الست.",
      "contact.point3": "الخصوصية والموافقة أولاً — دائماً.",
      "contact.location": "ماوسة، ولاية مسكرة، الجزائر",

      "form.title": "اختر مسارك",
      "form.subtitle": "نموذج واحد، وأربع طرق للمشاركة.",
      "form.pathLabel": "أريد أن...",
      "form.opt1": "التسجيل في دورة",
      "form.opt2": "اقتراح مبادرة",
      "form.opt3": "الانضمام إلى الفريق",
      "form.opt4": "طلب شراكة",
      "form.errorPath": "يرجى اختيار مسار أولاً.",
      "form.name": "الاسم الكامل",
      "form.namePh": "اسمك",
      "form.email": "البريد الإلكتروني",
      "form.emailPh": "you@example.com",
      "form.phone": "الهاتف",
      "form.optional": "(اختياري)",
      "form.phonePh": "+213 ...",
      "form.message": "أخبرنا المزيد",
      "form.messagePh": "فكرتك، أو مهاراتك، أو ما ترغب في بنائه معاً...",
      "form.course": "الدورة",
      "form.coursePh": "اختر دورة",
      "course.ai": "الذكاء الاصطناعي للمبتدئين",
      "course.coding": "البرمجة والتفكير المنطقي",
      "course.digital": "المهارات والأمان الرقمي",
      "course.other": "لست متأكداً بعد",
      "form.age": "الفئة العمرية",
      "age.under12": "أقل من 12",
      "age.teen": "12 – 17",
      "age.youth": "18 – 25",
      "age.adult": "26 – 59",
      "age.senior": "60+",
      "form.ideaTitle": "عنوان الفكرة",
      "form.ideaTitlePh": "اسم قصير لفكرتك",
      "form.audience": "الفئة المستهدفة",
      "audience.kids": "الأطفال",
      "audience.youth": "الشباب والطلاب",
      "audience.families": "الأسر",
      "audience.seniors": "كبار السن",
      "audience.all": "الجميع",
      "form.skills": "المهارات أو المجالات التي تودّ المساعدة فيها",
      "form.skillsPh": "التصميم، الإعلام، التدريس، التنظيم...",
      "form.availability": "التفرغ",
      "avail.weekends": "عطلة نهاية الأسبوع",
      "avail.weekdays": "أيام الأسبوع",
      "avail.flexible": "مرن",
      "form.org": "اسم المؤسسة",
      "form.orgPh": "مؤسستك",
      "form.partnerType": "نوع الشراكة",
      "partner.space": "فضاء أو تجهيزات",
      "partner.funding": "رعاية أو تمويل",
      "partner.program": "برنامج مشترك",
      "partner.other": "أخرى",
      "form.submit": "إرسال طلبي",
      "form.sending": "جارٍ الإرسال...",
      "form.note": "بإرسالك، توافق على أن يتواصل مَسار معك بشأن طلبك. لا نبيع بياناتك.",
      "form.privacy": "سياسة الخصوصية",
      "form.success": "شكراً — تم إرسال طلبك. سيتواصل معك فريقنا قريباً.",
      "form.error": "حدث خطأ. يرجى المحاولة مرة أخرى أو التواصل معنا عبر واتساب.",
      "form.errorSetup": "الإرسال المباشر غير مفعّل بعد. يرجى التواصل معنا عبر واتساب.",

      "footer.desc": "مبادرة مجتمعية تقنية يقودها الشباب، تحوّل الأفكار المحلية إلى تدريب وتوعية ومشاريع مستدامة.",
      "footer.location": "ماوسة، ولاية مسكرة، الجزائر",
      "footer.explore": "استكشف",
      "footer.getInvolved": "شارك معنا",
      "footer.follow": "تابع مَسار",
      "footer.socialNote": "القنوات الرسمية — تابعنا للجديد.",
      "footer.rights": "جميع الحقوق محفوظة.",

      "whatsapp.label": "تواصل عبر واتساب",
      "whatsapp.aria": "تواصل عبر واتساب — مَسار"
    }
  };

  const root = document.documentElement;
  const langToggle = document.getElementById("langToggle");
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const header = document.querySelector(".site-header");
  const contactForm = document.getElementById("contactForm");
  const formSuccess = document.getElementById("formSuccess");
  const formError = document.getElementById("formError");
  const submitLabel = document.getElementById("submitLabel");
  const pathError = document.getElementById("pathError");

  function safeGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }

  function safeSet(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* storage unavailable */ }
  }

  function applyContactChannels(lang) {
    const config = window.MASAR_CONFIG || {};
    const social = config.social || {};

    document.querySelectorAll("[data-social]").forEach(function (link) {
      const url = social[link.dataset.social];
      if (url) {
        link.href = url;
        link.hidden = false;
      } else {
        link.hidden = true;
      }
    });

    const whatsapp = document.getElementById("whatsappFloat");
    if (!whatsapp) return;

    const dict = i18n[lang === "ar" ? "ar" : "en"];
    const number = String(config.whatsappNumber || "").replace(/\D/g, "");
    const message = (config.whatsappMessage && config.whatsappMessage[lang === "ar" ? "ar" : "en"]) || "";

    whatsapp.setAttribute("aria-label", dict["whatsapp.aria"]);

    if (number.length >= 8) {
      whatsapp.href = "https://wa.me/" + number + (message ? "?text=" + encodeURIComponent(message) : "");
      whatsapp.hidden = false;
    } else {
      whatsapp.hidden = true;
    }
  }

  function setLanguage(lang) {
    const dict = i18n[lang] || i18n.en;
    const isArabic = lang === "ar";

    root.lang = lang;
    root.dir = isArabic ? "rtl" : "ltr";
    document.title = dict["meta.title"];

    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", dict["meta.description"]);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", dict["meta.title"]);
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.setAttribute("content", dict["meta.description"]);
    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute("content", isArabic ? "ar_DZ" : "en_US");
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) twitterTitle.setAttribute("content", dict["meta.title"]);
    const twitterDescription = document.querySelector('meta[name="twitter:description"]');
    if (twitterDescription) twitterDescription.setAttribute("content", dict["meta.description"]);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const value = dict[el.dataset.i18n];
      if (typeof value === "string") el.textContent = value;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const value = dict[el.dataset.i18nPlaceholder];
      if (typeof value === "string") el.setAttribute("placeholder", value);
    });

    if (langToggle) {
      langToggle.setAttribute("aria-label", isArabic ? "English — التبديل إلى الإنجليزية" : "العربية — Switch to Arabic");
    }
    updateMenuLabel();
    applyContactChannels(lang);

    safeSet("masar-lang", lang);
  }

  function updateMenuLabel() {
    if (!menuToggle) return;
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    const arabic = root.lang === "ar";
    menuToggle.setAttribute("aria-label", arabic
      ? (expanded ? "إغلاق القائمة" : "فتح القائمة")
      : (expanded ? "Close menu" : "Open menu"));
  }

  if (langToggle) {
    langToggle.addEventListener("click", function () {
      setLanguage(root.lang === "ar" ? "en" : "ar");
      closeMenu();
    });
  }

  function closeMenu() {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", "false");
    mobileMenu.hidden = true;
    updateMenuLabel();
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", function () {
      const willOpen = menuToggle.getAttribute("aria-expanded") !== "true";
      menuToggle.setAttribute("aria-expanded", String(willOpen));
      mobileMenu.hidden = !willOpen;
      updateMenuLabel();
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });
  }

  /* Header state + active navigation */
  const sectionIds = ["about", "focus", "audiences", "ecosystem", "events", "faq", "contact"];
  const navLinks = Array.from(document.querySelectorAll(".nav-links a, .mobile-menu nav a"));

  function updateOnScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 24);

    let current = "";
    sectionIds.forEach(function (id) {
      const section = document.getElementById(id);
      if (section && section.getBoundingClientRect().top <= 150) current = id;
    });

    navLinks.forEach(function (link) {
      if (link.classList.contains("btn")) return;
      link.classList.toggle("active", link.getAttribute("href") === "#" + current);
    });
  }

  window.addEventListener("scroll", updateOnScroll, { passive: true });
  window.addEventListener("resize", function () {
    if (window.innerWidth > 920) closeMenu();
    updateOnScroll();
  });

  /* Hero/event CTA preselects the matching form path */
  document.querySelectorAll("[data-select-path]").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      const input = contactForm && contactForm.querySelector('input[name="path"][value="' + trigger.dataset.selectPath + '"]');
      if (input) {
        input.checked = true;
        updatePathFields();
      }
    });
  });

  /* Contact form */
  function currentDict() {
    return i18n[root.lang === "ar" ? "ar" : "en"];
  }

  function updatePathFields() {
    if (!contactForm) return;
    const selected = contactForm.querySelector('input[name="path"]:checked');
    const activePath = selected ? selected.value : "";

    contactForm.querySelectorAll("[data-path-fields]").forEach(function (group) {
      const show = group.dataset.pathFields === activePath;
      group.hidden = !show;
      group.querySelectorAll("input, select, textarea").forEach(function (field) {
        field.disabled = !show;
      });
    });
  }

  function showFormError(key) {
    if (!formError) return;
    const text = formError.querySelector("[data-i18n]");
    if (text) {
      text.dataset.i18n = key;
      text.textContent = currentDict()[key];
    }
    formError.hidden = false;
    formError.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function setSubmitting(isSubmitting) {
    const button = contactForm && contactForm.querySelector('button[type="submit"]');
    if (button) button.disabled = isSubmitting;
    if (submitLabel) {
      submitLabel.textContent = currentDict()[isSubmitting ? "form.sending" : "form.submit"];
    }
  }

  if (contactForm) {
    updatePathFields();

    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const dict = currentDict();

      if (formError) formError.hidden = true;
      if (formSuccess) formSuccess.hidden = true;

      if (!contactForm.checkValidity()) {
        if (!contactForm.querySelector('input[name="path"]:checked') && pathError) {
          pathError.textContent = dict["form.errorPath"];
          pathError.hidden = false;
        }
        contactForm.reportValidity();
        return;
      }

      if (pathError) pathError.hidden = true;

      const config = window.MASAR_CONFIG || {};
      const endpoint = String(config.formEndpoint || "").trim();

      if (!endpoint || endpoint.indexOf("your-form-id") !== -1) {
        showFormError("form.errorSetup");
        return;
      }

      const selectedPath = contactForm.querySelector('input[name="path"]:checked');
      const data = new FormData(contactForm);
      const emailField = contactForm.querySelector('input[name="email"]');
      if (emailField && emailField.value) data.append("_replyto", emailField.value);
      data.append("_subject", "MASAR website — " + (selectedPath ? selectedPath.value : "request"));
      data.append("_language", root.lang);
      data.append("_page", window.location.href);

      setSubmitting(true);

      fetch(endpoint, {
        method: "POST",
        body: data,
        headers: { "Accept": "application/json" }
      })
        .then(function (response) {
          if (!response.ok) throw new Error("Request failed with status " + response.status);
          return response;
        })
        .then(function () {
          contactForm.reset();
          updatePathFields();
          if (formSuccess) {
            formSuccess.hidden = false;
            formSuccess.scrollIntoView({ behavior: "smooth", block: "nearest" });
          }
        })
        .catch(function () {
          showFormError("form.error");
        })
        .finally(function () {
          setSubmitting(false);
        });
    });

    contactForm.querySelectorAll('input[name="path"]').forEach(function (input) {
      input.addEventListener("change", function () {
        if (pathError) pathError.hidden = true;
        if (formError) formError.hidden = true;
        if (formSuccess) formSuccess.hidden = true;
        updatePathFields();
      });
    });
  }

  /* Reveal on scroll */
  const reveals = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { observer.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in-view"); });
  }

  /* Footer year */
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* Init */
  setLanguage(safeGet("masar-lang") === "ar" ? "ar" : "en");
  updateOnScroll();
})();
