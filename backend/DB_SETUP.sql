-- ============================================================
--  Run this in psql as the postgres superuser:
--  psql -U postgres -f DB_SETUP.sql
-- ============================================================

-- 1. Create the database
CREATE DATABASE skillforge;

-- 2. Create the user with a password
--    !! Change 'postgres' to whatever password you use !!
CREATE USER skillforge WITH PASSWORD 'postgres';

-- 3. Grant permissions
GRANT ALL PRIVILEGES ON DATABASE skillforge TO skillforge;

-- 4. Connect and grant schema access
\c skillforge
GRANT ALL ON SCHEMA public TO skillforge;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO skillforge;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO skillforge;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO skillforge;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO skillforge;

-- Done! The Flyway migration will create all tables on first run.
