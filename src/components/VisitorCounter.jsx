import { useEffect, useState } from 'react'
import { Eye } from 'lucide-react'
import { visitorCounter } from '../data/content.js'

const SESSION_KEY = 'pm-portfolio-counted'
// Public, no-signup counter. /hit increments, /get only reads.
const COUNTER_ROOT = 'https://abacus.jasoncameron.dev'

// The service has changed response shapes before, so pull the number out of
// whichever field is present rather than assuming one.
function extractCount(payload) {
  if (!payload || typeof payload !== 'object') return null
  const candidates = [payload.count, payload.value, payload.data?.count, payload.data?.up_count]
  return candidates.find((n) => typeof n === 'number') ?? null
}

function readSession() {
  try {
    return sessionStorage.getItem(SESSION_KEY)
  } catch {
    return null
  }
}

function writeSession() {
  try {
    sessionStorage.setItem(SESSION_KEY, '1')
  } catch {
    /* storage blocked -- the visit just counts again next time */
  }
}

export default function VisitorCounter() {
  const [count, setCount] = useState(null)

  useEffect(() => {
    if (!visitorCounter.enabled) return

    const { namespace, key } = visitorCounter
    // Only increment once per browser session; otherwise just read the total.
    const alreadyCounted = readSession()
    const action = alreadyCounted ? 'get' : 'hit'

    let cancelled = false

    async function load() {
      try {
        const res = await fetch(`${COUNTER_ROOT}/${action}/${namespace}/${key}`)
        if (!res.ok) return

        const value = extractCount(await res.json())
        if (value === null || cancelled) return

        setCount(visitorCounter.startAt + value - 1)
        if (!alreadyCounted) writeSession()
      } catch {
        /* counter stays hidden rather than showing a broken widget */
      }
    }

    load()

    return () => {
      cancelled = true
    }
  }, [])

  if (count === null) return null

  return (
    <p className="inline-flex items-center gap-1.5 text-xs text-slate-600">
      <Eye size={13} className="text-accent" />
      <span>
        <span className="font-mono font-medium text-slate-300">{count.toLocaleString()}</span>{' '}
        {count === 1 ? 'visit' : 'visits'}
      </span>
    </p>
  )
}
