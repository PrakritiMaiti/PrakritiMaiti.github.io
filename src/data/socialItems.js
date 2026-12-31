import { Braces, Code2, Github, Linkedin } from 'lucide-react'
import { WhatsAppIcon, XIcon } from '../components/ui/BrandIcons.jsx'
import { socials } from './content.js'

/**
 * Kept separate from the SocialLinks component so that module only exports
 * a component -- mixing the two breaks React Fast Refresh in dev.
 */
// `highlight` marks the channels worth nudging visitors towards in Contact.
export const socialItems = [
  { key: 'linkedin', label: 'LinkedIn', href: socials.linkedin, Icon: Linkedin, highlight: true },
  { key: 'github', label: 'GitHub', href: socials.github, Icon: Github },
  { key: 'leetcode', label: 'LeetCode', href: socials.leetcode, Icon: Code2 },
  {
    key: 'geeksforgeeks',
    label: 'GeeksforGeeks',
    href: socials.geeksforgeeks,
    Icon: Braces
  },
  { key: 'x', label: 'X', href: socials.x, Icon: XIcon },
  { key: 'whatsapp', label: 'WhatsApp', href: socials.whatsapp, Icon: WhatsAppIcon, highlight: true }
]
