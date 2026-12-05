import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { LayoutDashboard, Users, ClipboardList, BarChart3, Boxes, Sparkles, LogOut, MessageCircle, Menu } from 'lucide-react'
import { ThemeToggle } from '@/components/ui/theme-toggle'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { useCurrentUser } from '@/hooks/useCurrentUser'
import { useSignOut } from '@/hooks/useSignOut'
import { cn } from '@/lib/utils'

const nav = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/clients', label: 'Clients', icon: Users },
  { to: '/admin/messages', label: 'Messages', icon: MessageCircle },
  { to: '/admin/consultations', label: 'Consultations', icon: ClipboardList },
  { to: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/admin/inventory', label: 'Inventory', icon: Boxes },
  { to: '/admin/inspirations', label: 'Inspirations', icon: Sparkles },
]

/** Sidebar contents, shared by the desktop column and the mobile drawer. */
function AdminNav({ onNavigate }: { onNavigate?: () => void }) {
  const user = useCurrentUser()
  const signOut = useSignOut()
  return (
    <div className="flex h-full flex-col px-4 py-6">
      <div className="mb-8 px-3">
        <p className="text-[10px] font-bold uppercase tracking-widest text-muted/60">Elation</p>
        <p className="font-display text-lg text-text">Admin Console</p>
      </div>
      <nav className="flex-1">
        <ul className="space-y-1">
          {nav.map(({ to, label, icon: Icon, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                onClick={onNavigate}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition',
                    isActive ? 'bg-accent/15 text-accent' : 'text-muted/80 hover:bg-surface-2 hover:text-text',
                  )
                }
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mb-3 flex items-center justify-between gap-2 rounded-xl px-3 py-2">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-text">{user?.name}</p>
          <p className="text-[10px] uppercase tracking-widest text-muted/60">
            {user?.isSuperuser ? 'Superuser' : 'Admin'}
          </p>
        </div>
        <button
          type="button"
          onClick={signOut}
          aria-label="Log out"
          className="flex h-10 w-10 items-center justify-center rounded-lg text-muted/80 transition hover:bg-surface-2 hover:text-text"
        >
          <LogOut className="h-4 w-4" />
        </button>
      </div>
      <ThemeToggle className="self-start" />
    </div>
  )
}

export function AdminLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  return (
    <div className="bg-bg flex min-h-screen text-text">
      {/* Desktop: sticky, full-height sidebar so the account row and log out stay visible while the page scrolls. */}
      <aside className="border-border/10 bg-surface sticky top-0 hidden h-screen w-60 shrink-0 overflow-y-auto border-r lg:block">
        <AdminNav />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile and tablet: top bar with a drawer menu. */}
        <header className="border-border/10 bg-bg/90 sticky top-0 z-30 flex items-center justify-between gap-3 border-b px-4 py-3 backdrop-blur lg:hidden">
          <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                className="border-border/15 bg-surface hover:border-accent/40 flex h-10 w-10 items-center justify-center rounded-xl border transition"
              >
                <Menu className="h-4 w-4" />
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 p-0">
              <SheetTitle className="sr-only">Admin menu</SheetTitle>
              <AdminNav onNavigate={() => setDrawerOpen(false)} />
            </SheetContent>
          </Sheet>
          <p className="font-display text-base text-text">Admin Console</p>
          <span className="h-10 w-10" aria-hidden />
        </header>

        <main className="min-w-0 flex-1 overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
