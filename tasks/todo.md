# Tasks — موقع مَسار V1

- [x] Task 1: توحيد التنقل + أنماط الهيكل المشترك + مفاتيح الترجمة
  - Acceptance: Home/About/What We Do/Get Involved/Contact في كل صفحة، CTA واضح، لا مفاتيح يتيمة
  - Verify: `node --check script.js` + فحص المفاتيح + فحص الروابط
  - Files: `index.html`, `styles.css`, `script.js`
- [x] Task 2: صفحة `about.html`
  - Acceptance: القصة، من نحن، الرؤية/الرسالة/القيم، مرحلة التأسيس
  - Verify: فحص الوسوم والترجمة + فتح الملف
  - Files: `about.html`, `script.js`, `styles.css`
- [x] Task 3: صفحة `get-involved.html`
  - Acceptance: أربع طرق مشاركة + Partnership & Collaboration + زر Explore Partnership Opportunities
  - Verify: فحص الروابط والترجمة
  - Files: `get-involved.html`, `script.js`, `styles.css`
- [x] Task 4: صفحة `contact.html` بالاستمارة
  - Acceptance: أربعة مسارات، إرسال Formspree، حالات نجاح/خطأ، CTA من كل صفحة
  - Verify: فحص JS + فحص الوسوم + فتح الملف
  - Files: `contact.html`, `script.js`, `index.html`
- [x] **Checkpoint 1:** فحوص ثابتة تمر + فحص بصري فعلي لكل الصفحات (0 أخطاء كونسول، لا تجاوز أفقي، عربي RTL، اختيار مسار الاستمارة المسبق يعمل).
- [x] Task 5: الصفحات الداعمة (Discover Programs / Who We Serve / Partnership / FAQ / Terms)
  - Acceptance: خمس صفحات مستقلة بمحتوى مرحلة التأسيس
  - Verify: فحص الوسوم والترجمة والروابط
  - Files: 5 ملفات HTML + `script.js`
- [x] Task 6: مواءمة الصفحات القائمة
  - Acceptance: `what-we-do.html`, `privacy.html`, `404.html` تستخدم التنقل الجديد
  - Verify: لا `href="#get-involved"` ولا مفاتيح يتيمة
  - Files: 3 ملفات HTML
- [x] **Checkpoint 2:** فحص ثابت 12 صفحة 0 مشاكل (لا روابط ميتة)
- [x] Task 7: SEO والجاهزية
  - Acceptance: sitemap/canonical/OG/robots محدّثة، مكان واضح للبيانات القانونية، ملاحظة النطاق في config
  - Verify: فحص ثابت + قائمة الصفحات في sitemap
  - Files: `sitemap.xml`, `config.js`, عدة HTML
- [x] Task 8: فحص نهائي + التزام محلي
  - Acceptance: success criteria كلها محققة
  - Verify: كل الفحوص + `git diff --check` + `git log`
  - Files: لا ملفات جديدة

## Done when
كل عناصر checklist أعلاه مُنجزة، والتزام محلي على `redesign`، ولا دمج ولا رفع.
