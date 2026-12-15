# Taofeek Abdus Somod | Frontend Developer Portfolio

A responsive, modern portfolio website for a frontend developer who builds user-friendly websites and web interfaces that help businesses establish a strong online presence.

**Live site:** [https://my-portfolio-liard-ten-67.vercel.app](https://my-portfolio-liard-ten-67.vercel.app)

## Sections

- **Home**: introduction, animated role titles and quick links
- **About**: what I build, how I work and how I can help
- **Skills**: the technologies I work with
- **Projects**: project cards with a plain-language description, the problem each project solves, and links
- **Services**: website development services I offer
- **Contact**: email and WhatsApp buttons, a message form and social links

## Features

- Responsive layout for mobile, tablet and desktop
- Dark and light mode, remembered in the browser
- Smooth scrolling and scroll animations
- Mobile navigation menu and back-to-top button
- Project cards driven by a single data file
- Contact options: email, WhatsApp, and a form that opens the visitor's email app
- Accessibility basics: skip link, keyboard focus styles, labelled form fields and reduced-motion support
- SEO title, description and social preview tags

## Featured Projects

| Project | What it does |
| --- | --- |
| **MediGuide AI** | An AI-powered health guide that gives clear, general health information in plain language. |
| **StayNearby** | A hotel discovery platform that shows nearby hotels on an interactive map, with directions. |
| **ASSOMODANNY STORE** | A front-end e-commerce website for luxury accessories. |

## Built With

- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vite](https://vite.dev/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide React](https://lucide.dev/)

## Getting Started

You need [Node.js](https://nodejs.org/) installed.

```bash
# 1. Go into the project folder
cd portfolio

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Then open the local link shown in the terminal, usually `http://localhost:5173`.

### Other commands

```bash
npm run build     # type-check and create a production build
npm run preview   # preview the production build locally
npm run lint      # check the code with oxlint
```

## Project Structure

```
portfolio/
├── public/              # Static files (favicon, photos)
├── src/
│   ├── components/
│   │   ├── layout/      # Navbar, Footer, BackToTop
│   │   ├── sections/    # Hero, About, Skills, Projects, Services, Contact
│   │   └── ui/          # Button, ProjectCard, SocialLinks, icons and more
│   ├── data/            # Editable content: profile, projects, skills, services, socials
│   ├── hooks/           # useTheme, useTypewriter
│   └── types/           # Shared TypeScript types
└── index.html
```

## Editing the Content

Most content lives in `src/data/`, so you rarely need to touch the components.

- **Name, email, WhatsApp number**: `profile.ts`
- **Projects**: `projects.ts` (add a `demoUrl` for the Live Demo button and an `image` for a screenshot)
- **Skills**: `skills.ts`
- **Services**: `services.ts`
- **Social links**: `socials.ts`
- **About text**: `about.ts`

To change the accent colour, edit the three `--color-accent-*` lines in `src/index.css`.

## Deployment

The site is deployed on [Vercel](https://vercel.com/). Because the app lives in the `portfolio` folder, set the Vercel **Root Directory** to `portfolio`. Every push to the main branch deploys automatically.

## Contact

Have a website or project in mind? Get in touch:

- Email: healerthe27@gmail.com
- WhatsApp: [Chat with me](https://wa.me/2348155343682)
- GitHub: [Assomodanny](https://github.com/Assomodanny)
- LinkedIn: [Abdus Somod Taofeek](https://www.linkedin.com/in/abdus-somod-taofeek-94479144b)