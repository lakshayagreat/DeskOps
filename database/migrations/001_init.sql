-- Users
CREATE TABLE IF NOT EXISTS users (
  id            SERIAL PRIMARY KEY,
  name          TEXT NOT NULL,
  email         TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role          TEXT NOT NULL DEFAULT 'member'
                CHECK (role IN ('admin','agent','member','viewer')),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Tickets
CREATE TABLE IF NOT EXISTS tickets (
  id           SERIAL PRIMARY KEY,
  title        TEXT NOT NULL,
  description  TEXT NOT NULL DEFAULT '',
  status       TEXT NOT NULL DEFAULT 'open'
               CHECK (status IN ('open','in_progress','resolved','closed')),
  priority     TEXT NOT NULL DEFAULT 'medium'
               CHECK (priority IN ('low','medium','high','critical')),
  category     TEXT NOT NULL DEFAULT 'general',
  created_by   INT REFERENCES users(id) ON DELETE SET NULL,
  assigned_to  INT REFERENCES users(id) ON DELETE SET NULL,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Comments
CREATE TABLE IF NOT EXISTS ticket_comments (
  id          SERIAL PRIMARY KEY,
  ticket_id   INT NOT NULL REFERENCES tickets(id) ON DELETE CASCADE,
  author_id   INT REFERENCES users(id) ON DELETE SET NULL,
  body        TEXT NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Environments (for the Environment Overview page)
CREATE TABLE IF NOT EXISTS environments (
  id          SERIAL PRIMARY KEY,
  name        TEXT UNIQUE NOT NULL CHECK (name IN ('dev','uat','prod')),
  status      TEXT NOT NULL DEFAULT 'unknown',
  url         TEXT,
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Deployments (Deployment History page)
CREATE TABLE IF NOT EXISTS deployments (
  id            SERIAL PRIMARY KEY,
  environment   TEXT NOT NULL CHECK (environment IN ('dev','uat','prod')),
  version       TEXT NOT NULL,
  git_sha       TEXT NOT NULL,
  image_tag     TEXT NOT NULL,
  status        TEXT NOT NULL CHECK (status IN ('success','failed','in_progress')),
  deployed_by   TEXT,
  deployed_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_tickets_status   ON tickets(status);
CREATE INDEX IF NOT EXISTS idx_tickets_priority ON tickets(priority);
CREATE INDEX IF NOT EXISTS idx_deployments_env  ON deployments(environment);

INSERT INTO environments (name, status, url) VALUES
  ('dev','unknown',NULL),
  ('uat','unknown',NULL),
  ('prod','unknown',NULL)
ON CONFLICT (name) DO NOTHING;
