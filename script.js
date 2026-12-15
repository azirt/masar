/* MASAR landing page interactions */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  const i18n = {
    en: {
      "a11y.skip": "Skip to content",
      "a11y.back": "Back to previous page",
      "a11y.backShort": "Back",
      "a11y.crumbs": "Breadcrumb",
      "nav.activities": "Activities",
      "activities.title": "Our field activities are taking shape",
      "activities.desc": "MASAR is founded — now the work moves to the ground in Maoussa. Our first field activities are in preparation. Dates, places and photos will appear here only when they are real and ready; until then, every card below honestly says so.",
      "activities.badge": "In preparation",
      "activities.c1Title": "Learning workshops",
      "activities.c1Desc": "Small practical sessions where children and youth build skills step by step — reading, study habits and personal development first.",
      "activities.c2Title": "Technology & skills sessions",
      "activities.c2Desc": "Hands-on introductions to computers, creativity tools and digital skills, adapted to beginners.",
      "activities.c3Title": "Community volunteering days",
      "activities.c3Desc": "Young volunteers serving their neighbourhood together — clean-ups, awareness and support activities for families.",
      "activities.cta": "Propose an activity or join the team",
      "areas.title": "Five paths, one goal",
      "areas.desc": "Everything MASAR does starts in the same place: people in Maoussa learning, creating and volunteering together. These are the five paths through which the work takes shape on the ground.",
      "areas.p1": "Workshops and mentoring that turn curiosity into skills — for children, youth and families.",
      "areas.p2": "Computers, creativity and digital confidence — starting from zero, step by step.",
      "areas.p3": "Neighbours helping neighbours: volunteering that strengthens Maoussa from inside.",
      "areas.p4": "Stories, art and local heritage — a space for expression that sounds like home.",
      "areas.p5": "Where young people’s own ideas become projects with support and a team.",
      "home.contactTitle": "Talk to MASAR",
      "home.contactDesc": "Questions, ideas, volunteering or partnership — write to us through the form and we will reply.",
      "common.tagline": "From Idea to Impact",
      "meta.title": "MASAR | Youth-Driven Community Initiative in Maoussa, Mascara",
      "meta.description": "MASAR (مَسار) is a youth-driven community initiative in Maoussa, Mascara, Algeria — currently in its founding phase, bringing people, ideas and skills together across education, technology, community, culture and youth initiatives.",
      "nav.home": "Home",
      "nav.about": "About MASAR",
      "nav.what": "What we do",
      "nav.faq": "FAQ",
      "nav.involved": "Get Involved",
      "nav.partner": "Partnership",
      "nav.contact": "Contact",
      "nav.join": "Join Us",
      "footer.terms": "Terms of Use",
      "home.ctaTitle": "Take part in MASAR",
      "home.ctaDesc": "MASAR is in its founding phase. Whether you want to learn, volunteer, propose an idea, or partner as an institution or business, there is a place for you.",
      "home.ctaInvolved": "Join, volunteer, share an idea, or explore partnership opportunities.",
      "home.ctaContact": "Send a message through our form and we will get back to you.",
      "home.ctaLink": "Learn more",
      "home.ctaLink2": "Open contact form",
      "home.legalNote": "Official registration details will be added here once available.",
      "contact.kicker": "Contact MASAR",
      "about.kicker": "About MASAR",
      "about.heroDesc": "MASAR connects young people in Maoussa with learning, skills and each other — turning local energy into initiatives that serve the community.",
      "about.storyTitle": "Our story",
      "about.believeTitle": "What we believe",
      "about.believeDesc": "Good ideas deserve a clear path. When people learn together, share skills and act with sincerity, small local efforts can create lasting impact.",
      "about.valuesTitle": "Our values",
      "about.valuesDesc": "Sincerity, learning, collaboration, initiative and responsibility guide how we work and how we grow.",
      "about.areasTitle": "The areas we are building around",
      "about.areasDesc": "Five connected areas — from learning and technology to volunteering, culture and youth projects. Each one opens a different door to the same goal: capable, confident young people.",
      "about.areasCta": "Explore what we do",
      "involved.kicker": "Get Involved",
      "involved.title": "Be part of the path",
      "involved.desc": "Pick your door: learn, give time, share an idea, or bring your organization. Every path starts with a short message.",
      "involved.joinTitle": "Join / Volunteer",
      "involved.joinDesc": "Give your time and skills to a growing community initiative — no experience needed to start, just the willingness to help.",
      "involved.joinCta": "Join the community",
      "involved.ideaTitle": "Propose an idea",
      "involved.ideaDesc": "Have an idea that could serve the community? Bring it to us and we will help shape the next step together.",
      "involved.ideaCta": "Propose an idea",
      "involved.supportTitle": "Support an initiative",
      "involved.supportDesc": "Support can be a space, equipment, expertise, mentoring, or helping an idea reach the people who need it.",
      "involved.supportCta": "Offer support",
      "involved.partnerTitle": "Partner with MASAR",
      "involved.partnerDesc": "For companies, institutions, associations and professionals: explore hosting, training, resources or a joint initiative with MASAR.",
      "involved.partnerCta": "Request a partnership",
      "involved.collabKicker": "Partnership & Collaboration",
      "involved.collabTitle": "Work with MASAR",
      "involved.collabDesc": "We welcome collaboration with institutions, businesses, professionals, and community initiatives that share our vision of empowering youth and creating positive change.",
      "involved.collabCta": "Explore Partnership Opportunities",
      "discover.kicker": "Discover Programs",
      "discover.title": "Programs we are building toward",
      "discover.desc": "Five areas, one direction. Nothing here is a finished program yet — these are the paths we are building, and the kinds of initiatives we hope to launch with you.",
      "who.kicker": "Who We Serve",
      "who.ctaTitle": "Not sure where you fit?",
      "who.ctaDesc": "You do not need to decide today. Tell us a little about yourself and we will point you to the right path.",
      "partnershipPage.kicker": "Partnership",
      "partnershipPage.title": "Partnership & Collaboration",
      "partnershipPage.desc": "Partnering with MASAR means backing a local, youth-led initiative — with a space, expertise, resources, or a project built together. Tell us how you'd like to help, and we'll shape the first step with you.",
      "partnershipPage.whoTitle": "Who we work with",
      "partnershipPage.whoDesc": "Companies, institutions, universities, associations, clubs and professionals who want to support a local youth initiative — or build something practical together.",
      "partnershipPage.waysTitle": "Ways to collaborate",
      "partnershipPage.waysDesc": "Support can take many forms. Start with whichever fits your organization, and we will shape the details together:",
      "partnershipPage.step1Title": "1. Tell us about you",
      "partnershipPage.step1Desc": "Use the contact form and choose partnership. Tell us about your organization and the collaboration you have in mind.",
      "partnershipPage.step2Title": "2. We discuss the fit",
      "partnershipPage.step2Desc": "We reply and talk through needs, timing and what each side can genuinely offer. No inflated promises.",
      "partnershipPage.step3Title": "3. Shape the next step",
      "partnershipPage.step3Desc": "If there is a fit, we agree on a small, clear next step — a workshop, a space, a shared initiative — and build from there.",
      "faq.kicker": "FAQ",
      "terms.title": "Terms of Use",
      "terms.updated": "Last updated: December 2026",
      "terms.lede": "These terms explain how you may use the MASAR website. By using this site, you agree to them.",
      "terms.s1Title": "1. Using this website",
      "terms.s1Desc": "You may browse this website and use its contact form for genuine inquiries about MASAR. Please do not misuse the form, submit false information, or attempt to disrupt the site.",
      "terms.s2Title": "2. Content and founding phase",
      "terms.s2Desc": "MASAR is being built now, in the open. Program content on this site describes intentions and examples — not completed activities — and may change as the initiative learns and grows.",
      "terms.s3Title": "3. External links",
      "terms.s3Desc": "This website links to our official social media channels. We are not responsible for the content of external websites, and a link does not mean endorsement.",
      "terms.s4Title": "4. Privacy",
      "terms.s4Desc": "How we handle the details you send through the contact form is explained in our Privacy Policy.",
      "terms.s5Title": "5. Changes to these terms",
      "terms.s5Desc": "We may update these terms from time to time. The version on this page is the one that applies.",
      "terms.s6Title": "6. Contact",
      "terms.s6Desc": "Questions about these terms? Reach us through the contact page.",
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
      "hero.desc": "A modern, youth-driven community initiative in Maoussa, Mascara — currently in its founding phase, creating meaningful initiatives and positive community impact.",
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

      "about.title": "About MASAR",
      "about.text": "People, ideas and skills are becoming initiatives that last. MASAR is not only a technology hub: education, technology, community, culture and youth initiatives are connected paths, and every person can learn, contribute and build.",
      "about.story": "MASAR's story starts now, in its founding phase. A group of young people in Maoussa is building an initiative that brings education, technology, community, culture and youth projects under one roof — and opening its doors to everyone who wants to learn or contribute as the first initiatives take shape.",
      "about.visionTitle": "Our vision",
      "about.visionDesc": "A connected local community where people of all ages learn, create and turn ideas into lasting impact.",
      "about.missionTitle": "Our mission",
      "about.missionDesc": "To bring people, ideas and skills together — and help them become meaningful initiatives that serve Maoussa and beyond.",
      "about.stageTitle": "Where we are now",
      "about.stageDesc": "Honest and still small: we are defining our first initiatives, welcoming volunteers and opening partnership talks. This site shows the beginning — not a finished organization.",
      "focus.title": "Areas of work",
      "focus.desc": "These are the areas MASAR is being built around. Each one describes intentions and examples of initiatives we may develop as the founding phase grows — not a list of finished programs.",

      "tabs.aria": "Areas of work",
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
      "tab.link": "Explore this area",

      "programs.p1.title": "Education & personal development",
      "programs.p1.short": "Workshops, mentoring and learning paths we aim to develop — building knowledge, confidence and practical skills for every age.",
      "programs.p1.t1": "Workshops & courses",
      "programs.p1.t2": "Mentoring",
      "programs.p1.t3": "Personal growth",
      "programs.p2.title": "Technology & innovation",
      "programs.p2.short": "Digital skills, AI literacy and online safety we plan to offer — helping people use technology with confidence, safety and creativity.",
      "programs.p2.t1": "AI & digital tools",
      "programs.p2.t2": "Online safety",
      "programs.p2.t3": "Innovation",
      "programs.p3.title": "Community engagement & volunteering",
      "programs.p3.short": "Volunteering actions and community initiatives we aim to grow — bringing people together around local needs.",
      "programs.p3.t1": "Volunteering",
      "programs.p3.t2": "Community actions",
      "programs.p3.t3": "Open days",
      "programs.p4.title": "Culture & creativity",
      "programs.p4.short": "Cultural activities and creative expression MASAR plans to nurture — celebrating local identity and opening doors for young talent.",
      "programs.p4.t1": "Culture",
      "programs.p4.t2": "Creativity",
      "programs.p4.t3": "Expression",
      "programs.p5.title": "Youth initiatives & projects",
      "programs.p5.short": "Idea labs and small youth teams we are setting up — turning local needs into real projects, launched and sustained by young people.",
      "programs.p5.t1": "Idea labs",
      "programs.p5.t2": "Project teams",
      "programs.p5.t3": "Local impact",

      "serve.title": "Who we aim to serve",
      "serve.desc": "Four groups, one community. Depending on the initiative, children, youth, families and seniors will take part in different ways — always close to home, here in Maoussa.",
      "serve.kids": "Children & teens",
      "serve.youth": "Youth & students",
      "serve.families": "Families & parents",
      "serve.seniors": "Seniors",
      "serve.aria": "Who we aim to serve",
      "serve.link": "Ways to take part",

      "programs.meta.title": "What We Do | MASAR — Education, Technology, Community, Culture & Youth",
      "programs.meta.description": "The five areas MASAR is being built around in Maoussa, Mascara — intentions and examples of initiatives we may develop, presented honestly for a founding-phase initiative.",
      "programs.back": "Back to home",
      "programs.title": "What we do",
      "programs.desc": "Five connected areas, one purpose: turning local ideas into skills, initiatives and impact that last — presented as the founding plans they are.",
      "programs.details": "Examples we may develop",
      "programs.audiences": "WHO WE AIM TO SERVE",
      "programs.audTitle": "Who MASAR aims to serve.",
      "programs.audDesc": "Depending on the initiative, MASAR's activities may involve different parts of the community — as well as volunteers, professionals and institutions interested in collaborating.",
      "programs.audKidsTitle": "Children & teens",
      "programs.audKidsDesc": "Initiatives for children may include playful coding, logical thinking and safe technology habits that make curiosity feel limitless.",
      "programs.audYouthTitle": "Youth & students",
      "programs.audYouthDesc": "For youth and students, MASAR aims to offer training, project teams and a real space to build, test and launch ideas together.",
      "programs.audFamTitle": "Families & parents",
      "programs.audFamDesc": "For families and parents, sessions may cover digital developments, online protection and supporting children confidently.",
      "programs.audSenTitle": "Seniors",
      "programs.audSenDesc": "For seniors, we aim to offer patient digital literacy and simplified smartphone guidance — delivered with care that protects dignity.",
      "programs.p1.long": "Learning will sit at the heart of MASAR. Our founding plans include practical workshops and mentoring that take people from curiosity to confidence — whatever their age or starting point.",
      "programs.p1.d1": "Beginner-friendly learning for all ages",
      "programs.p1.d2": "Practical sessions, not slide-only courses",
      "programs.p1.d3": "Mentoring and peer learning",
      "programs.p2.long": "Technology is one important planned pathway — but never the whole story. We aim to help people understand the digital world in plain language and turn everyday tools into something useful and creative.",
      "programs.p2.d1": "Digital basics for every level",
      "programs.p2.d2": "Online safety, privacy and scam awareness",
      "programs.p2.d3": "Everyday AI literacy for all ages",
      "programs.p3.long": "At its heart, MASAR is a community. Our plans include a place where volunteers and neighbors can support each other, organize solidarity actions and stay close to the people the initiative serves.",
      "programs.p3.d1": "Solidarity and volunteering actions",
      "programs.p3.d2": "Community open days and meetups",
      "programs.p3.d3": "Educational trips and local events",
      "programs.p4.long": "Culture and creativity will give MASAR its soul. Planned competitions, creative workshops and community moments aim to help young people express themselves and take pride in who they are.",
      "programs.p4.d1": "Cultural competitions and celebrations",
      "programs.p4.d2": "Creative workshops for youth",
      "programs.p4.d3": "Open days and community moments",
      "programs.p5.long": "MASAR is youth-driven, and projects are where energy will become impact. We are establishing idea labs and small teams, to support each initiative from the first spark until it serves the community on its own.",
      "programs.p5.d1": "Idea labs and problem framing",
      "programs.p5.d2": "Small youth teams with a clear scope",
      "programs.p5.d3": "Support from first idea to launch",
      "programs.ctaTitle": "Have an idea that fits one of these paths?",
      "programs.ctaDesc": "Tell us about it — we will help you shape the next step.",
      "programs.ctaBtn": "Start a conversation",

      "faq.title": "Frequently asked questions",
      "faq.desc": "Everything you need to know before proposing an idea, joining the team, or partnering with MASAR.",
      "faq.q1": "Who can join MASAR?",
      "faq.a1": "MASAR is open to youth, students, professionals and volunteers who want to learn or contribute. Many future activities will also be designed for children, families and seniors.",
      "faq.q4": "How do I propose an idea or initiative?",
      "faq.a4": "Use the contact form and choose “Propose an initiative”. Describe the need, the people it serves and the impact you imagine. We will review it and contact you to discuss the next step.",
      "faq.q5": "Where do activities take place?",
      "faq.a5": "For now, Maoussa. MASAR is in its founding phase and we are securing local spaces to host activities; some workshops may run online when that fits better.",
      "faq.q6": "How can an institution partner with MASAR?",
      "faq.a6": "Choose “Request a partnership” in the contact form and tell us about your organization and the collaboration you have in mind — hosting a workshop, providing a space, sponsoring a program, or co-building a project.",
      "faq.q7": "How is my personal data handled?",
      "faq.a7": "We only use the details you send to reply to your request and organize our activities. We never sell or share them for marketing. Read our Privacy Policy for the full details and your rights.",

      "contact.title": "Contact us",
      "contact.desc": "Pick the path that fits you. Tell us a little about yourself, and we'll take it from there.",
      "contact.location": "Maoussa, Mascara Province, Algeria",

      "form.title": "Choose your path",
      "form.subtitle": "One form, four ways to get involved.",
      "form.pathLabel": "I want to...",
      "form.opt2": "Propose an initiative",
      "form.opt3": "Join / Volunteer",
      "form.opt4": "Request a partnership",
      "form.opt5": "General inquiry",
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

      "footer.desc": "A youth-driven community initiative, currently in its founding phase, bringing people, ideas and skills together for meaningful initiatives and positive impact.",
      "footer.location": "Maoussa, Mascara Province, Algeria",
      "footer.explore": "Explore",
      "footer.info": "Information",
      "footer.getInvolved": "Get involved",
      "footer.follow": "Follow MASAR",
      "footer.socialNote": "Official channels — follow us for updates.",
      "footer.rights": "All rights reserved.",

      "whatsapp.label": "Chat on WhatsApp",
      "whatsapp.aria": "Chat on WhatsApp — MASAR"
    },

    ar: {
      "a11y.skip": "تخطَّ إلى المحتوى",
      "a11y.back": "العودة إلى الصفحة السابقة",
      "a11y.backShort": "رجوع",
      "a11y.crumbs": "مسار التنقل",
      "nav.activities": "الأنشطة",
      "activities.title": "أنشطتنا الميدانية تتبلور",
      "activities.desc": "أُسست الجمعية — والآن ينتقل العمل إلى الميدان في ماوسة. أنشطتنا الميدانية الأولى قيد التحضير. التواريخ والأماكن والصور ستظهر هنا فقط عندما تصبح حقيقية وجاهزة؛ وحتى ذلك الحين تقول كل بطاقة أدناه ذلك بصدق.",
      "activities.badge": "قيد التحضير",
      "activities.c1Title": "ورش تعليمية",
      "activities.c1Desc": "جلسات عملية صغيرة يبني فيها الأطفال والشباب مهاراتهم خطوة بخطوة — القراءة وعادات الدراسة والتنمية الشخصية أولاً.",
      "activities.c2Title": "جلسات تقنية ومهارات",
      "activities.c2Desc": "تعريف عملي بالحاسوب وأدوات الإبداع والمهارات الرقمية، مكيَّف مع المبتدئين.",
      "activities.c3Title": "أيام تطوع مجتمعي",
      "activities.c3Desc": "شباب متطوعون يخدمون حيّهم معاً — حملات نظافة وتوعية وأنشطة دعم للعائلات.",
      "activities.cta": "اقترح نشاطاً أو انضم إلى الفريق",
      "areas.title": "خمسة مسارات، هدف واحد",
      "areas.desc": "كل ما تفعله مَسار يبدأ من المكان نفسه: ناس في ماوسة يتعلمون ويبدعون ويتطوعون معاً. هذه هي المسارات الخمسة التي يتجسد عبرها العمل على الأرض.",
      "areas.p1": "ورش وإرشاد يحوّلان الفضول إلى مهارات — للأطفال والشباب والعائلات.",
      "areas.p2": "حاسوب وإبداع وثقة رقمية — من الصفر، خطوة بخطوة.",
      "areas.p3": "جيران يساعدون جيرانهم: تطوع يقوّي ماوسة من الداخل.",
      "areas.p4": "قصص وفن وتراث محلي — فضاء للتعبير يشبه البيت.",
      "areas.p5": "حيث تصبح أفكار الشباب مشاريع حقيقية بدعم وفريق عمل.",
      "home.contactTitle": "تحدث إلى مَسار",
      "home.contactDesc": "أسئلة أو أفكار أو تطوع أو شراكة — راسلنا عبر الاستمارة وسنرد عليك.",
      "common.tagline": "من الفكرة إلى الأثر",
      "meta.title": "مَسار | مبادرة مجتمعية يقودها الشباب في ماوسة، معسكر",
      "meta.description": "مَسار مبادرة مجتمعية يقودها الشباب في ماوسة بولاية معسكر، الجزائر — في مرحلة تأسيسها حالياً، تجمع الناس والأفكار والمهارات عبر التعليم والتكنولوجيا والمجتمع والثقافة ومبادرات الشباب.",
      "nav.home": "الرئيسية",
      "nav.about": "عن مَسار",
      "nav.what": "ماذا نفعل",
      "nav.faq": "الأسئلة الشائعة",
      "nav.involved": "شارك معنا",
      "nav.partner": "الشراكة",
      "nav.contact": "تواصل معنا",
      "nav.join": "انضم إلينا",
      "footer.terms": "شروط الاستخدام",
      "home.ctaTitle": "كن جزءاً من مَسار",
      "home.ctaDesc": "مَسار في مرحلة التأسيس. سواء أردت التعلم أو التطوع أو طرح فكرة أو الشراكة كمؤسسة أو شركة، فهناك مكان لك.",
      "home.ctaInvolved": "انضم أو تطوّع أو شارك فكرة أو استكشف فرص الشراكة.",
      "home.ctaContact": "أرسل رسالة عبر الاستمارة وسنرد عليك.",
      "home.ctaLink": "اعرف المزيد",
      "home.ctaLink2": "افتح استمارة التواصل",
      "home.legalNote": "ستُضاف بيانات التسجيل الرسمية هنا فور توفّرها.",
      "contact.kicker": "تواصل مع مَسار",
      "about.kicker": "عن مَسار",
      "about.heroDesc": "تربط مَسار شباب ماوسة بالتعلّم والمهارات وبعضهم ببعض — لتحويل الطاقة المحلية إلى مبادرات تخدم المجتمع.",
      "about.storyTitle": "قصتنا",
      "about.believeTitle": "ما نؤمن به",
      "about.believeDesc": "الأفكار الجيدة تستحق مساراً واضحاً. حين يتعلم الناس معاً ويتشاركون المهارات ويتحركون بإخلاص، يمكن للجهود المحلية الصغيرة أن تترك أثراً دائماً.",
      "about.valuesTitle": "قيمنا",
      "about.valuesDesc": "الإخلاص والتعلم والتعاون والمبادرة والمسؤولية هي ما يوجّه عملنا ونمونا.",
      "about.areasTitle": "المجالات التي نبني عليها",
      "about.areasDesc": "خمسة مجالات مترابطة — من التعلّم والتكنولوجيا إلى التطوع والثقافة ومشاريع الشباب. كلٌّ منها يفتح باباً مختلفاً نحو الهدف نفسه: شبابٌ قادرون وواثقون.",
      "about.areasCta": "استكشف ماذا نفعل",
      "involved.kicker": "شارك معنا",
      "involved.title": "كن جزءاً من المسار",
      "involved.desc": "اختر بابك: تعلّم، أو قدّم وقتك، أو شارك فكرة، أو ادخل بمؤسستك. كل مسار يبدأ برسالة قصيرة.",
      "involved.joinTitle": "انضم / تطوّع",
      "involved.joinDesc": "قدّم وقتك ومهاراتك لمبادرة مجتمعية ناشئة — لا تحتاج خبرة للبدء، فقط رغبة في المساعدة.",
      "involved.joinCta": "انضم إلى المجتمع",
      "involved.ideaTitle": "اقترح فكرة",
      "involved.ideaDesc": "لديك فكرة قد تخدم المجتمع؟ شاركها معنا وسنساعدك في صياغة الخطوة التالية معاً.",
      "involved.ideaCta": "اقترح فكرة",
      "involved.supportTitle": "ادعم مبادرة",
      "involved.supportDesc": "يمكن أن يكون الدعم مكاناً أو معدات أو خبرة أو إرشاداً أو مساعدةً لفكرة كي تصل إلى من يحتاجها.",
      "involved.supportCta": "قدّم دعماً",
      "involved.partnerTitle": "شارك مَسار شراكة",
      "involved.partnerDesc": "للشركات والمؤسسات والجمعيات والمهنيين: استكشفوا الاستضافة أو التدريب أو الموارد أو مبادرة مشتركة مع مَسار.",
      "involved.partnerCta": "اطلب شراكة",
      "involved.collabKicker": "الشراكة والتعاون",
      "involved.collabTitle": "اعمل مع مَسار",
      "involved.collabDesc": "نرحب بالتعاون مع المؤسسات والشركات والمهنيين والمبادرات المجتمعية التي تشاركنا رؤية تمكين الشباب وصناعة تغيير إيجابي.",
      "involved.collabCta": "استكشف فرص الشراكة",
      "discover.kicker": "اكتشف البرامج",
      "discover.title": "برامج نبني نحوها",
      "discover.desc": "خمسة مجالات، وجهة واحدة. لا شيء هنا برنامج مكتمل بعد — هذه مسارات نبنيها، وأنواع مبادرات نأمل إطلاقها معكم.",
      "who.kicker": "من نخدم",
      "who.ctaTitle": "غير متأكد أين مكانك؟",
      "who.ctaDesc": "لا تحتاج للقرار اليوم. أخبرنا قليلاً عنك وسنرشدك إلى المسار المناسب.",
      "partnershipPage.kicker": "الشراكة",
      "partnershipPage.title": "الشراكة والتعاون",
      "partnershipPage.desc": "الشراكة مع مَسار تعني دعم مبادرة محلية يقودها الشباب — بفضاء أو خبرة أو موارد أو مشروع يُبنى معاً. أخبرنا كيف تودّ المساعدة، وسنشكّل معاً الخطوة الأولى.",
      "partnershipPage.whoTitle": "من نعمل معهم",
      "partnershipPage.whoDesc": "الشركات والمؤسسات والجامعات والجمعيات والنوادي والمهنيون الراغبون في دعم مبادرة شبابية محلية — أو بناء شيء عملي معاً.",
      "partnershipPage.waysTitle": "طرق التعاون",
      "partnershipPage.waysDesc": "يمكن أن يأخذ الدعم أشكالاً عديدة. ابدأ بما يناسب مؤسستك، وسنشكّل التفاصيل معاً:",
      "partnershipPage.step1Title": "1. أخبرنا عنك",
      "partnershipPage.step1Desc": "استخدم استمارة التواصل واختر الشراكة. أخبرنا عن مؤسستك والتعاون الذي تتصوره.",
      "partnershipPage.step2Title": "2. نناقش الملاءمة",
      "partnershipPage.step2Desc": "نردّ ونتحدث عن الحاجات والتوقيت وما يستطيع كل طرف تقديمه فعلاً. دون وعود مضخّمة.",
      "partnershipPage.step3Title": "3. نشكّل الخطوة التالية",
      "partnershipPage.step3Desc": "عند وجود ملاءمة، نتفق على خطوة تالية صغيرة وواضحة — ورشة أو فضاء أو مبادرة مشتركة — ونبني منها.",
      "faq.kicker": "الأسئلة الشائعة",
      "terms.title": "شروط الاستخدام",
      "terms.updated": "آخر تحديث: ديسمبر 2026",
      "terms.lede": "تشرح هذه الشروط كيفية استخدام موقع مَسار. باستخدامك هذا الموقع فأنت توافق عليها.",
      "terms.s1Title": "1. استخدام هذا الموقع",
      "terms.s1Desc": "يمكنك تصفح هذا الموقع واستخدام استمارة التواصل لاستفسارات حقيقية حول مَسار. يرجى عدم إساءة استخدام الاستمارة أو إرسال معلومات خاطئة أو محاولة تعطيل الموقع.",
      "terms.s2Title": "2. المحتوى ومرحلة التأسيس",
      "terms.s2Desc": "تُبنى مَسار الآن على المكشوف. المحتوى حول البرامج في هذا الموقع يصف نياتٍ وأمثلة — لا أنشطة مكتملة — وقد يتغير مع تعلّم المبادرة ونموها.",
      "terms.s3Title": "3. الروابط الخارجية",
      "terms.s3Desc": "يرتبط هذا الموقع بقنوات التواصل الاجتماعي الرسمية لنا. لسنا مسؤولين عن محتوى المواقع الخارجية، والرابط لا يعني تبنياً أو تأييداً.",
      "terms.s4Title": "4. الخصوصية",
      "terms.s4Desc": "يُشرح التعامل مع التفاصيل التي ترسلها عبر استمارة التواصل في سياسة الخصوصية الخاصة بنا.",
      "terms.s5Title": "5. تغييرات هذه الشروط",
      "terms.s5Desc": "قد نحدّث هذه الشروط من وقت لآخر. والنسخة المعروضة في هذه الصفحة هي السارية.",
      "terms.s6Title": "6. التواصل",
      "terms.s6Desc": "أسئلة حول هذه الشروط؟ تواصل معنا عبر صفحة التواصل.",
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
      "hero.desc": "مبادرة مجتمعية حديثة يقودها الشباب في ماوسة، معسكر — في مرحلة تأسيسها حالياً، تصنع مبادرات ذات معنى وأثراً إيجابياً في المجتمع.",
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

      "about.title": "عن مَسار",
      "about.text": "الناس والأفكار والمهارات تتحول إلى مبادرات تدوم. مَسار ليست مركزاً تقنياً فقط؛ فالتعليم والتكنولوجيا والمجتمع والثقافة ومبادرات الشباب مسارات متصلة، ولكل شخص فيها مكان للتعلم والمساهمة والبناء.",
      "about.story": "تبدأ قصة مَسار الآن، في مرحلة تأسيسها. مجموعة من الشباب في ماوسة يبنون مبادرة تجمع التعليم والتكنولوجيا والمجتمع والثقافة ومشاريع الشباب تحت سقف واحد — وتفتح أبوابها لكل من يريد التعلم أو المساهمة مع نضوج المبادرات الأولى.",
      "about.visionTitle": "رؤيتنا",
      "about.visionDesc": "مجتمع محلي متصل، حيث يتعلم الناس من كل الأعمار ويبدعون ويحوّلون الأفكار إلى أثر يدوم.",
      "about.missionTitle": "رسالتنا",
      "about.missionDesc": "أن نجمع الناس والأفكار والمهارات — ونساعدها على أن تصبح مبادرات ذات معنى تخدم ماوسة وما حولها.",
      "about.stageTitle": "أين نحن الآن",
      "about.stageDesc": "بصدق وما زلنا صغاراً: نحدد مبادراتنا الأولى، ونرحب بالمتطوعين، ونفتح باب الشراكات. هذا الموقع يعرض البداية — لا منظمة مكتملة.",
      "focus.title": "مجالات العمل",
      "focus.desc": "هذه المجالات التي تُبنى حولها مَسار. كل مجال يصف نية وأمثلة على مبادرات قد نطوّرها مع نمو مرحلة التأسيس — وليست قائمة برامج منجزة.",

      "tabs.aria": "مجالات العمل",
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
      "tab.link": "اكتشف هذا المجال",

      "programs.p1.title": "التعليم والتطوير الشخصي",
      "programs.p1.short": "ورش ومرافقة ومسارات تعلم نهدف إلى تطويرها — تبني المعرفة والثقة والمهارات العملية لكل الأعمار.",
      "programs.p1.t1": "ورش ودورات",
      "programs.p1.t2": "مرافقة وإرشاد",
      "programs.p1.t3": "نمو شخصي",
      "programs.p2.title": "التكنولوجيا والابتكار",
      "programs.p2.short": "مهارات رقمية وثقافة ذكاء اصطناعي وأمان إلكتروني نخطط لتقديمها — لاستخدام التقنية بثقة وأمان وإبداع.",
      "programs.p2.t1": "الذكاء الاصطناعي والأدوات الرقمية",
      "programs.p2.t2": "الأمان الإلكتروني",
      "programs.p2.t3": "الابتكار",
      "programs.p3.title": "الانخراط المجتمعي والتطوع",
      "programs.p3.short": "مبادرات تطوعية ومجتمعية نهدف إلى تنميتها — تجمع الناس حول حاجات محلية مشتركة.",
      "programs.p3.t1": "التطوع",
      "programs.p3.t2": "مبادرات مجتمعية",
      "programs.p3.t3": "أيام مفتوحة",
      "programs.p4.title": "الثقافة والإبداع",
      "programs.p4.short": "أنشطة ثقافية وتعبير إبداعي تخطط مَسار لرعايته — يحتفي بالهوية المحلية ويفتح الباب للمواهب الشابة.",
      "programs.p4.t1": "الثقافة",
      "programs.p4.t2": "الإبداع",
      "programs.p4.t3": "التعبير",
      "programs.p5.title": "مبادرات الشباب والمشاريع",
      "programs.p5.short": "مختبرات أفكار وفرق شبابية صغيرة نؤسسها — تحوّل الحاجات المحلية إلى مشاريع حقيقية يطلقها الشباب ويستمرون عليها.",
      "programs.p5.t1": "مختبرات الأفكار",
      "programs.p5.t2": "فرق المشاريع",
      "programs.p5.t3": "أثر محلي",

      "serve.title": "من نسعى إلى خدمتهم",
      "serve.desc": "أربع فئات، مجتمع واحد. بحسب المبادرة، سيشارك الأطفال والشباب والعائلات وكبار السن بطرق مختلفة — دائماً قريباً من البيت، هنا في ماوسة.",
      "serve.kids": "الأطفال والمراهقون",
      "serve.youth": "الشباب والطلاب",
      "serve.families": "الأسر والأهالي",
      "serve.seniors": "كبار السن",
      "serve.aria": "من نسعى إلى خدمتهم",
      "serve.link": "طرق المشاركة",

      "programs.meta.title": "ماذا نفعل | مَسار — التعليم والتكنولوجيا والمجتمع والثقافة والشباب",
      "programs.meta.description": "المجالات الخمسة التي تُبنى حولها مَسار في ماوسة، معسكر — نيات وأمثلة على مبادرات قد نطوّرها، مقدمة بصدق لمبادرة في مرحلة التأسيس.",
      "programs.back": "العودة إلى الرئيسية",
      "programs.title": "ماذا نفعل",
      "programs.desc": "خمسة مجالات متصلة وغاية واحدة: تحويل الأفكار المحلية إلى مهارات ومبادرات وأثر يدوم — مقدمة كما هي: خطط قيد التأسيس.",
      "programs.details": "أمثلة قد نطوّرها",
      "programs.audiences": "من نسعى إلى خدمتهم",
      "programs.audTitle": "من نسعى إلى خدمتهم.",
      "programs.audDesc": "حسب المبادرة، قد تشمل أنشطة مَسار فئات مختلفة من المجتمع — إضافة إلى المتطوعين والمهنيين والمؤسسات الراغبة في التعاون.",
      "programs.audKidsTitle": "الأطفال والمراهقون",
      "programs.audKidsDesc": "قد تشمل المبادرات الموجهة للأطفال برمجة مرحة وتفكيراً منطقياً وعادات استخدام آمن تجعل الفضول بلا حدود.",
      "programs.audYouthTitle": "الشباب والطلاب",
      "programs.audYouthDesc": "للشباب والطلاب، تهدف مَسار إلى تقديم تدريب وفرق مشاريع ومساحة حقيقية للبناء والاختبار والإطلاق معاً.",
      "programs.audFamTitle": "الأسر والأهالي",
      "programs.audFamDesc": "للأسر والأهالي، قد تشمل الجلسات التحولات الرقمية والحماية الإلكترونية ودعم الأطفال بثقة.",
      "programs.audSenTitle": "كبار السن",
      "programs.audSenDesc": "لكبار السن، نهدف إلى تقديم محو أمية رقمية صبور وإرشاد مبسط للهاتف الذكي — برعاية تحفظ الكرامة.",
      "programs.p1.long": "سيكون التعلم في قلب مَسار. تشمل خطط تأسيسنا ورشاً عملية ومرافقة تنقل المشارك من الفضول إلى الثقة — مهما كان عمره أو مستواه.",
      "programs.p1.d1": "تعلم مناسب للمبتدئين في كل الأعمار",
      "programs.p1.d2": "جلسات تطبيقية لا عروض نظرية فقط",
      "programs.p1.d3": "مرافقة وتعلم بين الأقران",
      "programs.p2.long": "التكنولوجيا مسار مخطط مهم — لكنها ليست القصة كلها. نهدف إلى مساعدة الناس على فهم العالم الرقمي بلغة بسيطة وتوظيف الأدوات اليومية في ما هو نافع ومبدع.",
      "programs.p2.d1": "أساسيات رقمية لكل المستويات",
      "programs.p2.d2": "أمان وخصوصية ووعي بالاحتيال",
      "programs.p2.d3": "ثقافة ذكاء اصطناعي يومية لكل الأعمار",
      "programs.p3.long": "مَسار، في جوهرها، مجتمع. تشمل خططنا مكاناً يلتقي فيه المتطوعون والجيران لدعم بعضهم وتنظيم مبادرات تضامنية والبقاء قريبين من الناس الذين تخدمهم المبادرة.",
      "programs.p3.d1": "مبادرات تضامنية وتطوعية",
      "programs.p3.d2": "أيام مفتوحة ولقاءات مجتمعية",
      "programs.p3.d3": "رحلات تعليمية وفعاليات محلية",
      "programs.p4.long": "الثقافة والإبداع سيكونان روح مَسار. تهدف المسابقات المخططة والورش الإبداعية واللحظات المجتمعية إلى مساعدة الشباب على التعبير عن أنفسهم والاعتزاز بهويتهم.",
      "programs.p4.d1": "مسابقات واحتفالات ثقافية",
      "programs.p4.d2": "ورش إبداعية للشباب",
      "programs.p4.d3": "أيام مفتوحة ولقاءات مجتمعية",
      "programs.p5.long": "مَسار تقودها الشباب، والمشاريع هي حيث ستتحول الطاقة إلى أثر. نؤسس مختبرات أفكار وفرقاً صغيرة، لدعم كل مبادرة من الشرارة الأولى حتى تخدم المجتمع بنفسها.",
      "programs.p5.d1": "مختبرات أفكار وصياغة المشكلة",
      "programs.p5.d2": "فرق شبابية صغيرة بنطاق واضح",
      "programs.p5.d3": "مرافقة من الفكرة الأولى حتى الإطلاق",
      "programs.ctaTitle": "لديك فكرة تناسب أحد هذه المسارات؟",
      "programs.ctaDesc": "أخبرنا عنها — وسنساعدك في تحديد الخطوة التالية.",
      "programs.ctaBtn": "ابدأ الحديث",

      "faq.title": "الأسئلة الشائعة",
      "faq.desc": "كل ما تحتاج معرفته قبل اقتراح فكرة، أو الانضمام إلى الفريق، أو التعاون مع مَسار.",
      "faq.q1": "من يمكنه الانضمام إلى مَسار؟",
      "faq.a1": "مَسار مفتوح للشباب والطلبة والمهنيين والمتطوعين الذين يرغبون في التعلّم أو المساهمة. وكثير من الأنشطة المستقبلية ستكون مصمّمة أيضاً للأطفال والعائلات وكبار السن.",
      "faq.q4": "كيف أقترح فكرة أو مبادرة؟",
      "faq.a4": "استخدم نموذج التواصل واختر «اقتراح مبادرة». صف الحاجة، والفئة التي تخدمها، والأثر الذي تتخيله. سنراجع الفكرة ونتواصل معك لمناقشة الخطوة التالية.",
      "faq.q5": "أين تُنظَّم الأنشطة؟",
      "faq.a5": "حالياً في ماوسة. ما زالت مَسار في مرحلة التأسيس ونؤمّن فضاءات محلية لاستضافة الأنشطة؛ وبعض الورش قد تكون عن بُعد عندما يناسب ذلك أكثر.",
      "faq.q6": "كيف يمكن لمؤسسة أن تتعاون مع مَسار؟",
      "faq.a6": "اختر «طلب شراكة» في نموذج التواصل وأخبرنا عن مؤسستك والتعاون الذي تفكر فيه — استضافة ورشة، توفير فضاء، رعاية برنامج، أو بناء مشروع مشترك.",
      "faq.q7": "كيف تُعالَج بياناتي الشخصية؟",
      "faq.a7": "نستخدم البيانات التي ترسلها فقط للرد على طلبك وتنظيم أنشطتنا. لا نبيعها ولا نشاركها لأغراض تسويقية. راجع سياسة الخصوصية لمعرفة التفاصيل الكاملة وحقوقك.",

      "contact.title": "تواصل معنا",
      "contact.desc": "اختر المسار الذي يناسبك، أخبرنا قليلاً عنك، وسنكمل الطريق معاً.",
      "contact.location": "ماوسة، ولاية معسكر، الجزائر",

      "form.title": "اختر مسارك",
      "form.subtitle": "نموذج واحد، وأربع طرق للمشاركة.",
      "form.pathLabel": "أريد أن...",
      "form.opt2": "اقتراح مبادرة",
      "form.opt3": "الانضمام / التطوع",
      "form.opt4": "طلب شراكة",
      "form.opt5": "استفسار عام",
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

      "footer.desc": "مبادرة مجتمعية يقودها الشباب، في مرحلة التأسيس حالياً، تجمع الناس والأفكار والمهارات من أجل مبادرات ذات معنى وأثر إيجابي.",
      "footer.location": "ماوسة، ولاية معسكر، الجزائر",
      "footer.explore": "استكشف",
      "footer.info": "معلومات",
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

    const page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    navLinks.forEach(function (link) {
      if (link.classList.contains("btn") || link.dataset.selectPath) return;
      const href = link.getAttribute("href") || "";
      const hashActive = href === "#" + current && current !== "";
      const pageActive = href.toLowerCase() === page;
      const active = hashActive || (!current && pageActive);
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

  /* Back button: previous page in this visit, home as fallback */
  document.querySelectorAll("[data-back]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      if (window.history.length > 1) { event.preventDefault(); window.history.back(); }
    });
  });

  /* CTA links / URL preselect the matching form path */
  function selectPath(value) {
    if (!contactForm) return;
    const input = contactForm.querySelector('input[name="path"][value="' + value + '"]');
    if (input) { input.checked = true; updatePathFields(); }
  }
  document.querySelectorAll("[data-select-path]").forEach(function (trigger) {
    trigger.addEventListener("click", function () { selectPath(trigger.dataset.selectPath); });
  });
  try {
    const qp = new URLSearchParams(window.location.search).get("path");
    if (qp) selectPath(qp);
  } catch (e) { /* ignore */ }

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
