import { MapPin, Phone, Mail, ArrowUpRight } from 'lucide-react';
import { RoutePath } from '../config/seoConfig';
import { COMPANY_INFO } from '../data/transportData';
import { SafeImage } from './SafeImage';

interface FooterProps {
  onNavigate: (path: RoutePath) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const go = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#0F2D4A] text-white border-t border-[#9FADD6]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Heritage Block */}
          <div className="lg:col-span-4 space-y-5">
            <div className="inline-block bg-white rounded-xl p-3 border border-[#9FADD6]/30">
              <SafeImage
                src="/assets/aistudio/logo_256d6a20.webp"
                alt="Shree Kanaiya Transport Service – Since 2001"
                className="h-14 w-auto object-contain"
                fallbackTitle="Shree Kanaiya Transport Service"
              />
            </div>
            <p className="text-sm leading-relaxed text-[#9FADD6] max-w-sm">
              Trusted commercial cargo, Full Truck Load (FTL), part-load parcel, and certified
              hazardous freight service operating across 23+ Gujarat hubs since 2001.
            </p>
            <p className="text-xs text-white/75 tracking-wide">
              25+ Years Operational Heritage · 23+ Connected Branches
            </p>
          </div>

          {/* Site Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="font-display text-sm font-semibold text-white tracking-tight">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm text-[#9FADD6]">
              {[
                { label: 'Home', path: '/' as RoutePath },
                { label: 'Freight Services', path: '/services' as RoutePath },
                { label: 'Commercial Fleet', path: '/fleet' as RoutePath },
                { label: '23+ Branches', path: '/branches' as RoutePath },
                { label: 'About Us', path: '/about' as RoutePath },
                { label: 'Request Quote', path: '/contact' as RoutePath },
              ].map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={(e) => go(e, link.path)}
                    className="hover:text-white transition-colors duration-150 inline-flex items-center gap-1"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Primary Corridors */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-display text-sm font-semibold text-white tracking-tight">
              Primary Freight Corridors
            </h2>
            <ul className="space-y-2 text-sm text-[#9FADD6]">
              <li>Ahmedabad (Sarkhej &amp; Sarangpur)</li>
              <li>Surat &amp; Palsana Industrial Hub</li>
              <li>Bharuch, Ankleshwar &amp; Dahej SEZ</li>
              <li>Gandhidham, Kandla &amp; Mundra Port</li>
              <li>Vadodara, Anand, Rajkot &amp; Morbi</li>
            </ul>
          </div>

          {/* Headquarters Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-display text-sm font-semibold text-white tracking-tight">
              Headquarters &amp; Dispatch
            </h2>
            <div className="space-y-3 text-sm text-[#9FADD6]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#9FADD6] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{COMPANY_INFO.hqAddress}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#9FADD6] shrink-0" aria-hidden="true" />
                <a
                  href="tel:+919909969205"
                  className="text-white font-medium hover:underline tabular-nums"
                >
                  {COMPANY_INFO.primaryPhone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#9FADD6] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-white transition-colors duration-150"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Quiet Footer Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[#9FADD6]/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9FADD6]/90">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.brandFull}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="/seo-manager"
              onClick={(e) => go(e, '/seo-manager')}
              className="inline-flex items-center gap-1 hover:text-white transition-colors duration-150"
            >
              <span>Manage Page SEO</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href="/contact"
              onClick={(e) => go(e, '/contact')}
              className="hover:text-white transition-colors duration-150"
            >
              Book Dispatch
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
