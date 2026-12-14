import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { PageSeoEntry, RoutePath } from '../config/seoConfig';
import { SERVICES } from '../data/transportData';
import { SafeImage } from '../components/SafeImage';

interface ServicesPageProps {
  seo: PageSeoEntry;
  onNavigate: (path: RoutePath, preselectService?: string) => void;
}

const SERVICE_FILTERS = ['All Services', 'Bulk & FTL', 'Parcels & Urban', 'Hazmat & Storage'] as const;

export function ServicesPage({ seo, onNavigate }: ServicesPageProps) {
  const [filter, setFilter] = useState<(typeof SERVICE_FILTERS)[number]>('All Services');

  const filtered = SERVICES.filter((svc) => {
    if (filter === 'All Services') return true;
    if (filter === 'Bulk & FTL') return svc.id === 'ftl' || svc.id === 'port-drayage';
    if (filter === 'Parcels & Urban') return svc.id === 'small-goods' || svc.id === 'packers-movers';
    return svc.id === 'hazardous' || svc.id === 'warehousing';
  });

  return (
    <div className="bg-[#F8F9FA]">
      {/* Page Header Band */}
      <section className="bg-[#0F2D4A] text-white py-14 sm:py-18 border-b border-[#9FADD6]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="text-xs font-medium text-[#9FADD6]">
            Shree Kanaiya Transport Service · Commercial Capabilities
          </p>
          <h1
            className="font-display font-extrabold tracking-tight text-white max-w-3xl leading-[1.1]"
            style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.25rem)', textWrap: 'balance' }}
          >
            {seo.h1}
          </h1>
          <p className="text-base sm:text-lg text-[#9FADD6] max-w-2xl leading-relaxed">
            From single-carton evening parcels to 16-ton industrial Full Truck Loads and MSDS-compliant
            chemical freight across 23+ Gujarat hubs.
          </p>
        </div>
      </section>

      {/* Filter & Service Catalog */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter freight services"
            className="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-xl border border-[#0F2D4A]/12"
          >
            {SERVICE_FILTERS.map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab)}
                  className={`min-h-[40px] px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 ${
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

          <p className="text-xs font-mono tabular-nums text-[#0F2D4A]/65">
            Showing {filtered.length} of {SERVICES.length} freight divisions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((svc) => (
            <article
              key={svc.id}
              className="bg-white border border-[#0F2D4A]/12 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-mono tabular-nums text-[#0F2D4A]/65">
                    {svc.number}. {svc.shortLabel}
                  </span>
                  <span className="text-xs font-medium text-[#0F2D4A]/70">
                    Gujarat &amp; Pan-India
                  </span>
                </div>

                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F2D4A] tracking-tight">
                  {svc.title}
                </h2>
                <p className="text-sm sm:text-base text-[#0F2D4A]/75 leading-relaxed">
                  {svc.summary}
                </p>

                {svc.image && (
                  <div className="bg-[#9FADD6]/18 rounded-xl p-4 flex items-center justify-center min-h-[180px] border border-[#9FADD6]/30">
                    <SafeImage
                      src={svc.image}
                      alt={svc.imageAlt || svc.title}
                      className="max-h-40 w-auto object-contain"
                    />
                  </div>
                )}

                <ul className="space-y-2 pt-1">
                  {svc.specs.map((spec) => (
                    <li key={spec} className="flex items-center gap-2.5 text-sm text-[#0F2D4A]/85">
                      <Check className="w-4 h-4 text-[#0F2D4A] shrink-0" aria-hidden="true" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#0F2D4A]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs font-medium text-[#0F2D4A]/70">{svc.outcome}</p>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate(
                      '/contact',
                      svc.id === 'ftl'
                        ? 'eicher-pro'
                        : svc.id === 'small-goods'
                        ? 'parcel'
                        : svc.id === 'hazardous'
                        ? 'hazmat'
                        : 'tata-1613'
                    )
                  }
                  className="min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#0F2D4A] hover:bg-[#173E66] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>Quote This Service</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
