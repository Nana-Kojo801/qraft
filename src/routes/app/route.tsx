import { createFileRoute, Outlet } from '@tanstack/react-router'
import { useState } from 'react'
import { AppSidebar, MobileHeader, MobileMenu, MobileNav } from './-components/app-layout'

export const Route = createFileRoute('/app')({
  component: AppLayout,
})

function AppLayout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      {/* Top Navbar - Mobile Only */}
      <MobileHeader setIsMenuOpen={setIsMenuOpen} />

      {/* Desktop Sidebar */}
      <AppSidebar />

      {/* Main Content */}
      <main className="md:ml-64 pb-16 md:pb-0">
        <Outlet />
      </main>

      {/* Bottom Navigation - Mobile */}
      <MobileNav />

      {/* Mobile Side Menu */}
      <MobileMenu isOpen={isMenuOpen} setIsOpen={setIsMenuOpen} />
    </div>
  )
}