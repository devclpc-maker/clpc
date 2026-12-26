-- Confirmation links are valid for 24 hours.
ALTER TABLE newsletter_subscribers ADD COLUMN confirmation_expires_at TEXT;

-- Atomic application-level rate limits for public newsletter endpoints.
CREATE TABLE IF NOT EXISTS newsletter_rate_limits (
  bucket_key TEXT PRIMARY KEY,
  request_count INTEGER NOT NULL DEFAULT 0,
  window_started_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_newsletter_rate_limits_window
  ON newsletter_rate_limits(window_started_at);
