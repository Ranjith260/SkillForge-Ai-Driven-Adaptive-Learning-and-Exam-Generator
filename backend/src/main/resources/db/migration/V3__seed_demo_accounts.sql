-- ============================================================
--  V3 — Seed demo accounts
--  Passwords are BCrypt(12) encoded:
--    Admin@123  → admin account
--    Demo@1234  → student / instructor accounts
-- ============================================================

INSERT INTO users (name, email, password, role, status, created_at, updated_at)
VALUES
  -- admin@skillforge.io / Admin@123
  ('Admin User',
   'admin@skillforge.io',
   '$2a$12$cuEAn6BkJW3WRlYJbXbbre7Ixp7SleZ5OeHPMO3yAFfRqjdtNM3.O',
   'ADMIN', 'ACTIVE', NOW(), NOW()),

  -- alice@example.com / Demo@1234
  ('Alice Johnson',
   'alice@example.com',
   '$2a$12$TjB0YPJxBDz.r7hmFCj4XeITtYMTZ7BkHHh36JCi8bxTQOOcLHJyW',
   'STUDENT', 'ACTIVE', NOW(), NOW()),

  -- sarah@example.com / Demo@1234
  ('Dr. Sarah Chen',
   'sarah@example.com',
   '$2a$12$TjB0YPJxBDz.r7hmFCj4XeITtYMTZ7BkHHh36JCi8bxTQOOcLHJyW',
   'INSTRUCTOR', 'ACTIVE', NOW(), NOW())

ON CONFLICT (email) DO NOTHING;
