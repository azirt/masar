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
  formEndpoint: "https://formspree.io/f/maejwoze",

  /* Public site URL — keep in sync with canonical/OG tags, sitemap.xml and robots.txt.
     Temporary GitHub Pages URL until the official short domain is available; then update every canonical/OG/sitemap/robots reference together. */
  siteUrl: "https://azirt.github.io/masar/",

  /* Leave empty until the official number is available — the button stays hidden. */
  whatsappNumber: "",

  /* Public contact email — shown in the contact section when set. */
  email: "masar.orga@gmail.com",

  whatsappMessage: {
    en: "Hello MASAR! I'd like to know more about your initiatives.",
    ar: "مرحباً مَسار! أودّ معرفة المزيد عن مبادراتكم."
  },

  /* Leave a network empty ("") to hide its icon until the official page exists. */
  social: {
    instagram: "https://www.instagram.com/masar.orga",
    facebook: "https://www.facebook.com/profile.php?id=61597193112754",
    tiktok: "https://www.tiktok.com/@masar.org"
  }
};
