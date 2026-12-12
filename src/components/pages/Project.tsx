import Link from 'next/link'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import type { Project } from '@/lib/constants'
import { localizedPath, type Locale } from '@/lib/i18n'
import { copy } from '@/lib/copy'
import ProjectVisual from '@/components/ui/ProjectVisual'
import { observabilityLabId } from '@/lib/observability-lab'
import ObservabilityLab, { ObservabilityArchitecture } from './ObservabilityLab'
export default function ProjectPage({
  locale,
  project,
}: {
  locale: Locale
  project: Project
}) {
  const { case: c, projects } = copy[locale]
  const isObservabilityLab = project.id === observabilityLabId
  return (
    <main id="main-content" className="case-page section-shell">
      <Link href={`${localizedPath(locale)}#projects`} className="text-link">
        <ArrowLeft size={16} />
        {c.all}
      </Link>
      <div className="case-heading">
        <p className="eyebrow">
          {[
            projects.groups[project.group],
            projects.kinds[project.kind],
            project.year,
          ]
            .filter(Boolean)
            .join(' / ')}
        </p>
        <h1>{project.title}</h1>
        {project.tagline && (
          <p>
            <strong>{project.tagline}</strong>
          </p>
        )}
        <p>{project.description}</p>
      </div>
      {project.visual && (
        <ProjectVisual visual={project.visual} locale={locale} />
      )}
      <div className="case-grid">
        <aside>
          <h2>{c.technologies}</h2>
          <div className="project-stack">
            {project.stack.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
          {(project.demo ||
            project.githubUrl ||
            project.articleUrl ||
            project.ci) && (
            <div className="case-actions">
              {project.demo && (
                <a href={project.demo.href} className="button button-primary">
                  {project.demo.label} <ArrowUpRight size={16} />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  className={
                    project.demo ? 'text-link' : 'button button-primary'
                  }
                  target="_blank"
                  rel="noreferrer"
                >
                  {project.repositoryLabel ?? c.repository}{' '}
                  <ArrowUpRight size={16} />
                </a>
              )}
              {project.ci && (
                <a
                  href={project.ci.href}
                  className="text-link"
                  target="_blank"
                  rel="noreferrer"
                >
                  {project.ci.label} <ArrowUpRight size={16} />
                </a>
              )}
              {project.articleUrl && (
                <a
                  href={project.articleUrl}
                  className="text-link"
                  target="_blank"
                  rel="noreferrer"
                >
                  {c.publication} <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          )}
        </aside>
        <div className="case-copy">
          <section>
            <h2>{c.context}</h2>
            <p>{project.context}</p>
          </section>
          <section>
            <h2>{c.problem}</h2>
            <p>{project.problem}</p>
          </section>
          <section>
            <h2>{c.contribution}</h2>
            <p>{project.contribution}</p>
          </section>
          {isObservabilityLab ? (
            <ObservabilityArchitecture locale={locale} />
          ) : (
            <section>
              <h2>{c.flow}</h2>
              <p>{project.flow}</p>
            </section>
          )}
          <section>
            <h2>{c.developed}</h2>
            <ul>
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          {isObservabilityLab ? (
            <ObservabilityLab
              locale={locale}
              hasRepository={Boolean(project.githubUrl)}
            />
          ) : (
            <section>
              <h2>{c.outcome}</h2>
              <p>{project.outcome}</p>
            </section>
          )}
          <section>
            <h2>{c.competencies}</h2>
            <ul>
              {project.competencies.map((competency) => (
                <li key={competency}>{competency}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
      <div className="case-footer">
        <h2>{c.talk}</h2>
        <Link
          href={`${localizedPath(locale)}#contact`}
          className="button button-primary"
        >
          {c.contact} <ArrowUpRight size={16} />
        </Link>
      </div>
    </main>
  )
}
