import { Clock, Mail, MapPin, PhoneCall } from 'lucide-react';
import { PageSeoEntry } from '../config/seoConfig';
import { COMPANY_INFO } from '../data/transportData';
import { QuoteEstimator } from '../components/QuoteEstimator';

interface ContactPageProps {
  seo: PageSeoEntry;
  preselectedService?: string;
}

export function ContactPage({ seo, preselectedService }: ContactPageProps) {
  return (
    <div className="bg-[#F8F9FA]">
      <section className="bg-[#0F2D4A] text-white py-14 sm:py-18 border-b border-[#9FADD6]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="text-xs font-medium text-[#9FADD6]">
            Direct Booking Desk · Sarkhej NH-8C &amp; Sarangpur
          </p>
          <h1
            className="font-display font-extrabold tracking-tight text-white max-w-3xl leading-[1.1]"
            style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.25rem)', textWrap: 'balance' }}
          >
            {seo.h1}
          </h1>
          <p className="text-base sm:text-lg text-[#9FADD6] max-w-2xl leading-relaxed">
            Use the freight calculator below to estimate your lane cost and dispatch a vehicle, or
            call our central booking hotline directly.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left HQ Contact Details */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-[#0F2D4A]/12 rounded-2xl p-6 space-y-5">
              <h2 className="font-display text-lg font-bold text-[#0F2D4A]">
                Ahmedabad Headquarters
              </h2>

              <div className="space-y-4 text-sm text-[#0F2D4A]/80">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#0F2D4A] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#0F2D4A]">Sarkhej NH-8C Booking Hub</p>
                    <p className="mt-0.5 leading-relaxed">{COMPANY_INFO.hqAddress}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#0F2D4A] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#0F2D4A]">Sarangpur City Parcel Hub</p>
                    <p className="mt-0.5 leading-relaxed">{COMPANY_INFO.sarangpurAddress}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-[#0F2D4A]/10">
                  <PhoneCall className="w-4 h-4 text-[#0F2D4A] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <p className="font-semibold text-[#0F2D4A]">Direct Dispatch Phone</p>
                    <a
                      href="tel:+919909969205"
                      className="block font-mono tabular-nums font-bold text-[#0F2D4A] hover:underline"
                    >
                      {COMPANY_INFO.primaryPhone}
                    </a>
                    <a
                      href="tel:+919825041205"
                      className="block font-mono tabular-nums text-[#0F2D4A]/80 hover:underline"
                    >
                      {COMPANY_INFO.secondaryPhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#0F2D4A] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#0F2D4A]">Dispatch Email</p>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-[#0F2D4A]/80 hover:underline"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#0F2D4A] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#0F2D4A]">Booking Hours</p>
                    <p className="text-xs text-[#0F2D4A]/75 mt-0.5 leading-relaxed">
                      {COMPANY_INFO.hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Quote Estimator Form */}
          <div className="lg:col-span-8">
            <QuoteEstimator preselectedService={preselectedService} />
          </div>
        </div>
      </section>
    </div>
  );
}
