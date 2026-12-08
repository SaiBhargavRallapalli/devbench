-- Tool rating votes. One row per (tool_slug, voter_hash); re-voting updates
-- the existing row. voter_hash is a salted SHA-256 of IP+UA, never raw PII.
CREATE TABLE IF NOT EXISTS tool_votes (
  tool_slug  TEXT NOT NULL,
  voter_hash TEXT NOT NULL,
  rating     INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (tool_slug, voter_hash)
);
CREATE INDEX IF NOT EXISTS idx_tool_votes_slug ON tool_votes (tool_slug);
