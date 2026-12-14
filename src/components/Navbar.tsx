import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { RoutePath } from '../config/seoConfig';
import { KanaiyaFullLogoSvg } from './KanaiyaFullLogoSvg';

interface NavbarProps {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath) => void;
}

const NAV_LINKS: { path: RoutePath; label: string }[] = [
  { path: '/', label: 'Home' },
  { path: '/services', label: 'Services' },
  { path: '/fleet', label: 'Fleet' },
  { path: '/branches', label: 'Branches' },
  { path: '/about', label: 'About' },
];

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#0F2D4A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Whole Converted SVG Logo Only (No External Text) */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          aria-label="Shree Kanaiya Transport Service – Home"
          className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F2D4A]"
        >
          <KanaiyaFullLogoSvg className="h-12 sm:h-14 w-auto shrink-0" />
        </a>

        {/* Zone 2: 5 Concise Single-Line Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F2D4A] ${
                  isActive
                    ? 'text-[#0F2D4A] font-semibold'
                    : 'text-[#0F2D4A]/70 hover:text-[#0F2D4A]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-0.5 bg-[#0F2D4A] transition-transform duration-150 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact')}
            className="hidden sm:inline-flex items-center justify-center min-h-[40px] px-5 py-2 text-sm font-semibold text-white bg-[#0F2D4A] rounded-lg hover:bg-[#173E66] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2D4A]"
          >
            Request Quote
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0F2D4A] hover:bg-[#9FADD6]/20 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#0F2D4A]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-[#0F2D4A]/10 px-4 pt-2 pb-5">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => {
              const isActive = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`min-h-[44px] px-3 flex items-center rounded-lg text-base font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#9FADD6]/25 text-[#0F2D4A] font-semibold'
                      : 'text-[#0F2D4A]/80 hover:bg-[#F8F9FA]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="pt-3">
              <a
                href="/contact"
                onClick={(e) => handleLinkClick(e, '/contact')}
                className="w-full min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 text-base font-semibold text-white bg-[#0F2D4A] rounded-lg hover:bg-[#173E66] transition-colors duration-150"
              >
                Request Quote
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
