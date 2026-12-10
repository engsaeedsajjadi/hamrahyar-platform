# معماری سامانه

## الگوی معماری
Modular Monolith با جداسازی لایه‌های API، application/use-cases، domain و infrastructure. هر ماژول مالک منطق و مدل‌های خود است؛ ارتباط بین ماژول‌ها از طریق interface یا domain event انجام می‌شود.

## اجزای منطقی
- Web: Next.js، TypeScript، Tailwind، RTL.
- API: FastAPI، Pydantic، SQLAlchemy 2.
- Persistence: PostgreSQL؛ PostGIS پس از تثبیت نیازهای مکانی.
- Cache/queue: Redis؛ worker برای اعلان‌ها و کارهای زمان‌بر.
- Object storage: فضای سازگار با S3 برای مدارک؛ فایل خصوصی و لینک امضاشده کوتاه‌عمر.
- Observability: structured logs، metrics، tracing و error reporting.

## ماژول‌های دامنه
identity, access, families, elderly, providers, verification, catalog, pricing, matching, orders, contracts, scheduling, visits, reports, incidents, payments, settlements, notifications, support, reviews, administration.

## اصول طراحی
- API-first و قرارداد OpenAPI.
- تراکنش DB برای تغییرات چندمرحله‌ای حساس.
- Outbox pattern برای انتشار قابل اطمینان رویدادها در صورت نیاز.
- عدم اعتماد به قیمت یا نقش ارسال‌شده از کلاینت؛ محاسبه و اعتبارسنجی سمت سرور.
- فایل‌ها و مدارک خارج از public bucket.
