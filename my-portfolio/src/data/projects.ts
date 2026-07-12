import type { IconType } from "react-icons"
import {
    SiReact,
    SiTypescript,
    SiJavascript,
    SiVuedotjs,
    SiNodedotjs,
    SiHtml5,
    SiCss3,
    SiTailwindcss,
    SiGit,
    SiGithub,
    SiGraphql,
    SiPostgresql,
    SiMongodb,
    SiExpress,
    SiNextdotjs,
    SiVite,
    SiWebpack,
    SiNpm,
    SiYarn,
    SiDocker,
    SiAmazon,
    SiVercel,
    SiNetlify,
    SiFirebase,
    SiSupabase,
} from "react-icons/si"
import { Code } from "lucide-react"

export interface Project {
    title: string
    description: { en: string; fr: string }
    techStack: string[]
    videoUrl?: string
    screenshotUrl?: string
    githubUrl?: string
    liveUrl?: string
}

/**
 * Extract YouTube video ID from various URL formats
 */
export function extractYouTubeVideoId(url: string): string | null {
    const patterns = [
        /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
        /youtube\.com\/.*[?&]v=([^&\n?#]+)/,
    ]

    for (const pattern of patterns) {
        const match = url.match(pattern)
        if (match && match[1]) {
            return match[1]
        }
    }

    return null
}

/**
 * Convert YouTube URL to embed URL with privacy mode
 */
export function getYouTubeEmbedUrl(videoUrl: string): string | null {
    const videoId = extractYouTubeVideoId(videoUrl)
    if (!videoId) return null

    return `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`
}

/**
 * Get YouTube thumbnail URL
 */
export function getYouTubeThumbnailUrl(videoUrl: string, quality: "maxresdefault" | "hqdefault" = "maxresdefault"): string | null {
    const videoId = extractYouTubeVideoId(videoUrl)
    if (!videoId) return null

    return `https://img.youtube.com/vi/${videoId}/${quality}.jpg`
}

/**
 * Map tech names to official brand icons from react-icons
 */
export const techIconMap: Record<string, IconType> = {
    React: SiReact,
    "React.js": SiReact,
    TypeScript: SiTypescript,
    JavaScript: SiJavascript,
    Vue: SiVuedotjs,
    "Vue.js": SiVuedotjs,
    "Vue 3": SiVuedotjs,
    Node: SiNodedotjs,
    "Node.js": SiNodedotjs,
    HTML: SiHtml5,
    "HTML5": SiHtml5,
    CSS: SiCss3,
    "CSS3": SiCss3,
    Tailwind: SiTailwindcss,
    "Tailwind CSS": SiTailwindcss,
    Git: SiGit,
    GitHub: SiGithub,
    GraphQL: SiGraphql,
    PostgreSQL: SiPostgresql,
    MongoDB: SiMongodb,
    Express: SiExpress,
    "Express.js": SiExpress,
    Next: SiNextdotjs,
    "Next.js": SiNextdotjs,
    Vite: SiVite,
    Webpack: SiWebpack,
    npm: SiNpm,
    Yarn: SiYarn,
    Docker: SiDocker,
    AWS: SiAmazon,
    Vercel: SiVercel,
    Netlify: SiNetlify,
    Firebase: SiFirebase,
    Supabase: SiSupabase,
}

/**
 * Get icon for a tech name, with fallback to generic Code icon
 */
export function getTechIcon(tech: string): IconType {
    return techIconMap[tech] || Code
}

export const projects: Project[] = [
    {
        title: "CinéMatch",
        description: {
            en: "A film recommendation web application with a database of 150 films. Recommendation engine based on similarity and mood, with advanced filters (genre, year, duration) and TMDB API integration for posters, synopses, and cast.",
            fr: "Une application web de recommandation de films avec une base de données de 150 films. Moteur de recommandation basé sur la similarité et l'ambiance, avec des filtres avancés (genre, année, durée) et intégration de l'API TMDB pour les affiches, synopsis et casting.",
        },
        techStack: ["HTML5", "CSS3", "JavaScript", "Python", "SQL"],
        githubUrl: "https://github.com/hossam095/cinematch",
    },
]

