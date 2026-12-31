import Reveal from './Reveal.jsx'

export default function SectionHeading({ title, subtitle, align = 'left' }) {
  const centered = align === 'center'

  return (
    <Reveal className={centered ? 'text-center' : ''}>
      <div className={`flex items-center gap-4 ${centered ? 'justify-center' : ''}`}>
        <span
          aria-hidden="true"
          className="h-7 w-1 shrink-0 rounded-full bg-gradient-to-b from-accent-soft to-indigo-400"
        />
        <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
          {title}
        </h2>
        {!centered && (
          <span
            aria-hidden="true"
            className="hidden h-px flex-1 bg-gradient-to-r from-white/20 to-transparent sm:block"
          />
        )}
      </div>

      {subtitle && (
        <p
          className={`mt-4 max-w-2xl text-base leading-relaxed text-slate-400 ${
            centered ? 'mx-auto' : ''
          }`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  )
}
