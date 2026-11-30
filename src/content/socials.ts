import { Briefcase, Camera, MessageCircle, Music2 } from 'lucide-react'

import type { SocialLink } from '@/types'

export const socials: readonly SocialLink[] = [
  { label: 'Instagram', handle: '@dajidress', href: 'https://www.instagram.com/dajidress/', icon: Camera },
  { label: 'TikTok', handle: '@dajidress', href: 'https://www.tiktok.com/@dajidress', icon: Music2 },
  { label: 'Facebook', handle: 'Daniela Jiménez', icon: MessageCircle },
  { label: 'LinkedIn', handle: 'in/danielajimenez', icon: Briefcase },
] as const
