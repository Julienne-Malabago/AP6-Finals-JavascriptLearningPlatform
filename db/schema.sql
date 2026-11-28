CREATE TABLE IF NOT EXISTS students (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS lesson_progress (
  student_id BIGINT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  lesson_id VARCHAR(100) NOT NULL,
  completed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (student_id, lesson_id)
);
ALTER TABLE students ADD COLUMN IF NOT EXISTS avatar TEXT;

CREATE TABLE IF NOT EXISTS assessment_results (
  student_id BIGINT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  chapter SMALLINT NOT NULL CHECK (chapter BETWEEN 1 AND 3),
  mode TEXT NOT NULL CHECK (mode IN ('drill', 'quiz')),
  answers JSONB NOT NULL,
  score SMALLINT NOT NULL,
  total SMALLINT NOT NULL,
  PRIMARY KEY (student_id, chapter, mode)
);
