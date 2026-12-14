# Implementation Plan: موقع مَسار V1

Source spec: `spec/SPEC-masar-site-v1.md`

## Overview
بناء موقع ثابت متعدد الصفحات داخل `.preview` على دفعات، مع إبقاء الرئيسية قصيرة وجعل المشاركة والتواصل صفحتين مستقلتين.

## Architecture Decisions
- لا إطار عمل: الصفحات الجديدة تتبع نمط `.legal-topbar` / `.legal-footer` الموجود أصلاً بدل إدخال حقن JS للهيكل المشترك.
- استمارة واحدة (`#contactForm` منطقياً) تُعرض في Contact و Get Involved، ترسل إلى Formspree المُعدّ.
- البيانات غير المتوفرة تظهر صراحةً كعنصر «تُستكمل البيانات القانونية» لا كنص قانوني مُخترَع.

## Task List

### Phase 1 — الأساس والصفحات الأربع
- [ ] Task 1: توحيد التنقل في `index.html` وإضافة أنماط الهيكل المشترك في `styles.css` ومفاتيح EN/AR في `script.js`.
- [ ] Task 2: إنشاء `about.html` (القصة، من نحن، الرؤية/الرسالة/القيم، المرحلة).
- [ ] Task 3: إنشاء `get-involved.html` (انضمام، تطوع، شراكة، دعم أفكار، قسم Partnership & Collaboration + زر).
- [ ] Task 4: إنشاء `contact.html` بالاستمارة متعددة المسارات وتوجيه كل CTAs إليها.

**Checkpoint:** الفحوص الثابتة تمر + التنقل يصل للصفحات الأربع.

### Phase 2 — الصفحات الداعمة
- [ ] Task 5: `discover-programs.html` و `who-we-serve.html` و `partnership.html` و `faq.html` و `terms.html`.
- [ ] Task 6: تحديث `what-we-do.html` و `privacy.html` و `404.html` لتتوافق مع التنقل الجديد.

**Checkpoint:** لا روابط ميتة ولا مفاتيح ترجمة ناقصة.

### Phase 3 — الجاهزية
- [ ] Task 7: تحديث `sitemap.xml` و `robots.txt` و canonical/OG و `config.js` (ملاحظة النطاق) ومكان البيانات القانونية.
- [ ] Task 8: فحص نهائي والتزام محلي على `redesign`.

**Checkpoint:** كل success criteria محققة؛ لا دمج ولا رفع.

## Risks and Mitigations
| الخطر | الأثر | التخفيف |
|---|---|---|
| تكرار الهيدر في صفحات كثيرة | تضارب تنسيق | استخدام نفس أصناف CSS والـpartials اليدوية الموجودة |
| نموذج واحد في صفحتين | تضارب ID | نسخ الاستمارة بمعرّفات مختلفة أو إعادة توجيه Get Involved إلى Contact |
| بيانات قانونية ناقصة | انطباع غير مهني | نص صريح «تُستكمل البيانات القانونية» |

## Open Questions
لا شيء؛ القرارات مُثبّتة في المواصفة.
