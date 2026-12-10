# قرارداد API

- Prefix: `/api/v1`
- Payload: JSON با UTF-8.
- زمان‌ها: ISO 8601 با timezone؛ ذخیره‌سازی UTC.
- خطاها: ساختار یکنواخت شامل `code`, `message`, `details`, `request_id`.
- Pagination: `limit` و `cursor`؛ سقف limit سمت سرور.
- Authentication: access token کوتاه‌عمر و refresh rotation؛ cookie امن برای وب در صورت انتخاب معماری نهایی.
- Authorization: کنترل نقش به‌تنهایی کافی نیست؛ مالکیت family و ارتباط با elderly نیز باید بررسی شود.

## مسیرهای هدف
- POST /auth/register, /auth/login, /auth/refresh, /auth/logout
- GET/POST /families
- GET/POST /elderly
- GET /services, GET /services/{id}
- GET/POST /providers
- POST /care-orders, GET /care-orders/{id}, POST /care-orders/{id}/confirm
- POST /care-orders/{id}/assignments
- POST /visits/{id}/start, POST /visits/{id}/complete
- POST /payments/checkout, POST /payments/webhook
- GET /reports/elderly/{id}

## الزامات
- endpointهای تغییردهنده وضعیت باید idempotency یا کنترل تکرار داشته باشند.
- webhook درگاه با امضای معتبر و تطبیق مبلغ/شناسه سفارش بررسی شود.
- هیچ داده حساس سالمند در URL، log عمومی یا پیام خطای خام قرار نگیرد.
