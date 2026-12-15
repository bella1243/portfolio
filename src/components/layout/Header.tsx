import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../../data/navigation'
import { profile } from '../../data/profile'
import ThemeToggle from '../ui/ThemeToggle'
import LogoMark from '../ui/LogoMark'

interface HeaderProps {
  activeSection: string
  theme: 'dark' | 'light'
  onToggleTheme: () => void
}

export default function Header({ activeSection, theme, onToggleTheme }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleNavClick = () => setMobileOpen(false)

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 lg:px-8 pt-[max(1rem,env(safe-area-inset-top))] pb-3 sm:py-4"
    >
      <nav
        className="max-w-7xl mx-auto glass rounded-2xl px-3 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-3 min-w-0"
        aria-label="Main navigation"
      >
        <a
          href="#home"
          className="flex items-center gap-2 sm:gap-2.5 min-w-0 font-display font-bold text-lg sm:text-xl shrink-0"
          aria-label="Go to home"
        >
          <LogoMark className="h-8 w-8 sm:h-9 sm:w-9 shrink-0" />
          <span className="truncate gradient-text">{profile.name}</span>
        </a>

        <ul className="hidden lg:flex items-center gap-0.5 xl:gap-1 min-w-0">
          {navLinks.map((link) => {
            const id = link.href.replace('#', '')
            const isActive = activeSection === id
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`relative px-2.5 xl:px-4 py-2 rounded-lg text-xs xl:text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive ? 'text-amber-400' : 'text-gray-400 hover:text-gray-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNav"
                      className="absolute inset-0 bg-amber-500/10 rounded-lg border border-amber-500/20"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            className="lg:hidden p-2 rounded-lg glass"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden mt-2 max-w-7xl mx-auto glass rounded-2xl p-3 sm:p-4 max-h-[70vh] overflow-y-auto"
          >
            <ul className="flex flex-col gap-1">
              
              {navLinks.map((link) => {
                const id = link.href.replace('#', '')
                const isActive = activeSection === id
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={handleNavClick}
                      className={`block px-4 py-3 rounded-lg transition-colors ${
                        isActive
                          ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20 font-medium'
                          : 'text-gray-300 hover:bg-white/5 hover:text-amber-400'
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
