/* MASAR landing page interactions */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  const i18n = {
    en: {
      "a11y.skip": "Skip to content",
      "common.tagline": "From Idea to Impact",
      "nav.about": "About Masar",
      "nav.focus": "Our Focus Areas",
      "nav.categories": "Categories",
      "nav.expansion": "Future Expansion",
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
      "form.submit": "Send my request",
      "form.note": "By sending, you agree that MASAR may contact you about your request. We never share your details.",
      "form.success": "Thank you — your request is ready. Our team will be in touch soon.",

      "footer.desc": "A youth-led community tech initiative turning local ideas into training, awareness and lasting projects.",
      "footer.location": "Maoussa, Mascara Province, Algeria",
      "footer.explore": "Explore",
      "footer.getInvolved": "Get involved",
      "footer.follow": "Follow MASAR",
      "footer.socialNote": "Official channels — links coming soon.",
      "footer.rights": "All rights reserved."
    },

    ar: {
      "a11y.skip": "تخطَّ إلى المحتوى",
      "common.tagline": "من الفكرة إلى الأثر",
      "nav.about": "عن مَسار",
      "nav.focus": "مجالات تركيزنا",
      "nav.categories": "الفئات",
      "nav.expansion": "التوسع المستقبلي",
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
      "form.submit": "إرسال طلبي",
      "form.note": "بإرسالك، توافق على أن يتواصل مَسار معك بشأن طلبك. لا نشارك بياناتك.",
      "form.success": "شكراً — طلبك جاهز. سيتواصل معك فريقنا قريباً.",

      "footer.desc": "مبادرة مجتمعية تقنية يقودها الشباب، تحوّل الأفكار المحلية إلى تدريب وتوعية ومشاريع مستدامة.",
      "footer.location": "ماوسة، ولاية مسكرة، الجزائر",
      "footer.explore": "استكشف",
      "footer.getInvolved": "شارك معنا",
      "footer.follow": "تابع مَسار",
      "footer.socialNote": "القنوات الرسمية — الروابط قريباً.",
      "footer.rights": "جميع الحقوق محفوظة."
    }
  };

  const root = document.documentElement;
  const langToggle = document.getElementById("langToggle");
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const header = document.querySelector(".site-header");
  const contactForm = document.getElementById("contactForm");
  const formSuccess = document.getElementById("formSuccess");
  const pathError = document.getElementById("pathError");

  function safeGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }

  function safeSet(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* storage unavailable */ }
  }

  function setLanguage(lang) {
    const dict = i18n[lang] || i18n.en;
    const isArabic = lang === "ar";

    root.lang = lang;
    root.dir = isArabic ? "rtl" : "ltr";
    document.title = isArabic ? "مَسار | من الفكرة إلى الأثر" : "MASAR | From Idea to Impact";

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
  const sectionIds = ["about", "focus", "audiences", "ecosystem", "contact"];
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

  /* Hero CTA preselects the matching form path */
  document.querySelectorAll("[data-select-path]").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      const input = contactForm && contactForm.querySelector('input[name="path"][value="' + trigger.dataset.selectPath + '"]');
      if (input) input.checked = true;
    });
  });

  /* Contact form */
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const dict = i18n[root.lang === "ar" ? "ar" : "en"];

      if (!contactForm.checkValidity()) {
        if (!contactForm.querySelector('input[name="path"]:checked') && pathError) {
          pathError.textContent = dict["form.errorPath"];
          pathError.hidden = false;
        }
        contactForm.reportValidity();
        return;
      }

      if (pathError) pathError.hidden = true;
      if (formSuccess) {
        formSuccess.hidden = false;
        formSuccess.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      contactForm.reset();
    });

    contactForm.querySelectorAll('input[name="path"]').forEach(function (input) {
      input.addEventListener("change", function () {
        if (pathError) pathError.hidden = true;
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
