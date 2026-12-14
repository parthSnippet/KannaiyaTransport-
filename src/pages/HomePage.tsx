import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ChevronDown,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { PageSeoEntry, RoutePath } from '../config/seoConfig';
import {
  BRANCHES,
  COMPANY_INFO,
  FAQS,
  HERO_METRICS,
  SERVICES,
  TESTIMONIALS,
} from '../data/transportData';
import { SafeImage } from '../components/SafeImage';
import { QuoteEstimator } from '../components/QuoteEstimator';

interface HomePageProps {
  seo: PageSeoEntry;
  onNavigate: (path: RoutePath) => void;
}

const REGIONS = ['All Regions', 'Central Gujarat', 'South Gujarat', 'Saurashtra & Kutch'] as const;

export function HomePage({ seo, onNavigate }: HomePageProps) {
  const [activeRegion, setActiveRegion] = useState<(typeof REGIONS)[number]>('All Regions');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const visibleBranches =
    activeRegion === 'All Regions'
      ? BRANCHES.slice(0, 6)
      : BRANCHES.filter((b) => b.region === activeRegion).slice(0, 6);

  const scrollToQuote = () => {
    const el = document.getElementById('quote-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      onNavigate('/contact');
    }
  };

  return (
    <div>
      {/* 1. Immersive Hero Section */}
      <section className="relative bg-[#0F2D4A] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Proposition Column */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col justify-between space-y-8"
            >
              <div className="space-y-6">
                <div className="inline-flex items-center gap-4 bg-white rounded-xl p-2.5 pr-4 border border-[#9FADD6]/40">
                  <SafeImage
                    src="/assets/aistudio/logo_256d6a20.webp"
                    alt="Shree Kanaiya Transport Service – Since 2001"
                    className="h-11 w-auto object-contain"
                    priority
                  />
                  <span className="text-xs font-semibold text-[#0F2D4A] border-l border-[#0F2D4A]/15 pl-3">
                    Since 2001 · Gujarat &amp; Pan-India
                  </span>
                </div>

                <h1
                  className="font-display font-extrabold tracking-tight text-white leading-[1.08]"
                  style={{ fontSize: 'clamp(2.25rem, 4vw, 3.65rem)', textWrap: 'balance' }}
                >
                  {seo.h1}
                </h1>

                <p className="text-base sm:text-lg text-[#9FADD6] leading-relaxed max-w-xl">
                  Daily Full Truck Load (FTL), part-load parcel express, and certified chemical cargo
                  dispatch across 23+ Gujarat hubs—backed by disciplined transit schedules and
                  direct Sarkhej NH-8C operations.
                </p>
              </div>

              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={scrollToQuote}
                    className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-semibold text-[#0F2D4A] bg-white hover:bg-[#9FADD6] active:scale-[0.98] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>Get Instant Freight Quote</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <a
                    href="/branches"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/branches');
                    }}
                    className="min-h-[48px] inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-white/90 hover:text-white underline decoration-[#9FADD6]/60 underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <span>View 23+ Gujarat Branches</span>
                  </a>
                </div>

                <p className="text-xs sm:text-sm text-[#9FADD6]/90 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span>Direct Dispatch Desk:</span>
                  <a
                    href="tel:+919909969205"
                    className="font-mono tabular-nums font-semibold text-white hover:underline"
                  >
                    {COMPANY_INFO.primaryPhone}
                  </a>
                  <span aria-hidden="true">·</span>
                  <span>Sarkhej NH-8C &amp; Sarangpur, Ahmedabad</span>
                </p>
              </div>
            </motion.div>

            {/* Right Dominant Hero Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-[#9FADD6]/25 min-h-[290px] sm:min-h-[380px] lg:min-h-[460px]"
            >
              <SafeImage
                src="/assets/aistudio/hero_Imagae_7c34f226.webp"
                alt="Shree Kanaiya Transport Service heavy Tata 1613 freight truck on highway route"
                className="w-full h-full object-cover object-center lg:h-full"
                containerClassName="w-full h-full"
                priority
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0F2D4A]/85 via-[#0F2D4A]/20 to-transparent"
              />
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2 text-white">
                <div>
                  <p className="text-xs font-medium text-[#9FADD6]">
                    Highway Fleet · Tata 1613 &amp; Eicher Pro Series
                  </p>
                  <p className="font-display text-base sm:text-lg font-bold tracking-tight mt-0.5">
                    Protected Tarpaulin Linehaul Across West India
                  </p>
                </div>
                <span className="font-mono text-xs tabular-nums text-white/90">
                  EST. 2001 · GUJARAT
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Full-Width 4-Column Proof Strip */}
      <section aria-label="Operational Track Record" className="bg-white border-b border-[#0F2D4A]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {HERO_METRICS.map((item) => (
              <div
                key={item.id}
                className="space-y-1.5 pb-4 sm:pb-0 border-b sm:border-b-0 sm:border-r last:border-0 border-[#0F2D4A]/10 sm:pr-6"
              >
                <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F2D4A] tabular-nums tracking-tight">
                  {item.metric}
                </p>
                <p className="text-sm font-semibold text-[#0F2D4A]">{item.label}</p>
                <p className="text-xs text-[#0F2D4A]/70 leading-relaxed">{item.context}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Asymmetric Core Capabilities & Fleet Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold text-[#0F2D4A]/65 tracking-wide">
              Freight &amp; Logistics Capabilities
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0F2D4A] tracking-tight">
              Built for Industrial Bulk, Daily Parcels &amp; Sensitive Cargo
            </h2>
          </div>
          <a
            href="/services"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/services');
            }}
            className="min-h-[42px] inline-flex items-center gap-2 text-sm font-semibold text-[#0F2D4A] hover:text-[#173E66] underline decoration-[#9FADD6] underline-offset-4 whitespace-nowrap shrink-0"
          >
            <span>Explore All 6 Services</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Marquee Bento Pair featuring Attached Service Truck Assets */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Card 01: Eicher Pro FTL on crisp white studio surface */}
          <motion.article
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 bg-white border border-[#0F2D4A]/12 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="space-y-3">
              <p className="text-xs font-mono tabular-nums text-[#0F2D4A]/60">
                01 · Dedicated Full Truck Load
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0F2D4A] tracking-tight">
                {SERVICES[0].title}
              </h3>
              <p className="text-sm sm:text-base text-[#0F2D4A]/75 leading-relaxed">
                {SERVICES[0].summary}
              </p>
              <p className="text-xs text-[#0F2D4A]/65 pt-1">
                {SERVICES[0].specs.join(' · ')}
              </p>
            </div>

            <div className="bg-[#9FADD6]/18 rounded-xl p-5 flex items-center justify-center min-h-[210px] border border-[#9FADD6]/30">
              <SafeImage
                src="/assets/aistudio/Service_image_2_c4b8e496.webp"
                alt={SERVICES[0].imageAlt || 'Eicher Pro FTL commercial truck'}
                className="w-full max-h-48 object-contain"
              />
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-[#0F2D4A]/10">
              <span className="text-xs font-medium text-[#0F2D4A]/75">
                {SERVICES[0].outcome}
              </span>
              <button
                type="button"
                onClick={() => onNavigate('/fleet')}
                className="text-sm font-semibold text-[#0F2D4A] hover:underline whitespace-nowrap shrink-0 ml-4"
              >
                View Specs
              </button>
            </div>
          </motion.article>

          {/* Card 02: Tata Ace Gold CNG on deep navy surface */}
          <motion.article
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.3, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 bg-[#0F2D4A] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="space-y-3">
              <p className="text-xs font-mono tabular-nums text-[#9FADD6]">
                02 · Last-Mile &amp; Daily Part-Load
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                {SERVICES[1].title}
              </h3>
              <p className="text-sm sm:text-base text-[#9FADD6] leading-relaxed">
                {SERVICES[1].summary}
              </p>
              <p className="text-xs text-white/75 pt-1">
                {SERVICES[1].specs.join(' · ')}
              </p>
            </div>

            <div className="bg-gradient-to-b from-[#173E66] to-[#0B2239] rounded-xl p-5 flex items-center justify-center min-h-[210px] border border-[#9FADD6]/25">
              <SafeImage
                src="/assets/aistudio/Service_image_1_4f3f4632.webp"
                alt={SERVICES[1].imageAlt || 'Tata Ace Gold CNG mini truck'}
                className="w-full max-h-48 object-contain"
              />
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-[#9FADD6]/20">
              <span className="text-xs font-medium text-[#9FADD6]">
                {SERVICES[1].outcome}
              </span>
              <button
                type="button"
                onClick={scrollToQuote}
                className="text-sm font-semibold text-white hover:text-[#9FADD6] whitespace-nowrap shrink-0 ml-4"
              >
                Book Pickup
              </button>
            </div>
          </motion.article>
        </div>

        {/* Remaining 4 Numbered Capability Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.slice(2).map((svc) => (
            <article
              key={svc.id}
              className="bg-white border border-[#0F2D4A]/10 rounded-xl p-6 flex flex-col justify-between gap-5 hover:border-[#0F2D4A]/30 transition-colors duration-150"
            >
              <div className="space-y-2.5">
                <p className="text-xs font-mono tabular-nums text-[#0F2D4A]/60">
                  {svc.number}. {svc.shortLabel}
                </p>
                <h3 className="font-display text-lg font-bold text-[#0F2D4A] leading-snug">
                  {svc.title}
                </h3>
                <p className="text-sm text-[#0F2D4A]/75 leading-relaxed">{svc.summary}</p>
              </div>
              <p className="text-xs font-medium text-[#0F2D4A]/65 pt-3 border-t border-[#0F2D4A]/10">
                {svc.specs[0]} · {svc.specs[1]}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Interactive Regional Branch Hub Preview */}
      <section className="bg-[#9FADD6]/18 border-y border-[#0F2D4A]/10 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold text-[#0F2D4A]/65">
                23+ Gujarat &amp; Port Booking Offices
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0F2D4A] tracking-tight">
                Connected Daily Hubs Across Gujarat’s Industrial Belt
              </h2>
            </div>

            {/* Interactive Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter Gujarat hubs by region"
              className="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-xl border border-[#0F2D4A]/12"
            >
              {REGIONS.map((region) => {
                const active = activeRegion === region;
                return (
                  <button
                    key={region}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveRegion(region)}
                    className={`min-h-[38px] px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#0F2D4A] text-white'
                        : 'text-[#0F2D4A]/75 hover:text-[#0F2D4A] hover:bg-[#F8F9FA]'
                    }`}
                  >
                    {region}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleBranches.map((branch) => (
              <div
                key={branch.id}
                className="bg-white border border-[#0F2D4A]/10 rounded-xl p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-mono tabular-nums text-[#0F2D4A]/65">
                      {branch.code} · {branch.hubType}
                    </span>
                    <span className="text-xs text-[#0F2D4A]/65">{branch.region}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0F2D4A]">{branch.city}</h3>
                  <p className="text-sm text-[#0F2D4A]/75 leading-relaxed flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#0F2D4A]/55 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{branch.address}</span>
                  </p>
                </div>

                <div className="pt-3 border-t border-[#0F2D4A]/10 flex items-center justify-between gap-3 text-xs">
                  <span className="text-[#0F2D4A]/70 truncate">
                    Routes: {branch.dailyRoutes.slice(0, 3).join(', ')}
                  </span>
                  <a
                    href={`tel:${branch.phone.replace(/\s+/g, '')}`}
                    className="font-mono tabular-nums font-semibold text-[#0F2D4A] hover:underline whitespace-nowrap shrink-0"
                  >
                    {branch.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center pt-2">
            <a
              href="/branches"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/branches');
              }}
              className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-[#0F2D4A] bg-white border border-[#0F2D4A]/20 hover:border-[#0F2D4A] rounded-lg transition-colors duration-150 whitespace-nowrap"
            >
              <span>Search All Branch Offices &amp; Schedules</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 5. Claim-to-Proof Adjacency: Client Outcomes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-10">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold text-[#0F2D4A]/65">Verified Client Outcomes</p>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0F2D4A] tracking-tight">
            Trusted by Manufacturers &amp; Traders Across Gujarat
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <blockquote
              key={t.id}
              className="bg-white border border-[#0F2D4A]/10 rounded-xl p-6 sm:p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <p className="text-xs font-medium text-[#0F2D4A]/65 font-mono tabular-nums">
                  {t.routeMetric}
                </p>
                <p className="text-sm sm:text-base text-[#0F2D4A]/85 leading-relaxed">
                  “{t.quote}”
                </p>
              </div>
              <footer className="pt-4 border-t border-[#0F2D4A]/10">
                <p className="font-display text-sm font-bold text-[#0F2D4A]">{t.author}</p>
                <p className="text-xs text-[#0F2D4A]/70 mt-0.5">
                  {t.role} · {t.company}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* 6. High-Converting Quote Estimator & FAQ Section */}
      <section id="quote-section" className="bg-white border-t border-[#0F2D4A]/10 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-4 space-y-5">
              <p className="text-xs font-semibold text-[#0F2D4A]/65">
                Direct Dispatch Booking
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2D4A] tracking-tight">
                Lock Your Vehicle &amp; Rate in Minutes
              </h2>
              <p className="text-sm sm:text-base text-[#0F2D4A]/75 leading-relaxed">
                Calculate an indicative corridor tariff right now and send your pickup slot
                directly to our Sarkhej NH-8C booking desk.
              </p>

              <div className="bg-[#F8F9FA] border border-[#0F2D4A]/10 rounded-xl p-5 space-y-3">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#0F2D4A]">
                  <ShieldCheck className="w-5 h-5 text-[#0F2D4A]" aria-hidden="true" />
                  <span>Verified Carrier Assurance</span>
                </div>
                <p className="text-xs text-[#0F2D4A]/75 leading-relaxed">
                  Every booking includes official Lorry Receipt (LR) documentation, tarpaulin
                  weatherproofing, and direct driver contact upon dispatch.
                </p>
                <a
                  href="tel:+919909969205"
                  className="inline-flex items-center gap-2 text-sm font-mono tabular-nums font-bold text-[#0F2D4A] hover:underline pt-1"
                >
                  <PhoneCall className="w-4 h-4" aria-hidden="true" />
                  <span>{COMPANY_INFO.primaryPhone}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-8">
              <QuoteEstimator />
            </div>
          </div>

          {/* Concise FAQ Accordion */}
          <div className="pt-10 border-t border-[#0F2D4A]/10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0F2D4A]/65">
                <Truck className="w-4 h-4" aria-hidden="true" />
                <span>Shipping Questions</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-[#0F2D4A] tracking-tight">
                Frequently Asked Freight Questions
              </h2>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#0F2D4A]/10 border-y border-[#0F2D4A]/10">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question} className="py-4">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full min-h-[44px] flex items-center justify-between gap-4 text-left font-display text-base font-semibold text-[#0F2D4A] hover:text-[#173E66]"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2.5 text-sm text-[#0F2D4A]/75 leading-relaxed pr-6">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
