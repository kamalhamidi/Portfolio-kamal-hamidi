-- ═══════════════════════════════════════════════════
-- SEED DATA — Alex Rivera Portfolio
-- Run this after supabase-schema.sql
-- ═══════════════════════════════════════════════════

-- Profile
INSERT INTO profiles (
  full_name, roles, location, availability, bio, email,
  github_url, linkedin_url, twitter_url, website_url,
  years_experience, projects_count, clients_count, accent_color
) VALUES (
  'Alex Rivera',
  ARRAY['Full-Stack Developer', 'UI/UX Designer', 'Creative Technologist'],
  'San Francisco, CA',
  true,
  'A passionate full-stack developer with 5+ years crafting digital experiences at the intersection of design and engineering. I believe in the power of clean code, thoughtful design, and seamless user experiences to transform ideas into impactful products.',
  'alex@portfolio.dev',
  'https://github.com/alexrivera',
  'https://linkedin.com/in/alexrivera',
  'https://twitter.com/alexrivera',
  'https://alexrivera.dev',
  5, 47, 12, '#00d4ff'
);

-- Projects
INSERT INTO projects (name, description, long_description, tags, featured, sort_order) VALUES
(
  'NexaFlow',
  'A next-generation SaaS analytics platform with real-time data visualization, AI-powered insights, and collaborative dashboards.',
  'NexaFlow revolutionizes how teams interact with their data. Built with a modern stack featuring Next.js, D3.js, and PostgreSQL, it processes millions of events in real-time and presents actionable insights through beautiful, interactive visualizations. The platform includes AI-powered anomaly detection, custom dashboard builder, and team collaboration features.',
  ARRAY['Next.js', 'TypeScript', 'D3.js', 'PostgreSQL', 'Redis', 'AI/ML'],
  true,
  0
),
(
  'Orbital',
  'A 3D product configurator enabling real-time customization of physical products with photorealistic rendering.',
  'Orbital brings e-commerce product customization to the next level. Using Three.js and WebGL, customers can rotate, zoom, and customize products in 3D with photorealistic materials and lighting. The configurator supports custom textures, colors, and component swapping with instant visual feedback.',
  ARRAY['Three.js', 'React', 'WebGL', 'Node.js', 'AWS'],
  false,
  1
),
(
  'Pulsify',
  'A real-time collaborative music creation platform where artists can compose, mix, and produce together from anywhere.',
  'Pulsify enables musicians to collaborate in real-time, regardless of location. Built on WebRTC and Web Audio API, it provides a professional-grade DAW experience in the browser with sub-10ms latency audio streaming, MIDI support, and a library of virtual instruments.',
  ARRAY['React', 'WebRTC', 'Web Audio API', 'Socket.io', 'MongoDB'],
  false,
  2
);

-- Experience
INSERT INTO experience (type, title, organization, location, start_date, end_date, is_current, description, tags, sort_order) VALUES
(
  'experience',
  'Senior Frontend Engineer',
  'Stripe',
  'San Francisco, CA',
  '2020-06-01',
  NULL,
  true,
  'Leading the development of Stripe''s next-generation payment dashboard. Architecting component systems, implementing complex data visualizations, and mentoring a team of 5 engineers. Reduced dashboard load time by 40% through strategic code splitting and caching.',
  ARRAY['React', 'TypeScript', 'GraphQL', 'D3.js'],
  0
),
(
  'formation',
  'M.Sc. Computer Science',
  'Stanford University',
  'Stanford, CA',
  '2018-09-01',
  '2020-06-01',
  false,
  'Specialized in Human-Computer Interaction and Machine Learning. Published research on adaptive user interfaces. Dean''s List with 3.9 GPA.',
  ARRAY['HCI', 'Machine Learning', 'Research'],
  1
),
(
  'formation',
  'Full-Stack Web Development Bootcamp',
  'Le Wagon',
  'Paris, France',
  '2017-01-15',
  '2017-04-15',
  false,
  'Intensive 12-week coding bootcamp covering Ruby on Rails, JavaScript, HTML/CSS, databases, and deployment. Built 3 full-stack applications including a marketplace and a booking platform.',
  ARRAY['Ruby on Rails', 'JavaScript', 'PostgreSQL'],
  2
);

-- Certifications
INSERT INTO certifications (name, issuer, issue_date, expiry_date, credential_id, verify_url, sort_order) VALUES
(
  'AWS Solutions Architect – Associate',
  'Amazon Web Services',
  '2023-03-15',
  '2026-03-15',
  'AWS-SAA-2023-XXXXX',
  'https://aws.amazon.com/verification',
  0
),
(
  'Google UX Design Professional Certificate',
  'Google',
  '2022-08-20',
  NULL,
  'GOOGLE-UX-2022-XXXXX',
  'https://www.credly.com/verify',
  1
),
(
  'Meta Frontend Developer Professional Certificate',
  'Meta',
  '2022-11-10',
  NULL,
  'META-FE-2022-XXXXX',
  'https://www.coursera.org/verify',
  2
);

-- Skills and Tech Stack (separate categories; tools have no proficiency level)
INSERT INTO skills (name, category, group_name, level, sort_order) VALUES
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
