import { useMemo, useState } from 'react';
import { Clock, MapPin, PhoneCall, Search } from 'lucide-react';
import { PageSeoEntry, RoutePath } from '../config/seoConfig';
import { BRANCHES } from '../data/transportData';

interface BranchesPageProps {
  seo: PageSeoEntry;
  onNavigate: (path: RoutePath) => void;
}

const REGION_TABS = [
  'All Regions',
  'Central Gujarat',
  'South Gujarat',
  'Saurashtra & Kutch',
  'North Gujarat',
] as const;

export function BranchesPage({ seo, onNavigate }: BranchesPageProps) {
  const [region, setRegion] = useState<(typeof REGION_TABS)[number]>('All Regions');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BRANCHES.filter((b) => {
      const matchesRegion = region === 'All Regions' || b.region === region;
      if (!matchesRegion) return false;
      if (!q) return true;
      return (
        b.city.toLowerCase().includes(q) ||
        b.code.toLowerCase().includes(q) ||
        b.address.toLowerCase().includes(q) ||
        b.dailyRoutes.some((r) => r.toLowerCase().includes(q))
      );
    });
  }, [region, query]);

  return (
    <div className="bg-[#F8F9FA]">
      <section className="bg-[#0F2D4A] text-white py-14 sm:py-18 border-b border-[#9FADD6]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="text-xs font-medium text-[#9FADD6]">
            Gujarat &amp; Port Logistics Network · Direct Daily Booking
          </p>
          <h1
            className="font-display font-extrabold tracking-tight text-white max-w-3xl leading-[1.1]"
            style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.25rem)', textWrap: 'balance' }}
          >
            {seo.h1}
          </h1>
          <p className="text-base sm:text-lg text-[#9FADD6] max-w-2xl leading-relaxed">
            Every hub below operates scheduled evening linehaul and morning parcel delivery. Search
            by city, hub code, or destination route to reach the nearest booking desk.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-8">
        {/* Search & Region Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter branches by Gujarat region"
            className="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-xl border border-[#0F2D4A]/12"
          >
            {REGION_TABS.map((tab) => {
              const active = region === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setRegion(tab)}
                  className={`min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#0F2D4A] text-white'
                      : 'text-[#0F2D4A]/75 hover:text-[#0F2D4A] hover:bg-[#F8F9FA]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <Search
              className="w-4 h-4 text-[#0F2D4A]/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search city, GIDC, or route..."
              aria-label="Search branch offices"
              className="w-full min-h-[44px] pl-10 pr-4 py-2 text-sm text-[#0F2D4A] bg-white border border-[#0F2D4A]/15 rounded-xl placeholder:text-[#0F2D4A]/45 focus:outline-none focus:ring-2 focus:ring-[#9FADD6] focus:border-[#0F2D4A]"
            />
          </div>
        </div>

        {/* Directory Grid */}
        {filtered.length === 0 ? (
          <div className="bg-white border border-[#0F2D4A]/12 rounded-2xl p-10 text-center space-y-3">
            <p className="font-display text-lg font-bold text-[#0F2D4A]">
              No matching branch found for “{query}”
            </p>
            <p className="text-sm text-[#0F2D4A]/70">
              Try searching another city or call our central Sarkhej NH-8C desk on +91 99099 69205.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setRegion('All Regions');
              }}
              className="min-h-[40px] px-4 py-2 text-sm font-semibold text-white bg-[#0F2D4A] rounded-lg"
            >
              Show All Branches
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((b) => (
              <article
                key={b.id}
                className="bg-white border border-[#0F2D4A]/12 rounded-xl p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono tabular-nums text-[#0F2D4A]/65">
                      {b.code} · {b.hubType}
                    </span>
                    <span className="text-xs text-[#0F2D4A]/65">{b.region}</span>
                  </div>

                  <h2 className="font-display text-lg font-bold text-[#0F2D4A]">{b.city}</h2>

                  <p className="text-sm text-[#0F2D4A]/75 leading-relaxed flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#0F2D4A]/55 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{b.address}</span>
                  </p>

                  <p className="text-xs text-[#0F2D4A]/70 flex items-center gap-2 font-mono tabular-nums">
                    <Clock className="w-3.5 h-3.5 text-[#0F2D4A]/55 shrink-0" aria-hidden="true" />
                    <span>{b.dispatchWindow}</span>
                  </p>

                  <p className="text-xs text-[#0F2D4A]/75 pt-1">
                    <strong className="font-semibold text-[#0F2D4A]">Daily Runs:</strong>{' '}
                    {b.dailyRoutes.join(' · ')}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#0F2D4A]/10 flex items-center justify-between gap-3">
                  <a
                    href={`tel:${b.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-1.5 text-sm font-mono tabular-nums font-bold text-[#0F2D4A] hover:underline"
                  >
                    <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{b.phone}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onNavigate('/contact')}
                    className="min-h-[38px] px-3.5 py-1.5 text-xs font-semibold text-[#0F2D4A] bg-[#9FADD6]/25 hover:bg-[#9FADD6]/40 rounded-lg transition-colors duration-150 whitespace-nowrap"
                  >
                    Book Pickup
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
