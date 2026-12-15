import type { Project } from '../types'

// To show the Live Demo button, remove the // in front of demoUrl and paste the real link.
// To show a screenshot, put the image in the public folder and add: image: '/file-name.png'
export const PROJECTS: Project[] = [
  {
    id: 'mediguide-ai',
    title: 'MediGuide AI',
    description: `An AI-powered health guide where users describe their symptoms and get clear, general health information in plain language.`,
    problem: `People often search the internet for health answers and get confusing or scary results. MediGuide gives simple guidance in one place, and encourages users to see a professional when needed.`,
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Express', 'Supabase'],
    // demoUrl: 'PASTE LIVE LINK HERE',
    repoUrl: 'https://github.com/Assomodanny/mediguide-ai',
  },
  {
    id: 'staynearby',
    title: 'StayNearby',
    description: `A hotel discovery platform that shows hotels near the visitor on an interactive map, with directions to each one.`,
    problem: `Travellers often don't know which hotels are close by or how to reach them. StayNearby shows the options and the route in one place.`,
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Leaflet'],
    // demoUrl: 'PASTE LIVE LINK HERE',
    repoUrl: 'https://github.com/Assomodanny/staynearby',
  },
  {
    id: 'assomodanny-store',
    title: 'ASSOMODANNY STORE',
    description: `A front-end e-commerce website for luxury accessories, designed to make browsing products easy and the shopping experience feel premium.`,
    problem: `Small brands need an online shop that looks trustworthy and is easy to use on any device. This store shows how a brand can present its products professionally.`,
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    // demoUrl: 'PASTE LIVE LINK HERE',
    repoUrl: 'https://github.com/Assomodanny/assomodanny-store',
  },
]