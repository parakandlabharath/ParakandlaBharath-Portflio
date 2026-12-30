import { useEffect, useState } from 'react';
import { Menu, Search, X, Moon, Sun } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { usePageScrollProgress } from '../hooks/useScrollMotion';

interface NavbarProps {
  onOpenCommand: () => void;
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onOpenCommand, onOpenResume }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [darkMode, setDarkMode] = useState(false);
  const scrollProgress = usePageScrollProgress();

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      if (window.scrollY < 260) {
        setActiveSection('');
        return;
      }

      const viewportAnchor = window.innerHeight * 0.34;
      let current = '';
      for (const link of NAV_LINKS) {
        const id = link.href.slice(1);
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportAnchor && rect.bottom > viewportAnchor) {
          current = id;
          break;
        }
      }
      if (current) {
        setActiveSection(current);
      } else if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveSection('contact');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 h-16 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-neutral-200 dark:bg-[#0A0C10]/95 dark:border-white/10'
          : 'bg-white border-b border-neutral-100 dark:bg-[#0A0C10] dark:border-white/10'
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1320px] items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-xl font-extrabold tracking-tight text-[#0A0A0A] dark:text-white whitespace-nowrap shrink-0 transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
        >
          {PROFILE.shortName}
        </a>

        {/* Zone 2: Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`group relative py-1 text-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] ${
                  isActive
                    ? 'font-semibold text-[#0A0A0A] dark:text-white'
                    : 'font-medium text-neutral-600 dark:text-neutral-400 hover:text-[#0A0A0A] dark:hover:text-white'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[1.5px] origin-left transition-transform duration-200 ease-out ${
                    isActive
                      ? 'scale-x-100 bg-[#2563EB]'
                      : 'scale-x-0 bg-[#0A0A0A] dark:bg-white group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme Toggle + Resume */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setDarkMode((prev) => !prev)}
            aria-label="Toggle dark/light theme"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-neutral-50 text-neutral-700 dark:border-white/15 dark:bg-white/5 dark:text-amber-300 transition-colors hover:border-[#2563EB] cursor-pointer"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#0A0A0A] dark:bg-white dark:text-[#0A0A0A] px-5 py-2 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-[1px] hover:bg-[#2563EB] dark:hover:bg-blue-400 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Resume
          </button>
          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-neutral-900 dark:text-white transition-colors hover:bg-neutral-100 dark:hover:bg-white/10 md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Subtle Scroll Progress Hairline Rail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#2563EB] transition-transform duration-75"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div className="panel-fade-in border-b border-neutral-200 bg-white dark:bg-[#0A0C10] dark:border-white/10 px-6 py-4 shadow-lg md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`flex min-h-[44px] items-center text-base transition-colors ${
                    isActive
                      ? 'font-semibold text-[#2563EB]'
                      : 'font-medium text-neutral-800 dark:text-neutral-200 hover:text-[#2563EB]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenResume();
              }}
              className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#0A0A0A] dark:bg-white dark:text-[#0A0A0A] px-5 text-sm font-semibold text-white hover:bg-[#2563EB] cursor-pointer"
            >
              Preview &amp; Download Resume
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
