import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  Home,
  Settings,
  BookOpen,
  ChevronLeft,
  Menu,
  X
} from 'lucide-react'
import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'
import { Button } from './ui/button'

interface LayoutProps {
  children: React.ReactNode
  title?: string
  showBack?: boolean
}

export function Layout({ children, title, showBack = false }: LayoutProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const isHome = location.pathname === '/'

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false)
  }, [location.pathname])

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/assessment', icon: BookOpen, label: 'Assessment' },
    { path: '/settings', icon: Settings, label: 'Settings' },
  ]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 safe-top">
        <div className="container flex h-14 items-center px-4">
          {showBack ? (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate(-1)}
              className="mr-2"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
          ) : (
            <Link to="/" className="flex items-center space-x-2 mr-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">TP</span>
              </div>
              <span className="font-bold text-lg hidden sm:inline">Thoracic Path Master</span>
            </Link>
          )}

          {title && (
            <h1 className="font-semibold text-lg truncate flex-1">{title}</h1>
          )}

          <div className="flex items-center space-x-2 ml-auto">
            {/* Desktop nav */}
            <nav className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => (
                <Link key={item.path} to={item.path}>
                  <Button
                    variant={location.pathname === item.path ? 'secondary' : 'ghost'}
                    size="sm"
                    className="gap-2"
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </Button>
                </Link>
              ))}
            </nav>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t bg-background">
            <nav className="container px-4 py-2 space-y-1">
              {navItems.map((item) => (
                <Link key={item.path} to={item.path} className="block">
                  <Button
                    variant={location.pathname === item.path ? 'secondary' : 'ghost'}
                    className="w-full justify-start gap-2"
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </Button>
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="flex-1 container px-4 py-6">
        <div className={cn('page-transition', !isHome && 'max-w-4xl mx-auto')}>
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t py-4 safe-bottom">
        <div className="container px-4 text-center text-sm text-muted-foreground">
          <p>Educational purposes only — Not for clinical diagnosis or treatment</p>
        </div>
      </footer>
    </div>
  )
}
