import { ArrowUp } from 'lucide-react'
import { profile } from '../data/content.js'
import SocialLinks from './ui/SocialLinks.jsx'
import VisitorCounter from './VisitorCounter.jsx'

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="shell flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
        <div className="text-center sm:text-left">
          <p className="text-sm font-semibold text-white">{profile.name}</p>
          <p className="mt-1 text-xs text-slate-500">
            Built with React, Tailwind CSS, Framer Motion and AI-assisted development tools.
          </p>
        </div>

        <SocialLinks size={18} />

        <div className="flex flex-col items-center gap-3 sm:items-end">
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-xs text-slate-500 transition hover:text-accent"
          >
            <ArrowUp size={14} />
            Back to top
          </a>
          <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-slate-600 sm:justify-end">
            <span>
              &copy; {new Date().getFullYear()} {profile.name}
            </span>
            <VisitorCounter />
          </p>
        </div>
      </div>
    </footer>
  )
}
