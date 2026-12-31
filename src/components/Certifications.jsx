import { Award } from 'lucide-react'
import { certifications } from '../data/content.js'
import Section from './ui/Section.jsx'
import SectionHeading from './ui/SectionHeading.jsx'
import Reveal from './ui/Reveal.jsx'

export default function Certifications() {
  return (
    <Section id="certifications">
      <SectionHeading
        title="Certifications & Achievements"
        subtitle="Recognition and milestones picked up along the way."
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {certifications.map((cert, i) => (
          <Reveal key={cert.title} delay={i * 0.07} className="h-full">
            <article className="glass glass-hover group flex h-full gap-4 p-6">
              <span className="mt-0.5 grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-accent transition group-hover:border-accent/40">
                <Award size={18} />
              </span>
              <div>
                <h3 className="text-base font-bold leading-snug text-white">{cert.title}</h3>
                <p className="mt-1 font-mono text-xs text-accent">{cert.issuer}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{cert.description}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
