import Link from 'next/link'
import { ArrowUpRight, Github } from 'lucide-react'
import type { Project } from '@/lib/constants'
import { localizedPath, type Locale } from '@/lib/i18n'
import { copy } from '@/lib/copy'
import ProjectVisual from './ProjectVisual'
export default function ProjectCard({
  project,
  locale,
}: {
  project: Project
  locale: Locale
}) {
  const c = copy[locale].projects
  const href = localizedPath(locale, { kind: 'project', id: project.id })
  return (
    <article
      className={
        project.featured ? 'project-card project-card-featured' : 'project-card'
      }
    >
      {project.visual && (
        <ProjectVisual visual={project.visual} locale={locale} />
      )}
      <div className="project-card-body">
        <div className="project-meta">
          <span>{c.kinds[project.kind]}</span>
          {project.year && <span>{project.year}</span>}
        </div>
        <h4>
          <Link href={href}>{project.title}</Link>
        </h4>
        <p>{project.description}</p>
        <div className="project-stack">
          {project.stack.slice(0, 4).map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
        <div className="project-links">
          <Link href={href} className="text-link">
            {c.explore} <ArrowUpRight size={18} />
          </Link>
          {project.githubUrl && (
            <a
              className="repo-link"
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${c.repository}: ${project.title}`}
            >
              <Github size={17} />
              <span>{c.code}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
