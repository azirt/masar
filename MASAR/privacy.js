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
    root.lang = lang;
    root.dir = isArabic ? "rtl" : "ltr";
    document.title = isArabic ? "سياسة الخصوصية | مَسار" : "Privacy Policy | MASAR";

    document.querySelectorAll("[data-en][data-ar]").forEach(function (el) {
      el.textContent = isArabic ? el.dataset.ar : el.dataset.en;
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
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  setLanguage(safeGet("masar-lang") === "ar" ? "ar" : "en");
})();
