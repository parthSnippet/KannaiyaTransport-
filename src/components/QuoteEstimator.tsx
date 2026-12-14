import { useMemo, useState } from 'react';
import { CheckCircle2, ArrowRight, PhoneCall } from 'lucide-react';
import { COMPANY_INFO } from '../data/transportData';

interface QuoteEstimatorProps {
  compact?: boolean;
  preselectedService?: string;
}

const CITIES = [
  'Ahmedabad (Sarkhej / Sarangpur)',
  'Surat',
  'Ankleshwar / Bharuch',
  'Vadodara',
  'Rajkot',
  'Gandhidham / Mundra',
  'Morbi',
  'Vapi',
  'Anand / Nadiad',
  'Jamnagar',
  'Mehsana',
  'Mumbai / Pune (Interstate)',
];

const LOAD_TYPES = [
  { id: 'parcel', label: 'Small Goods / Parcel', baseRate: 18, unit: 'per kg (min ₹450)', transit: '12–18 hrs' },
  { id: 'ace-cng', label: 'Tata Ace CNG (1 Ton)', baseRate: 2400, unit: 'flat base + route', transit: 'Same Day / 12 hrs' },
  { id: 'eicher-pro', label: 'Eicher Pro FTL (7–9 Ton)', baseRate: 9500, unit: 'estimated FTL', transit: '14–22 hrs' },
  { id: 'tata-1613', label: 'Tata 1613 Heavy (14–16 Ton)', baseRate: 15800, unit: 'estimated FTL', transit: '18–28 hrs' },
  { id: 'hazmat', label: 'Certified Hazardous Cargo', baseRate: 13200, unit: 'compliant FTL', transit: '16–24 hrs' },
];

export function QuoteEstimator({ compact = false, preselectedService }: QuoteEstimatorProps) {
  const [origin, setOrigin] = useState(CITIES[0]);
  const [destination, setDestination] = useState(CITIES[1]);
  const [loadTypeId, setLoadTypeId] = useState(preselectedService || 'eicher-pro');
  const [weightKg, setWeightKg] = useState('1500');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const selectedLoad = useMemo(
    () => LOAD_TYPES.find((l) => l.id === loadTypeId) || LOAD_TYPES[2],
    [loadTypeId]
  );

  const estimate = useMemo(() => {
    const distanceFactor = origin === destination ? 0.55 : destination.includes('Mumbai') ? 1.65 : 1.0;
    const numericWeight = Math.max(25, Number(weightKg) || 500);
    if (selectedLoad.id === 'parcel') {
      const calc = Math.max(450, Math.round(numericWeight * selectedLoad.baseRate * distanceFactor));
      return {
        min: calc,
        max: Math.round(calc * 1.15),
        transit: destination.includes('Mumbai') ? '24–32 hrs' : selectedLoad.transit,
      };
    }
    const base = Math.round(selectedLoad.baseRate * distanceFactor);
    return {
      min: base,
      max: Math.round(base * 1.18),
      transit: destination.includes('Mumbai') ? '24–36 hrs' : selectedLoad.transit,
    };
  }, [origin, destination, selectedLoad, weightKg]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanedPhone = phone.replace(/[\s\-+]/g, '');
    if (!contactName.trim() || contactName.trim().length < 2) {
      setErrorMsg('Please enter your name or company name.');
      return;
    }
    if (cleanedPhone.length < 10 || !/^\d+$/.test(cleanedPhone)) {
      setErrorMsg('Please enter a valid 10-digit mobile number for dispatch confirmation.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address or leave it blank.');
      return;
    }

    const refCode = `KTS-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refCode);
  };

  if (submittedRef) {
    return (
      <div className="bg-white border border-[#0F2D4A]/15 rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-[#9FADD6]/25 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6 text-[#0F2D4A]" aria-hidden="true" />
          </div>
          <div className="space-y-3">
            <div>
              <p className="text-xs font-medium text-[#0F2D4A]/65">
                Quote Reference · <span className="font-mono tabular-nums">{submittedRef}</span>
              </p>
              <h3 className="font-display text-xl font-bold text-[#0F2D4A] mt-1">
                Dispatch Request Logged for {contactName}
              </h3>
            </div>
            <p className="text-sm text-[#0F2D4A]/80 leading-relaxed">
              Route: <strong className="text-[#0F2D4A]">{origin}</strong> to{' '}
              <strong className="text-[#0F2D4A]">{destination}</strong> ({selectedLoad.label}). Our
              Sarkhej NH-8C booking desk will confirm vehicle availability on{' '}
              <span className="font-mono tabular-nums font-medium text-[#0F2D4A]">{phone}</span>{' '}
              within 15–30 minutes.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSubmittedRef(null);
                  setContactName('');
                  setPhone('');
                  setEmail('');
                  setNotes('');
                }}
                className="min-h-[42px] px-4 py-2 text-sm font-semibold text-[#0F2D4A] bg-[#9FADD6]/25 hover:bg-[#9FADD6]/40 rounded-lg transition-colors duration-150 whitespace-nowrap"
              >
                Estimate Another Route
              </button>
              <a
                href="tel:+919909969205"
                className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#0F2D4A] hover:bg-[#173E66] rounded-lg transition-colors duration-150 whitespace-nowrap"
              >
                <PhoneCall className="w-4 h-4" aria-hidden="true" />
                <span>Call Desk Now ({COMPANY_INFO.primaryPhone})</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-[#0F2D4A]/12 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#0F2D4A]/10">
        <div>
          <p className="text-xs font-medium text-[#0F2D4A]/65">
            Instant Freight Calculator · Transparent Route Tariffs
          </p>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0F2D4A] mt-1 tracking-tight">
            Estimate Freight &amp; Book Dispatch
          </h3>
        </div>
        <div className="text-left sm:text-right">
          <span className="block text-xs text-[#0F2D4A]/65">Indicative Estimate</span>
          <span className="font-display text-xl sm:text-2xl font-bold text-[#0F2D4A] tabular-nums">
            ₹{estimate.min.toLocaleString('en-IN')} – ₹{estimate.max.toLocaleString('en-IN')}
          </span>
          <span className="block text-xs text-[#0F2D4A]/70 font-mono tabular-nums mt-0.5">
            Est. Transit: {estimate.transit}
          </span>
        </div>
      </div>

      {/* Interactive Vehicle / Service Tabs */}
      <div>
        <span className="block text-xs font-semibold text-[#0F2D4A] mb-2">
          Select Load or Vehicle Class
        </span>
        <div className="flex flex-wrap gap-2">
          {LOAD_TYPES.map((type) => {
            const active = loadTypeId === type.id;
            return (
              <button
                key={type.id}
                type="button"
                onClick={() => setLoadTypeId(type.id)}
                className={`min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-all duration-150 whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#0F2D4A] text-white border-[#0F2D4A]'
                    : 'bg-[#F8F9FA] text-[#0F2D4A]/80 border-[#0F2D4A]/15 hover:border-[#0F2D4A]/40 hover:text-[#0F2D4A]'
                }`}
              >
                {type.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Origin, Destination & Weight */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="quote-origin" className="block text-xs font-semibold text-[#0F2D4A] mb-1.5">
            Pickup Hub / Origin
          </label>
          <select
            id="quote-origin"
            value={origin}
            onChange={(e) => setOrigin(e.target.value)}
            className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#0F2D4A] bg-[#F8F9FA] border border-[#0F2D4A]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#9FADD6] focus:border-[#0F2D4A]"
          >
            {CITIES.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="quote-destination" className="block text-xs font-semibold text-[#0F2D4A] mb-1.5">
            Delivery Destination
          </label>
          <select
            id="quote-destination"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#0F2D4A] bg-[#F8F9FA] border border-[#0F2D4A]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#9FADD6] focus:border-[#0F2D4A]"
          >
            {CITIES.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="quote-weight" className="block text-xs font-semibold text-[#0F2D4A] mb-1.5">
            Approx. Weight (kg)
          </label>
          <input
            id="quote-weight"
            type="number"
            min={10}
            max={35000}
            value={weightKg}
            onChange={(e) => setWeightKg(e.target.value)}
            className="w-full min-h-[44px] px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#0F2D4A] bg-[#F8F9FA] border border-[#0F2D4A]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#9FADD6] focus:border-[#0F2D4A]"
          />
        </div>
      </div>

      {/* Contact Info */}
      <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-3'} gap-4`}>
        <div>
          <label htmlFor="quote-name" className="block text-xs font-semibold text-[#0F2D4A] mb-1.5">
            Your Name / Company *
          </label>
          <input
            id="quote-name"
            type="text"
            required
            placeholder="e.g. Patel Industries"
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#0F2D4A] bg-[#F8F9FA] border border-[#0F2D4A]/20 rounded-lg placeholder:text-[#0F2D4A]/40 focus:outline-none focus:ring-2 focus:ring-[#9FADD6] focus:border-[#0F2D4A]"
          />
        </div>

        <div>
          <label htmlFor="quote-phone" className="block text-xs font-semibold text-[#0F2D4A] mb-1.5">
            Mobile Number *
          </label>
          <input
            id="quote-phone"
            type="tel"
            required
            placeholder="+91 98250 XXXXX"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full min-h-[44px] px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#0F2D4A] bg-[#F8F9FA] border border-[#0F2D4A]/20 rounded-lg placeholder:text-[#0F2D4A]/40 focus:outline-none focus:ring-2 focus:ring-[#9FADD6] focus:border-[#0F2D4A]"
          />
        </div>

        {!compact && (
          <div>
            <label htmlFor="quote-email" className="block text-xs font-semibold text-[#0F2D4A] mb-1.5">
              Work Email (Optional)
            </label>
            <input
              id="quote-email"
              type="email"
              placeholder="dispatch@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#0F2D4A] bg-[#F8F9FA] border border-[#0F2D4A]/20 rounded-lg placeholder:text-[#0F2D4A]/40 focus:outline-none focus:ring-2 focus:ring-[#9FADD6] focus:border-[#0F2D4A]"
            />
          </div>
        )}
      </div>

      {!compact && (
        <div>
          <label htmlFor="quote-notes" className="block text-xs font-semibold text-[#0F2D4A] mb-1.5">
            Cargo Description &amp; Pickup Timing (Optional)
          </label>
          <textarea
            id="quote-notes"
            rows={2}
            placeholder="e.g. 40 corrugated boxes of textile cones, ready for 5 PM loading at Narol."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm text-[#0F2D4A] bg-[#F8F9FA] border border-[#0F2D4A]/20 rounded-lg placeholder:text-[#0F2D4A]/40 focus:outline-none focus:ring-2 focus:ring-[#9FADD6] focus:border-[#0F2D4A]"
          />
        </div>
      )}

      {errorMsg && (
        <p role="alert" className="text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5">
          {errorMsg}
        </p>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
        <p className="text-xs text-[#0F2D4A]/65">
          Indicative tariff excludes GST &amp; toll surcharges. Confirmed LR rate shared on call.
        </p>
        <button
          type="submit"
          className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0F2D4A] hover:bg-[#173E66] active:scale-[0.98] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2D4A]"
        >
          <span>Confirm Freight Quote</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
