import { timeline } from '../data/content.js'
import Section from './ui/Section.jsx'
import SectionHeading from './ui/SectionHeading.jsx'
import Reveal from './ui/Reveal.jsx'

export default function Timeline() {
  return (
    <Section id="timeline">
      <SectionHeading
        title="Career Journey"
        subtitle="How the path went, from first public commits to leading pipeline design at scale."
      />

      <div className="relative mt-12 pl-8 sm:pl-10">
        <span
          aria-hidden="true"
          className="absolute left-[11px] top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-accent/60 via-indigo-400/30 to-transparent sm:left-[15px]"
        />

        <ol className="space-y-9">
          {timeline.map((entry, i) => (
            <li key={entry.title} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-8 top-1.5 grid h-[23px] w-[23px] place-items-center rounded-full border border-accent/40 bg-ink-950 sm:-left-10"
              >
                <span className="h-2 w-2 rounded-full bg-accent" />
              </span>

              <Reveal delay={i * 0.06} y={16}>
                <p className="font-mono text-xs uppercase tracking-wider text-accent">
                  {entry.year}
                </p>
                <h3 className="mt-1.5 text-base font-bold text-white sm:text-lg">{entry.title}</h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
                  {entry.detail}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
