'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'

export default function RootPage() {
  const { user, isHydrated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isHydrated) return
    router.replace(user ? '/dashboard' : '/landing')
  }, [isHydrated, user, router])

  return (
    <div className="flex flex-1 items-center justify-center">
      <p className="text-lg font-medium text-black">Loading...</p>
    </div>
  )
}
