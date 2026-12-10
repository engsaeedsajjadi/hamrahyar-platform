# راه‌اندازی محیط توسعه محلی

## پیش‌نیازها
- Git
- Docker Desktop و Docker Compose
- Python 3.12+
- Node.js 22+ و npm

## دریافت پروژه
```powershell
git clone https://github.com/engsaeedsajjadi/hamrahyar-platform.git
cd hamrahyar-platform
Copy-Item .env.example .env
```

مقادیر رمز در `.env` را برای محیط محلی تغییر دهید. فایل `.env` نباید commit شود.

## سرویس‌های زیرساختی
```powershell
docker compose up -d
docker compose ps
```

## اجرای API
```powershell
cd backend
py -3.12 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -e ".[dev]"
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

- Health: http://127.0.0.1:8000/health
- OpenAPI: http://127.0.0.1:8000/docs

## اجرای وب
در ترمینال جداگانه:
```powershell
cd web
npm install
npm run dev
```

وب‌اپ: http://localhost:3000

## تست API
از مسیر `backend`:
```powershell
pytest
ruff check .
```

این نسخه اولیه هنوز migrationهای Alembic، اتصال واقعی session دیتابیس، احراز هویت و جریان سفارش را پیاده‌سازی نکرده است؛ این موارد در milestoneهای بعدی انجام می‌شوند.
