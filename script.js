/* MASAR landing page interactions */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  const i18n = {
    en: {
      "a11y.skip": "Skip to content",
      "a11y.back": "Back to previous page",
      "a11y.backShort": "Back",
      "home.contactTitle": "Have a question or an idea?",
      "home.faqMore": "View all questions",
      "home.contactDesc": "Whether you want to volunteer, suggest an initiative, collaborate or simply ask something, write to us. We will reply by email.",
      "common.tagline": "Small Beginnings. Wider Impact.",
      "common.subtitle": "From local ideas to meaningful experiences and projects.",
      "meta.title": "MASAR | Youth Community Initiative — Small Beginnings. Wider Impact.",
      "meta.description": "MASAR (مَسار) is a youth community initiative in Maoussa, Mascara, Algeria — turning local ideas into meaningful experiences and projects across technology, youth, children, culture and community.",
      "nav.home": "Home",
      "nav.about": "About MASAR",
      "nav.what": "What We Do",
      "nav.journey": "Our Journey",
      "nav.initiatives": "Initiatives",
      "nav.faq": "FAQ",
      "nav.involved": "Get Involved",
      "nav.partner": "Partnership",
      "nav.contact": "Contact",
      "nav.join": "Join Us",
      "nav.areas": "Areas",
      "nav.primaryAria": "Main navigation",
      "footer.terms": "Terms of Use",
      "home.ctaTitle": "Take part in MASAR",
      "home.ctaDesc": "MASAR is a youth community initiative that grows with the people around it. Whether you want to learn, volunteer, suggest an idea, or collaborate, there is a place for you.",
      "home.ctaInvolved": "Join, volunteer, share an idea, or explore collaboration.",
      "home.ctaContact": "Send a message through our form and we will get back to you.",
      "home.ctaLink": "Learn more",
      "home.ctaLink2": "Open contact form",
      "contact.kicker": "Contact MASAR",
      "contact.meta.title": "Contact | MASAR — Youth Community Initiative",
      "contact.meta.description": "Contact MASAR in Maoussa, Mascara — propose an initiative, volunteer, collaborate or support a project, or ask a general question.",
      "about.kicker": "About MASAR",
      "about.heroTitle": "Small beginnings, built with our community",
      "about.meta.title": "About MASAR | Youth Community Initiative — Small Beginnings. Wider Impact.",
      "about.meta.description": "Learn about MASAR: our story, why we exist, our vision, mission, philosophy and values as a youth community initiative in Maoussa, Mascara.",
      "about.heroDesc": "MASAR is a youth community initiative in Maoussa, Mascara — a small group of young people turning local ideas into meaningful experiences and projects.",
      "about.storyTitle": "Our Story",
      "about.believeTitle": "What we believe",
      "about.believeDesc": "Good ideas deserve a real chance. When people learn together, share skills and act with sincerity, small local efforts can create lasting impact.",
      "about.areasTitle": "The areas we work across",
      "about.areasDesc": "Five connected areas — from learning and technology to volunteering, culture and youth projects. Each one opens a different door to the same goal: capable, confident young people.",
      "about.areasCta": "Explore our programs and areas",
      "involved.kicker": "Get Involved",
      "involved.meta.title": "Get Involved | MASAR — Youth Community Initiative",
      "involved.meta.description": "Become a volunteer, suggest an initiative, collaborate with MASAR, support a project or share your skills in Maoussa, Mascara.",
      "involved.title": "There is a place for you at MASAR",
      "involved.desc": "MASAR builds its own initiatives and welcomes ideas and energy from the community. Choose the path that fits you — every path starts with a short message.",
      "involved.joinTitle": "Become a Volunteer",
      "involved.joinDesc": "Give some of your time to a small local initiative. No experience needed to start — just reliability and the wish to help.",
      "involved.joinCta": "Join as a volunteer",
      "involved.ideaTitle": "Suggest an Initiative",
      "involved.ideaDesc": "Have an idea that could serve people in Maoussa? Share it and we will discuss whether it is realistic and how to shape a first step.",
      "involved.ideaCta": "Share your idea",
      "involved.collabCardTitle": "Collaborate With MASAR",
      "involved.collabCardDesc": "For associations, institutions, clubs and professionals who share our spirit: let's explore a modest, practical collaboration.",
      "involved.collabCardCta": "Start a collaboration",
      "involved.supportTitle": "Support a Project",
      "involved.supportDesc": "Support can be a space, equipment, expertise, mentoring, or simply helping a project reach the people it is meant for.",
      "involved.supportCta": "Offer support",
      "involved.skillsTitle": "Share Your Skills",
      "involved.skillsDesc": "Design, media, teaching, technology, organization, translation or any practical skill — tell us what you do best and how you would like to help.",
      "involved.skillsCta": "Offer your skills",
      "involved.note": "MASAR is a youth community initiative, not a company, training center or business incubator. We are honest about what we can offer: some ideas may become activities, others may stay as conversations — and we will always tell you which.",
      "involved.partnerTitle": "Partner with MASAR",
      "involved.partnerDesc": "For companies, institutions, associations and professionals: explore hosting, training, resources or a joint initiative with MASAR.",
      "involved.partnerCta": "Request a partnership",
      "involved.collabKicker": "Partnership & Collaboration",
      "involved.collabTitle": "Work with MASAR",
      "involved.collabDesc": "We welcome collaboration with institutions, businesses, associations and professionals who want to support a youth community initiative — hosting a workshop, sharing a space or expertise, or co-building a small project.",
      "involved.collabCta": "Explore collaboration",
      "partnershipPage.kicker": "Partnership",
      "partnership.meta.title": "Partnership | MASAR — Youth Community Initiative",
      "partnership.meta.description": "Partner or collaborate with MASAR — a youth community initiative in Maoussa, Mascara. Share a space, expertise, resources, or co-build a small project.",
      "partnershipPage.title": "Partnership & Collaboration",
      "partnershipPage.desc": "Partnering with MASAR means backing a local youth community initiative — with a space, expertise, resources, or a project built together. Tell us how you'd like to help, and we'll shape a realistic first step with you.",
      "partnershipPage.whoTitle": "Who we work with",
      "partnershipPage.whoDesc": "Companies, institutions, universities, associations, clubs and professionals who want to support a local youth community initiative — or build something practical together.",
      "partnershipPage.waysTitle": "Ways to collaborate",
      "partnershipPage.waysDesc": "Support can take many forms. Start with whichever fits your organization, and we will shape the details together:",
      "partnershipPage.step1Title": "1. Tell us about you",
      "partnershipPage.step1Desc": "Use the contact form and choose “Collaborate with MASAR” or “Support a project”. Tell us about your organization and the collaboration you have in mind.",
      "partnershipPage.step2Title": "2. We discuss the fit",
      "partnershipPage.step2Desc": "We reply and talk through needs, timing and what each side can genuinely offer. No inflated promises.",
      "partnershipPage.step3Title": "3. Shape the next step",
      "partnershipPage.step3Desc": "If there is a fit, we agree on a small, clear next step — a workshop, a space, a shared initiative — and build from there.",
      "faq.kicker": "FAQ",
      "faq.meta.title": "FAQ | MASAR — Youth Community Initiative",
      "faq.meta.description": "Answers about MASAR: who we are, how to take part, suggest an initiative, partner with us and how your data is handled.",
      "terms.title": "Terms of Use",
      "terms.meta.title": "Terms of Use | MASAR",
      "terms.meta.description": "Terms of Use for the MASAR website — how you may use this site and its contact form.",
      "terms.updated": "Last updated: December 2026",
      "terms.lede": "These terms explain how you may use the MASAR website. By using this site, you agree to them.",
      "terms.s1Title": "1. Using this website",
      "terms.s1Desc": "You may browse this website and use its contact form for genuine inquiries about MASAR. Please do not misuse the form, submit false information, or attempt to disrupt the site.",
      "terms.s2Title": "2. Content and program information",
      "terms.s2Desc": "MASAR works openly. Program content on this site describes the areas and activities we offer and may be updated as the initiative grows.",
      "terms.s3Title": "3. External links",
      "terms.s3Desc": "This website links to our official social media channels. We are not responsible for the content of external websites, and a link does not mean endorsement.",
      "terms.s4Title": "4. Privacy",
      "terms.s4Desc": "How we handle the details you send through the contact form is explained in our Privacy Policy.",
      "terms.s5Title": "5. Changes to these terms",
      "terms.s5Desc": "We may update these terms from time to time. The version on this page is the one that applies.",
      "terms.s6Title": "6. Contact",
      "terms.s6Desc": "Questions about these terms? Reach us through the contact page.",
      "nav.lang": "العربية",
      "nav.mobileAria": "Mobile navigation",
      "rail.aria": "Discover MASAR",
      "rail.navAria": "Page sections",
      "drawer.aria": "Discover MASAR",
      "drawer.close": "Close menu",
      "hero.journeyAria": "How it works",

      "hero.eyebrow": "MASAR — Youth Community Initiative · Maoussa, Mascara",
      "hero.line1": "Small Beginnings.",
      "hero.line2": "Wider Impact.",
      "hero.desc": "MASAR is a youth community initiative in Maoussa, Mascara. We turn local ideas into meaningful experiences and projects — with technology and innovation as one essential part of our work, alongside youth, children, culture and community.",
      "hero.ctaPrimary": "Suggest an initiative",
      "hero.ctaSecondary": "Discover MASAR",
      "hero.ctaAreas": "What we do",
      "hero.ctaDiscover": "Discover MASAR",
      "hero.ctaInitiatives": "Explore Our Initiatives",
      "hero.ctaInvolved": "Get Involved",
      "hero.journeyLabel": "How an idea grows",
      "hero.step1": "01 — LOCAL IDEA",
      "hero.card1Title": "An idea from the community",
      "hero.step2": "02 — SHARED EXPERIENCE",
      "hero.card2Title": "Learning, skills and experiences",
      "hero.step3": "03 — INITIATIVE",
      "hero.card3Title": "A project with wider impact",
      "hero.journeyFooter": "Small beginnings. Wider impact.",
      "home.ctaPropose": "Suggest an initiative",
      "home.ctaVolunteer": "Volunteer / get involved",
      "how.kicker": "How we work",
      "how.title": "From a local idea to a shared experience",
      "how.desc": "We learn by doing, together. Every activity or project is shaped step by step with the people it is meant to serve.",
      "how.s1Title": "Listen and start simple",
      "how.s1Desc": "We talk with young people, children, families and volunteers about what would actually help — and begin with what is possible today.",
      "how.s2Title": "Learn and share skills",
      "how.s2Desc": "Hands-on workshops, mentoring and volunteering help people gain confidence and turn an idea into a realistic plan.",
      "how.s3Title": "Launch, learn and keep going",
      "how.s3Desc": "Small teams test the idea with the community, reflect on what works and hand it over so it can keep growing.",
      "how.cta": "See how you can take part",

      "philosophy.kicker": "Our philosophy",
      "philosophy.title": "Small beginnings, built together",
      "philosophy.desc": "We believe meaningful impact rarely starts big. It starts with a question, a small activity, a few committed people — and the honesty to learn as we go.",
      "philosophy.quote": "We do not pretend to have all the answers. We listen, try, learn and build with our community.",
      "philosophy.p1Title": "People first",
      "philosophy.p1Desc": "Activities are shaped around real needs, not around appearances.",
      "philosophy.p2Title": "Learn by doing",
      "philosophy.p2Desc": "We value practical experience over big promises.",
      "philosophy.p3Title": "Grow honestly",
      "philosophy.p3Desc": "We share only what is real and let our work speak step by step.",
      "philosophy.cta": "More about MASAR",

      "about.title": "About MASAR",
      "about.text": "We are a youth community initiative, not a company or a large institution. MASAR began with a small group of young people in Maoussa who wanted to learn, create and contribute — and grew into a space where ideas become shared experiences and community projects.",
      "about.story": "MASAR began with a small group of young people in Maoussa, Mascara, who wanted to learn together and do something useful for their community. There was no grand building or large budget — only ideas, skills and the wish to start.",
      "about.story2": "We chose a name that means “path”: a simple route from an idea to an experience, and from an experience to a project that serves people. Step by step, and with the community around us, that path keeps growing.",
      "about.whyTitle": "Why MASAR Exists",
      "about.whyDesc": "There is a lot of potential in our town — among young people, children, families and elders — but not always enough spaces to learn, try, create and work together. MASAR exists to help open those spaces and turn local energy into practical, meaningful experiences.",
      "about.visionTitle": "Our Vision",
      "about.visionDesc": "A connected local community where young people, children and families learn, create and turn local ideas into meaningful projects — and where small beginnings can lead to wider impact.",
      "about.missionTitle": "Our Mission",
      "about.missionDesc": "To create practical experiences and initiatives that help people learn, express themselves and serve their community — starting in Maoussa and growing step by step.",
      "about.philosophyTitle": "Our Philosophy",
      "about.philosophyShort": "Start small, stay close to people, learn by doing, and build with the community — not just for it.",
      "about.philosophyDesc": "We believe meaningful impact rarely starts big. We start with real local needs, try simple things, reflect honestly on what works and improve as we go. We value practical experience over appearances, and partnership over promises.",
      "about.valuesTitle": "Our Values",
      "about.valuesDesc": "Sincerity, learning, collaboration, initiative and responsibility guide how we work and how we grow.",
      "about.value1": "Sincerity — we communicate honestly about what we can and cannot do.",
      "about.value2": "Learning — we stay curious, share knowledge and learn from every experience.",
      "about.value3": "Collaboration — we build with people, listen to them and welcome their ideas.",
      "about.value4": "Initiative — we start with what is possible today instead of waiting for perfect conditions.",
      "about.value5": "Responsibility — we care for the trust and trust people place in us.",
      "about.stageTitle": "Where we are now",
      "about.stageDesc": "We are an early-stage youth community initiative in Maoussa: learning together, organising our first activities and opening conversations with people who want to contribute.",
      "about.more": "More about MASAR",
      "focus.title": "What we focus on",
      "focus.desc": "Four connected areas guide our activities. Technology and innovation are essential to our work — and always part of a wider human and community purpose.",
      "pillar.p1.title": "Technology & Innovation",
      "pillar.p1.desc": "Digital skills, safe and confident use of everyday technology, and a simple introduction to AI and innovation.",
      "pillar.p2.title": "Youth & Creativity",
      "pillar.p2.desc": "Space for young people to learn, express themselves, volunteer and turn ideas into projects.",
      "pillar.p3.title": "Children & Community",
      "pillar.p3.desc": "Creative and educational moments for children, families and neighbours — built around care and belonging.",
      "pillar.p4.title": "Culture & Social Initiatives",
      "pillar.p4.desc": "Local culture, creative expression, volunteering and solidarity actions that bring people together.",
      "pillar.link": "See what we do",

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

      "programs.meta.title": "What We Do | MASAR — Technology, Youth, Children, Culture & Initiatives",
      "programs.meta.description": "The five connected areas MASAR works across in Maoussa, Mascara: technology and digital innovation, youth development, children and creativity, culture and community, and initiatives and projects.",
      "programs.back": "Back",
      "programs.title": "What we do",
      "programs.heroDesc": "MASAR is a youth community initiative. These five connected areas shape our activities, experiences and projects — and technology and innovation run through much of what we do.",
      "programs.details": "What this can include",
      "programs.p1.title": "Technology & Digital Innovation",
      "programs.p1.long": "Technology is a core part of MASAR, not an add-on. We help people understand digital tools in plain language, use them safely and creatively, and explore how innovation — including AI — can serve everyday life and local ideas.",
      "programs.p1.d1": "Digital basics for beginners and all ages",
      "programs.p1.d2": "Online safety, privacy and scam awareness",
      "programs.p1.d3": "Everyday AI literacy and practical digital tools",
      "programs.p1.d4": "Creative technology and problem-solving",
      "programs.p1.t1": "Digital skills",
      "programs.p1.t2": "Online safety",
      "programs.p1.t3": "AI & innovation",
      "programs.p2.title": "Youth Development & Empowerment",
      "programs.p2.long": "We create practical opportunities for young people to build confidence, learn useful skills and take initiative — through peer learning, mentoring, volunteering and small project teams.",
      "programs.p2.d1": "Personal development and confidence",
      "programs.p2.d2": "Study, life and communication skills",
      "programs.p2.d3": "Mentoring and peer learning",
      "programs.p2.d4": "Volunteering and taking initiative",
      "programs.p2.t1": "Youth empowerment",
      "programs.p2.t2": "Mentoring",
      "programs.p2.t3": "Life skills",
      "programs.p3.title": "Children & Creativity",
      "programs.p3.long": "Children learn and grow through play, creation and encouragement. Our activities offer safe, joyful spaces for children to explore ideas, express themselves and discover new interests.",
      "programs.p3.d1": "Creative workshops and hands-on activities",
      "programs.p3.d2": "Learning through play and exploration",
      "programs.p3.d3": "Digital safety and healthy habits for children",
      "programs.p3.d4": "Family and community moments",
      "programs.p3.t1": "Children",
      "programs.p3.t2": "Creativity",
      "programs.p3.t3": "Play & learning",
      "programs.p4.title": "Culture & Community",
      "programs.p4.long": "Culture and community give MASAR its warmth. We celebrate local identity, encourage creative expression and bring people together through open days, cultural moments and solidarity actions.",
      "programs.p4.d1": "Cultural celebrations and local heritage moments",
      "programs.p4.d2": "Creative expression and community showcases",
      "programs.p4.d3": "Community open days and meetups",
      "programs.p4.d4": "Volunteering and solidarity actions",
      "programs.p4.t1": "Culture",
      "programs.p4.t2": "Community",
      "programs.p4.t3": "Volunteering",
      "programs.p5.title": "Initiatives & Projects",
      "programs.p5.long": "MASAR builds its own initiatives and welcomes community ideas. Starting from a real local need, small teams shape a simple idea into an experience or project — carefully, step by step, with realistic goals.",
      "programs.p5.d1": "Idea labs and problem framing",
      "programs.p5.d2": "Small youth teams with a clear scope",
      "programs.p5.d3": "Support from first idea to launch",
      "programs.p5.d4": "Community-driven projects with realistic goals",
      "programs.p5.t1": "Initiatives",
      "programs.p5.t2": "Project teams",
      "programs.p5.t3": "Local impact",
      "programs.ctaTitle": "Have an idea that could become an initiative?",
      "programs.ctaDesc": "Share it with us. We will listen, discuss what is realistic, and shape a next step together.",
      "programs.ctaBtn": "Suggest an initiative",
      "programs.journeyCta": "See our journey",

      "journey.meta.title": "Our Journey | MASAR — Youth Community Initiative",
      "journey.meta.description": "MASAR's direction: from local beginnings in Maoussa to building experiences, expanding opportunities and wider impact — an honest roadmap, not a record of achievements.",
      "journey.kicker": "Our Journey",
      "journey.title": "A path that grows step by step",
      "journey.heroDesc": "From a small group of young people in Maoussa to a wider circle of experiences and projects. This is the direction we are working toward — not a list of achievements.",
      "journey.noteTitle": "A note on honesty",
      "journey.noteDesc": "MASAR is at an early stage. Only activities, projects and collaborations we can document will be announced on this site. The later stages below are aspirations, not claims of what already exists.",
      "journey.s1Tag": "Where we are now",
      "journey.s1Title": "Local Beginnings",
      "journey.s1Desc": "A small group of young people in Maoussa start by learning together, listening to community needs and trying simple, realistic activities in local spaces.",
      "journey.s2Tag": "Next step",
      "journey.s2Title": "Building Experiences",
      "journey.s2Desc": "As opportunities allow, we work toward practical workshops, mentoring, volunteering and creative moments where people gain skills and confidence together.",
      "journey.s3Tag": "What we are working toward",
      "journey.s3Title": "Expanding Opportunities",
      "journey.s3Desc": "A goal we are preparing for: more ways for youth, children and families across Mascara to learn, create and lead local initiatives.",
      "journey.s4Tag": "Long-term aspiration",
      "journey.s4Title": "Wider Impact",
      "journey.s4Desc": "Our long-term vision: a network of community-driven initiatives and collaborations whose benefit reaches beyond Maoussa. Achieving this depends on people, partnerships and time.",
      "journey.ctaTitle": "Be part of the story",
      "journey.ctaDesc": "Whether you have an idea, a skill, or simply want to help, there is a place to start.",
      "journey.ctaBtn": "Get involved",
      "journey.ctaSecondary": "See what we do",
      "journey.whyTitle": "How to read this roadmap",
      "journey.whyDesc": "A journey is a direction, not a finished record. We share it so you know what we are building toward — and so you can help shape it with us.",

      "initiatives.meta.title": "Initiatives & Projects | MASAR — Youth Community Initiative",
      "initiatives.meta.description": "Real MASAR initiatives and community projects in Maoussa, Mascara — listed only when confirmed, with status, audience, category and dates.",
      "initiatives.kicker": "Initiatives & Projects",
      "initiatives.title": "Initiatives taking shape",
      "initiatives.desc": "As a youth community initiative, we build our own projects and welcome ideas from the community. Only real, confirmed initiatives are listed here.",
      "initiatives.emptyTitle": "Our first public initiatives will appear here",
      "initiatives.emptyDesc": "We are currently documenting our work and shaping our first projects. Nothing is published yet — follow our official channels or get in touch to share an idea.",
      "initiatives.emptyCta": "Suggest an initiative",
      "initiatives.emptyCta2": "Get involved",
      "initiatives.audienceLabel": "Audience",
      "initiatives.categoryLabel": "Category",
      "initiatives.dateLabel": "Date / Period",
      "initiatives.status.completed": "Completed",
      "initiatives.status.ongoing": "Ongoing",
      "initiatives.status.planned": "Planned",
      "initiatives.status.proposed": "Proposed",
      "initiatives.statusesTitle": "What the statuses mean",
      "initiatives.status.completedDesc": "Finished and documented.",
      "initiatives.status.ongoingDesc": "Currently active and being followed up.",
      "initiatives.status.plannedDesc": "Agreed and being prepared, with a date or period when known.",
      "initiatives.status.proposedDesc": "An idea or suggestion under discussion — not yet a confirmed activity.",
      "initiatives.fieldsTitle": "What each initiative card shows",
      "initiatives.field1": "Title and a brief description",
      "initiatives.field2": "Target audience",
      "initiatives.field3": "Category",
      "initiatives.field4": "Current status — Completed, Ongoing, Planned or Proposed",
      "initiatives.field5": "Date or period",
      "initiatives.field6": "Photos or media, when available",

      "faq.title": "Frequently asked questions",
      "faq.desc": "Clear answers before you join, suggest an idea, collaborate with us or ask a question.",
      "faq.q1": "Who can take part in MASAR?",
      "faq.a1": "MASAR is open to young people, students, volunteers and professionals who want to learn or contribute. Activities are also designed for children, families and seniors.",
      "faq.q2": "What is MASAR?",
      "faq.a2": "MASAR is a youth community initiative in Maoussa, Mascara. It brings people together around learning, technology, creativity, culture and community projects — starting small and growing step by step.",
      "faq.q3": "Is MASAR a company, training center or business incubator?",
      "faq.a3": "No. MASAR is a youth community initiative, not a commercial company, training center or business incubator. We organize community activities and projects with the resources and partnerships available to us.",
      "faq.q4": "How do I suggest an initiative or project?",
      "faq.a4": "Use the contact form and choose “Suggest an initiative”. Describe the need, who it serves and what you imagine. We will review it and reply to discuss whether it is realistic and what a first step could be.",
      "faq.q5": "Where do activities take place?",
      "faq.a5": "Currently in Maoussa, where activities take place in local spaces; some workshops may run online when that fits better.",
      "faq.q6": "How can an organization collaborate with MASAR?",
      "faq.a6": "Choose “Collaborate with MASAR” or “Support a project” in the contact form and tell us about your organization and what you have in mind — hosting a workshop, providing a space or expertise, supporting a project, or co-building an initiative.",
      "faq.q7": "How is my personal data handled?",
      "faq.a7": "We only use the details you send to reply to your request and organize activities. We never sell or share them for marketing. Read our Privacy Policy for details and your rights.",
      "faq.q8": "Are the later stages on Our Journey already achieved?",
      "faq.a8": "No. Our Journey describes our direction. Only the first stage reflects where we are today; the later stages are aspirations we are working toward.",

      "contact.title": "Let's start a conversation",
      "contact.desc": "Choose the path that fits you. Tell us a little about yourself and what you have in mind — we read every message and reply as soon as we can.",
      "contact.replyNote": "We reply by email. If you prefer a phone call, add your number and mention it in your message.",
      "contact.location": "Maoussa, Mascara Province, Algeria",

      "form.title": "Choose your path",
      "form.subtitle": "One form, five ways to take part — or a general question.",
      "form.pathLabel": "I want to...",
      "form.optVolunteer": "Become a volunteer",
      "form.optInitiative": "Suggest an initiative",
      "form.optCollaborate": "Collaborate with MASAR",
      "form.optSupport": "Support a project",
      "form.optSkills": "Share your skills",
      "form.optGeneral": "Ask a general question",
      "form.errorPath": "Please choose a path first.",
      "form.name": "Full name",
      "form.namePh": "Your name",
      "form.email": "Email address",
      "form.emailPh": "you@example.com",
      "form.phone": "Phone",
      "form.optional": "(optional)",
      "form.phoneHint": "Only if you prefer to be contacted by phone.",
      "form.phonePh": "+213 ...",
      "form.message": "Your message",
      "form.messagePh": "Tell us about your idea, the help you can offer, or your question...",
      "form.ideaTitle": "Idea title",
      "form.ideaTitlePh": "A short name for your idea",
      "form.audience": "Who is it for?",
      "audience.kids": "Children",
      "audience.youth": "Youth & students",
      "audience.families": "Families",
      "audience.seniors": "Seniors",
      "audience.all": "Everyone",
      "form.skills": "Skills you would like to share",
      "form.skillsPh": "Design, media, teaching, technology, organization...",
      "form.availability": "Availability",
      "avail.weekends": "Weekends",
      "avail.weekdays": "Weekdays",
      "avail.flexible": "Flexible",
      "form.org": "Organization or group",
      "form.orgPh": "Your organization or group, if any",
      "form.partnerType": "Type of collaboration or support",
      "form.typePh": "Choose a type",
      "partner.space": "Venue or equipment",
      "partner.funding": "Sponsorship or funding",
      "partner.program": "Co-designed program or project",
      "partner.expertise": "Expertise or mentoring",
      "partner.other": "Other",
      "form.submit": "Send my message",
      "form.sending": "Sending...",
      "form.note": "We use your details only to reply to your request and, if relevant, organize activities with you. We never sell or share them for marketing.",
      "form.privacy": "Privacy Policy",
      "form.success": "Thank you — your message has been sent. We will get back to you as soon as we can.",
      "form.error": "Your message could not be sent. Please check your connection and try again.",
      "form.errorSetup": "Sending is not available right now. Please try again later or email us directly.",

      "footer.desc": "A youth community initiative in Maoussa, Mascara — turning local ideas into meaningful experiences and projects across technology, youth, children, culture and community.",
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
      "home.contactTitle": "لديك سؤال أو فكرة؟",
      "home.faqMore": "عرض كل الأسئلة",
      "home.contactDesc": "سواء أردت التطوع أو اقتراح مبادرة أو التعاون أو مجرد السؤال، راسلنا. سنرد عليك عبر البريد الإلكتروني.",
      "common.tagline": "بدايات صغيرة. أثر أوسع.",
      "common.subtitle": "من أفكار محلية إلى تجارب ومشاريع ذات معنى.",
      "meta.title": "مَسار | مبادرة شبابية مجتمعية — بدايات صغيرة. أثر أوسع.",
      "meta.description": "مَسار مبادرة شبابية مجتمعية في ماوسة، معسكر، الجزائر — تحوّل الأفكار المحلية إلى تجارب ومشاريع ذات معنى في التكنولوجيا والشباب والأطفال والثقافة والمجتمع.",
      "nav.home": "الرئيسية",
      "nav.about": "عن مَسار",
      "nav.what": "ما نقوم به",
      "nav.journey": "مسارنا",
      "nav.initiatives": "المبادرات",
      "nav.faq": "الأسئلة الشائعة",
      "nav.involved": "شارك معنا",
      "nav.partner": "الشراكة",
      "nav.contact": "تواصل معنا",
      "nav.join": "انضم إلينا",
      "nav.areas": "المجالات",
      "nav.primaryAria": "التنقل الرئيسي",
      "footer.terms": "شروط الاستخدام",
      "home.ctaTitle": "كن جزءاً من مَسار",
      "home.ctaDesc": "مَسار مبادرة شبابية مجتمعية تنمو مع الناس من حولها. سواء أردت التعلّم أو التطوع أو اقتراح فكرة أو التعاون، فهناك مكان لك.",
      "home.ctaInvolved": "انضم أو تطوّع أو شارك فكرة أو استكشف التعاون.",
      "home.ctaContact": "أرسل رسالة عبر الاستمارة وسنرد عليك.",
      "home.ctaLink": "اعرف المزيد",
      "home.ctaLink2": "افتح استمارة التواصل",
      "contact.kicker": "تواصل مع مَسار",
      "contact.meta.title": "تواصل معنا | مَسار — مبادرة شبابية مجتمعية",
      "contact.meta.description": "تواصل مع مَسار في ماوسة، معسكر — اقترح مبادرة، تطوّع، تعاون أو ادعم مشروعاً، أو اطرح سؤالاً عاماً.",
      "about.kicker": "عن مَسار",
      "about.heroTitle": "بدايات صغيرة، تُبنى مع مجتمعنا",
      "about.meta.title": "عن مَسار | مبادرة شبابية مجتمعية — بدايات صغيرة. أثر أوسع.",
      "about.meta.description": "تعرّف على مَسار: قصتنا، لماذا نوجد، رؤيتنا، رسالتنا، فلسفتنا وقيمنا كمبادرة شبابية مجتمعية في ماوسة، معسكر.",
      "about.heroDesc": "مَسار مبادرة شبابية مجتمعية في ماوسة، معسكر — مجموعة صغيرة من الشباب تحوّل الأفكار المحلية إلى تجارب ومشاريع ذات معنى.",
      "about.storyTitle": "قصتنا",
      "about.believeTitle": "ما نؤمن به",
      "about.believeDesc": "الأفكار الجيدة تستحق فرصة حقيقية. حين يتعلم الناس معاً ويتشاركون المهارات ويتحركون بإخلاص، يمكن للجهود المحلية الصغيرة أن تترك أثراً دائماً.",
      "about.areasTitle": "المجالات التي نعمل فيها",
      "about.areasDesc": "خمسة مجالات مترابطة — من التعلّم والتكنولوجيا إلى التطوع والثقافة ومشاريع الشباب. كلٌّ منها يفتح باباً مختلفاً نحو الهدف نفسه: شبابٌ قادرون وواثقون.",
      "about.areasCta": "اكتشف برامجنا ومجالاتنا",
      "involved.kicker": "شارك معنا",
      "involved.meta.title": "شارك معنا | مَسار — مبادرة شبابية مجتمعية",
      "involved.meta.description": "تطوّع، اقترح مبادرة، تعاون مع مَسار، ادعم مشروعاً أو شارك مهاراتك في ماوسة، معسكر.",
      "involved.title": "هناك مكان لك في مَسار",
      "involved.desc": "تبني مَسار مبادراتها الخاصة وترحّب بأفكار المجتمع وطاقته. اختر المسار الذي يناسبك — كل مسار يبدأ برسالة قصيرة.",
      "involved.joinTitle": "كن متطوعاً",
      "involved.joinDesc": "امنح بعض وقتك لمبادرة محلية صغيرة. لا تحتاج خبرة للبدء — فقط التزاماً ورغبة في المساعدة.",
      "involved.joinCta": "انضم متطوعاً",
      "involved.ideaTitle": "اقترح مبادرة",
      "involved.ideaDesc": "لديك فكرة قد تخدم الناس في ماوسة؟ شاركها وسنناقش مدى واقعيتها وكيف نصوغ خطوة أولى.",
      "involved.ideaCta": "شارك فكرتك",
      "involved.collabCardTitle": "تعاون مع مَسار",
      "involved.collabCardDesc": "للجمعيات والمؤسسات والأندية والمهنيين الذين يشاركوننا الروح: لنستكشف تعاوناً عملياً متواضعاً.",
      "involved.collabCardCta": "ابدأ تعاوناً",
      "involved.supportTitle": "ادعم مشروعاً",
      "involved.supportDesc": "يمكن أن يكون الدعم فضاء أو تجهيزات أو خبرة أو مرافقة أو مجرد مساعدة المشروع على الوصول إلى من يستهدفه.",
      "involved.supportCta": "قدّم دعماً",
      "involved.skillsTitle": "شارك مهاراتك",
      "involved.skillsDesc": "تصميم أو إعلام أو تعليم أو تكنولوجيا أو تنظيم أو ترجمة أو أي مهارة عملية — أخبرنا بما تجيده وكيف تحب أن تساعد.",
      "involved.skillsCta": "اعرض مهاراتك",
      "involved.note": "مَسار مبادرة شبابية مجتمعية، وليست شركة ولا مركز تدريب ولا حاضنة أعمال. نكون صادقين بشأن ما نستطيع تقديمه: بعض الأفكار قد تصبح أنشطة، وأخرى قد تبقى حوارات — وسنخبرك دائماً بالنتيجة.",
      "involved.partnerTitle": "شارك مَسار شراكة",
      "involved.partnerDesc": "للشركات والمؤسسات والجمعيات والمهنيين: استكشفوا الاستضافة أو التدريب أو الموارد أو مبادرة مشتركة مع مَسار.",
      "involved.partnerCta": "اطلب شراكة",
      "involved.collabKicker": "الشراكة والتعاون",
      "involved.collabTitle": "اعمل مع مَسار",
      "involved.collabDesc": "نرحّب بالتعاون مع المؤسسات والشركات والجمعيات والمهنيين الراغبين في دعم مبادرة شبابية مجتمعية — استضافة ورشة، مشاركة فضاء أو خبرة، أو بناء مشروع صغير معاً.",
      "involved.collabCta": "استكشف التعاون",
      "partnershipPage.kicker": "الشراكة",
      "partnership.meta.title": "الشراكة | مَسار — مبادرة شبابية مجتمعية",
      "partnership.meta.description": "تعاون أو شارك مَسار — مبادرة شبابية مجتمعية في ماوسة، معسكر. شارك فضاءً أو خبرة أو موارد، أو ابنِ مشروعاً صغيراً معاً.",
      "partnershipPage.title": "الشراكة والتعاون",
      "partnershipPage.desc": "الشراكة مع مَسار تعني دعم مبادرة شبابية مجتمعية محلية — بفضاء أو خبرة أو موارد أو مشروع يُبنى معاً. أخبرنا كيف تودّ المساعدة، وسنشكّل معك خطوة أولى واقعية.",
      "partnershipPage.whoTitle": "من نعمل معهم",
      "partnershipPage.whoDesc": "الشركات والمؤسسات والجامعات والجمعيات والأندية والمهنيون الراغبون في دعم مبادرة شبابية مجتمعية محلية — أو بناء شيء عملي معاً.",
      "partnershipPage.waysTitle": "طرق التعاون",
      "partnershipPage.waysDesc": "يمكن أن يأخذ الدعم أشكالاً عديدة. ابدأ بما يناسب مؤسستك، وسنشكّل التفاصيل معاً:",
      "partnershipPage.step1Title": "1. أخبرنا عنك",
      "partnershipPage.step1Desc": "استخدم استمارة التواصل واختر «التعاون مع مَسار» أو «دعم مشروع». أخبرنا عن مؤسستك والتعاون الذي تتصوره.",
      "partnershipPage.step2Title": "2. نناقش الملاءمة",
      "partnershipPage.step2Desc": "نردّ ونتحدث عن الحاجات والتوقيت وما يستطيع كل طرف تقديمه فعلاً. دون وعود مضخّمة.",
      "partnershipPage.step3Title": "3. نشكّل الخطوة التالية",
      "partnershipPage.step3Desc": "عند وجود ملاءمة، نتفق على خطوة تالية صغيرة وواضحة — ورشة أو فضاء أو مبادرة مشتركة — ونبني منها.",
      "faq.kicker": "الأسئلة الشائعة",
      "faq.meta.title": "الأسئلة الشائعة | مَسار — مبادرة شبابية مجتمعية",
      "faq.meta.description": "أجوبة عن مَسار: من نحن، كيف تشارك، تقترح مبادرة، تتعاون معنا، وكيف تُعالَج بياناتك.",
      "terms.title": "شروط الاستخدام",
      "terms.meta.title": "شروط الاستخدام | مَسار",
      "terms.meta.description": "شروط استخدام موقع مَسار — كيفية استخدام هذا الموقع واستمارة التواصل فيه.",
      "terms.updated": "آخر تحديث: ديسمبر 2026",
      "terms.lede": "تشرح هذه الشروط كيفية استخدام موقع مَسار. باستخدامك هذا الموقع فأنت توافق عليها.",
      "terms.s1Title": "1. استخدام هذا الموقع",
      "terms.s1Desc": "يمكنك تصفح هذا الموقع واستخدام استمارة التواصل لاستفسارات حقيقية حول مَسار. يرجى عدم إساءة استخدام الاستمارة أو إرسال معلومات خاطئة أو محاولة تعطيل الموقع.",
      "terms.s2Title": "2. المحتوى ومعلومات البرامج",
      "terms.s2Desc": "تعمل مَسار بشفافية. يصف المحتوى حول البرامج في هذا الموقع المجالات والأنشطة التي نقدمها، وقد يُحدَّث مع نمو المبادرة.",
      "terms.s3Title": "3. الروابط الخارجية",
      "terms.s3Desc": "يرتبط هذا الموقع بقنوات التواصل الاجتماعي الرسمية لنا. لسنا مسؤولين عن محتوى المواقع الخارجية، والرابط لا يعني تبنياً أو تأييداً.",
      "terms.s4Title": "4. الخصوصية",
      "terms.s4Desc": "يُشرح التعامل مع التفاصيل التي ترسلها عبر استمارة التواصل في سياسة الخصوصية الخاصة بنا.",
      "terms.s5Title": "5. تغييرات هذه الشروط",
      "terms.s5Desc": "قد نحدّث هذه الشروط من وقت لآخر. والنسخة المعروضة في هذه الصفحة هي السارية.",
      "terms.s6Title": "6. التواصل",
      "terms.s6Desc": "أسئلة حول هذه الشروط؟ تواصل معنا عبر صفحة التواصل.",
      "nav.lang": "English",
      "nav.mobileAria": "تنقل الهاتف",
      "rail.aria": "اكتشف مَسار",
      "rail.navAria": "أقسام الصفحة",
      "drawer.aria": "اكتشف مَسار",
      "drawer.close": "إغلاق القائمة",
      "hero.journeyAria": "كيف نعمل",

      "hero.eyebrow": "مَسار — مبادرة شبابية مجتمعية · ماوسة، معسكر",
      "hero.line1": "بدايات صغيرة.",
      "hero.line2": "أثر أوسع.",
      "hero.desc": "مَسار مبادرة شبابية مجتمعية في ماوسة، معسكر. نحوّل الأفكار المحلية إلى تجارب ومشاريع ذات معنى — والتكنولوجيا والابتكار جزء أساسي من عملنا، إلى جانب الشباب والأطفال والثقافة والمجتمع.",
      "hero.ctaPrimary": "اقترح مبادرة",
      "hero.ctaSecondary": "اكتشف مَسار",
      "hero.ctaAreas": "ما نقوم به",
      "hero.ctaDiscover": "اكتشف مَسار",
      "hero.ctaInitiatives": "اكتشف مبادراتنا",
      "hero.ctaInvolved": "شارك معنا",
      "hero.journeyLabel": "كيف تنمو الفكرة",
      "hero.step1": "01 — فكرة محلية",
      "hero.card1Title": "فكرة من المجتمع",
      "hero.step2": "02 — تجربة مشتركة",
      "hero.card2Title": "تعلّم ومهارات وتجارب",
      "hero.step3": "03 — مبادرة",
      "hero.card3Title": "مشروع بأثر أوسع",
      "hero.journeyFooter": "بدايات صغيرة. أثر أوسع.",
      "home.ctaPropose": "اقترح مبادرة",
      "home.ctaVolunteer": "تطوّع / شارك معنا",
      "how.kicker": "كيف نعمل",
      "how.title": "من فكرة محلية إلى تجربة مشتركة",
      "how.desc": "نتعلّم بالممارسة معاً. كل نشاط أو مشروع يُصاغ خطوة بخطوة مع الناس الذين يُفترض أن يخدمهم.",
      "how.s1Title": "نستمع ونبدأ ببساطة",
      "how.s1Desc": "نتحدث مع الشباب والأطفال والعائلات والمتطوعين عما يساعد فعلاً، ونبدأ بما هو ممكن اليوم.",
      "how.s2Title": "نتعلّم ونتقاسم المهارات",
      "how.s2Desc": "ورش تطبيقية ومرافقة وتطوع تساعد الناس على بناء الثقة وتحويل الفكرة إلى خطة واقعية.",
      "how.s3Title": "نُطلق ونتعلّم ونواصل",
      "how.s3Desc": "فرق صغيرة تجرّب الفكرة مع المجتمع، تتأمل فيما ينجح، ثم تسلّمها لتواصل النمو.",
      "how.cta": "اكتشف كيف تشارك",

      "philosophy.kicker": "فلسفتنا",
      "philosophy.title": "بدايات صغيرة، تُبنى معاً",
      "philosophy.desc": "نؤمن أن الأثر ذا المعنى لا يبدأ كبيراً غالباً. يبدأ بسؤال، أو نشاط صغير، أو قلة من الناس الملتزمين — وبصدقٍ في التعلّم أثناء الطريق.",
      "philosophy.quote": "لا ندّعي أننا نملك كل الإجابات. نستمع، ونجرّب، ونتعلّم، ونبني مع مجتمعنا.",
      "philosophy.p1Title": "الناس أولاً",
      "philosophy.p1Desc": "تُصاغ الأنشطة حسب الحاجات الحقيقية، لا حسب المظاهر.",
      "philosophy.p2Title": "نتعلّم بالممارسة",
      "philosophy.p2Desc": "نقدّر التجربة العملية أكثر من الوعود الكبيرة.",
      "philosophy.p3Title": "ننمو بصدق",
      "philosophy.p3Desc": "نشارك فقط ما هو حقيقي، وندع عملنا يتحدث خطوة بخطوة.",
      "philosophy.cta": "المزيد عن مَسار",

      "about.title": "عن مَسار",
      "about.text": "نحن مبادرة شبابية مجتمعية، لا شركة ولا مؤسسة كبيرة. بدأت مَسار بمجموعة صغيرة من الشباب في ماوسة أرادوا التعلّم والإبداع والمساهمة، ونمت لتصبح فضاءً تتحول فيه الأفكار إلى تجارب مشتركة ومشاريع مجتمعية.",
      "about.story": "بدأت مَسار بمجموعة صغيرة من الشباب في ماوسة، معسكر، أرادوا التعلّم معاً وفعل شيء نافع لمجتمعهم. لم يكن هناك مبنى كبير ولا ميزانية ضخمة — فقط أفكار ومهارات ورغبة في البدء.",
      "about.story2": "اخترنا اسماً يعني «الطريق»: مسار بسيط من الفكرة إلى التجربة، ومن التجربة إلى مشروع يخدم الناس. خطوة بخطوة، ومع المجتمع من حولنا، يواصل هذا المسار نموه.",
      "about.whyTitle": "لماذا توجد مَسار",
      "about.whyDesc": "هناك طاقة كبيرة في مدينتنا — بين الشباب والأطفال والعائلات وكبار السن — لكن الفرص للقاء والتعلّم والتجربة والعمل المشترك ليست دائماً متاحة. توجد مَسار للمساعدة في فتح تلك المساحات وتحويل الطاقة المحلية إلى تجارب عملية ذات معنى.",
      "about.visionTitle": "رؤيتنا",
      "about.visionDesc": "مجتمع محلي متصل يتعلّم فيه الشباب والأطفال والعائلات ويبدعون ويحوّلون الأفكار المحلية إلى مشاريع ذات معنى — وحيث يمكن للبدايات الصغيرة أن تقود إلى أثر أوسع.",
      "about.missionTitle": "رسالتنا",
      "about.missionDesc": "أن نصنع تجارب ومبادرات عملية تساعد الناس على التعلّم والتعبير وخدمة مجتمعهم — بدءاً من ماوسة ونمواً خطوة بخطوة.",
      "about.philosophyTitle": "فلسفتنا",
      "about.philosophyShort": "نبدأ صغيراً، ونبقى قريبين من الناس، ونتعلّم بالممارسة، ونبني مع المجتمع لا من أجله فقط.",
      "about.philosophyDesc": "نؤمن أن الأثر ذا المعنى لا يبدأ كبيراً غالباً. نبدأ من حاجات محلية حقيقية، ونجرّب أشياء بسيطة، ونتأمل بصدق فيما ينجح، ونتحسّن مع الطريق. نقدّر التجربة العملية أكثر من المظاهر، والشراكة أكثر من الوعود.",
      "about.valuesTitle": "قيمنا",
      "about.valuesDesc": "الإخلاص والتعلم والتعاون والمبادرة والمسؤولية هي ما يوجّه عملنا ونمونا.",
      "about.value1": "الإخلاص — نتحدث بصدق عما نستطيع فعله وما لا نستطيعه.",
      "about.value2": "التعلّم — نبقى فضوليين ونتقاسم المعرفة ونتعلم من كل تجربة.",
      "about.value3": "التعاون — نبني مع الناس ونستمع إليهم ونرحّب بأفكارهم.",
      "about.value4": "المبادرة — نبدأ بما هو ممكن اليوم بدل انتظار الظروف المثالية.",
      "about.value5": "المسؤولية — نعتني بالثقة التي يضعها الناس فينا.",
      "about.stageTitle": "أين نحن الآن",
      "about.stageDesc": "نحن مبادرة شبابية مجتمعية في مرحلة مبكرة في ماوسة: نتعلّم معاً، وننظّم أنشطتنا الأولى، ونفتح حوارات مع من يرغبون في المساهمة.",
      "about.more": "المزيد عن مَسار",
      "focus.title": "ما نركّز عليه",
      "focus.desc": "أربعة مجالات مترابطة توجّه أنشطتنا. التكنولوجيا والابتكار جزء أساسي من عملنا — وفي إطار غاية إنسانية ومجتمعية أوسع.",
      "pillar.p1.title": "التكنولوجيا والابتكار",
      "pillar.p1.desc": "مهارات رقمية واستخدام آمن وواثق للتكنولوجيا اليومية، وتعرّف مبسّط على الذكاء الاصطناعي والابتكار.",
      "pillar.p2.title": "الشباب والإبداع",
      "pillar.p2.desc": "فضاء للشباب للتعلّم والتعبير والتطوع وتحويل الأفكار إلى مشاريع.",
      "pillar.p3.title": "الأطفال والمجتمع",
      "pillar.p3.desc": "لحظات إبداعية وتعليمية للأطفال والعائلات والجيران — قائمة على العناية والانتماء.",
      "pillar.p4.title": "الثقافة والمبادرات الاجتماعية",
      "pillar.p4.desc": "الثقافة المحلية والتعبير الإبداعي والتطوع والمبادرات التضامنية التي تجمع الناس.",
      "pillar.link": "اكتشف ما نقوم به",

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

      "programs.p1.title": "التكنولوجيا والابتكار الرقمي",
      "programs.p1.long": "التكنولوجيا جزء أساسي من مَسار، وليست إضافة. نساعد الناس على فهم الأدوات الرقمية بلغة بسيطة، واستخدامها بأمان وإبداع، واستكشاف كيف يمكن للابتكار — بما في ذلك الذكاء الاصطناعي — أن يخدم الحياة اليومية والأفكار المحلية.",
      "programs.p1.d1": "أساسيات رقمية للمبتدئين ولكل الأعمار",
      "programs.p1.d2": "الأمان الإلكتروني والخصوصية والوعي بالاحتيال",
      "programs.p1.d3": "ثقافة ذكاء اصطناعي يومية وأدوات رقمية عملية",
      "programs.p1.d4": "التكنولوجيا الإبداعية وحل المشكلات",
      "programs.p1.t1": "المهارات الرقمية",
      "programs.p1.t2": "الأمان الإلكتروني",
      "programs.p1.t3": "الذكاء الاصطناعي والابتكار",
      "programs.p2.title": "تطوير الشباب وتمكينهم",
      "programs.p2.long": "نصنع فرصاً عملية للشباب لبناء الثقة وتعلّم مهارات نافعة وأخذ المبادرة — عبر التعلّم بين الأقران والمرافقة والتطوع وفرق المشاريع الصغيرة.",
      "programs.p2.d1": "التطوير الشخصي والثقة بالنفس",
      "programs.p2.d2": "مهارات الدراسة والحياة والتواصل",
      "programs.p2.d3": "المرافقة والتعلّم بين الأقران",
      "programs.p2.d4": "التطوع وأخذ المبادرة",
      "programs.p2.t1": "تمكين الشباب",
      "programs.p2.t2": "المرافقة",
      "programs.p2.t3": "مهارات الحياة",
      "programs.p3.title": "الأطفال والإبداع",
      "programs.p3.long": "يتعلّم الأطفال وينمون باللعب والإبداع والتشجيع. تقدّم أنشطتنا فضاءات آمنة ومبهجة لاستكشاف الأفكار والتعبير عن الذات واكتشاف اهتمامات جديدة.",
      "programs.p3.d1": "ورش إبداعية وأنشطة تطبيقية",
      "programs.p3.d2": "التعلّم عبر اللعب والاستكشاف",
      "programs.p3.d3": "السلامة الرقمية والعادات الصحية للأطفال",
      "programs.p3.d4": "لحظات عائلية ومجتمعية",
      "programs.p3.t1": "الأطفال",
      "programs.p3.t2": "الإبداع",
      "programs.p3.t3": "اللعب والتعلّم",
      "programs.p4.title": "الثقافة والمجتمع",
      "programs.p4.long": "الثقافة والمجتمع يمنحان مَسار دفأها. نحتفي بالهوية المحلية ونشجّع التعبير الإبداعي ونجمع الناس عبر الأيام المفتوحة واللحظات الثقافية والمبادرات التضامنية.",
      "programs.p4.d1": "احتفالات ثقافية ولحظات تراث محلي",
      "programs.p4.d2": "تعبير إبداعي وعروض مجتمعية",
      "programs.p4.d3": "أيام مفتوحة ولقاءات مجتمعية",
      "programs.p4.d4": "التطوع والمبادرات التضامنية",
      "programs.p4.t1": "الثقافة",
      "programs.p4.t2": "المجتمع",
      "programs.p4.t3": "التطوع",
      "programs.p5.title": "المبادرات والمشاريع",
      "programs.p5.long": "تبني مَسار مبادراتها الخاصة وترحّب بأفكار المجتمع. انطلاقاً من حاجة محلية حقيقية، تصوغ فرق صغيرة فكرة بسيطة إلى تجربة أو مشروع — بعناية، خطوة بخطوة، وبأهداف واقعية.",
      "programs.p5.d1": "مختبرات أفكار وصياغة المشكلة",
      "programs.p5.d2": "فرق شبابية صغيرة بنطاق واضح",
      "programs.p5.d3": "مرافقة من الفكرة الأولى حتى الإطلاق",
      "programs.p5.d4": "مشاريع مجتمعية بأهداف واقعية",
      "programs.p5.t1": "المبادرات",
      "programs.p5.t2": "فرق المشاريع",
      "programs.p5.t3": "أثر محلي",


      "programs.meta.title": "ما نقوم به | مَسار — التكنولوجيا والشباب والأطفال والثقافة والمبادرات",
      "programs.meta.description": "المجالات الخمسة المترابطة التي تعمل فيها مَسار في ماوسة، معسكر: التكنولوجيا والابتكار الرقمي، تطوير الشباب، الأطفال والإبداع، الثقافة والمجتمع، والمبادرات والمشاريع.",
      "programs.back": "العودة",
      "programs.title": "ما نقوم به",
      "programs.heroDesc": "مَسار مبادرة شبابية مجتمعية. تصوغ هذه المجالات الخمسة المترابطة أنشطتنا وتجاربنا ومشاريعنا — والتكنولوجيا والابتكار جزء أساسي من كثير مما نقوم به.",
      "programs.details": "ما يمكن أن يشمله هذا المجال",
      "programs.ctaTitle": "لديك فكرة قد تصبح مبادرة؟",
      "programs.ctaDesc": "شاركها معنا. سنستمع، ونناقش ما هو واقعي، ونصوغ خطوة تالية معاً.",
      "programs.ctaBtn": "اقترح مبادرة",
      "programs.journeyCta": "اكتشف مسارنا",

      "journey.meta.title": "مسارنا | مَسار — مبادرة شبابية مجتمعية",
      "journey.meta.description": "اتجاه مَسار: من البدايات المحلية في ماوسة إلى بناء التجارب وتوسيع الفرص وأثر أوسع — خارطة طريق صادقة، لا سجل إنجازات.",
      "journey.kicker": "مسارنا",
      "journey.title": "طريق ينمو خطوة بخطوة",
      "journey.heroDesc": "من مجموعة صغيرة من الشباب في ماوسة إلى دائرة أوسع من التجارب والمشاريع. هذا هو الاتجاه الذي نعمل نحوه — لا قائمة إنجازات.",
      "journey.noteTitle": "ملاحظة عن الصدق",
      "journey.noteDesc": "مَسار في مرحلة مبكرة. لن يُعلن على هذا الموقع إلا ما نستطيع توثيقه من أنشطة ومشاريع وتعاونات. المراحل اللاحقة أدناه هي تطلعات، وليست ادعاءات بما هو موجود بالفعل.",
      "journey.s1Tag": "أين نحن الآن",
      "journey.s1Title": "بدايات محلية",
      "journey.s1Desc": "مجموعة صغيرة من الشباب في ماوسة تبدأ بالتعلّم معاً والاستماع إلى حاجات المجتمع وتجربة أنشطة بسيطة وواقعية في فضاءات محلية.",
      "journey.s2Tag": "الخطوة التالية",
      "journey.s2Title": "بناء التجارب",
      "journey.s2Desc": "بحسب ما تسمح به الفرص، نعمل نحو ورش عملية ومرافقة وتطوع ولحظات إبداعية يكتسب فيها الناس مهارات وثقة معاً.",
      "journey.s3Tag": "ما نعمل نحوه",
      "journey.s3Title": "توسيع الفرص",
      "journey.s3Desc": "هدف نستعد له: طرق أكثر للشباب والأطفال والعائلات في ولاية معسكر للتعلّم والإبداع وقيادة مبادرات محلية.",
      "journey.s4Tag": "تطلع بعيد المدى",
      "journey.s4Title": "أثر أوسع",
      "journey.s4Desc": "رؤيتنا بعيدة المدى: شبكة من المبادرات والتعاونات المجتمعية التي يصل نفعها إلى ما هو أبعد من ماوسة. تحقيق ذلك يعتمد على الناس والشراكات والوقت.",
      "journey.ctaTitle": "كن جزءاً من القصة",
      "journey.ctaDesc": "سواء كانت لديك فكرة أو مهارة أو رغبة بسيطة في المساعدة، فهناك مكان للبدء.",
      "journey.ctaBtn": "شارك معنا",
      "journey.ctaSecondary": "اكتشف ما نقوم به",
      "journey.whyTitle": "كيف تقرأ خارطة الطريق هذه",
      "journey.whyDesc": "المسار اتجاه، لا سجل مكتمل. نشاركه لتعرفوا ما الذي نبنيه نحو — ولتساعدونا في تشكيله معنا.",

      "initiatives.meta.title": "المبادرات والمشاريع | مَسار — مبادرة شبابية مجتمعية",
      "initiatives.meta.description": "مبادرات ومشاريع مَسار المجتمعية الحقيقية في ماوسة، معسكر — تُنشر فقط عند تأكيدها، مع الحالة والفئة المستهدفة والتصنيف والتواريخ.",
      "initiatives.kicker": "المبادرات والمشاريع",
      "initiatives.title": "مبادرات تتشكّل",
      "initiatives.desc": "كمبادرة شبابية مجتمعية، نصنع مشاريعنا الخاصة ونرحّب بأفكار المجتمع. لا تُعرض هنا إلا المبادرات الحقيقية المؤكدة.",
      "initiatives.emptyTitle": "ستظهر مبادراتنا الأولى هنا",
      "initiatives.emptyDesc": "نوثّق عملنا حالياً ونصوغ مشاريعنا الأولى. لم يُنشر شيء بعد — تابعوا قنواتنا الرسمية أو تواصلوا معنا لمشاركة فكرة.",
      "initiatives.emptyCta": "اقترح مبادرة",
      "initiatives.emptyCta2": "شارك معنا",
      "initiatives.audienceLabel": "الفئة المستهدفة",
      "initiatives.categoryLabel": "التصنيف",
      "initiatives.dateLabel": "التاريخ / الفترة",
      "initiatives.status.completed": "مكتمل",
      "initiatives.status.ongoing": "جارٍ",
      "initiatives.status.planned": "مخطّط",
      "initiatives.status.proposed": "مقترح",
      "initiatives.statusesTitle": "ماذا تعني الحالات",
      "initiatives.status.completedDesc": "منجز وموثّق.",
      "initiatives.status.ongoingDesc": "نشط حالياً وتتم متابعته.",
      "initiatives.status.plannedDesc": "متفق عليه ويجري التحضير له، مع تاريخ أو فترة عند توفرها.",
      "initiatives.status.proposedDesc": "فكرة أو اقتراح قيد النقاش — ليس نشاطاً مؤكداً بعد.",
      "initiatives.fieldsTitle": "ما تعرضه بطاقة كل مبادرة",
      "initiatives.field1": "العنوان ووصف موجز",
      "initiatives.field2": "الفئة المستهدفة",
      "initiatives.field3": "التصنيف",
      "initiatives.field4": "الحالة الحالية — مكتمل أو جارٍ أو مخطّط أو مقترح",
      "initiatives.field5": "التاريخ أو الفترة",
      "initiatives.field6": "صور أو وسائط عند توفرها",

      "faq.title": "الأسئلة الشائعة",
      "faq.desc": "أجوبة واضحة قبل أن تشارك أو تقترح فكرة أو تتعاون معنا أو تطرح سؤالاً.",
      "faq.q1": "من يمكنه المشاركة في مَسار؟",
      "faq.a1": "مَسار مفتوح للشباب والطلبة والمتطوعين والمهنيين الراغبين في التعلّم أو المساهمة. وتُصمَّم الأنشطة أيضاً للأطفال والعائلات وكبار السن.",
      "faq.q2": "ما هي مَسار؟",
      "faq.a2": "مَسار مبادرة شبابية مجتمعية في ماوسة، معسكر. تجمع الناس حول التعلّم والتكنولوجيا والإبداع والثقافة والمشاريع المجتمعية — بداية صغيرة ونمواً خطوة بخطوة.",
      "faq.q3": "هل مَسار شركة أو مركز تدريب أو حاضنة أعمال؟",
      "faq.a3": "لا. مَسار مبادرة شبابية مجتمعية، وليست شركة تجارية ولا مركز تدريب ولا حاضنة أعمال. ننظّم أنشطة ومشاريع مجتمعية بالموارد والشراكات المتاحة لنا.",
      "faq.q4": "كيف أقترح مبادرة أو مشروعاً؟",
      "faq.a4": "استخدم استمارة التواصل واختر «اقتراح مبادرة». صف الحاجة، ومن تخدم، وما تتخيله. سنراجع الاقتراح ونرد عليك لمناقشة مدى واقعيته وأول خطوة ممكنة.",
      "faq.q5": "أين تُنظَّم الأنشطة؟",
      "faq.a5": "حالياً في ماوسة، حيث تُقام الأنشطة في فضاءات محلية؛ وقد تُنظَّم بعض الورش عن بُعد عندما يكون ذلك أنسب.",
      "faq.q6": "كيف يمكن لمؤسسة أن تتعاون مع مَسار؟",
      "faq.a6": "اختر «التعاون مع مَسار» أو «دعم مشروع» في استمارة التواصل وأخبرنا عن مؤسستك وما تتصوره — استضافة ورشة، توفير فضاء أو خبرة، دعم مشروع، أو بناء مبادرة معاً.",
      "faq.q7": "كيف تُعالَج بياناتي الشخصية؟",
      "faq.a7": "نستخدم البيانات التي ترسلها فقط للرد على طلبك وتنظيم الأنشطة. لا نبيعها ولا نشاركها لأغراض تسويقية. راجع سياسة الخصوصية للتفاصيل وحقوقك.",
      "faq.q8": "هل المراحل اللاحقة في «مسارنا» منجزة بالفعل؟",
      "faq.a8": "لا. «مسارنا» يصف اتجاهنا. المرحلة الأولى وحدها تعبّر عن واقعنا اليوم؛ أما المراحل اللاحقة فهي تطلعات نعمل نحوها.",

      "contact.title": "لنبدأ حواراً",
      "contact.desc": "اختر المسار الذي يناسبك. أخبرنا قليلاً عنك وعما يدور في ذهنك — نقرأ كل رسالة ونرد بأسرع ما يمكن.",
      "contact.replyNote": "نرد عبر البريد الإلكتروني. إن كنتم تفضّلون اتصالاً هاتفياً، أضيفوا رقمكم واذكروه في رسالتكم.",
      "contact.location": "ماوسة، ولاية معسكر، الجزائر",

      "form.title": "اختر مسارك",
      "form.subtitle": "استمارة واحدة، خمس طرق للمشاركة — أو سؤال عام.",
      "form.pathLabel": "أريد أن...",
      "form.optVolunteer": "أصبح متطوعاً",
      "form.optInitiative": "أقترح مبادرة",
      "form.optCollaborate": "أتعاون مع مَسار",
      "form.optSupport": "أدعم مشروعاً",
      "form.optSkills": "أشارك مهاراتي",
      "form.optGeneral": "أطرح سؤالاً عاماً",
      "form.errorPath": "يرجى اختيار مسار أولاً.",
      "form.name": "الاسم الكامل",
      "form.namePh": "اسمك",
      "form.email": "البريد الإلكتروني",
      "form.emailPh": "you@example.com",
      "form.phone": "الهاتف",
      "form.optional": "(اختياري)",
      "form.phoneHint": "فقط إن كنتم تفضّلون التواصل الهاتفي.",
      "form.phonePh": "+213 ...",
      "form.message": "رسالتك",
      "form.messagePh": "أخبرنا عن فكرتك، أو المساعدة التي يمكنك تقديمها، أو سؤالك...",
      "form.ideaTitle": "عنوان الفكرة",
      "form.ideaTitlePh": "اسم قصير لفكرتك",
      "form.audience": "لمن الفكرة؟",
      "audience.kids": "الأطفال",
      "audience.youth": "الشباب والطلاب",
      "audience.families": "الأسر",
      "audience.seniors": "كبار السن",
      "audience.all": "الجميع",
      "form.skills": "المهارات التي تحب مشاركتها",
      "form.skillsPh": "التصميم، الإعلام، التدريس، التكنولوجيا، التنظيم...",
      "form.availability": "التفرغ",
      "avail.weekends": "عطلة نهاية الأسبوع",
      "avail.weekdays": "أيام الأسبوع",
      "avail.flexible": "مرن",
      "form.org": "المؤسسة أو المجموعة",
      "form.orgPh": "مؤسستك أو مجموعتك، إن وجدت",
      "form.partnerType": "نوع التعاون أو الدعم",
      "form.typePh": "اختر نوعاً",
      "partner.space": "فضاء أو تجهيزات",
      "partner.funding": "رعاية أو تمويل",
      "partner.program": "برنامج أو مشروع مشترك",
      "partner.expertise": "خبرة أو مرافقة",
      "partner.other": "أخرى",
      "form.submit": "إرسال رسالتي",
      "form.sending": "جارٍ الإرسال...",
      "form.note": "نستخدم بياناتك فقط للرد على طلبك، وعند الاقتضاء لتنظيم أنشطة معك. لا نبيعها ولا نشاركها لأغراض تسويقية.",
      "form.privacy": "سياسة الخصوصية",
      "form.success": "شكراً — تم إرسال رسالتك. سنعود إليك في أقرب وقت ممكن.",
      "form.error": "تعذّر إرسال رسالتك. يرجى التحقق من اتصالك والمحاولة مجدداً.",
      "form.errorSetup": "الإرسال غير متاح حالياً. يرجى المحاولة لاحقاً أو مراسلتنا عبر البريد مباشرة.",

      "footer.desc": "مبادرة شبابية مجتمعية في ماوسة، معسكر — تحوّل الأفكار المحلية إلى تجارب ومشاريع ذات معنى في التكنولوجيا والشباب والأطفال والثقافة والمجتمع.",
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
  let drawerCloseTimer = null;
  const reducedMotion = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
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

    const pageKeys = {
      programs: "programs.",
      about: "about.",
      contact: "contact.",
      faq: "faq.",
      "get-involved": "involved.",
      partnership: "partnership.",
      terms: "terms.",
      journey: "journey.",
      initiatives: "initiatives."
    };
    const pagePrefix = (document.body && pageKeys[document.body.dataset.page]) || "";
    const pageTitle = dict[pagePrefix + "meta.title"] || dict["meta.title"];
    const pageDesc = dict[pagePrefix + "meta.description"] || dict["meta.description"];
    document.title = pageTitle;
    document.documentElement.classList.remove("i18n-pending");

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
    const wasClosing = mobileMenu.classList.contains("is-closing");
    if (!wasClosing) lastFocused = document.activeElement;
    if (drawerCloseTimer) {
      window.clearTimeout(drawerCloseTimer);
      drawerCloseTimer = null;
    }
    mobileMenu.classList.remove("is-closing");
    if (drawerOverlay) drawerOverlay.classList.remove("is-closing");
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
    updateMenuLabel();

    if (!wasOpen) {
      mobileMenu.hidden = true;
      if (drawerOverlay) drawerOverlay.hidden = true;
      document.body.classList.remove("drawer-open");
      return;
    }

    const target = lastFocused && lastFocused !== document.body ? lastFocused : menuToggle;
    lastFocused = null;
    if (restoreFocus !== false && target && typeof target.focus === "function") target.focus();

    if (drawerCloseTimer) {
      window.clearTimeout(drawerCloseTimer);
      drawerCloseTimer = null;
    }

    const finish = function () {
      drawerCloseTimer = null;
      mobileMenu.hidden = true;
      if (drawerOverlay) drawerOverlay.hidden = true;
      mobileMenu.classList.remove("is-closing");
      if (drawerOverlay) drawerOverlay.classList.remove("is-closing");
      document.body.classList.remove("drawer-open");
    };

    if (reducedMotion && reducedMotion.matches) {
      finish();
      return;
    }

    mobileMenu.classList.add("is-closing");
    if (drawerOverlay) drawerOverlay.classList.add("is-closing");
    drawerCloseTimer = window.setTimeout(finish, 190);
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
      const active = hashActive || pageActive;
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
    const aliases = { team: "volunteer", partnership: "collaborate" };
    const picked = aliases[value] || value;
    const input = contactForm.querySelector('input[name="path"][value="' + picked + '"]');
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
      const paths = group.dataset.pathFields.split(/\s+/);
      const show = Boolean(activePath) && paths.indexOf(activePath) !== -1;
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
