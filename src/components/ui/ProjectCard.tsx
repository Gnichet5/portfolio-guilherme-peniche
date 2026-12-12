import Image from 'next/image'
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
      {project.screenshot && (
        <Image
          className="project-screenshot"
          src={project.screenshot}
          alt=""
          width={1280}
          height={1822}
          sizes="(max-width: 760px) 100vw, 560px"
        />
      )}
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
        {project.tagline && (
          <strong className="project-tagline">{project.tagline}</strong>
        )}
        <p>{project.description}</p>
        <div className="project-stack">
          {project.stack.slice(0, 4).map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
        <div className="project-links">
          {project.demo ? (
            <a href={project.demo.href} className="button button-primary">
              {project.demo.label} <ArrowUpRight size={18} />
            </a>
          ) : (
            <Link href={href} className="text-link">
              {c.explore} <ArrowUpRight size={18} />
            </Link>
          )}
          {project.githubUrl && (
            <a
              className="repo-link"
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.repositoryLabel ?? c.repository}: ${project.title}`}
            >
              <Github size={17} />
              <span>{project.repositoryLabel ?? c.code}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
