import { Sparkles } from 'lucide-react'
import { about } from '../data/content.js'
import Section from './ui/Section.jsx'
import SectionHeading from './ui/SectionHeading.jsx'
import Reveal from './ui/Reveal.jsx'

export default function About() {
  return (
    <Section id="about">
      <SectionHeading
        title="About Me"
        subtitle="A short version of how I got here and what I spend my time on."
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-5">
        <Reveal delay={0.05} className="lg:col-span-3">
          <div className="space-y-5">
            {about.paragraphs.map((text, i) => (
              <p key={i} className="text-base leading-relaxed text-slate-400">
                {text}
              </p>
            ))}
          </div>

          <div className="mt-8">
            <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-300">
              <Sparkles size={15} className="text-accent" />
              Currently exploring
            </h3>
            <ul className="flex flex-wrap gap-2">
              {about.focusAreas.map((area) => (
                <li
                  key={area}
                  className="chip transition duration-300 hover:border-accent/40 hover:text-accent"
                >
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="lg:col-span-2">
          <div className="glass p-6 sm:p-7">
            <h3 className="mb-6 font-mono text-sm text-accent">at a glance</h3>
            <dl className="space-y-5">
              {about.quickFacts.map((fact) => (
                <div key={fact.label} className="border-b border-white/5 pb-5 last:border-0 last:pb-0">
                  <dt className="text-xs uppercase tracking-wider text-slate-500">{fact.label}</dt>
                  <dd className="mt-1.5 text-sm font-medium leading-relaxed text-slate-200">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
