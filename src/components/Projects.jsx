import { ArrowUpRight, Clock, Folder, Lock } from 'lucide-react'
import { projects } from '../data/content.js'
import Section from './ui/Section.jsx'
import SectionHeading from './ui/SectionHeading.jsx'
import Reveal from './ui/Reveal.jsx'

function ProjectCard({ project }) {
  const isLink = Boolean(project.link)
  const Tag = isLink ? 'a' : 'div'
  const linkProps = isLink
    ? { href: project.link, target: '_blank', rel: 'noopener noreferrer' }
    : {}

  return (
    <Tag
      {...linkProps}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-white/[0.07] hover:shadow-[0_18px_40px_-12px_rgba(45,212,191,0.25)]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent opacity-0 transition duration-300 group-hover:opacity-100"
      />

      <div className="mb-5 flex items-start justify-between gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-accent transition group-hover:border-accent/40">
          {project.private ? <Lock size={18} /> : <Folder size={18} />}
        </span>

        {project.private && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide text-slate-400">
            <Lock size={11} />
            Private
          </span>
        )}

        {project.comingSoon && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent/5 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide text-accent">
            <Clock size={11} />
            Repo soon
          </span>
        )}

        {isLink && (
          <ArrowUpRight
            size={20}
            className="text-slate-500 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
          />
        )}
      </div>

      <p className="font-mono text-[11px] uppercase tracking-wider text-accent">{project.org}</p>
      <h3 className="mt-2 text-lg font-bold text-white transition group-hover:text-accent">
        {project.title}
      </h3>

      <p className="mt-3 text-sm leading-relaxed text-slate-400">{project.description}</p>

      {project.highlights && (
        <ul className="mt-4 flex-1 space-y-2 border-t border-white/5 pt-4">
          {project.highlights.map((highlight, i) => (
            <li key={i} className="flex gap-2 text-[13px] leading-relaxed text-slate-500">
              <span aria-hidden="true" className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent/70" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      )}

      {project.note && <p className="mt-4 text-xs italic text-slate-600">{project.note}</p>}

      <ul className="mt-5 flex flex-wrap gap-2">
        {project.tech.map((tech) => (
          <li key={tech} className="chip font-mono text-[11px]">
            {tech}
          </li>
        ))}
      </ul>
    </Tag>
  )
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)

  return (
    <Section id="projects">
      <SectionHeading
        title="Projects"
        subtitle="My Amdocs work lives in private enterprise repositories, so those are described at a level I can share. The personal ones are where I get to pick the problem."
      />

      <div className="mt-12">
        <h3 className="mb-5 font-mono text-sm text-slate-500">Professional work</h3>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, i) => (
            <Reveal key={project.title} delay={i * 0.07} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-14">
        <h3 className="mb-5 font-mono text-sm text-slate-500">Personal projects</h3>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((project, i) => (
            <Reveal key={project.title} delay={i * 0.07} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
