export const disciplines = [
  { id: "analytics", short: "Data analytics", name: "Data Analytics and Data Science",
    skills: ["SQL", "Python", "pandas", "Power BI", "Excel", "Matplotlib", "Experiment design"],
    ash: "Word error rate and command agreement", slis: "Distinct learner counts across school years" },
  { id: "ai", short: "AI / ML", name: "Artificial Intelligence and Machine Learning",
    skills: ["scikit-learn", "K-means", "Whisper", "Ollama", "Model evaluation", "Feature engineering"],
    ash: "Personal wake-word classifier", slis: "Cohort clustering and feature selection" },
  { id: "engineering", short: "Engineering", name: "Software Engineering and Development",
    skills: ["React", "Django REST Framework", "PostgreSQL", "PySide6", "REST APIs", "Tailwind CSS"],
    ash: "Cross-input command coordination", slis: "Four services with shared academic records" },
] as const;

export const supportingSkills = {
  name: "DevOps and testing", skills: ["Docker", "GitHub Actions", "Railway", "pytest", "Vitest"],
} as const;
