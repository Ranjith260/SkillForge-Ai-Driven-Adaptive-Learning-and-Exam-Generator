-- ============================================================
--  SkillForge — Initial Database Schema
--  Migration: V1__init_schema.sql
-- ============================================================

-- ── Users ────────────────────────────────────────────────────
CREATE TABLE users (
    id          BIGSERIAL PRIMARY KEY,
    name        VARCHAR(100)        NOT NULL,
    email       VARCHAR(150) UNIQUE NOT NULL,
    password    VARCHAR(255)        NOT NULL,
    role        VARCHAR(20)         NOT NULL CHECK (role IN ('STUDENT','INSTRUCTOR','ADMIN')),
    status      VARCHAR(20)         NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE','INACTIVE','SUSPENDED')),
    avatar_url  TEXT,
    bio         TEXT,
    created_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ── Courses ──────────────────────────────────────────────────
CREATE TABLE courses (
    id              BIGSERIAL PRIMARY KEY,
    title           VARCHAR(200)  NOT NULL,
    description     TEXT,
    instructor_id   BIGINT        NOT NULL REFERENCES users(id),
    category        VARCHAR(50),
    level           VARCHAR(20)   CHECK (level IN ('BEGINNER','INTERMEDIATE','ADVANCED')),
    price           DECIMAL(8,2)  NOT NULL DEFAULT 0,
    thumbnail_url   TEXT,
    intro_video_url TEXT,
    status          VARCHAR(20)   NOT NULL DEFAULT 'PENDING' CHECK (status IN ('DRAFT','PENDING','PUBLISHED','REJECTED','ARCHIVED')),
    total_modules   INT           DEFAULT 0,
    total_hours     DECIMAL(5,1)  DEFAULT 0,
    created_at      TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at      TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ── Modules ──────────────────────────────────────────────────
CREATE TABLE modules (
    id          BIGSERIAL PRIMARY KEY,
    course_id   BIGINT       NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    title       VARCHAR(200) NOT NULL,
    description TEXT,
    order_index INT          NOT NULL DEFAULT 0,
    created_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ── Lessons ──────────────────────────────────────────────────
CREATE TABLE lessons (
    id              BIGSERIAL PRIMARY KEY,
    module_id       BIGINT       NOT NULL REFERENCES modules(id) ON DELETE CASCADE,
    title           VARCHAR(200) NOT NULL,
    video_url       TEXT,
    video_s3_key    TEXT,
    duration_sec    INT          DEFAULT 0,
    order_index     INT          NOT NULL DEFAULT 0,
    is_preview      BOOLEAN      DEFAULT FALSE,
    created_at      TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ── Course Materials (PDFs, ZIPs, etc.) ──────────────────────
CREATE TABLE materials (
    id          BIGSERIAL PRIMARY KEY,
    course_id   BIGINT       NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    title       VARCHAR(200) NOT NULL,
    file_url    TEXT         NOT NULL,
    file_type   VARCHAR(50),
    file_size   BIGINT,
    created_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ── Enrollments ──────────────────────────────────────────────
CREATE TABLE enrollments (
    id              BIGSERIAL PRIMARY KEY,
    student_id      BIGINT NOT NULL REFERENCES users(id),
    course_id       BIGINT NOT NULL REFERENCES courses(id),
    progress_pct    DECIMAL(5,2) DEFAULT 0,
    enrolled_at     TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    completed_at    TIMESTAMP WITH TIME ZONE,
    UNIQUE (student_id, course_id)
);

-- ── Lesson Progress ───────────────────────────────────────────
CREATE TABLE lesson_progress (
    id              BIGSERIAL PRIMARY KEY,
    enrollment_id   BIGINT NOT NULL REFERENCES enrollments(id) ON DELETE CASCADE,
    lesson_id       BIGINT NOT NULL REFERENCES lessons(id),
    completed       BOOLEAN DEFAULT FALSE,
    watched_sec     INT     DEFAULT 0,
    completed_at    TIMESTAMP WITH TIME ZONE,
    UNIQUE (enrollment_id, lesson_id)
);

-- ── Quizzes ───────────────────────────────────────────────────
CREATE TABLE quizzes (
    id              BIGSERIAL PRIMARY KEY,
    course_id       BIGINT       NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    title           VARCHAR(200) NOT NULL,
    description     TEXT,
    time_limit_sec  INT,
    passing_score   INT          DEFAULT 70,
    max_attempts    INT          DEFAULT 3,
    is_final_exam   BOOLEAN      DEFAULT FALSE,
    created_at      TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ── Questions ────────────────────────────────────────────────
CREATE TABLE questions (
    id              BIGSERIAL PRIMARY KEY,
    quiz_id         BIGINT      NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
    question_text   TEXT        NOT NULL,
    type            VARCHAR(20) NOT NULL DEFAULT 'MCQ' CHECK (type IN ('MCQ','TRUE_FALSE','SHORT_ANSWER','ESSAY')),
    points          INT         DEFAULT 1,
    order_index     INT         DEFAULT 0
);

-- ── Question Options ─────────────────────────────────────────
CREATE TABLE question_options (
    id              BIGSERIAL PRIMARY KEY,
    question_id     BIGINT  NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
    option_text     TEXT    NOT NULL,
    is_correct      BOOLEAN DEFAULT FALSE
);

-- ── Quiz Attempts ────────────────────────────────────────────
CREATE TABLE quiz_attempts (
    id              BIGSERIAL PRIMARY KEY,
    student_id      BIGINT  NOT NULL REFERENCES users(id),
    quiz_id         BIGINT  NOT NULL REFERENCES quizzes(id),
    score           INT,
    max_score       INT,
    passed          BOOLEAN,
    started_at      TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    submitted_at    TIMESTAMP WITH TIME ZONE
);

-- ── Quiz Answers ─────────────────────────────────────────────
CREATE TABLE quiz_answers (
    id              BIGSERIAL PRIMARY KEY,
    attempt_id      BIGINT NOT NULL REFERENCES quiz_attempts(id) ON DELETE CASCADE,
    question_id     BIGINT NOT NULL REFERENCES questions(id),
    selected_option BIGINT REFERENCES question_options(id),
    text_answer     TEXT,
    is_correct      BOOLEAN
);

-- ── Feedback ─────────────────────────────────────────────────
CREATE TABLE feedback (
    id          BIGSERIAL PRIMARY KEY,
    student_id  BIGINT NOT NULL REFERENCES users(id),
    course_id   BIGINT NOT NULL REFERENCES courses(id),
    rating      INT    NOT NULL CHECK (rating BETWEEN 1 AND 5),
    review      TEXT,
    created_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE (student_id, course_id)
);

-- ── Mentor Messages ──────────────────────────────────────────
CREATE TABLE mentor_messages (
    id          BIGSERIAL PRIMARY KEY,
    sender_id   BIGINT NOT NULL REFERENCES users(id),
    receiver_id BIGINT NOT NULL REFERENCES users(id),
    course_id   BIGINT REFERENCES courses(id),
    content     TEXT   NOT NULL,
    read_at     TIMESTAMP WITH TIME ZONE,
    created_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ── Support Tickets ──────────────────────────────────────────
CREATE TABLE support_tickets (
    id          BIGSERIAL PRIMARY KEY,
    user_id     BIGINT      NOT NULL REFERENCES users(id),
    category    VARCHAR(50),
    subject     VARCHAR(200) NOT NULL,
    message     TEXT         NOT NULL,
    status      VARCHAR(20)  DEFAULT 'OPEN' CHECK (status IN ('OPEN','IN_PROGRESS','RESOLVED','CLOSED')),
    created_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ── Activity Logs ────────────────────────────────────────────
CREATE TABLE activity_logs (
    id          BIGSERIAL PRIMARY KEY,
    user_id     BIGINT      REFERENCES users(id),
    event_type  VARCHAR(50) NOT NULL,
    description TEXT,
    ip_address  VARCHAR(45),
    user_agent  TEXT,
    created_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ── Password Reset Tokens ────────────────────────────────────
CREATE TABLE password_reset_tokens (
    id          BIGSERIAL PRIMARY KEY,
    user_id     BIGINT      NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token       VARCHAR(255) NOT NULL UNIQUE,
    expires_at  TIMESTAMP WITH TIME ZONE NOT NULL,
    used        BOOLEAN      DEFAULT FALSE
);

-- ── Refresh Tokens ───────────────────────────────────────────
CREATE TABLE refresh_tokens (
    id          BIGSERIAL PRIMARY KEY,
    user_id     BIGINT      NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token       TEXT        NOT NULL UNIQUE,
    expires_at  TIMESTAMP WITH TIME ZONE NOT NULL,
    revoked     BOOLEAN DEFAULT FALSE
);

-- ── Indexes ──────────────────────────────────────────────────
CREATE INDEX idx_courses_instructor  ON courses(instructor_id);
CREATE INDEX idx_courses_status      ON courses(status);
CREATE INDEX idx_enrollments_student ON enrollments(student_id);
CREATE INDEX idx_enrollments_course  ON enrollments(course_id);
CREATE INDEX idx_lessons_module      ON lessons(module_id);
CREATE INDEX idx_activity_logs_user  ON activity_logs(user_id);
CREATE INDEX idx_activity_logs_time  ON activity_logs(created_at DESC);
CREATE INDEX idx_mentor_msg_receiver ON mentor_messages(receiver_id);

-- ── Seed Admin User ──────────────────────────────────────────
-- Password: Admin@123 (BCrypt encoded, change in production!)
INSERT INTO users (name, email, password, role, status)
VALUES ('SkillForge Admin', 'admin@skillforge.io',
        '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQyCZwnYOEzfaS3Vc5.5MlJzm',
        'ADMIN', 'ACTIVE');
