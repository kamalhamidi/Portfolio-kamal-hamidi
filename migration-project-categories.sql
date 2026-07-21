-- ═══════════════════════════════════════════════════
-- MIGRATION: PROJECT CATEGORIES + HOMEPAGE VISIBILITY
-- Run this in your Supabase SQL Editor (existing databases)
-- ═══════════════════════════════════════════════════

-- Categories/sections for projects (games, web, ia, data, ...)
CREATE TABLE IF NOT EXISTS project_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Link projects to a category + homepage visibility flag
ALTER TABLE projects
  ADD COLUMN IF NOT EXISTS category_id UUID REFERENCES project_categories(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS show_on_home BOOLEAN DEFAULT true;

-- Row Level Security
ALTER TABLE project_categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read project_categories" ON project_categories
  FOR SELECT USING (true);

CREATE POLICY "Auth insert project_categories" ON project_categories
  FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Auth update project_categories" ON project_categories
  FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Auth delete project_categories" ON project_categories
  FOR DELETE TO authenticated USING (true);

-- Optional: starter categories
INSERT INTO project_categories (name, sort_order) VALUES
  ('Web', 0),
  ('Games', 1),
  ('IA', 2),
  ('Data', 3)
ON CONFLICT (name) DO NOTHING;
