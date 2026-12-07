'use client';

import { useState, useEffect } from 'react';
import { Sun, Moon, Search, Menu, X } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import KesLogo from '@/components/KesLogo';

const navLinks = [
  { label: 'Works', href: '#works' },
  { label: 'Principles', href: '#principles' },
  { label: 'Practice & CV', href: '#practice' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenSearch }) {
  const { theme, toggleTheme, mounted } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-4 sm:px-6 lg:px-8 pt-4 pointer-events-none">
      <nav
        className={`max-w-7xl mx-auto pointer-events-auto rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between transition-all duration-300 ${
          scrolled ? 'glass-nav shadow-lg' : 'bg-[#0B1335]/95 dark:bg-[#070B19]/90 text-white border border-white/10 shadow-md'
        }`}
      >
        <a
          href="#hero"
          className={`transition-opacity hover:opacity-85 ${
            scrolled ? 'text-[var(--text)]' : 'text-white'
          }`}
        >
          <KesLogo className="w-7 h-7" showWordmark />
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                scrolled
                  ? 'text-[var(--text-muted)] hover:text-[var(--text)]'
                  : 'text-slate-200 hover:text-[#FDB714]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            className={`hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-mono border transition ${
              scrolled
                ? 'border-[var(--card-border)] text-[var(--text-muted)] hover:border-[var(--card-border-hover)]'
                : 'border-white/15 text-slate-200 hover:border-white/35'
            }`}
            aria-label="Quick search projects"
          >
            <Search className="w-3.5 h-3.5" />
            <span>⌘K</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className={`p-2 rounded-xl border transition ${
              scrolled
                ? 'border-[var(--card-border)] text-[var(--text)] hover:bg-[var(--accent-subtle)]'
                : 'border-white/15 text-white hover:bg-white/10'
            }`}
            aria-label="Toggle color theme"
          >
            {mounted && theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#FDB714]" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`md:hidden p-2 rounded-xl border transition ${
              scrolled
                ? 'border-[var(--card-border)] text-[var(--text)]'
                : 'border-white/15 text-white'
            }`}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden max-w-7xl mx-auto mt-2 pointer-events-auto glass-nav rounded-2xl p-4 shadow-xl flex flex-col gap-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2 rounded-xl text-sm font-medium text-[var(--text)] hover:bg-[var(--accent-subtle)]"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
