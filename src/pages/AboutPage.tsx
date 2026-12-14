import { ArrowRight, ShieldCheck, Truck, Users } from 'lucide-react';
import { PageSeoEntry, RoutePath } from '../config/seoConfig';
import { COMPANY_INFO, HERO_METRICS } from '../data/transportData';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  seo: PageSeoEntry;
  onNavigate: (path: RoutePath) => void;
}

const MILESTONES = [
  {
    year: '2001',
    title: 'Founded in Ahmedabad',
    detail:
      'Started operations with dedicated commercial trucks serving textile, machinery, and wholesale markets around Sarangpur and Sarkhej.',
  },
  {
    year: '2009',
    title: 'South Gujarat & GIDC Expansion',
    detail:
      'Opened direct booking hubs in Surat, Bharuch, and Ankleshwar to support industrial chemical and manufacturing supply chains.',
  },
  {
    year: '2017',
    title: 'Saurashtra, Kutch & Port Corridors',
    detail:
      'Scaled daily scheduled runs into Rajkot, Morbi, Jamnagar, Gandhidham, and Mundra Port with tarpaulin-sealed FTL and parcel tracking.',
  },
  {
    year: '2026',
    title: '23+ Hubs & Modernized CNG + FTL Fleet',
    detail:
      'Operating Tata 1613 highway carriers, Eicher Pro cargo fleets, and zero-delay Tata Ace Gold CNG city pickups with 98.4% on-time delivery.',
  },
];

export function AboutPage({ seo, onNavigate }: AboutPageProps) {
  return (
    <div className="bg-[#F8F9FA]">
      <section className="bg-[#0F2D4A] text-white py-14 sm:py-18 border-b border-[#9FADD6]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-5">
            <p className="text-xs font-medium text-[#9FADD6]">
              Since 2001 · {COMPANY_INFO.brandFull}
            </p>
            <h1
              className="font-display font-extrabold tracking-tight text-white leading-[1.1]"
              style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.25rem)', textWrap: 'balance' }}
            >
              {seo.h1}
            </h1>
            <p className="text-base sm:text-lg text-[#9FADD6] max-w-2xl leading-relaxed">
              For over 25 years, manufacturers, wholesalers, and industrial shippers across Gujarat
              have relied on Shree Kanaiya Transport Service for punctual dispatch, transparent
              tariffs, and zero-excuse cargo safety.
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="bg-white rounded-2xl p-6 border border-[#9FADD6]/40 max-w-xs w-full text-center space-y-3">
              <SafeImage
                src="/assets/aistudio/logo_256d6a20.webp"
                alt="Shree Kanaiya Transport Service Official Emblem – Since 2001"
                className="h-24 w-auto mx-auto object-contain"
              />
              <p className="text-xs font-semibold text-[#0F2D4A]">
                Established 2001 · Ahmedabad Headquarters
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Operational Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-[#0F2D4A]/12 rounded-xl p-6 sm:p-7 space-y-3">
            <ShieldCheck className="w-6 h-6 text-[#0F2D4A]" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-[#0F2D4A]">
              Disciplined Cargo Safety
            </h2>
            <p className="text-sm text-[#0F2D4A]/75 leading-relaxed">
              Every open-body shipment is double-lashed with weather-grade tarpaulin, while hazmat
              dispatches strictly follow Tremcard and MSDS protocols.
            </p>
          </div>

          <div className="bg-white border border-[#0F2D4A]/12 rounded-xl p-6 sm:p-7 space-y-3">
            <Truck className="w-6 h-6 text-[#0F2D4A]" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-[#0F2D4A]">
              23+ Connected Booking Hubs
            </h2>
            <p className="text-sm text-[#0F2D4A]/75 leading-relaxed">
              Physical godowns and booking desks across Ahmedabad, Surat, Bharuch, Vadodara,
              Rajkot, Morbi, and Gandhidham keep freight moving without middlemen.
            </p>
          </div>

          <div className="bg-white border border-[#0F2D4A]/12 rounded-xl p-6 sm:p-7 space-y-3">
            <Users className="w-6 h-6 text-[#0F2D4A]" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-[#0F2D4A]">
              Accountable Dispatch Teams
            </h2>
            <p className="text-sm text-[#0F2D4A]/75 leading-relaxed">
              Speak directly with branch supervisors at Sarkhej NH-8C or Sarangpur for real-time
              truck placement updates and transparent billing.
            </p>
          </div>
        </div>

        {/* Heritage Timeline */}
        <div className="bg-white border border-[#0F2D4A]/12 rounded-2xl p-6 sm:p-10 space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#0F2D4A]/65">25+ Years in Motion</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2D4A] tracking-tight">
              Growth Milestones Since 2001
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {MILESTONES.map((m) => (
              <div
                key={m.year}
                className="pt-4 border-t border-[#0F2D4A]/15 space-y-2"
              >
                <p className="font-mono text-2xl font-bold text-[#0F2D4A] tabular-nums">
                  {m.year}
                </p>
                <h3 className="font-display text-base font-bold text-[#0F2D4A]">{m.title}</h3>
                <p className="text-sm text-[#0F2D4A]/75 leading-relaxed">{m.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Metrics Summary & CTA */}
        <div className="bg-[#9FADD6]/20 border border-[#0F2D4A]/12 rounded-2xl p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 flex-1">
            {HERO_METRICS.map((m) => (
              <div key={m.id}>
                <p className="font-display text-2xl font-extrabold text-[#0F2D4A] tabular-nums">
                  {m.metric}
                </p>
                <p className="text-xs font-medium text-[#0F2D4A]/75 mt-1">{m.label}</p>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0F2D4A] hover:bg-[#173E66] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span>Request a Freight Quote</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
