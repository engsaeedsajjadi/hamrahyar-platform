# HAMRAHYAR | همراه‌یار

پلتفرم مدیریت و ارائه خدمات مراقبتی، شخصی و توانبخشی سالمندان؛ شروع عملیاتی از مشهد و توسعه مرحله‌ای در سراسر ایران.

## مدل محصول
- بازارگاه خدمات به‌همراه خدمات مدیریت‌شده مراقبت (Marketplace + Managed Care).
- جذب مراقبان مستقل و نیروهای اختصاصی.
- انتخاب مراقب توسط خانواده یا تخصیص هوشمند سامانه.
- پرداخت پس از هر مراجعه یا قرارداد ماهانه/دوره‌ای.
- وب‌اپلیکیشن خانواده، پنل ارائه‌دهنده و پنل مدیریت؛ اپ موبایل در فاز بعد.

## معماری و فناوری
- Backend: Python 3.12+, FastAPI, SQLAlchemy 2, Alembic, Pydantic.
- Database: PostgreSQL 16؛ PostGIS در مرحله جست‌وجوی مکانی.
- Cache/Queue: Redis؛ پردازش پس‌زمینه در فاز توسعه.
- Frontend: Next.js + TypeScript + Tailwind CSS با پشتیبانی RTL.
- Infrastructure: Docker Compose، GitHub Actions، تست خودکار.

معماری شروع **Modular Monolith** است تا پیچیدگی عملیاتی MVP پایین بماند و مرزبندی ماژول‌ها امکان استخراج سرویس‌ها در آینده را حفظ کند.

## شروع سریع زیرساخت
1. مخزن را clone کنید.
2. فایل نمونه محیط را کپی کنید: `cp .env.example .env` (در PowerShell: `Copy-Item .env.example .env`).
3. مقادیر رمزها را فقط در فایل محلی `.env` تنظیم کنید.
4. اجرا: `docker compose up -d`

این Compose فعلاً PostgreSQL و Redis را راه‌اندازی می‌کند؛ سرویس‌های API و Web در گام‌های بعد اضافه می‌شوند.

## مستندات
- [Product brief](docs/PRODUCT_BRIEF.md)
- [Software requirements (SRS)](docs/SRS.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Data model](docs/DATA_MODEL.md)
- [API conventions](docs/API.md)
- [Roadmap](docs/ROADMAP.md)
- [Security and privacy](docs/SECURITY.md)
- [Development workflow](CONTRIBUTING.md)

## اصول غیرقابل مذاکره
1. کرامت، رضایت آگاهانه، حریم خصوصی و استقلال سالمند در تمام جریان‌های محصول رعایت شود.
2. خدمات پزشکی، پرستاری و اقدامات پرخطر فقط توسط افراد/مراکز دارای مجوز و صلاحیت معتبر ارائه شوند.
3. اطلاعات سلامت و هویتی حداقلی جمع‌آوری و دسترسی‌ها مبتنی بر نقش و رابطه مراقبتی باشند.
4. هیچ پرداخت امانی یا کیف پول قابل برداشت بدون بررسی الزامات حقوقی و مجوزهای لازم پیاده‌سازی نشود.
5. این مخزن در شروع، زیرساخت و مستندات پایه را نگه می‌دارد؛ قابلیت‌های عملیاتی باید همراه تست و بازبینی امنیتی توسعه یابند.

## وضعیت
در حال توسعه — Milestone 0: foundation and repository bootstrap.
