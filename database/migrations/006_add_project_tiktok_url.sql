-- Migration 006: Add TikTok video URL and cached oEmbed HTML to projects
ALTER TABLE projects ADD COLUMN IF NOT EXISTS tiktok_url TEXT;
ALTER TABLE projects ADD COLUMN IF NOT EXISTS tiktok_embed_html TEXT;
