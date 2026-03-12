-- ============================================================
--  V2 — Fix total_hours column type
--  Hibernate maps Java Double → DOUBLE PRECISION
--  V1 created it as DECIMAL(5,1) — this corrects it.
-- ============================================================
ALTER TABLE courses
    ALTER COLUMN total_hours TYPE DOUBLE PRECISION
    USING total_hours::DOUBLE PRECISION;
