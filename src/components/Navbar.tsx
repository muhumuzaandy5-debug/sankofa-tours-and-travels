import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { SANKOFA_LOGO_PATH } from '../data/expeditions';

interface NavbarProps {
  onNavigateHome: (sectionId?: string) => void;
  onOpenPlanner: () => void;
}

const NAV_ITEMS = [
  { label: 'Treks', sectionId: 'treks' },
  { label: 'Journeys', sectionId: 'journeys' },
  { label: 'Our Story', sectionId: 'our-story' },
  { label: 'Conservation', sectionId: 'conservation' },
];

export function Navbar({ onNavigateHome, onOpenPlanner }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      let current = '';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.sectionId);
        if (el && el.offsetTop <= scrollY) {
          current = item.sectionId;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigateHome(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-t-2 border-[#C8913A] bg-[#F4F1EA]/95 backdrop-blur-lg border-b border-[#0E1A14]/12 shadow-[0_8px_30px_-14px_rgba(14,26,20,0.1)]">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 h-16 sm:h-20 lg:h-24 flex items-center justify-between gap-3 lg:gap-6">
        {/* Zone 1: Single-line Brand Zone with unclipped Sankofa logo */}
        <button
          type="button"
          onClick={() => handleNavClick()}
          className="flex items-center gap-2 lg:gap-3.5 text-left whitespace-nowrap shrink min-w-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8913A] rounded-sm"
        >
          <img
            src={SANKOFA_LOGO_PATH}
            alt="Sankofa Tours and Travels bird logo"
            width={82}
            height={82}
            loading="eager"
            fetchPriority="high"
            decoding="sync"
            referrerPolicy="no-referrer"
            className="h-11 w-11 md:h-12 md:w-12 lg:h-[82px] lg:w-[82px] object-contain mix-blend-multiply shrink-0 transition-transform duration-300 group-hover:scale-105"
          />
          <span className="font-serif text-lg sm:text-xl md:text-[19px] lg:text-2xl xl:text-[2rem] font-bold tracking-tight leading-none text-[#0E1A14] whitespace-nowrap truncate">
            Sankofa Tours and Travels
          </span>
        </button>

        {/* Zone 2: 4 crisp, high-contrast editorial nav links (visible on tablet md+ and desktop) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-3.5 lg:gap-6 xl:gap-8 text-[11px] lg:text-xs tracking-[0.08em] lg:tracking-[0.15em] uppercase font-semibold"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.sectionId;
            return (
              <button
                key={item.sectionId}
                type="button"
                onClick={() => handleNavClick(item.sectionId)}
                className={`relative py-2 transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-[#C8913A] after:transition-all after:duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8913A] rounded-sm ${
                  isActive
                    ? 'text-[#0E1A14] after:w-full'
                    : 'text-[#0E1A14] hover:text-[#B87D24] after:w-0 hover:after:w-full'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary editorial CTA action + mobile menu button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenPlanner}
            className="hidden sm:inline-flex items-center justify-center gap-1.5 lg:gap-2 px-3.5 lg:px-5 py-2 lg:py-2.5 text-[11px] lg:text-xs tracking-[0.08em] lg:tracking-[0.12em] uppercase font-semibold bg-[#0E1A14] text-[#F4F1EA] border border-[#C8913A]/50 hover:bg-[#C8913A] hover:text-[#0E1A14] transition-all duration-200 rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8913A]"
          >
            Plan Your Trip
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#0E1A14] hover:bg-[#0E1A14]/5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8913A]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#0E1A14]/10 bg-[#F4F1EA] px-5 py-5 space-y-2">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.sectionId}
              type="button"
              onClick={() => handleNavClick(item.sectionId)}
              className="block w-full text-left py-2.5 text-xs tracking-[0.14em] uppercase font-semibold text-[#0E1A14] border-b border-[#0E1A14]/10"
            >
              {item.label}
            </button>
          ))}
          <div className="pt-3 sm:hidden">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPlanner();
              }}
              className="w-full py-3 px-5 text-xs tracking-[0.12em] uppercase font-semibold bg-[#0E1A14] text-[#F4F1EA] border border-[#C8913A]/50 rounded-sm"
            >
              Plan Your Trip
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
