# B1_service | وب‌سایت تعمیرگاه تخصصی خودرو

وب‌سایت تک‌صفحه‌ای، واکنش‌گرا و فارسی (RTL) برای **B1_service**؛ تعمیرگاه تخصصی خودرو در اصفهان.

## ویژگی‌ها

- طراحی اختصاصی با پالت مشکی عمیق، ذغالی و طلایی فلزی
- کاملاً استاتیک و مناسب GitHub Pages
- بدون فریم‌ورک، بدون CDN و بدون وابستگی خارجی (به‌جز نقشه گوگل)
- فونت فارسی Vazirmatn به‌صورت محلی
- منوی موبایل دسترس‌پذیر، اسکرول نرم و احترام به `prefers-reduced-motion`
- فرم درخواست نوبت با اعتبارسنجی کامل سمت کاربر (بدون ارسال به سرور)
- سئوی کامل: متادیتا، Open Graph، JSON-LD، sitemap و robots

## ساختار پروژه

```text
.
├── index.html
├── assets/
│   ├── css/styles.css
│   ├── js/main.js
│   ├── fonts/
│   │   ├── Vazirmatn-Variable.woff2
│   │   └── OFL.txt
│   └── images/
│       ├── hero-car.webp / hero-car.jpg
│       ├── workshop-mechanic.webp
│       ├── diagnostics-laptop.webp
│       ├── brake-service.webp
│       ├── og-cover.jpg
│       ├── favicon.svg
│       ├── apple-touch-icon.png
│       └── CREDITS.md
├── robots.txt
├── sitemap.xml
├── .nojekyll
└── README.md
```

## اجرای محلی

کافی است `index.html` را در مرورگر باز کنید، یا یک سرور ساده محلی اجرا کنید:

```bash
npx serve .
```

## اتصال آینده فرم به PHP و MySQL

فرم در فایل `index.html` با شناسه `appointment-form` قرار دارد و در حال حاضر فقط با جاوااسکریپت اعتبارسنجی می‌شود. هیچ درخواست شبکه‌ای ارسال نمی‌شود و پس از اعتبارسنجی موفق، پیام «ثبت آنلاین نوبت به‌زودی فعال می‌شود» نمایش داده می‌شود.

برای اتصال به بک‌اند:

1. مقدار `action="#"` را به مسیر فایل PHP تغییر دهید (مثلاً `action="submit-appointment.php"`).
2. در صورت نیاز `novalidate` را حفظ کنید تا اعتبارسنجی سمت کاربر فعال بماند؛ اعتبارسنجی سمت سرور نیز الزامی است.
3. نام فیلدهای آماده:

| نام فیلد | شناسه | الزامی |
| --- | --- | --- |
| `full_name` | `full-name` | بله |
| `mobile` | `mobile` | بله |
| `vehicle_brand` | `vehicle-brand` | بله |
| `vehicle_model` | `vehicle-model` | خیر |
| `vehicle_year` | `vehicle-year` | خیر |
| `service_type` | `service-type` | بله |
| `problem_description` | `problem-description` | خیر |

برای جلوگیری از ارسال واقعی فرم پیش از آماده‌شدن بک‌اند، شنونده `submit` در `assets/js/main.js` را حفظ کنید و فقط در صورت نیاز آن را تغییر دهید.

## انتشار روی GitHub Pages

- Branch: `main`
- Folder: `/ (root)`
- آدرس سایت: <https://reza11ta.github.io/B1_service/>

## تصاویر و فونت

- فونت Vazirmatn تحت مجوز SIL Open Font License (فایل `assets/fonts/OFL.txt`).
- منابع تصاویر نمایشی در `assets/images/CREDITS.md` ذکر شده است.
- تصاویر خودرو، کارگاه و تعمیرات جنبه نمایشی دارند و در صورت تمایل می‌توان آن‌ها را با عکس‌های واقعی مجموعه جایگزین کرد.
