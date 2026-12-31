import { motion } from 'framer-motion'
import { ArrowDown, MapPin } from 'lucide-react'
import { profile } from '../data/content.js'
import SocialLinks from './ui/SocialLinks.jsx'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js'

export default function Hero() {
  const reduced = usePrefersReducedMotion()

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: reduced ? 0 : 0.1, delayChildren: 0.1 } }
  }
  const item = reduced
    ? { hidden: {}, show: {} }
    : {
        hidden: { opacity: 0, y: 22 },
        show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }
      }

  return (
    <section id="top" className="relative flex min-h-screen items-center py-28 sm:py-24">
      <div className="shell">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid items-center gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16"
        >
          <div>
            <motion.p
              variants={item}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/5 px-4 py-1.5 font-mono text-xs text-accent sm:text-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 animate-pulse-ring" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              Available for meaningful conversations
            </motion.p>

            <motion.p variants={item} className="mb-3 font-mono text-sm text-accent sm:text-base">
              Hi, my name is
            </motion.p>

            <motion.h1
              variants={item}
              className="text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-[4.2rem]"
            >
              {profile.firstName}.
            </motion.h1>

            <motion.h2
              variants={item}
              className="mt-3 text-2xl font-extrabold leading-[1.15] tracking-tight text-slate-400 sm:text-4xl lg:text-5xl"
            >
              I build <span className="text-gradient">data pipelines</span> that hold up at scale.
            </motion.h2>

            <motion.div variants={item} className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="text-base font-semibold text-white sm:text-lg">{profile.title}</span>
              <span className="text-slate-600" aria-hidden="true">
                /
              </span>
              <span className="text-base text-slate-400 sm:text-lg">{profile.company}</span>
              <span className="inline-flex items-center gap-1.5 text-sm text-slate-500">
                <MapPin size={14} />
                {profile.location}
              </span>
            </motion.div>

            <motion.p
              variants={item}
              className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg"
            >
              {profile.heroIntro}
            </motion.p>

            <motion.ul variants={item} className="mt-6 flex flex-wrap gap-2">
              {profile.tagline.map((tag) => (
                <li key={tag} className="chip font-mono">
                  {tag}
                </li>
              ))}
            </motion.ul>

            <motion.div variants={item} className="mt-10 flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-accent-soft to-accent px-6 py-3.5 text-sm font-semibold text-ink-950 transition duration-300 hover:shadow-[0_0_30px_rgba(45,212,191,0.35)]"
                >
                  View my work
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition duration-300 hover:border-accent/40 hover:text-accent"
                >
                  Get in touch
                </a>
              </div>
              <SocialLinks emphasize />
            </motion.div>
          </div>

          <motion.div variants={item} className="order-first mx-auto w-full max-w-[17rem] sm:max-w-[19rem] lg:order-last lg:max-w-none">
            <div className="group relative">
              <span
                aria-hidden="true"
                className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-accent/20 via-indigo-500/10 to-transparent blur-2xl"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-3xl border border-accent/30 transition-transform duration-500 group-hover:translate-x-1.5 group-hover:translate-y-1.5 sm:translate-x-4 sm:translate-y-4 sm:group-hover:translate-x-2 sm:group-hover:translate-y-2"
              />

              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.6)]">
                <img
                  src={profile.photo}
                  alt={`${profile.name}, ${profile.title} at ${profile.company}`}
                  width={800}
                  height={1000}
                  loading="eager"
                  className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/70 via-ink-950/5 to-transparent"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-accent/10 mix-blend-soft-light transition duration-500 group-hover:opacity-0"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute inset-x-0 bottom-8 mx-auto hidden w-fit text-slate-600 transition hover:text-accent lg:block"
      >
        <ArrowDown size={22} className="animate-float" />
      </a>
    </section>
  )
}
