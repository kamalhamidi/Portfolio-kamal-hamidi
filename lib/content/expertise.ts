import type { Skill } from '@/types';

export const SKILLS_SUBTITLE = 'Core capabilities across AI, software engineering, data, and event technology.';
export const TECH_STACK_SUBTITLE = 'Technologies and tools I use to build, deploy, and operate software and AI systems.';

export const SKILL_CATEGORIES = ["AI & Data Science", "Software Engineering", "DevOps & Technical Support", "Event Technology & Operations", "Professional Skills"] as const;
export const TECH_CATEGORIES = ["AI & Machine Learning", "Data & Databases", "Frontend", "Backend", "Mobile", "DevOps & Tools", "Event Technology"] as const;

// Requested content, also used when the category migration has not been applied.
export const DEFAULT_EXPERTISE: Skill[] = [
    {
        "id": "catalog-1",
        "name": "Machine Learning",
        "category": "skill",
        "group_name": "AI & Data Science",
        "level": "Advanced",
        "sort_order": 0
    },
    {
        "id": "catalog-2",
        "name": "Retrieval-Augmented Generation (RAG)",
        "category": "skill",
        "group_name": "AI & Data Science",
        "level": "Advanced",
        "sort_order": 1
    },
    {
        "id": "catalog-3",
        "name": "Large Language Models (LLMs)",
        "category": "skill",
        "group_name": "AI & Data Science",
        "level": "Advanced",
        "sort_order": 2
    },
    {
        "id": "catalog-4",
        "name": "Natural Language Processing",
        "category": "skill",
        "group_name": "AI & Data Science",
        "level": "Advanced",
        "sort_order": 3
    },
    {
        "id": "catalog-5",
        "name": "Data Analysis",
        "category": "skill",
        "group_name": "AI & Data Science",
        "level": "Advanced",
        "sort_order": 4
    },
    {
        "id": "catalog-6",
        "name": "Predictive Modeling",
        "category": "skill",
        "group_name": "AI & Data Science",
        "level": "Advanced",
        "sort_order": 5
    },
    {
        "id": "catalog-7",
        "name": "LLM Evaluation",
        "category": "skill",
        "group_name": "AI & Data Science",
        "level": "Advanced",
        "sort_order": 6
    },
    {
        "id": "catalog-8",
        "name": "Hybrid Information Retrieval",
        "category": "skill",
        "group_name": "AI & Data Science",
        "level": "Advanced",
        "sort_order": 7
    },
    {
        "id": "catalog-9",
        "name": "Deep Learning",
        "category": "skill",
        "group_name": "AI & Data Science",
        "level": "Intermediate",
        "sort_order": 8
    },
    {
        "id": "catalog-10",
        "name": "Data Processing & Pipelines",
        "category": "skill",
        "group_name": "AI & Data Science",
        "level": "Advanced",
        "sort_order": 9
    },
    {
        "id": "catalog-11",
        "name": "Full-Stack Development",
        "category": "skill",
        "group_name": "Software Engineering",
        "level": "Advanced",
        "sort_order": 10
    },
    {
        "id": "catalog-12",
        "name": "Frontend Development",
        "category": "skill",
        "group_name": "Software Engineering",
        "level": "Advanced",
        "sort_order": 11
    },
    {
        "id": "catalog-13",
        "name": "Backend Development",
        "category": "skill",
        "group_name": "Software Engineering",
        "level": "Advanced",
        "sort_order": 12
    },
    {
        "id": "catalog-14",
        "name": "REST API Development",
        "category": "skill",
        "group_name": "Software Engineering",
        "level": "Advanced",
        "sort_order": 13
    },
    {
        "id": "catalog-15",
        "name": "Mobile App Development",
        "category": "skill",
        "group_name": "Software Engineering",
        "level": "Advanced",
        "sort_order": 14
    },
    {
        "id": "catalog-16",
        "name": "Software Architecture",
        "category": "skill",
        "group_name": "Software Engineering",
        "level": "Advanced",
        "sort_order": 15
    },
    {
        "id": "catalog-17",
        "name": "Database Design",
        "category": "skill",
        "group_name": "Software Engineering",
        "level": "Advanced",
        "sort_order": 16
    },
    {
        "id": "catalog-18",
        "name": "Testing & Debugging",
        "category": "skill",
        "group_name": "Software Engineering",
        "level": "Advanced",
        "sort_order": 17
    },
    {
        "id": "catalog-19",
        "name": "Git Version Control",
        "category": "skill",
        "group_name": "DevOps & Technical Support",
        "level": "Advanced",
        "sort_order": 18
    },
    {
        "id": "catalog-20",
        "name": "Containerization",
        "category": "skill",
        "group_name": "DevOps & Technical Support",
        "level": "Advanced",
        "sort_order": 19
    },
    {
        "id": "catalog-21",
        "name": "IT Troubleshooting",
        "category": "skill",
        "group_name": "DevOps & Technical Support",
        "level": "Advanced",
        "sort_order": 20
    },
    {
        "id": "catalog-22",
        "name": "Technical Support",
        "category": "skill",
        "group_name": "DevOps & Technical Support",
        "level": "Advanced",
        "sort_order": 21
    },
    {
        "id": "catalog-23",
        "name": "Application Monitoring & Logs",
        "category": "skill",
        "group_name": "DevOps & Technical Support",
        "level": "Intermediate",
        "sort_order": 22
    },
    {
        "id": "catalog-24",
        "name": "CI/CD",
        "category": "skill",
        "group_name": "DevOps & Technical Support",
        "level": "Intermediate",
        "sort_order": 23
    },
    {
        "id": "catalog-25",
        "name": "Cloud Computing",
        "category": "skill",
        "group_name": "DevOps & Technical Support",
        "level": "Intermediate",
        "sort_order": 24
    },
    {
        "id": "catalog-26",
        "name": "Kubernetes / Container Orchestration",
        "category": "skill",
        "group_name": "DevOps & Technical Support",
        "level": "Fundamentals",
        "sort_order": 25
    },
    {
        "id": "catalog-27",
        "name": "Event Technology Operations",
        "category": "skill",
        "group_name": "Event Technology & Operations",
        "level": "Advanced",
        "sort_order": 26
    },
    {
        "id": "catalog-28",
        "name": "Accreditation Systems",
        "category": "skill",
        "group_name": "Event Technology & Operations",
        "level": "Advanced",
        "sort_order": 27
    },
    {
        "id": "catalog-29",
        "name": "Technical Problem Solving",
        "category": "skill",
        "group_name": "Event Technology & Operations",
        "level": "Advanced",
        "sort_order": 28
    },
    {
        "id": "catalog-30",
        "name": "Team Coordination",
        "category": "skill",
        "group_name": "Event Technology & Operations",
        "level": "Advanced",
        "sort_order": 29
    },
    {
        "id": "catalog-31",
        "name": "Volunteer Training",
        "category": "skill",
        "group_name": "Event Technology & Operations",
        "level": "Advanced",
        "sort_order": 30
    },
    {
        "id": "catalog-32",
        "name": "On-Site Technical Support",
        "category": "skill",
        "group_name": "Event Technology & Operations",
        "level": "Advanced",
        "sort_order": 31
    },
    {
        "id": "catalog-33",
        "name": "Event Staff Support",
        "category": "skill",
        "group_name": "Event Technology & Operations",
        "level": "Advanced",
        "sort_order": 32
    },
    {
        "id": "catalog-34",
        "name": "Problem Solving",
        "category": "skill",
        "group_name": "Professional Skills",
        "level": "Advanced",
        "sort_order": 33
    },
    {
        "id": "catalog-35",
        "name": "Team Leadership",
        "category": "skill",
        "group_name": "Professional Skills",
        "level": "Advanced",
        "sort_order": 34
    },
    {
        "id": "catalog-36",
        "name": "Communication",
        "category": "skill",
        "group_name": "Professional Skills",
        "level": "Advanced",
        "sort_order": 35
    },
    {
        "id": "catalog-37",
        "name": "Adaptability",
        "category": "skill",
        "group_name": "Professional Skills",
        "level": "Advanced",
        "sort_order": 36
    },
    {
        "id": "catalog-38",
        "name": "Technical Documentation",
        "category": "skill",
        "group_name": "Professional Skills",
        "level": "Advanced",
        "sort_order": 37
    },
    {
        "id": "catalog-39",
        "name": "Project Management",
        "category": "skill",
        "group_name": "Professional Skills",
        "level": "Intermediate",
        "sort_order": 38
    },
    {
        "id": "catalog-40",
        "name": "Training & Knowledge Transfer",
        "category": "skill",
        "group_name": "Professional Skills",
        "level": "Advanced",
        "sort_order": 39
    },
    {
        "id": "catalog-41",
        "name": "Python",
        "category": "tech",
        "group_name": "AI & Machine Learning",
        "level": null,
        "sort_order": 40
    },
    {
        "id": "catalog-42",
        "name": "PyTorch",
        "category": "tech",
        "group_name": "AI & Machine Learning",
        "level": null,
        "sort_order": 41
    },
    {
        "id": "catalog-43",
        "name": "Scikit-learn",
        "category": "tech",
        "group_name": "AI & Machine Learning",
        "level": null,
        "sort_order": 42
    },
    {
        "id": "catalog-44",
        "name": "XGBoost",
        "category": "tech",
        "group_name": "AI & Machine Learning",
        "level": null,
        "sort_order": 43
    },
    {
        "id": "catalog-45",
        "name": "LangChain",
        "category": "tech",
        "group_name": "AI & Machine Learning",
        "level": null,
        "sort_order": 44
    },
    {
        "id": "catalog-46",
        "name": "Ollama",
        "category": "tech",
        "group_name": "AI & Machine Learning",
        "level": null,
        "sort_order": 45
    },
    {
        "id": "catalog-47",
        "name": "Mistral",
        "category": "tech",
        "group_name": "AI & Machine Learning",
        "level": null,
        "sort_order": 46
    },
    {
        "id": "catalog-48",
        "name": "RAGAS",
        "category": "tech",
        "group_name": "AI & Machine Learning",
        "level": null,
        "sort_order": 47
    },
    {
        "id": "catalog-49",
        "name": "BM25",
        "category": "tech",
        "group_name": "AI & Machine Learning",
        "level": null,
        "sort_order": 48
    },
    {
        "id": "catalog-50",
        "name": "RRF",
        "category": "tech",
        "group_name": "AI & Machine Learning",
        "level": null,
        "sort_order": 49
    },
    {
        "id": "catalog-51",
        "name": "nomic-embed-text",
        "category": "tech",
        "group_name": "AI & Machine Learning",
        "level": null,
        "sort_order": 50
    },
    {
        "id": "catalog-52",
        "name": "Pandas",
        "category": "tech",
        "group_name": "Data & Databases",
        "level": null,
        "sort_order": 51
    },
    {
        "id": "catalog-53",
        "name": "NumPy",
        "category": "tech",
        "group_name": "Data & Databases",
        "level": null,
        "sort_order": 52
    },
    {
        "id": "catalog-54",
        "name": "SQL",
        "category": "tech",
        "group_name": "Data & Databases",
        "level": null,
        "sort_order": 53
    },
    {
        "id": "catalog-55",
        "name": "SQLite",
        "category": "tech",
        "group_name": "Data & Databases",
        "level": null,
        "sort_order": 54
    },
    {
        "id": "catalog-56",
        "name": "SQLAlchemy",
        "category": "tech",
        "group_name": "Data & Databases",
        "level": null,
        "sort_order": 55
    },
    {
        "id": "catalog-57",
        "name": "ChromaDB",
        "category": "tech",
        "group_name": "Data & Databases",
        "level": null,
        "sort_order": 56
    },
    {
        "id": "catalog-58",
        "name": "Firebase",
        "category": "tech",
        "group_name": "Data & Databases",
        "level": null,
        "sort_order": 57
    },
    {
        "id": "catalog-59",
        "name": "React",
        "category": "tech",
        "group_name": "Frontend",
        "level": null,
        "sort_order": 58
    },
    {
        "id": "catalog-60",
        "name": "Next.js",
        "category": "tech",
        "group_name": "Frontend",
        "level": null,
        "sort_order": 59
    },
    {
        "id": "catalog-61",
        "name": "JavaScript",
        "category": "tech",
        "group_name": "Frontend",
        "level": null,
        "sort_order": 60
    },
    {
        "id": "catalog-62",
        "name": "TypeScript",
        "category": "tech",
        "group_name": "Frontend",
        "level": null,
        "sort_order": 61
    },
    {
        "id": "catalog-63",
        "name": "HTML5",
        "category": "tech",
        "group_name": "Frontend",
        "level": null,
        "sort_order": 62
    },
    {
        "id": "catalog-64",
        "name": "CSS3",
        "category": "tech",
        "group_name": "Frontend",
        "level": null,
        "sort_order": 63
    },
    {
        "id": "catalog-65",
        "name": "Tailwind CSS",
        "category": "tech",
        "group_name": "Frontend",
        "level": null,
        "sort_order": 64
    },
    {
        "id": "catalog-66",
        "name": "Zustand",
        "category": "tech",
        "group_name": "Frontend",
        "level": null,
        "sort_order": 65
    },
    {
        "id": "catalog-67",
        "name": "Framer Motion",
        "category": "tech",
        "group_name": "Frontend",
        "level": null,
        "sort_order": 66
    },
    {
        "id": "catalog-68",
        "name": "Laravel",
        "category": "tech",
        "group_name": "Backend",
        "level": null,
        "sort_order": 67
    },
    {
        "id": "catalog-69",
        "name": "PHP",
        "category": "tech",
        "group_name": "Backend",
        "level": null,
        "sort_order": 68
    },
    {
        "id": "catalog-70",
        "name": "Node.js",
        "category": "tech",
        "group_name": "Backend",
        "level": null,
        "sort_order": 69
    },
    {
        "id": "catalog-71",
        "name": "REST APIs",
        "category": "tech",
        "group_name": "Backend",
        "level": null,
        "sort_order": 70
    },
    {
        "id": "catalog-72",
        "name": "Flutter",
        "category": "tech",
        "group_name": "Mobile",
        "level": null,
        "sort_order": 71
    },
    {
        "id": "catalog-73",
        "name": "Dart",
        "category": "tech",
        "group_name": "Mobile",
        "level": null,
        "sort_order": 72
    },
    {
        "id": "catalog-74",
        "name": "Xcode",
        "category": "tech",
        "group_name": "Mobile",
        "level": null,
        "sort_order": 73
    },
    {
        "id": "catalog-75",
        "name": "iOS",
        "category": "tech",
        "group_name": "Mobile",
        "level": null,
        "sort_order": 74
    },
    {
        "id": "catalog-76",
        "name": "App Store Connect",
        "category": "tech",
        "group_name": "Mobile",
        "level": null,
        "sort_order": 75
    },
    {
        "id": "catalog-77",
        "name": "Git",
        "category": "tech",
        "group_name": "DevOps & Tools",
        "level": null,
        "sort_order": 76
    },
    {
        "id": "catalog-78",
        "name": "GitHub",
        "category": "tech",
        "group_name": "DevOps & Tools",
        "level": null,
        "sort_order": 77
    },
    {
        "id": "catalog-79",
        "name": "Docker",
        "category": "tech",
        "group_name": "DevOps & Tools",
        "level": null,
        "sort_order": 78
    },
    {
        "id": "catalog-80",
        "name": "Docker Compose",
        "category": "tech",
        "group_name": "DevOps & Tools",
        "level": null,
        "sort_order": 79
    },
    {
        "id": "catalog-81",
        "name": "Vercel",
        "category": "tech",
        "group_name": "DevOps & Tools",
        "level": null,
        "sort_order": 80
    },
    {
        "id": "catalog-82",
        "name": "Linux",
        "category": "tech",
        "group_name": "DevOps & Tools",
        "level": null,
        "sort_order": 81
    },
    {
        "id": "catalog-83",
        "name": "Jira",
        "category": "tech",
        "group_name": "DevOps & Tools",
        "level": null,
        "sort_order": 82
    },
    {
        "id": "catalog-84",
        "name": "VS Code",
        "category": "tech",
        "group_name": "DevOps & Tools",
        "level": null,
        "sort_order": 83
    },
    {
        "id": "catalog-85",
        "name": "Wiz-Team",
        "category": "tech",
        "group_name": "Event Technology",
        "level": null,
        "sort_order": 84
    },
    {
        "id": "catalog-86",
        "name": "Accreditation Management Systems",
        "category": "tech",
        "group_name": "Event Technology",
        "level": null,
        "sort_order": 85
    },
    {
        "id": "catalog-87",
        "name": "Event Operations Systems",
        "category": "tech",
        "group_name": "Event Technology",
        "level": null,
        "sort_order": 86
    }
];

export function groupExpertise(items: Skill[], kind: Skill['category']) {
    const names: string[] = [...(kind === 'skill' ? SKILL_CATEGORIES : TECH_CATEGORIES)];
    const matching = items.filter(item => item.category === kind && item.group_name?.trim());
    for (const item of matching) if (!names.includes(item.group_name!)) names.push(item.group_name!);
    return names.map(name => ({ name, items: matching.filter(item => item.group_name === name).sort((a, b) => a.sort_order - b.sort_order) })).filter(group => group.items.length);
}
