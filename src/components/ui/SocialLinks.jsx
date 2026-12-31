import { socialItems } from '../../data/socialItems.js'

// `emphasize` pulses the channels flagged as highlight in the data, used in the
// Hero so LinkedIn and WhatsApp catch the eye. The footer leaves it off.
export default function SocialLinks({ size = 20, className = '', emphasize = false }) {
  return (
    <ul className={`flex flex-wrap items-center gap-3 ${className}`}>
      {socialItems.map(({ key, label, href, Icon, highlight }) => {
        const pulse = emphasize && highlight

        return (
          <li key={key}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className={`grid h-11 w-11 place-items-center rounded-xl border bg-white/5 transition duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent ${
                pulse
                  ? 'animate-attention border-accent/30 text-accent hover:animate-none'
                  : 'border-white/10 text-slate-400'
              }`}
            >
              <Icon size={size} />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
