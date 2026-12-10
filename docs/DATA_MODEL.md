# مدل داده اولیه

این مدل نقطه شروع است و در migrationها به‌تدریج دقیق می‌شود.

## هویت و خانواده
- users(id, phone, email, password_hash, status, created_at)
- families(id, title, created_by, created_at)
- family_members(id, family_id, user_id, role, status)
- elderly_profiles(id, family_id, first_name, last_name, birth_date, notes, status)
- elderly_addresses(id, elderly_id, title, address_text, latitude, longitude, is_default)
- elderly_consents(id, elderly_id, consent_type, granted_by, granted_at, revoked_at)
- elderly_emergency_contacts(id, elderly_id, name, phone, relationship)

## ارائه‌دهندگان
- providers(id, user_id, provider_kind, bio, status)
- provider_documents(id, provider_id, document_type, storage_key, status, expires_at)
- provider_skills(id, provider_id, service_id, verified_at)
- provider_service_areas(id, provider_id, area_code)
- provider_availability(id, provider_id, weekday, start_time, end_time)

## کاتالوگ و سفارش
- service_categories(id, parent_id, title, is_active)
- services(id, category_id, code, title, description, duration_minutes, risk_level, requires_verified_skill, is_active)
- service_pricing(id, service_id, pricing_unit, base_amount, currency, effective_from, effective_to)
- care_orders(id, family_id, elderly_id, status, assignment_mode, scheduled_at, address_id, total_amount)
- care_order_items(id, order_id, service_id, quantity, unit_amount, notes)
- care_order_assignments(id, order_id, provider_id, status, assigned_at)
- care_contracts(id, order_id, billing_cycle, starts_at, ends_at, status)

## اجرا، مالی و حسابرسی
- care_visits(id, order_id, provider_id, scheduled_start, actual_start, actual_end, status)
- care_checklists(id, visit_id, template_version, completed_at)
- care_checklist_items(id, checklist_id, item_code, status, note)
- care_reports(id, visit_id, summary, visible_to_family, created_at)
- incident_reports(id, visit_id, severity, description, status)
- payments(id, order_id, amount, currency, gateway, gateway_reference, status)
- provider_payouts(id, provider_id, amount, status, settled_at)
- audit_logs(id, actor_user_id, action, resource_type, resource_id, created_at, metadata)

## قیود مهم
- همه مبالغ با واحد پول مشخص و نوع عدد صحیح ذخیره شوند؛ واحد نمایش (ریال/تومان) صریح باشد.
- وضعیت‌ها با enum یا جدول مرجع کنترل شوند.
- حذف پرونده/سوابق حساس تابع سیاست نگهداری داده و الزامات حقوقی باشد.
- برای داده حساس، دسترسی و مشاهده نیز Audit شود.
