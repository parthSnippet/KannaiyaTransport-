import { motion } from 'motion/react';
import { ArrowRight, PhoneCall } from 'lucide-react';
import { PageSeoEntry, RoutePath } from '../config/seoConfig';
import { BRANCHES, COMPANY_INFO, HERO_METRICS, SERVICES } from '../data/transportData';
import { SafeImage } from '../components/SafeImage';
import { QuoteEstimator } from '../components/QuoteEstimator';

interface HomePageProps {
  seo: PageSeoEntry;
  onNavigate: (path: RoutePath, preselectService?: string) => void;
}

const SIMPLE_STEPS = [
  {
    step: '01',
    title: 'Share Your Route',
    detail: 'Choose pickup city, drop city, and parcel or truck size.',
  },
  {
    step: '02',
    title: 'Get a Clear Price',
    detail: 'See your instant rate estimate with zero hidden charges.',
  },
  {
    step: '03',
    title: 'Safe Door Delivery',
    detail: 'We pick up your goods and deliver safely on time.',
  },
];

export function HomePage({ seo, onNavigate }: HomePageProps) {
  const scrollToQuote = () => {
    const el = document.getElementById('quote-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      onNavigate('/contact');
    }
  };

  const featuredCities = BRANCHES.slice(0, 8);

  return (
    <div className="bg-[#F8F9FA]">
      {/* 1. Clean, Spacious, High-Readability Hero */}
      <section className="relative bg-[#F8F9FA] border-b border-[#0F2D4A]/10 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-full bg-[radial-gradient(circle_at_top_right,rgba(159,173,214,0.22),transparent_55%)] pointer-events-none"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-10 sm:pb-14 lg:pt-12 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Focal Column */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 flex flex-col justify-center space-y-6"
            >
              <p className="text-sm sm:text-base font-semibold text-[#0F2D4A]/75">
                Since 2001 · Gujarat &amp; Pan-India Goods Transport
              </p>

              <h1
                className="font-display font-extrabold tracking-tight text-[#0F2D4A] leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)', textWrap: 'balance' }}
              >
                {seo.h1}
              </h1>

              <p className="text-lg sm:text-xl text-[#0F2D4A]/80 leading-relaxed max-w-xl">
                Send a small box or book a full truck anywhere in Gujarat—simple booking, fair
                pricing, and safe delivery.
              </p>

              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-4 pt-2">
                <button
                  type="button"
                  onClick={scrollToQuote}
                  className="min-h-[48px] sm:min-h-[52px] inline-flex items-center justify-center gap-1.5 sm:gap-2.5 px-3 sm:px-7 py-3 sm:py-3.5 text-[13px] sm:text-base font-semibold text-white bg-[#0F2D4A] hover:bg-[#173E66] active:scale-[0.98] rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2D4A]"
                >
                  <span>Get a Free Quote</span>
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true" />
                </button>

                <a
                  href="tel:+919909969205"
                  className="min-h-[48px] sm:min-h-[52px] inline-flex items-center justify-center gap-1.5 sm:gap-2.5 px-2.5 sm:px-6 py-3 sm:py-3.5 text-[13px] sm:text-base font-semibold text-[#0F2D4A] bg-white border border-[#0F2D4A]/20 hover:border-[#0F2D4A] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2D4A]"
                >
                  <PhoneCall className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0F2D4A] shrink-0" aria-hidden="true" />
                  <span className="font-mono tabular-nums tracking-tight sm:tracking-normal">
                    {COMPANY_INFO.primaryPhone}
                  </span>
                </a>
              </div>
            </motion.div>

            {/* Right Clean 3-Step Card */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 bg-[#0F2D4A] text-white rounded-2xl p-7 sm:p-9 flex flex-col justify-between gap-7"
            >
              <div className="space-y-6">
                <div className="space-y-1 border-b border-[#9FADD6]/25 pb-4">
                  <p className="text-sm font-medium text-[#9FADD6]">How It Works</p>
                  <h2 className="font-display text-2xl font-bold text-white tracking-tight">
                    Book in 3 Simple Steps
                  </h2>
                </div>

                <ol className="space-y-5">
                  {SIMPLE_STEPS.map((item) => (
                    <li key={item.step} className="flex items-start gap-4">
                      <span className="w-9 h-9 rounded-lg bg-[#9FADD6]/20 border border-[#9FADD6]/35 flex items-center justify-center font-mono text-sm font-bold text-[#9FADD6] tabular-nums shrink-0 mt-0.5">
                        {item.step}
                      </span>
                      <div className="space-y-0.5">
                        <h3 className="font-display text-base sm:text-lg font-bold text-white">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#9FADD6] leading-relaxed">{item.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="pt-4 border-t border-[#9FADD6]/25 flex items-center justify-between gap-3">
                <span className="text-sm text-[#9FADD6]">23+ Cities Daily</span>
                <a
                  href="/branches"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/branches');
                  }}
                  className="text-sm font-semibold text-white hover:text-[#9FADD6] underline underline-offset-4 whitespace-nowrap"
                >
                  Find Your Branch
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Simple 4-Number Trust Strip */}
      <section aria-label="Company Highlights" className="bg-white border-b border-[#0F2D4A]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {HERO_METRICS.map((item) => (
              <div key={item.id} className="space-y-1">
                <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F2D4A] tabular-nums tracking-tight">
                  {item.metric}
                </p>
                <p className="text-sm sm:text-base font-medium text-[#0F2D4A]/75">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Two Clear Transport Options */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-sm font-semibold text-[#0F2D4A]/65">Our Main Services</p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0F2D4A] tracking-tight">
              Full Trucks or Small Parcels
            </h2>
          </div>
          <a
            href="/services"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/services');
            }}
            className="min-h-[40px] inline-flex items-center gap-2 text-base font-semibold text-[#0F2D4A] hover:text-[#173E66] underline decoration-[#9FADD6] underline-offset-4 whitespace-nowrap shrink-0"
          >
            <span>All Services</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Option 1: Full Truck */}
          <article className="bg-white border border-[#0F2D4A]/12 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-2.5">
              <p className="text-sm font-mono tabular-nums text-[#0F2D4A]/65">
                01 · 5 to 16 Tons
              </p>
              <h3 className="font-display text-2xl font-bold text-[#0F2D4A]">
                Full Truck Load (FTL)
              </h3>
              <p className="text-base text-[#0F2D4A]/80 leading-relaxed">
                Dedicated trucks picked up at your factory or godown and delivered directly to your
                buyer.
              </p>
            </div>

            <div className="bg-[#9FADD6]/18 rounded-xl p-5 flex items-center justify-center min-h-[190px] border border-[#9FADD6]/30">
              <SafeImage
                src="/assets/aistudio/Service_image_2_c4b8e496.webp"
                alt={SERVICES[0].imageAlt || 'Eicher Pro Full Truck Load carrier'}
                className="w-full max-h-44 object-contain"
              />
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/contact', 'eicher-pro')}
              className="w-full sm:w-auto min-h-[46px] px-6 py-2.5 text-base font-semibold text-white bg-[#0F2D4A] hover:bg-[#173E66] rounded-xl transition-colors duration-150 self-start"
            >
              Book a Full Truck
            </button>
          </article>

          {/* Option 2: Small Parcels */}
          <article className="bg-[#0F2D4A] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-2.5">
              <p className="text-sm font-mono tabular-nums text-[#9FADD6]">02 · 10 kg Onwards</p>
              <h3 className="font-display text-2xl font-bold text-white">
                Small Goods &amp; Daily Parcels
              </h3>
              <p className="text-base text-[#9FADD6] leading-relaxed">
                Send single boxes or cartons at low per-box rates with daily next-day delivery
                across Gujarat.
              </p>
            </div>

            <div className="bg-gradient-to-b from-[#173E66] to-[#0B2239] rounded-xl p-5 flex items-center justify-center min-h-[190px] border border-[#9FADD6]/25">
              <SafeImage
                src="/assets/aistudio/Service_image_1_4f3f4632.webp"
                alt={SERVICES[1].imageAlt || 'Tata Ace Gold CNG small goods vehicle'}
                className="w-full max-h-44 object-contain"
              />
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/contact', 'parcel')}
              className="w-full sm:w-auto min-h-[46px] px-6 py-2.5 text-base font-semibold text-[#0F2D4A] bg-white hover:bg-[#9FADD6] rounded-xl transition-colors duration-150 self-start"
            >
              Send a Parcel
            </button>
          </article>
        </div>
      </section>

      {/* 4. Clean City Coverage Strip */}
      <section className="bg-[#9FADD6]/18 border-y border-[#0F2D4A]/10 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-sm font-semibold text-[#0F2D4A]/65">23+ Gujarat Hubs</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2D4A] tracking-tight">
                Cities We Connect Every Day
              </h2>
            </div>
            <a
              href="/branches"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/branches');
              }}
              className="min-h-[42px] inline-flex items-center gap-2 text-base font-semibold text-[#0F2D4A] hover:underline whitespace-nowrap shrink-0"
            >
              <span>All Branch Addresses</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredCities.map((branch) => (
              <div
                key={branch.id}
                className="bg-white border border-[#0F2D4A]/10 rounded-xl p-5 flex flex-col justify-between gap-2"
              >
                <h3 className="font-display text-lg font-bold text-[#0F2D4A]">{branch.city}</h3>
                <a
                  href={`tel:${branch.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 text-sm font-mono tabular-nums font-semibold text-[#0F2D4A]/80 hover:text-[#0F2D4A] hover:underline"
                >
                  <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{branch.phone}</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Centered, Clean Rate Check & Call Back */}
      <section id="quote-section" className="bg-white py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <p className="text-sm font-semibold text-[#0F2D4A]/65">Quick Booking</p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0F2D4A] tracking-tight">
              Check Your Rate or Request a Call
            </h2>
            <p className="text-base text-[#0F2D4A]/75">
              Or call us anytime during business hours at{' '}
              <a
                href="tel:+919909969205"
                className="font-mono tabular-nums font-bold text-[#0F2D4A] underline underline-offset-4"
              >
                {COMPANY_INFO.primaryPhone}
              </a>
            </p>
          </div>

          <QuoteEstimator compact />
        </div>
      </section>
    </div>
  );
}
