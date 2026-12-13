# Shark CPanel

لوحة نشر تطبيقات BLACK SHARK.

- `apps.json` — المصدر الوحيد لبيانات التطبيقات (الموقع بيقرأ منه).
- `admin.html` — لوحة النشر: تبويب التطبيقات (تعديل/حذف/إضافة روابط وصورة) وتبويب رفع تطبيق جديد.
- `icons/` — صور التطبيقات المرفوعة من اللوحة.

## الإعداد مرة واحدة

1. GitHub → Settings → Developer settings → Personal access tokens -> Fine-grained tokens -> Generate new token.
2. Repository access: Only select repositories -> `black-shark-eg/Shark-CPanel`.
3. Permissions -> Repository permissions -> Contents: Read and write.
4. انسخ التوكن والصقه في صفحة اللوحة أول مرة. بيتخزن في المتصفح على جهازك بس.

اللوحة بتحفظ مباشرة في الريبو عن طريق GitHub API، ومفيش أي توكن مكتوب في الكود.
