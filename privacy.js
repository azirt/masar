/* MASAR privacy page — bilingual toggle */
(function () {
  "use strict";

  const root = document.documentElement;
  const toggle = document.getElementById("legalLang");

  function safeGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }

  function safeSet(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* storage unavailable */ }
  }

  function setLanguage(lang) {
    const isArabic = lang === "ar";
    const title = isArabic ? "سياسة الخصوصية | مَسار" : "Privacy Policy | MASAR";
    const description = isArabic
      ? "كيف تجمع مَسار البيانات الشخصية المرسلة عبر نموذج التواصل في موقعها وتستخدمها وتحميها."
      : "How MASAR collects, uses and protects the personal data submitted through its website contact form.";

    root.lang = lang;
    root.dir = isArabic ? "rtl" : "ltr";
    document.title = title;
    document.documentElement.classList.remove("i18n-pending");

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) metaDescription.setAttribute("content", description);
    ["og:title", "twitter:title"].forEach(function (key) {
      const meta = document.querySelector('meta[property="' + key + '"], meta[name="' + key + '"]');
      if (meta) meta.setAttribute("content", title);
    });
    ["og:description", "twitter:description"].forEach(function (key) {
      const meta = document.querySelector('meta[property="' + key + '"], meta[name="' + key + '"]');
      if (meta) meta.setAttribute("content", description);
    });
    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute("content", isArabic ? "ar_DZ" : "en_US");

    document.querySelectorAll("[data-en][data-ar]").forEach(function (el) {
      el.textContent = isArabic ? el.dataset.ar : el.dataset.en;
    });
    document.querySelectorAll("[data-en-aria][data-ar-aria]").forEach(function (el) {
      el.setAttribute("aria-label", isArabic ? el.dataset.arAria : el.dataset.enAria);
    });

    if (toggle) {
      const label = isArabic ? "English" : "العربية";
      const aria = isArabic ? "Switch to English" : "التبديل إلى العربية";
      const span = toggle.querySelector("span");
      if (span) span.textContent = label;
      toggle.setAttribute("aria-label", aria);
    }

    safeSet("masar-lang", lang);
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      setLanguage(root.lang === "ar" ? "en" : "ar");
      try {
        const url = new URL(window.location.href);
        if (url.searchParams.has("lang")) {
          url.searchParams.delete("lang");
          window.history.replaceState(null, "", url.pathname + url.search + url.hash);
        }
      } catch (e) { /* history unavailable */ }
    });
  }

  document.querySelectorAll("[data-back]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      if (window.history.length > 1) { event.preventDefault(); window.history.back(); }
    });
  });

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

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
})();
