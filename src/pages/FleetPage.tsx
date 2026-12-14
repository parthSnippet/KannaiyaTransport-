import { useState } from 'react';
import { ArrowRight, Check, Shield } from 'lucide-react';
import { PageSeoEntry, RoutePath } from '../config/seoConfig';
import { FLEET_VEHICLES } from '../data/transportData';
import { SafeImage } from '../components/SafeImage';

interface FleetPageProps {
  seo: PageSeoEntry;
  onNavigate: (path: RoutePath, preselectService?: string) => void;
}

const FLEET_TABS = ['All Fleet', 'Heavy Highway', 'Medium Cargo', 'Last-Mile CNG'] as const;

export function FleetPage({ seo, onNavigate }: FleetPageProps) {
  const [category, setCategory] = useState<(typeof FLEET_TABS)[number]>('All Fleet');

  const vehicles =
    category === 'All Fleet'
      ? FLEET_VEHICLES
      : FLEET_VEHICLES.filter((v) => v.category === category);

  return (
    <div className="bg-[#F8F9FA]">
      <section className="bg-[#0F2D4A] text-white py-14 sm:py-18 border-b border-[#9FADD6]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="text-xs font-medium text-[#9FADD6]">
            Owned &amp; Dedicated Commercial Vehicles · Regularly Serviced
          </p>
          <h1
            className="font-display font-extrabold tracking-tight text-white max-w-3xl leading-[1.1]"
            style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.25rem)', textWrap: 'balance' }}
          >
            {seo.h1}
          </h1>
          <p className="text-base sm:text-lg text-[#9FADD6] max-w-2xl leading-relaxed">
            Match your cargo weight and lane width to the right vehicle—from agile Tata Ace Gold CNG
            city pickups to Eicher Pro high-side open trucks and Tata 1613 highway carriers.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter fleet by vehicle class"
            className="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-xl border border-[#0F2D4A]/12"
          >
            {FLEET_TABS.map((tab) => {
              const active = category === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(tab)}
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
            Tarpaulin-Sealed · Roadworthy Inspected
          </p>
        </div>

        <div className="space-y-8">
          {vehicles.map((veh, index) => {
            const isDarkStage = veh.id === 'tata-ace-cng';
            return (
              <article
                key={veh.id}
                className="bg-white border border-[#0F2D4A]/12 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                <div
                  className={`lg:col-span-5 p-6 sm:p-8 flex items-center justify-center ${
                    isDarkStage
                      ? 'bg-gradient-to-br from-[#0F2D4A] to-[#173E66]'
                      : veh.id === 'tata-1613'
                      ? 'p-0 sm:p-0 bg-[#0F2D4A]'
                      : 'bg-[#9FADD6]/18'
                  }`}
                >
                  <SafeImage
                    src={veh.image}
                    alt={veh.imageAlt}
                    className={
                      veh.id === 'tata-1613'
                        ? 'w-full h-full min-h-[260px] object-cover'
                        : 'max-h-64 w-auto object-contain'
                    }
                  />
                </div>

                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-mono tabular-nums text-[#0F2D4A]/65">
                        0{index + 1}. {veh.category}
                      </span>
                      <span className="text-xs font-mono tabular-nums font-semibold text-[#0F2D4A]">
                        Payload: {veh.payload} · Deck: {veh.deckSize}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl font-bold text-[#0F2D4A] tracking-tight">
                      {veh.name}
                    </h2>
                    <p className="text-sm sm:text-base text-[#0F2D4A]/75 leading-relaxed">
                      <strong className="font-semibold text-[#0F2D4A]">Ideal Cargo:</strong>{' '}
                      {veh.bestFor}
                    </p>

                    <ul className="space-y-2 pt-1">
                      {veh.highlights.map((hl) => (
                        <li key={hl} className="flex items-start gap-2.5 text-sm text-[#0F2D4A]/85">
                          <Check className="w-4 h-4 text-[#0F2D4A] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#0F2D4A]/10 flex flex-wrap items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 text-xs font-medium text-[#0F2D4A]/70">
                      <Shield className="w-4 h-4 text-[#0F2D4A]" aria-hidden="true" />
                      <span>Verified Driver &amp; Official LR Included</span>
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate(
                          '/contact',
                          veh.id === 'tata-ace-cng'
                            ? 'ace-cng'
                            : veh.id === 'eicher-pro'
                            ? 'eicher-pro'
                            : 'tata-1613'
                        )
                      }
                      className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F2D4A] hover:bg-[#173E66] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                    >
                      <span>Book This Vehicle</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
