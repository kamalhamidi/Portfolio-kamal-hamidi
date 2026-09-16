-- Run once in the Supabase SQL editor. Safe to rerun; existing unrelated entries are retained.
BEGIN;
ALTER TABLE public.skills ADD COLUMN IF NOT EXISTS group_name TEXT;
ALTER TABLE public.skills DROP CONSTRAINT IF EXISTS skills_level_check;
ALTER TABLE public.skills ALTER COLUMN level DROP NOT NULL;
ALTER TABLE public.skills ADD CONSTRAINT skills_level_check CHECK (
  (category = 'tech' AND level IS NULL) OR
  (category = 'skill' AND level IS NOT NULL AND level IN ('Beginner', 'Fundamentals', 'Intermediate', 'Advanced', 'Expert'))
) NOT VALID;
UPDATE public.skills SET level = NULL WHERE category = 'tech';
ALTER TABLE public.skills VALIDATE CONSTRAINT skills_level_check;

CREATE TEMP TABLE expertise_import (name TEXT, category TEXT, group_name TEXT, level TEXT, sort_order INT) ON COMMIT DROP;
INSERT INTO expertise_import VALUES
  ('Machine Learning', 'skill', 'AI & Data Science', 'Advanced', 0),
  ('Retrieval-Augmented Generation (RAG)', 'skill', 'AI & Data Science', 'Advanced', 1),
  ('Large Language Models (LLMs)', 'skill', 'AI & Data Science', 'Advanced', 2),
  ('Natural Language Processing', 'skill', 'AI & Data Science', 'Advanced', 3),
  ('Data Analysis', 'skill', 'AI & Data Science', 'Advanced', 4),
  ('Predictive Modeling', 'skill', 'AI & Data Science', 'Advanced', 5),
  ('LLM Evaluation', 'skill', 'AI & Data Science', 'Advanced', 6),
  ('Hybrid Information Retrieval', 'skill', 'AI & Data Science', 'Advanced', 7),
  ('Deep Learning', 'skill', 'AI & Data Science', 'Intermediate', 8),
  ('Data Processing & Pipelines', 'skill', 'AI & Data Science', 'Advanced', 9),
  ('Full-Stack Development', 'skill', 'Software Engineering', 'Advanced', 10),
  ('Frontend Development', 'skill', 'Software Engineering', 'Advanced', 11),
  ('Backend Development', 'skill', 'Software Engineering', 'Advanced', 12),
  ('REST API Development', 'skill', 'Software Engineering', 'Advanced', 13),
  ('Mobile App Development', 'skill', 'Software Engineering', 'Advanced', 14),
  ('Software Architecture', 'skill', 'Software Engineering', 'Advanced', 15),
  ('Database Design', 'skill', 'Software Engineering', 'Advanced', 16),
  ('Testing & Debugging', 'skill', 'Software Engineering', 'Advanced', 17),
  ('Git Version Control', 'skill', 'DevOps & Technical Support', 'Advanced', 18),
  ('Containerization', 'skill', 'DevOps & Technical Support', 'Advanced', 19),
  ('IT Troubleshooting', 'skill', 'DevOps & Technical Support', 'Advanced', 20),
  ('Technical Support', 'skill', 'DevOps & Technical Support', 'Advanced', 21),
  ('Application Monitoring & Logs', 'skill', 'DevOps & Technical Support', 'Intermediate', 22),
  ('CI/CD', 'skill', 'DevOps & Technical Support', 'Intermediate', 23),
  ('Cloud Computing', 'skill', 'DevOps & Technical Support', 'Intermediate', 24),
  ('Kubernetes / Container Orchestration', 'skill', 'DevOps & Technical Support', 'Fundamentals', 25),
  ('Event Technology Operations', 'skill', 'Event Technology & Operations', 'Advanced', 26),
  ('Accreditation Systems', 'skill', 'Event Technology & Operations', 'Advanced', 27),
  ('Technical Problem Solving', 'skill', 'Event Technology & Operations', 'Advanced', 28),
  ('Team Coordination', 'skill', 'Event Technology & Operations', 'Advanced', 29),
  ('Volunteer Training', 'skill', 'Event Technology & Operations', 'Advanced', 30),
  ('On-Site Technical Support', 'skill', 'Event Technology & Operations', 'Advanced', 31),
  ('Event Staff Support', 'skill', 'Event Technology & Operations', 'Advanced', 32),
  ('Problem Solving', 'skill', 'Professional Skills', 'Advanced', 33),
  ('Team Leadership', 'skill', 'Professional Skills', 'Advanced', 34),
  ('Communication', 'skill', 'Professional Skills', 'Advanced', 35),
  ('Adaptability', 'skill', 'Professional Skills', 'Advanced', 36),
  ('Technical Documentation', 'skill', 'Professional Skills', 'Advanced', 37),
  ('Project Management', 'skill', 'Professional Skills', 'Intermediate', 38),
  ('Training & Knowledge Transfer', 'skill', 'Professional Skills', 'Advanced', 39),
  ('Python', 'tech', 'AI & Machine Learning', NULL, 40),
  ('PyTorch', 'tech', 'AI & Machine Learning', NULL, 41),
  ('Scikit-learn', 'tech', 'AI & Machine Learning', NULL, 42),
  ('XGBoost', 'tech', 'AI & Machine Learning', NULL, 43),
  ('LangChain', 'tech', 'AI & Machine Learning', NULL, 44),
  ('Ollama', 'tech', 'AI & Machine Learning', NULL, 45),
  ('Mistral', 'tech', 'AI & Machine Learning', NULL, 46),
  ('RAGAS', 'tech', 'AI & Machine Learning', NULL, 47),
  ('BM25', 'tech', 'AI & Machine Learning', NULL, 48),
  ('RRF', 'tech', 'AI & Machine Learning', NULL, 49),
  ('nomic-embed-text', 'tech', 'AI & Machine Learning', NULL, 50),
  ('Pandas', 'tech', 'Data & Databases', NULL, 51),
  ('NumPy', 'tech', 'Data & Databases', NULL, 52),
  ('SQL', 'tech', 'Data & Databases', NULL, 53),
  ('SQLite', 'tech', 'Data & Databases', NULL, 54),
  ('SQLAlchemy', 'tech', 'Data & Databases', NULL, 55),
  ('ChromaDB', 'tech', 'Data & Databases', NULL, 56),
  ('Firebase', 'tech', 'Data & Databases', NULL, 57),
  ('React', 'tech', 'Frontend', NULL, 58),
  ('Next.js', 'tech', 'Frontend', NULL, 59),
  ('JavaScript', 'tech', 'Frontend', NULL, 60),
  ('TypeScript', 'tech', 'Frontend', NULL, 61),
  ('HTML5', 'tech', 'Frontend', NULL, 62),
  ('CSS3', 'tech', 'Frontend', NULL, 63),
  ('Tailwind CSS', 'tech', 'Frontend', NULL, 64),
  ('Zustand', 'tech', 'Frontend', NULL, 65),
  ('Framer Motion', 'tech', 'Frontend', NULL, 66),
  ('Laravel', 'tech', 'Backend', NULL, 67),
  ('PHP', 'tech', 'Backend', NULL, 68),
  ('Node.js', 'tech', 'Backend', NULL, 69),
  ('REST APIs', 'tech', 'Backend', NULL, 70),
  ('Flutter', 'tech', 'Mobile', NULL, 71),
  ('Dart', 'tech', 'Mobile', NULL, 72),
  ('Xcode', 'tech', 'Mobile', NULL, 73),
  ('iOS', 'tech', 'Mobile', NULL, 74),
  ('App Store Connect', 'tech', 'Mobile', NULL, 75),
  ('Git', 'tech', 'DevOps & Tools', NULL, 76),
  ('GitHub', 'tech', 'DevOps & Tools', NULL, 77),
  ('Docker', 'tech', 'DevOps & Tools', NULL, 78),
  ('Docker Compose', 'tech', 'DevOps & Tools', NULL, 79),
  ('Vercel', 'tech', 'DevOps & Tools', NULL, 80),
  ('Linux', 'tech', 'DevOps & Tools', NULL, 81),
  ('Jira', 'tech', 'DevOps & Tools', NULL, 82),
  ('VS Code', 'tech', 'DevOps & Tools', NULL, 83),
  ('Wiz-Team', 'tech', 'Event Technology', NULL, 84),
  ('Accreditation Management Systems', 'tech', 'Event Technology', NULL, 85),
  ('Event Operations Systems', 'tech', 'Event Technology', NULL, 86);
-- Update matching entries without changing their IDs. Leave unlisted legacy entries ungrouped.
UPDATE public.skills s SET name = i.name, group_name = i.group_name, level = i.level, sort_order = i.sort_order
FROM expertise_import i WHERE lower(trim(s.name)) = lower(i.name) AND s.category = i.category;
INSERT INTO public.skills (name, category, group_name, level, sort_order)
SELECT i.name, i.category, i.group_name, i.level, i.sort_order FROM expertise_import i
WHERE NOT EXISTS (SELECT 1 FROM public.skills s WHERE lower(trim(s.name)) = lower(i.name) AND s.category = i.category);
COMMIT;
