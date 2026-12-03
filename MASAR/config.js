/**
 * MASAR site configuration
 * ------------------------
 * Replace the placeholder values below with MASAR's official details.
 *
 * Form delivery (Formspree):
 *   1. Create a free form at https://formspree.io
 *   2. Copy the endpoint, e.g. "https://formspree.io/f/abcdwxyz"
 *   3. Paste it in formEndpoint below.
 *   Until a real endpoint is set, the form shows a friendly "not connected" notice.
 *
 * WhatsApp number format: country code + number, digits only (no +, spaces or dashes).
 *   Example: "213551234567"
 */
window.MASAR_CONFIG = {
  /* Contact form endpoint (Formspree) */
  formEndpoint: "",

  /* Public site URL — used in README/deployment notes; update meta tags in index.html too */
  siteUrl: "https://masar.example/",

  whatsappNumber: "213000000000",

  whatsappMessage: {
    en: "Hello MASAR! I'd like to know more about your programs and initiatives.",
    ar: "مرحباً مَسار! أودّ معرفة المزيد عن برامجكم ومبادراتكم."
  },

  social: {
    instagram: "https://www.instagram.com/masar.maoussa",
    facebook: "https://www.facebook.com/masar.maoussa",
    linkedin: "https://www.linkedin.com/company/masar-maoussa",
    x: "https://x.com/masar_maoussa"
  }
};
