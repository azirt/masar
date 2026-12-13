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
      "nav.home": "Home",
      "nav.about": "About MASAR",
      "nav.what": "What we do",
      "nav.focus": "Our Areas",
      "nav.serve": "Our Community",
      "nav.programs": "Projects",
      "nav.faq": "FAQ",
      "nav.involved": "Get Involved",
      "nav.contact": "Contact",
      "nav.join": "Join Us",
      "nav.lang": "العربية",
      "nav.primaryAria": "Primary navigation",
      "nav.mobileAria": "Mobile navigation",
      "rail.aria": "Discover MASAR",
      "rail.navAria": "Page sections",
      "drawer.aria": "Discover MASAR",
      "drawer.close": "Close menu",
      "hero.journeyAria": "How it works",

      "hero.eyebrow": "Youth-driven from Maoussa, Mascara — Algeria",
      "hero.line1": "Bringing people, ideas & skills together...",
      "hero.line2": "Transforming Ideas into Impact.",
      "hero.desc": "A modern, youth-driven community organization in Maoussa, Mascara — creating meaningful initiatives and positive community impact.",
      "hero.ctaPrimary": "Propose an Idea or Initiative",
      "hero.ctaSecondary": "Discover MASAR",
      "hero.journeyLabel": "How it works",
      "hero.step1": "01 — IDEA",
      "hero.card1Title": "A spark from the community",
      "hero.step2": "02 — TRAINING",
      "hero.card2Title": "Skills turn it into a plan",
      "hero.step3": "03 — IMPACT",
      "hero.card3Title": "A project that stays",
      "hero.journeyFooter": "From Idea to Impact — every time.",

      "work.eyebrow": "ABOUT MASAR",
      "about.title": "People, ideas and skills — becoming initiatives that last.",
      "about.text": "MASAR is not only a technology hub. Education, technology, community, culture and youth initiatives are connected paths — and every person can learn, contribute and build.",

      "tabs.aria": "Our areas",
      "tab.training": "Education & development",
      "tab.trainingSub": "Learning & personal growth",
      "tab.awareness": "Technology & innovation",
      "tab.awarenessSub": "Digital skills, AI & safety",
      "tab.projects": "Youth initiatives",
      "tab.projectsSub": "Projects & idea labs",
      "tab.volunteer": "Community & volunteering",
      "tab.volunteerSub": "Engagement & solidarity",
      "tab.culture": "Culture & creativity",
      "tab.cultureSub": "Expression & identity",
      "tab.link": "Full program details",

      "programs.p1.title": "Education & personal development",
      "programs.p1.short": "Workshops, courses and mentoring that build knowledge, confidence and practical skills for every age.",
      "programs.p1.t1": "Workshops & courses",
      "programs.p1.t2": "Mentoring",
      "programs.p1.t3": "Personal growth",
      "programs.p2.title": "Technology & innovation",
      "programs.p2.short": "Digital skills, AI literacy and online safety — helping people use technology with confidence, safety and creativity.",
      "programs.p2.t1": "AI & digital tools",
      "programs.p2.t2": "Online safety",
      "programs.p2.t3": "Innovation",
      "programs.p3.title": "Community engagement & volunteering",
      "programs.p3.short": "Volunteering actions and community initiatives that bring people together around local needs.",
      "programs.p3.t1": "Volunteering",
      "programs.p3.t2": "Community actions",
      "programs.p3.t3": "Open days",
      "programs.p4.title": "Culture & creativity",
      "programs.p4.short": "Cultural activities and creative expression that celebrate local identity and open doors for young talent.",
      "programs.p4.t1": "Culture",
      "programs.p4.t2": "Creativity",
      "programs.p4.t3": "Expression",
      "programs.p5.title": "Youth initiatives & projects",
      "programs.p5.short": "Idea labs and small youth teams that turn local needs into real projects — launched and sustained by young people.",
      "programs.p5.t1": "Idea labs",
      "programs.p5.t2": "Project teams",
      "programs.p5.t3": "Local impact",

      "serve.eyebrow": "OUR COMMUNITY",
      "serve.title": "One space, four generations.",
      "serve.kids": "Children & teens",
      "serve.youth": "Youth & students",
      "serve.families": "Families & parents",
      "serve.seniors": "Seniors",
      "serve.aria": "Our Community",

      "programs.meta.title": "MASAR Programs | Education, Technology, Community, Culture & Youth",
      "programs.meta.description": "Explore MASAR in Maoussa, Mascara — a youth-driven community organization working across education, technology, community engagement, culture and youth initiatives.",
      "programs.back": "Back to home",
      "programs.eyebrow": "PROGRAMS & PATHS",
      "programs.title": "Our areas, in detail.",
      "programs.desc": "Five connected areas, one purpose: turning local ideas into skills, initiatives and impact that last.",
      "programs.details": "What it includes",
      "programs.audiences": "OUR COMMUNITY",
      "programs.audTitle": "Built around people.",
      "programs.audDesc": "Every program is shaped around the group it serves — from first curiosity to confident use.",
      "programs.audKidsTitle": "Children & teens",
      "programs.audKidsDesc": "Playful coding, logical thinking and safe technology habits that make curiosity feel limitless.",
      "programs.audYouthTitle": "Youth & students",
      "programs.audYouthDesc": "Advanced AI training, project teams and a real space to build, test and launch ideas together.",
      "programs.audFamTitle": "Families & parents",
      "programs.audFamDesc": "Clear awareness sessions on digital developments, online protection and supporting children confidently.",
      "programs.audSenTitle": "Seniors",
      "programs.audSenDesc": "Patient digital literacy and simplified smartphone guidance — delivered with care that protects dignity.",
      "programs.p1.long": "Learning sits at the heart of MASAR. We run practical workshops and mentoring that take people from curiosity to confidence — whatever their age or starting point.",
      "programs.p1.d1": "Beginner-friendly learning for all ages",
      "programs.p1.d2": "Practical sessions, not slide-only courses",
      "programs.p1.d3": "Mentoring and peer learning",
      "programs.p2.long": "Technology is an important part of who we are — but never the whole story. We help people understand the digital world in plain language and turn everyday tools into something useful and creative.",
      "programs.p2.d1": "Digital basics for every level",
      "programs.p2.d2": "Online safety, privacy and scam awareness",
      "programs.p2.d3": "Everyday AI literacy for all ages",
      "programs.p3.long": "MASAR is, above all, a community. Volunteers and neighbors meet here to support each other, organize solidarity actions and keep the initiative close to the people it serves.",
      "programs.p3.d1": "Solidarity and volunteering actions",
      "programs.p3.d2": "Community open days and meetups",
      "programs.p3.d3": "Educational trips and local events",
      "programs.p4.long": "Culture and creativity give MASAR its soul. Competitions, creative workshops and community moments help young people express themselves and take pride in who they are.",
      "programs.p4.d1": "Cultural competitions and celebrations",
      "programs.p4.d2": "Creative workshops for youth",
      "programs.p4.d3": "Open days and community moments",
      "programs.p5.long": "MASAR is youth-driven, and projects are where energy becomes impact. We host idea labs, form small teams and support each initiative from the first spark until it serves the community on its own.",
      "programs.p5.d1": "Idea labs and problem framing",
      "programs.p5.d2": "Small youth teams with a clear scope",
      "programs.p5.d3": "Support from first idea to launch",
      "programs.ctaTitle": "Have an idea that fits one of these paths?",
      "programs.ctaDesc": "Tell us about it — we will help you shape the next step.",
      "programs.ctaBtn": "Start a conversation",

      "faq.eyebrow": "FAQ",
      "faq.title": "Questions, answered.",
      "faq.desc": "Everything you need to know before proposing an idea, joining the team, or partnering with MASAR.",
      "faq.q1": "Who can join MASAR?",
      "faq.a1": "MASAR is open to youth, students, professionals and volunteers who want to learn or contribute. Many future activities will also be designed for children, families and seniors.",
      "faq.q4": "How do I propose an idea or initiative?",
      "faq.a4": "Use the contact form and choose “Propose an initiative”. Describe the need, the people it serves and the impact you imagine. We will review it and contact you to discuss the next step.",
      "faq.q5": "Where do activities take place?",
      "faq.a5": "Most activities are held in Maoussa, Mascara Province, in partnership with local spaces. Some workshops and awareness sessions can also be delivered online when the format allows it.",
      "faq.q6": "How can an institution partner with MASAR?",
      "faq.a6": "Choose “Request a partnership” in the contact form and tell us about your organization and the collaboration you have in mind — hosting a workshop, providing a space, sponsoring a program, or co-building a project.",
      "faq.q7": "How is my personal data handled?",
      "faq.a7": "We only use the details you send to reply to your request and organize our activities. We never sell or share them for marketing. Read our Privacy Policy for the full details and your rights.",

      "contact.eyebrow": "CONTACT US",
      "contact.title": "Where will your idea begin?",
      "contact.desc": "Pick the path that fits you. Tell us a little about yourself, and we'll take it from there.",
      "contact.location": "Maoussa, Mascara Province, Algeria",

      "form.title": "Choose your path",
      "form.subtitle": "One form, three ways to get involved.",
      "form.pathLabel": "I want to...",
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
      "form.error": "Something went wrong. Please try again.",
      "form.errorSetup": "Online sending isn't connected yet. Please try again later.",

      "footer.desc": "A youth-driven community organization bringing people, ideas and skills together for meaningful initiatives and positive impact.",
      "footer.location": "Maoussa, Mascara Province, Algeria",
      "footer.explore": "Explore",
      "footer.getInvolved": "Get involved",
      "footer.follow": "Follow MASAR",
      "footer.socialNote": "Official channels — follow us for updates.",
      "footer.rights": "All rights reserved.",
      "footer.toTop": "Back to top",

      "whatsapp.label": "Chat on WhatsApp",
      "whatsapp.aria": "Chat on WhatsApp — MASAR"
    },

    ar: {
      "a11y.skip": "تخطَّ إلى المحتوى",
      "common.tagline": "من الفكرة إلى الأثر",
      "meta.title": "مَسار | مبادرة تقنية شبابية في ماوسة، معسكر",
      "meta.description": "مَسار مبادرة مجتمعية تقنية يقودها الشباب في ماوسة بولاية معسكر، الجزائر — تدريب عملي في الذكاء الاصطناعي والتقنية، وحملات توعية رقمية، ومشاريع تحوّل الأفكار المحلية إلى أثر مستدام.",
      "nav.home": "الرئيسية",
      "nav.about": "عن مَسار",
      "nav.what": "ماذا نفعل",
      "nav.focus": "مجالاتنا",
      "nav.serve": "مجتمعنا",
      "nav.programs": "المشاريع",
      "nav.faq": "الأسئلة الشائعة",
      "nav.involved": "شارك معنا",
      "nav.contact": "تواصل معنا",
      "nav.join": "انضم إلينا",
      "nav.lang": "English",
      "nav.primaryAria": "التنقل الرئيسي",
      "nav.mobileAria": "تنقل الهاتف",
      "rail.aria": "اكتشف مَسار",
      "rail.navAria": "أقسام الصفحة",
      "drawer.aria": "اكتشف مَسار",
      "drawer.close": "إغلاق القائمة",
      "hero.journeyAria": "كيف نعمل",

      "hero.eyebrow": "منظمة شبابية من ماوسة، معسكر — الجزائر",
      "hero.line1": "نجمع الناس والأفكار والمهارات...",
      "hero.line2": "ونحوّل الأفكار إلى أثر.",
      "hero.desc": "منظمة مجتمعية حديثة يقودها الشباب في ماوسة، معسكر — تصنع مبادرات ذات معنى وأثراً إيجابياً في المجتمع.",
      "hero.ctaPrimary": "اقترح فكرة أو مبادرة",
      "hero.ctaSecondary": "اكتشف مَسار",
      "hero.journeyLabel": "كيف نعمل",
      "hero.step1": "01 — الفكرة",
      "hero.card1Title": "شرارة من المجتمع",
      "hero.step2": "02 — التدريب",
      "hero.card2Title": "المهارات تحوّلها إلى خطة",
      "hero.step3": "03 — الأثر",
      "hero.card3Title": "مشروع يبقى",
      "hero.journeyFooter": "من الفكرة إلى الأثر — في كل مرة.",

      "work.eyebrow": "عن مَسار",
      "about.title": "الناس والأفكار والمهارات — تتحول إلى مبادرات تدوم.",
      "about.text": "مَسار ليست مركزاً تقنياً فقط؛ فالتعليم والتكنولوجيا والمجتمع والثقافة ومبادرات الشباب مسارات متصلة، ولكل شخص فيها مكان للتعلم والمساهمة والبناء.",

      "tabs.aria": "مجالاتنا",
      "tab.training": "التعليم والتطوير",
      "tab.trainingSub": "تعلم ونمو شخصي",
      "tab.awareness": "التكنولوجيا والابتكار",
      "tab.awarenessSub": "مهارات رقمية وذكاء اصطناعي وأمان",
      "tab.projects": "مبادرات الشباب",
      "tab.projectsSub": "مشاريع ومختبرات أفكار",
      "tab.volunteer": "المجتمع والتطوع",
      "tab.volunteerSub": "انخراط وتضامن",
      "tab.culture": "الثقافة والإبداع",
      "tab.cultureSub": "تعبير وهوية",
      "tab.link": "تفاصيل البرنامج كاملة",

      "programs.p1.title": "التعليم والتطوير الشخصي",
      "programs.p1.short": "ورش ودورات ومرافقة تبني المعرفة والثقة والمهارات العملية لكل الأعمار.",
      "programs.p1.t1": "ورش ودورات",
      "programs.p1.t2": "مرافقة وإرشاد",
      "programs.p1.t3": "نمو شخصي",
      "programs.p2.title": "التكنولوجيا والابتكار",
      "programs.p2.short": "مهارات رقمية وثقافة ذكاء اصطناعي وأمان إلكتروني — لاستخدام التقنية بثقة وأمان وإبداع.",
      "programs.p2.t1": "الذكاء الاصطناعي والأدوات الرقمية",
      "programs.p2.t2": "الأمان الإلكتروني",
      "programs.p2.t3": "الابتكار",
      "programs.p3.title": "الانخراط المجتمعي والتطوع",
      "programs.p3.short": "مبادرات تطوعية ومجتمعية تجمع الناس حول حاجات محلية مشتركة.",
      "programs.p3.t1": "التطوع",
      "programs.p3.t2": "مبادرات مجتمعية",
      "programs.p3.t3": "أيام مفتوحة",
      "programs.p4.title": "الثقافة والإبداع",
      "programs.p4.short": "أنشطة ثقافية وتعبير إبداعي يحتفي بالهوية المحلية ويفتح الباب للمواهب الشابة.",
      "programs.p4.t1": "الثقافة",
      "programs.p4.t2": "الإبداع",
      "programs.p4.t3": "التعبير",
      "programs.p5.title": "مبادرات الشباب والمشاريع",
      "programs.p5.short": "مختبرات أفكار وفرق شبابية صغيرة تحوّل الحاجات المحلية إلى مشاريع حقيقية — يطلقها الشباب ويستمرون عليها.",
      "programs.p5.t1": "مختبرات الأفكار",
      "programs.p5.t2": "فرق المشاريع",
      "programs.p5.t3": "أثر محلي",

      "serve.eyebrow": "مجتمعنا",
      "serve.title": "مساحة واحدة، أربعة أجيال.",
      "serve.kids": "الأطفال والمراهقون",
      "serve.youth": "الشباب والطلاب",
      "serve.families": "الأسر والأهالي",
      "serve.seniors": "كبار السن",
      "serve.aria": "مجتمعنا",

      "programs.meta.title": "برامج مَسار | التعليم والتقنية والمجتمع والثقافة والشباب",
      "programs.meta.description": "اكتشف مَسار في ماوسة، معسكر — منظمة مجتمعية يقودها الشباب تعمل في التعليم والتقنية والانخراط المجتمعي والثقافة ومبادرات الشباب.",
      "programs.back": "العودة إلى الرئيسية",
      "programs.eyebrow": "البرامج والمسارات",
      "programs.title": "مجالاتنا، بالتفصيل.",
      "programs.desc": "خمسة مجالات متصلة وغاية واحدة: تحويل الأفكار المحلية إلى مهارات ومبادرات وأثر يدوم.",
      "programs.details": "ما يشمله",
      "programs.audiences": "مجتمعنا",
      "programs.audTitle": "مصمّمة حول الناس.",
      "programs.audDesc": "كل برنامج يُصمّم حول الفئة التي يخدمها — من أول فضول إلى استخدام واثق.",
      "programs.audKidsTitle": "الأطفال والمراهقون",
      "programs.audKidsDesc": "برمجة مرحة وتفكير منطقي وعادات استخدام آمن تجعل الفضول بلا حدود.",
      "programs.audYouthTitle": "الشباب والطلاب",
      "programs.audYouthDesc": "تدريب متقدم في الذكاء الاصطناعي وفرق مشاريع ومساحة حقيقية للبناء والاختبار والإطلاق معاً.",
      "programs.audFamTitle": "الأسر والأهالي",
      "programs.audFamDesc": "جلسات توعية واضحة حول التحولات الرقمية وحماية الأطفال ودعمهم بثقة.",
      "programs.audSenTitle": "كبار السن",
      "programs.audSenDesc": "محو أمية رقمية صبور وإرشاد مبسط للهاتف الذكي — برعاية تحفظ الكرامة.",
      "programs.p1.long": "التعلّم في قلب كل ما تفعله مَسار. ننظّم ورشاً عملية ومرافقة تنقل المشارك من الفضول إلى الثقة — مهما كان عمره أو مستواه.",
      "programs.p1.d1": "تعلم مناسب للمبتدئين في كل الأعمار",
      "programs.p1.d2": "جلسات تطبيقية لا عروض نظرية فقط",
      "programs.p1.d3": "مرافقة وتعلم بين الأقران",
      "programs.p2.long": "التكنولوجيا جزء مهم من هويتنا — لكنها ليست القصة كلها. نساعد الناس على فهم العالم الرقمي بلغة بسيطة وتوظيف الأدوات اليومية في ما هو نافع ومبدع.",
      "programs.p2.d1": "أساسيات رقمية لكل المستويات",
      "programs.p2.d2": "أمان وخصوصية ووعي بالاحتيال",
      "programs.p2.d3": "ثقافة ذكاء اصطناعي يومية لكل الأعمار",
      "programs.p3.long": "مَسار، قبل كل شيء، مجتمع. يلتقي هنا المتطوعون والجيران لدعم بعضهم وتنظيم مبادرات تضامنية وإبقاء المبادرة قريبة من الناس الذين تخدمهم.",
      "programs.p3.d1": "مبادرات تضامنية وتطوعية",
      "programs.p3.d2": "أيام مفتوحة ولقاءات مجتمعية",
      "programs.p3.d3": "رحلات تعليمية وفعاليات محلية",
      "programs.p4.long": "الثقافة والإبداع روح مَسار. تساعد المسابقات والورش الإبداعية واللحظات المجتمعية الشباب على التعبير عن أنفسهم والاعتزاز بهويتهم.",
      "programs.p4.d1": "مسابقات واحتفالات ثقافية",
      "programs.p4.d2": "ورش إبداعية للشباب",
      "programs.p4.d3": "أيام مفتوحة ولقاءات مجتمعية",
      "programs.p5.long": "مَسار تقودها الشباب، والمشاريع هي حيث تتحول الطاقة إلى أثر. نستضيف مختبرات أفكار ونشكّل فرقاً صغيرة وندعم كل مبادرة من الشرارة الأولى حتى تخدم المجتمع بنفسها.",
      "programs.p5.d1": "مختبرات أفكار وصياغة المشكلة",
      "programs.p5.d2": "فرق شبابية صغيرة بنطاق واضح",
      "programs.p5.d3": "مرافقة من الفكرة الأولى حتى الإطلاق",
      "programs.ctaTitle": "لديك فكرة تناسب أحد هذه المسارات؟",
      "programs.ctaDesc": "أخبرنا عنها — وسنساعدك في تحديد الخطوة التالية.",
      "programs.ctaBtn": "ابدأ الحديث",

      "faq.eyebrow": "الأسئلة الشائعة",
      "faq.title": "إجابات عن أسئلتكم.",
      "faq.desc": "كل ما تحتاج معرفته قبل اقتراح فكرة، أو الانضمام إلى الفريق، أو التعاون مع مَسار.",
      "faq.q1": "من يمكنه الانضمام إلى مَسار؟",
      "faq.a1": "مَسار مفتوح للشباب والطلبة والمهنيين والمتطوعين الذين يرغبون في التعلّم أو المساهمة. وكثير من الأنشطة المستقبلية ستكون مصمّمة أيضاً للأطفال والعائلات وكبار السن.",
      "faq.q4": "كيف أقترح فكرة أو مبادرة؟",
      "faq.a4": "استخدم نموذج التواصل واختر «اقتراح مبادرة». صف الحاجة، والفئة التي تخدمها، والأثر الذي تتخيله. سنراجع الفكرة ونتواصل معك لمناقشة الخطوة التالية.",
      "faq.q5": "أين تُنظَّم الأنشطة؟",
      "faq.a5": "تُنظَّم معظم الأنشطة في ماوسة بولاية معسكر، بالتعاون مع فضاءات محلية. بعض الورش وجلسات التوعية يمكن تقديمها عن بُعد عندما يسمح شكل النشاط بذلك.",
      "faq.q6": "كيف يمكن لمؤسسة أن تتعاون مع مَسار؟",
      "faq.a6": "اختر «طلب شراكة» في نموذج التواصل وأخبرنا عن مؤسستك والتعاون الذي تفكر فيه — استضافة ورشة، توفير فضاء، رعاية برنامج، أو بناء مشروع مشترك.",
      "faq.q7": "كيف تُعالَج بياناتي الشخصية؟",
      "faq.a7": "نستخدم البيانات التي ترسلها فقط للرد على طلبك وتنظيم أنشطتنا. لا نبيعها ولا نشاركها لأغراض تسويقية. راجع سياسة الخصوصية لمعرفة التفاصيل الكاملة وحقوقك.",

      "contact.eyebrow": "تواصل معنا",
      "contact.title": "من أين تبدأ فكرتك؟",
      "contact.desc": "اختر المسار الذي يناسبك، أخبرنا قليلاً عنك، وسنكمل الطريق معاً.",
      "contact.location": "ماوسة، ولاية معسكر، الجزائر",

      "form.title": "اختر مسارك",
      "form.subtitle": "نموذج واحد، وثلاث طرق للمشاركة.",
      "form.pathLabel": "أريد أن...",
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
      "form.error": "حدث خطأ. يرجى المحاولة مرة أخرى.",
      "form.errorSetup": "الإرسال المباشر غير مفعّل بعد. يرجى المحاولة لاحقاً.",

      "footer.desc": "منظمة مجتمعية يقودها الشباب، تجمع الناس والأفكار والمهارات من أجل مبادرات ذات معنى وأثر إيجابي.",
      "footer.location": "ماوسة، ولاية معسكر، الجزائر",
      "footer.explore": "استكشف",
      "footer.getInvolved": "شارك معنا",
      "footer.follow": "تابع مَسار",
      "footer.socialNote": "القنوات الرسمية — تابعنا للجديد.",
      "footer.rights": "جميع الحقوق محفوظة.",
      "footer.toTop": "العودة إلى الأعلى",

      "whatsapp.label": "تواصل عبر واتساب",
      "whatsapp.aria": "تواصل عبر واتساب — مَسار"
    }
  };

  const root = document.documentElement;
  const langToggle = document.getElementById("langToggle");
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const drawerOverlay = document.getElementById("drawerOverlay");
  const drawerClose = document.getElementById("drawerClose");
  const header = document.querySelector(".site-header");
  let lastFocused = null;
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
      const url = String(social[link.dataset.social] || "").trim();
      if (url) {
        link.href = url;
        link.hidden = false;
      } else {
        link.hidden = true;
      }
    });

    const hasSocial = Boolean(document.querySelector("[data-social]:not([hidden])"));
    const socialCol = document.querySelector("[data-social-col]");
    if (socialCol) socialCol.hidden = !hasSocial;
    const footerGrid = document.querySelector(".footer-grid");
    if (footerGrid) footerGrid.classList.toggle("no-social", !hasSocial);

    const email = String(config.email || "").trim();
    document.querySelectorAll("[data-email]").forEach(function (link) {
      if (email) {
        link.href = "mailto:" + email;
        const textEl = link.querySelector("[data-email-text]");
        if (textEl) textEl.textContent = email;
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

    const pagePrefix = document.body && document.body.dataset.page === "programs" ? "programs." : "";
    const pageTitle = dict[pagePrefix + "meta.title"] || dict["meta.title"];
    const pageDesc = dict[pagePrefix + "meta.description"] || dict["meta.description"];
    document.title = pageTitle;

    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", pageDesc);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", pageTitle);
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.setAttribute("content", pageDesc);
    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute("content", isArabic ? "ar_DZ" : "en_US");
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) twitterTitle.setAttribute("content", pageTitle);
    const twitterDescription = document.querySelector('meta[name="twitter:description"]');
    if (twitterDescription) twitterDescription.setAttribute("content", pageDesc);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const value = dict[el.dataset.i18n];
      if (typeof value === "string") el.textContent = value;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const value = dict[el.dataset.i18nPlaceholder];
      if (typeof value === "string") el.setAttribute("placeholder", value);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const value = dict[el.dataset.i18nAria];
      if (typeof value === "string") el.setAttribute("aria-label", value);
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

  function drawerFocusables() {
    if (!mobileMenu) return [];
    return Array.from(mobileMenu.querySelectorAll("a[href], button:not([disabled])")).filter(function (el) {
      return el.getClientRects().length > 0;
    });
  }

  function openMenu() {
    if (!menuToggle || !mobileMenu) return;
    lastFocused = document.activeElement;
    menuToggle.setAttribute("aria-expanded", "true");
    mobileMenu.hidden = false;
    if (drawerOverlay) drawerOverlay.hidden = false;
    document.body.classList.add("drawer-open");
    updateMenuLabel();
    if (drawerClose) drawerClose.focus();
    else {
      const items = drawerFocusables();
      if (items[0]) items[0].focus();
    }
  }

  function closeMenu(restoreFocus) {
    if (!menuToggle || !mobileMenu) return;
    const wasOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", "false");
    mobileMenu.hidden = true;
    if (drawerOverlay) drawerOverlay.hidden = true;
    document.body.classList.remove("drawer-open");
    updateMenuLabel();
    if (wasOpen && restoreFocus !== false) {
      const target = lastFocused && lastFocused !== document.body ? lastFocused : menuToggle;
      if (target && typeof target.focus === "function") target.focus();
    }
    lastFocused = null;
  }

  function clearLangParam() {
    try {
      const url = new URL(window.location.href);
      if (!url.searchParams.has("lang")) return;
      url.searchParams.delete("lang");
      window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (e) { /* history unavailable */ }
  }

  function toggleLanguage() {
    setLanguage(root.lang === "ar" ? "en" : "ar");
    clearLangParam();
  }

  if (langToggle) {
    langToggle.addEventListener("click", function () {
      toggleLanguage();
      closeMenu(false);
    });
  }

  document.querySelectorAll("[data-lang-toggle]").forEach(function (button) {
    button.addEventListener("click", function () {
      toggleLanguage();
      closeMenu(false);
    });
  });

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", function () {
      if (menuToggle.getAttribute("aria-expanded") === "true") closeMenu();
      else openMenu();
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { closeMenu(false); });
    });
  }

  if (drawerClose) drawerClose.addEventListener("click", function () { closeMenu(); });
  if (drawerOverlay) drawerOverlay.addEventListener("click", function () { closeMenu(); });

  document.addEventListener("keydown", function (event) {
    if (!mobileMenu || mobileMenu.hidden) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeMenu();
      return;
    }
    if (event.key !== "Tab") return;
    const items = drawerFocusables();
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  /* Header state + active navigation */
  const sectionIds = ["hero", "about", "focus", "serve", "contact"];
  const navLinks = Array.from(document.querySelectorAll(".nav-links a, .drawer-nav a, .discovery-nav a"));
  const discoveryNav = document.querySelector(".discovery-nav");
  let lastScrollY = window.scrollY;

  function updateOnScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 24);

    if (discoveryNav) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      discoveryNav.style.setProperty("--rail-progress", progress.toFixed(4));
      if (window.scrollY < lastScrollY) discoveryNav.classList.add("scrolling-up");
      else if (window.scrollY > lastScrollY) discoveryNav.classList.remove("scrolling-up");
    }
    lastScrollY = window.scrollY;

    let current = "";
    sectionIds.forEach(function (id) {
      const section = document.getElementById(id);
      if (section && section.getBoundingClientRect().top <= 150) current = id;
    });

    navLinks.forEach(function (link) {
      if (link.classList.contains("btn") || link.dataset.selectPath) return;
      const active = link.getAttribute("href") === "#" + current;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  window.addEventListener("scroll", updateOnScroll, { passive: true });
  window.addEventListener("resize", function () {
    if (window.innerWidth > 1120) closeMenu();
    updateOnScroll();
  });

  /* CTA links preselect the matching form path */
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

  /* Accessible tabs: "Our areas" + "Our Community" audiences */
  document.querySelectorAll("[data-tabs]").forEach(function (tabsRoot) {
    const tabButtons = Array.from(tabsRoot.querySelectorAll('[role="tab"]'));
    const tabPanels = Array.from(tabsRoot.querySelectorAll('[role="tabpanel"]'));

    function activateTab(name, moveFocus) {
      tabButtons.forEach(function (button) {
        const selected = button.dataset.tab === name;
        button.classList.toggle("is-active", selected);
        button.setAttribute("aria-selected", selected ? "true" : "false");
        button.tabIndex = selected ? 0 : -1;
        if (selected && moveFocus) button.focus();
      });
      tabPanels.forEach(function (panel) {
        const selected = panel.dataset.panel === name;
        panel.classList.toggle("is-active", selected);
        panel.hidden = !selected;
      });
    }

    tabButtons.forEach(function (button, index) {
      button.addEventListener("click", function () {
        activateTab(button.dataset.tab, false);
      });

      button.addEventListener("keydown", function (event) {
        if (["ArrowRight", "ArrowLeft", "Home", "End"].indexOf(event.key) === -1) return;
        event.preventDefault();
        const rtl = root.dir === "rtl";
        let next = index;
        if (event.key === "Home") {
          next = 0;
        } else if (event.key === "End") {
          next = tabButtons.length - 1;
        } else {
          const forward = (event.key === "ArrowRight") !== rtl;
          next = (index + (forward ? 1 : -1) + tabButtons.length) % tabButtons.length;
        }
        activateTab(tabButtons[next].dataset.tab, true);
      });
    });
  });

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

  /* Init: explicit ?lang, then the saved choice, then the browser language, then English */
  let queryLanguage = null;
  try {
    const param = new URLSearchParams(window.location.search).get("lang");
    if (param === "ar" || param === "en") queryLanguage = param;
  } catch (e) { /* search params unavailable */ }

  const savedLanguage = safeGet("masar-lang");
  const initialLanguage = queryLanguage || ((savedLanguage === "ar" || savedLanguage === "en")
    ? savedLanguage
    : ((navigator.language || "").toLowerCase().indexOf("ar") === 0 ? "ar" : "en"));

  setLanguage(initialLanguage);
  updateOnScroll();
})();
