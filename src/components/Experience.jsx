import { Briefcase, ChevronRight } from 'lucide-react'
import { experience } from '../data/content.js'
import Section from './ui/Section.jsx'
import SectionHeading from './ui/SectionHeading.jsx'
import Reveal from './ui/Reveal.jsx'

export default function Experience() {
  return (
    <Section id="experience">
      <SectionHeading
        title="Experience"
        subtitle="Progression at Amdocs from Associate Software Developer to AI Software Engineer, with the work shifting steadily towards large-scale data and applied AI."
      />

      <div className="mt-12 space-y-6">
        {experience.map((job, i) => (
          <Reveal key={job.role} delay={i * 0.08}>
            <article className="glass glass-hover group p-6 sm:p-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <span className="mt-0.5 grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-accent transition group-hover:border-accent/40">
                    <Briefcase size={18} />
                  </span>
                  <div>
                    <h3 className="flex flex-wrap items-center gap-2 text-lg font-bold text-white sm:text-xl">
                      {job.role}
                      {job.current && (
                        <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wide text-accent">
                          Current
                        </span>
                      )}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-accent">{job.company}</p>
                  </div>
                </div>

                <span className="shrink-0 font-mono text-xs text-slate-500 sm:text-sm">
                  {job.period}
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-400">{job.summary}</p>

              <ul className="mt-5 space-y-2.5">
                {job.points.map((point, j) => (
                  <li key={j} className="flex gap-2.5 text-sm leading-relaxed text-slate-400">
                    <ChevronRight size={16} className="mt-0.5 shrink-0 text-accent" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <ul className="mt-6 flex flex-wrap gap-2">
                {job.tech.map((tech) => (
                  <li key={tech} className="chip font-mono text-[11px]">
                    {tech}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
