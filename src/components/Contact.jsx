import { ArrowUpRight, Mail } from 'lucide-react'
import { profile } from '../data/content.js'
import Section from './ui/Section.jsx'
import SectionHeading from './ui/SectionHeading.jsx'
import Reveal from './ui/Reveal.jsx'
import { socialItems } from '../data/socialItems.js'

const DESCRIPTIONS = {
  linkedin: 'Best place to reach me, and the full work history',
  github: 'Code, experiments and open source practice',
  leetcode: 'Daily problem solving and POTD practice',
  geeksforgeeks: 'Daily coding practice and POTD activity',
  x: 'I am not very active here, but the account is mine',
  whatsapp: 'Quickest way to start a conversation'
}

export default function Contact() {
  const cards = [...socialItems]

  if (profile.email) {
    cards.unshift({
      key: 'email',
      label: 'Email',
      href: `mailto:${profile.email}`,
      Icon: Mail,
      value: profile.email
    })
  }

  return (
    <Section id="contact">
      <SectionHeading
        title="Get In Touch"
        align="center"
        subtitle="Happy to talk about data engineering, automation and applied AI, or about a role or project worth building. Pick whichever channel suits you."
      />

      <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map(({ key, label, href, Icon, value, highlight }, i) => (
          <Reveal key={key} delay={i * 0.07} className="h-full">
            <a
              href={href}
              target={href.startsWith('mailto:') ? undefined : '_blank'}
              rel="noopener noreferrer"
              className="glass glass-hover group flex h-full items-center gap-4 p-5"
            >
              <span
                className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl border bg-white/5 text-accent transition group-hover:border-accent/40 ${
                  highlight
                    ? 'animate-attention border-accent/30 group-hover:animate-none'
                    : 'border-white/10'
                }`}
              >
                <Icon size={20} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold text-white transition group-hover:text-accent">
                  {label}
                </span>
                <span className="mt-0.5 block truncate text-xs text-slate-500">
                  {value || DESCRIPTIONS[key]}
                </span>
              </span>
              <ArrowUpRight
                size={18}
                className="shrink-0 text-slate-600 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
              />
            </a>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.25}>
        <p className="mx-auto mt-10 max-w-xl text-center text-sm text-slate-500">
          Based in {profile.location} and working with globally distributed teams.
        </p>
      </Reveal>
    </Section>
  )
}
