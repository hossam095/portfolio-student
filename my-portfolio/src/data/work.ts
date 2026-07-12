export interface WorkExperience {
  company: { en: string; fr: string }
  role: { en: string; fr: string }
  period: { en: string; fr: string }
  location: string
  responsibilities: { en: string; fr: string }[]
}

export const education: WorkExperience[] = [
  {
    company: { en: "Université Lumière Lyon 2", fr: "Université Lumière Lyon 2" },
    role: {
      en: "Bachelor's Degree (Year 3) — Computer Science",
      fr: "Licence (3e année) — Informatique",
    },
    period: { en: "Ongoing", fr: "En cours" },
    location: "Lyon, France",
    responsibilities: [
      {
        en: "Specializing in data science and web development",
        fr: "Spécialisation en data science et développement web",
      },
    ],
  },
  {
    company: { en: "DataCamp (online)", fr: "DataCamp (en ligne)" },
    role: { en: "Data Science Training", fr: "Formation Data Science" },
    period: { en: "2024 - Present", fr: "2024 - Présent" },
    location: "Remote",
    responsibilities: [
      {
        en: "Continuous certification: Python, statistics, machine learning",
        fr: "Certification continue : Python, statistiques, machine learning",
      },
    ],
  },
  {
    company: { en: "Scientific Baccalaureate (Mathematics)", fr: "Baccalauréat Scientifique (Mathématiques)" },
    role: { en: "Highest Honours — 16.10/20", fr: "Mention Très Bien — 16.10/20" },
    period: { en: "2022", fr: "2022" },
    location: "Blida, Algeria",
    responsibilities: [],
  },
]
