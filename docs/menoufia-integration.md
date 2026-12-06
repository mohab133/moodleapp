# تكامل منصة جامعة المنوفية

## نتيجة الفحص العام

الرابط المستخدم هو `https://menofia.education`. الصفحة العامة تحمل عنوان “منصة التعلم الإلكتروني - جامعة المنوفية”، وتعرض رابط تطبيق Moodle الرسمي مع `siteurl=https://menofia.education`. كما تذكر الصفحة أن المنصة “Powered by Moodle”، لذلك يمكن استخدام تطبيق Moodle الحالي كأساس بدل بناء نظام تعليمي جديد.

## Web Services

نقطة REST العامة هي:

`https://menofia.education/webservice/rest/server.php`

عند استدعاء `core_webservice_get_site_info` بدون توكن، أعادت المنصة الخطأ `invalidtoken` برسالة `Invalid token - token not found`. هذا يؤكد أن المسار موجود وأن الطلب يحتاج مصادقة؛ لا يعني وحده أن كل الخدمات المطلوبة مفعّلة.

## خطة الربط

سيبقى `moodleapp` مسؤولًا عن تسجيل الدخول والجلسة والتخزين المحلي، وسنستخدم طبقات Moodle الحالية لجلب المواد والأنشطة والمهام والدرجات والإشعارات. إعادة التصميم ستتغير في واجهة العرض والتنقل، لا في مصدر البيانات.

قبل اختبار البيانات الحقيقية نحتاج من مسؤول المنصة تفعيل Web Services للمستخدمين المطلوبين، تفعيل البروتوكول REST، وتحديد طريقة المصادقة المسموح بها. لا ينبغي حفظ كلمة المرور أو التوكن داخل المستودع. أي قيمة حساسة يجب إدخالها عبر إعدادات آمنة أو حساب اختبار مخصص.

## المصادر

- الصفحة الرئيسية: https://menofia.education
- صفحة الدخول: https://menofia.education/login/index.php
- نقطة REST: https://menofia.education/webservice/rest/server.php?wsfunction=core_webservice_get_site_info&moodlewsrestformat=json
