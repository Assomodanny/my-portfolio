import { ExternalLink } from 'lucide-react'
import Button from './Button'
import { GithubIcon } from './icons'
import type { Project } from '../../types'

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const { title, description, problem, image, technologies, demoUrl, repoUrl } =
    project

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:-translate-y-1 hover:border-accent-500 dark:border-slate-800 dark:bg-slate-950">
      {image ? (
        <img
          src={image}
          alt={`Screenshot of ${title}`}
          className="h-48 w-full object-cover"
        />
      ) : (
        <div className="flex h-48 items-center justify-center bg-gradient-to-br from-accent-500 to-pink-500">
          <span className="px-4 text-center text-xl font-semibold text-white">
            {title}
          </span>
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold">{title}</h3>
          {demoUrl && (
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              Live
            </span>
          )}
        </div>

        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
          {description}
        </p>

        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            The problem it solves:{' '}
          </span>
          {problem}
        </p>

        <ul className="mt-4 flex flex-1 flex-wrap content-start gap-2">
          {technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-full bg-accent-500/10 px-3 py-1 text-xs font-medium text-accent-500"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-3">
          {demoUrl ? (
            <Button href={demoUrl} size="sm" external>
              <ExternalLink size={14} />
              Live Demo
            </Button>
          ) : (
            <span
              aria-disabled="true"
              className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-lg bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400"
            >
              <ExternalLink size={14} />
              Live Demo coming soon
            </span>
          )}
          {repoUrl && (
            <Button href={repoUrl} size="sm" variant="outline" external>
              <GithubIcon size={14} />
              GitHub Repository
            </Button>
          )}
        </div>
      </div>
    </article>
  )
}