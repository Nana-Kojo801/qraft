import { Link, useRouterState } from '@tanstack/react-router'
import {
  Bell,
  Home,
  LogOut,
  Menu,
  PlusCircle,
  Sparkles,
  User,
  X,
} from 'lucide-react'

export const NAV_ITEMS = [
  { id: 'feed', label: 'Feed', icon: Home, href: '/app/' },
  { id: 'studio', label: 'Studio', icon: PlusCircle, href: '/app/studio' },
  { id: 'profile', label: 'Profile', icon: User, href: '/app/profile' },
]

export function AppSidebar() {
  const router = useRouterState()
  const currentPath = router.location.pathname

  return (
    <aside className="hidden md:flex md:w-64 flex-col fixed left-0 top-0 bottom-0 border-r border-border bg-card">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Sparkles className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="font-bold text-lg">QuizHub</h1>
            <p className="text-xs text-muted-foreground">
              Knowledge through play
            </p>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 p-4">
        <div className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const isActive = currentPath === item.href

            return (
              <Link
                key={item.id}
                to={item.href}
                className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-primary/10 text-primary font-medium'
                    : 'text-foreground hover:bg-muted'
                }`}
              >
                <Icon size={18} />
                <span className="text-sm">{item.label}</span>
              </Link>
            )
          })}
        </div>

        {/* Stats */}
        <div className="mt-8 pt-4 border-t border-border">
          <div className="grid grid-cols-2 gap-2 mb-4">
            <div className="bg-background rounded-lg p-3 text-center">
              <div className="text-lg font-bold">8</div>
              <div className="text-xs text-muted-foreground">Created</div>
            </div>
            <div className="bg-background rounded-lg p-3 text-center">
              <div className="text-lg font-bold">42</div>
              <div className="text-xs text-muted-foreground">Played</div>
            </div>
          </div>
        </div>
      </nav>

      {/* User Profile at Bottom */}
      <div className="border-t border-border p-4 mt-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
            <span className="text-primary font-semibold">JD</span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-medium truncate">John Doe</div>
            <div className="text-xs text-muted-foreground truncate">
              Quiz Creator
            </div>
          </div>
          <button className="p-2 text-muted-foreground hover:text-rose-500 rounded-lg hover:bg-rose-500/10 transition-colors">
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  )
}

interface MobileHeaderProps {
  setIsMenuOpen: (isOpen: boolean) => void
}

export function MobileHeader({ setIsMenuOpen }: MobileHeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border md:hidden">
      <div className="flex items-center justify-between px-4 py-3">
        {/* Logo */}
        <Link to="/app" className="flex items-center gap-2">
          <div className="p-1.5 bg-primary/10 rounded-lg">
            <Sparkles className="h-4 w-4 text-primary" />
          </div>
          <span className="font-bold text-sm">QuizHub</span>
        </Link>
        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <button className="p-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-colors relative">
            <Bell size={18} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full"></span>
          </button>
          <button
            onClick={() => setIsMenuOpen(true)}
            className="p-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-colors"
          >
            <Menu size={18} />
          </button>
        </div>
      </div>
    </header>
  )
}

export function MobileNav() {
  const router = useRouterState()
  const currentPath = router.location.pathname

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border md:hidden z-30">
      <div className="flex justify-around px-4 py-2">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = currentPath === item.href

          return (
            <Link
              key={item.id}
              to={item.href}
              className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${
                isActive
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon size={20} />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

interface MobileMenuProps {
  isOpen: boolean
  setIsOpen: (isOpen: boolean) => void
}

export function MobileMenu({ isOpen, setIsOpen }: MobileMenuProps) {
  const router = useRouterState()
  const currentPath = router.location.pathname

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={() => setIsOpen(false)}
      />

      {/* Menu Panel */}
      <div className="absolute right-0 top-0 bottom-0 w-64 bg-card border-l border-border animate-in slide-in-from-right duration-200">
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-primary/10 rounded-lg">
                <Sparkles className="h-4 w-4 text-primary" />
              </div>
              <span className="font-bold">Menu</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg hover:bg-muted"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Menu Items */}
        <div className="p-2">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const isActive = currentPath === item.href
            return (
              <Link
                key={item.id}
                to={item.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-foreground hover:bg-muted'
                }`}
              >
                <Icon size={18} />
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            )
          })}
        </div>

        {/* Stats */}
        <div className="p-4 border-t border-border">
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-background rounded-lg p-3 text-center">
              <div className="font-bold">8</div>
              <div className="text-xs text-muted-foreground">Created</div>
            </div>
            <div className="bg-background rounded-lg p-3 text-center">
              <div className="font-bold">42</div>
              <div className="text-xs text-muted-foreground">Played</div>
            </div>
          </div>
        </div>

        {/* User Profile at Bottom */}
        <div className="border-t border-border p-4 mt-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <span className="text-primary font-semibold">JD</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-medium truncate">John Doe</div>
              <div className="text-xs text-muted-foreground truncate">
                Quiz Creator
              </div>
            </div>
            <button className="p-2 text-muted-foreground hover:text-rose-500 rounded-lg hover:bg-rose-500/10 transition-colors">
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
