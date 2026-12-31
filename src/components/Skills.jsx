import { skills } from '../data/content.js'
import Section from './ui/Section.jsx'
import SectionHeading from './ui/SectionHeading.jsx'
import Reveal from './ui/Reveal.jsx'

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        title="Skills & Toolkit"
        subtitle="The languages, platforms and practices I actually reach for day to day."
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, i) => (
          <Reveal key={group.category} delay={i * 0.07} className="h-full">
            <div className="glass glass-hover h-full p-6">
              <h3 className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-white">
                <span className="h-4 w-1 rounded-full bg-gradient-to-b from-accent-soft to-indigo-400" />
                {group.category}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[13px] text-slate-300 transition duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
