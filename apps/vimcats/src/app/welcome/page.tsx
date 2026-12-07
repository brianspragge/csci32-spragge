import Auth from '@/components/Auth'
import { SiteHeader } from '@/components/SiteHeader'

export default function WelcomePage() {
  return (
    <>
      <SiteHeader />
      <div className="flex-1 bg-gradient-to-br from-emerald-50 to-teal-100 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">Welcome to VimCats</h1>
          <Auth />
        </div>
      </div>
    </>
  )
}
