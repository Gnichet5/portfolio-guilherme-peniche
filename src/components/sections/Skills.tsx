import Link from 'next/link'
import { profile } from '@/lib/constants'
import { getObservabilityLab } from '@/lib/observability-lab'
import { getSkills } from '@/lib/content'
import { copy } from '@/lib/copy'
import { localizedPath, type Locale } from '@/lib/i18n'
import Reveal from '@/components/ui/Reveal'
export default function Skills({ locale }: { locale: Locale }) {
  const c = copy[locale].skills
  const lab = getObservabilityLab(locale)
  return (
    <section id="skills" className="section-pad section-shell">
      <Reveal>
        <div className="section-heading">
          <div>
            <p className="eyebrow">{c.eyebrow}</p>
            <h2>
              {c.title[0]}
              <br />
              {c.title[1]}
            </h2>
          </div>
          <p>{c.intro}</p>
        </div>
      </Reveal>
      <Reveal delay={60}>
        <div className="skills-grid">
          {getSkills(locale).map((group, index) => (
            <article key={group.title}>
              <span className="label">0{index + 1}</span>
              <h3>{group.title}</h3>
              <ul>
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Reveal>
      <Reveal delay={80}>
        <div className="learning-strip lab-skills">
          <span className="label">{copy[locale].projects.kinds.lab}</span>
          <div>
            <h3>{c.observability}</h3>
            <ul className="project-stack">
              {lab.competencies.map((skill) => (
                <li key={skill}>
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>
          <Link
            className="text-link"
            href={localizedPath(locale, { kind: 'project', id: lab.id })}
          >
            {copy[locale].projects.explore} ↗
          </Link>
        </div>
      </Reveal>
      <Reveal delay={110} className="reveal-strip">
        <div className="certification-strip">
          <div className="certification-icon" aria-hidden="true">
            AWS
          </div>
          <div>
            <span className="label">{c.certified}</span>
            <h3>AWS Certified Cloud Practitioner</h3>
            <p>{c.certification}</p>
          </div>
          <a
            className="text-link"
            href={profile.certification}
            target="_blank"
            rel="noreferrer"
          >
            {c.credential} ↗
          </a>
        </div>
      </Reveal>
      <Reveal delay={150} className="reveal-strip">
        <div className="learning-strip">
          <span className="label">{c.evolving}</span>
          <div>
            <h3>{c.cloud}</h3>
            <p>{c.learning}</p>
          </div>
          <span className="learning-badge">{c.continuous} ↗</span>
        </div>
      </Reveal>
    </section>
  )
}
