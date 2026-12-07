'use client'

import { Header } from '@repo/ui/header'
import { useAuth } from '@/hooks/useAuth'
import { navLinks } from '@/app/nav-links'

export function SiteHeader() {
  const { isHydrated, user } = useAuth()
  const accountLink = user ? { href: '/dashboard', label: 'Dashboard' } : { href: '/welcome', label: 'Sign In' }
  const links = isHydrated ? [...navLinks, accountLink] : navLinks

  return <Header links={links} />
}
