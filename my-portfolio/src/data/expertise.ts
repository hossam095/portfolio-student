export interface ExpertiseItem {
  title: { en: string; fr: string }
  description: { en: string; fr: string }
  accentColor?: string
}

export const expertiseItems: ExpertiseItem[] = [
  {
    title: { en: "Python & Data Analysis", fr: "Python & Analyse de données" },
    description: {
      en: "Working with Python (NumPy, Pandas) for data manipulation, analysis, and visualization.",
      fr: "Utilisation de Python (NumPy, Pandas) pour la manipulation, l'analyse et la visualisation de données.",
    },
  },
  {
    title: { en: "Machine Learning Fundamentals", fr: "Bases du Machine Learning" },
    description: {
      en: "Ongoing training in statistics and machine learning through DataCamp, building toward applied data science projects.",
      fr: "Formation continue en statistiques et machine learning via DataCamp, en vue de projets de data science appliquée.",
    },
  },
  {
    title: { en: "Web Development", fr: "Développement Web" },
    description: {
      en: "Building responsive websites and interfaces with JavaScript, HTML5, and CSS3.",
      fr: "Création de sites web et d'interfaces responsives avec JavaScript, HTML5 et CSS3.",
    },
  },
  {
    title: { en: "API Integration", fr: "Intégration d'API" },
    description: {
      en: "Connecting front-end interfaces to external APIs to enrich and dynamize web applications.",
      fr: "Connexion d'interfaces front-end à des API externes pour enrichir et dynamiser les applications web.",
    },
  },
  {
    title: { en: "Databases & SQL", fr: "Bases de données & SQL" },
    description: {
      en: "Structuring and querying data with SQL to support search and storage in data-driven applications.",
      fr: "Structuration et interrogation de données avec SQL pour la recherche et le stockage dans des applications data-driven.",
    },
  },
  {
    title: { en: "Tools & Workflow", fr: "Outils & Méthodes" },
    description: {
      en: "Version control with Git, plus Excel and Adobe Premiere Pro for data handling and content editing.",
      fr: "Contrôle de version avec Git, ainsi qu'Excel et Adobe Premiere Pro pour le traitement de données et l'édition de contenu.",
    },
  },
]
