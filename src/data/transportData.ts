export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortLabel: string;
  summary: string;
  outcome: string;
  specs: string[];
  featured?: boolean;
  image?: string;
  imageAlt?: string;
}

export interface FleetVehicle {
  id: string;
  name: string;
  category: 'Last-Mile CNG' | 'Medium Cargo' | 'Heavy Highway';
  payload: string;
  deckSize: string;
  bestFor: string;
  image: string;
  imageAlt: string;
  highlights: string[];
}

export interface BranchOffice {
  id: string;
  city: string;
  code: string;
  region: 'Central Gujarat' | 'South Gujarat' | 'Saurashtra & Kutch' | 'North Gujarat';
  hubType: 'Headquarters' | 'Regional Hub' | 'Booking Office';
  address: string;
  phone: string;
  dispatchWindow: string;
  dailyRoutes: string[];
}

export interface CaseMetric {
  id: string;
  metric: string;
  label: string;
  context: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  routeMetric: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const COMPANY_INFO = {
  brandFull: 'Shree Kanaiya Transport Service',
  brandShort: 'Kanaiya Transport',
  established: '2001',
  yearsExperience: '25+',
  branchCount: '23+',
  primaryPhone: '+91 99099 69205',
  secondaryPhone: '+91 98250 41205',
  email: 'dispatch@kanaiyatransport.com',
  website: 'https://kanaiyatransport.com',
  hqAddress: 'Sahyog Estate, National Highway 8C, Sarkhej, Ahmedabad, Gujarat 382210',
  sarangpurAddress: 'Jamnagar Warehouse, Opp. Karna Mukteshwar Mahadev, Sarangpur, Ahmedabad 380002',
  hours: 'Mon – Sat: 08:00 AM – 09:30 PM · Night Highway Dispatch Active',
};

export const HERO_METRICS: CaseMetric[] = [
  {
    id: 'heritage',
    metric: '25+ Years',
    label: 'Operating Since 2001',
    context: 'Uninterrupted commercial freight service across Gujarat.',
  },
  {
    id: 'branches',
    metric: '23+ Hubs',
    label: 'Connected Booking Offices',
    context: 'Direct daily runs connecting industrial GIDCs & ports.',
  },
  {
    id: 'ontime',
    metric: '98.4%',
    label: 'Next-Day Gujarat Delivery',
    context: 'Audited across scheduled Ahmedabad–Surat–Rajkot corridors.',
  },
  {
    id: 'claims',
    metric: '< 0.2%',
    label: 'Transit Claim Rate',
    context: 'Tarpaulin-sealed decks and trained long-haul drivers.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'ftl',
    number: '01',
    title: 'Full Truck Load (FTL) & Bulk Freight',
    shortLabel: 'Full Truck Load',
    summary:
      'Dedicated vehicles dispatched directly from your factory gate to buyer warehouse with zero mid-route transshipment.',
    outcome: '14–24 hour direct transit across major Gujarat & West India industrial belts.',
    specs: ['9 to 25 Ton Payloads', 'Dedicated Tarpaulin Sealing', 'Direct Door-to-Door LR'],
    featured: true,
    image: '/assets/aistudio/Service_image_2_c4b8e496.webp',
    imageAlt: 'Eicher Pro heavy open-body cargo truck for Full Truck Load freight across Gujarat',
  },
  {
    id: 'small-goods',
    number: '02',
    title: 'Small Goods & Daily Parcel Express',
    shortLabel: 'Parcel & Part-Load',
    summary:
      'Economical part-load consolidation for cartons, machinery spares, textiles, and wholesale trade shipments.',
    outcome: 'Overnight hub-to-hub movement between Ahmedabad, Surat, Vadodara, and Rajkot.',
    specs: ['10 kg to 2,500 kg Lots', 'Per-Package & Weight Billing', 'Daily Evening Departures'],
    featured: true,
    image: '/assets/aistudio/Service_image_1_4f3f4632.webp',
    imageAlt: 'Tata Ace Gold CNG mini truck for urban small goods and express parcel deliveries',
  },
  {
    id: 'hazardous',
    number: '03',
    title: 'Certified Hazardous & Chemical Cargo',
    shortLabel: 'Hazardous Materials',
    summary:
      'Compliant drum, IBC tank, and bagged chemical transport serving Ankleshwar, Bharuch, Vapi, and Dahej corridors.',
    outcome: 'Zero safety incidents across 12+ years of GIDC chemical corridor operations.',
    specs: ['Trained Hazmat Drivers', 'MSDS & Tremcard Compliance', 'Spill-Kit Equipped Vehicles'],
  },
  {
    id: 'warehousing',
    number: '04',
    title: 'Warehouse & Godown Handling',
    shortLabel: 'Godown Storage',
    summary:
      'Covered, weather-protected godown storage in Sarkhej and Sarangpur with organized pallet staging and onward dispatch.',
    outcome: 'Same-day cross-docking to eliminate factory yard congestion.',
    specs: ['Sarkhej NH-8C & Sarangpur Hubs', 'Short-Term Staging', 'Digital Inward/Outward Logs'],
  },
  {
    id: 'packers-movers',
    number: '05',
    title: 'Commercial & Office Relocation',
    shortLabel: 'Commercial Shifting',
    summary:
      'Structured dismantling, multi-layer corrugated wrapping, and scheduled transit for workshops, offices, and households.',
    outcome: 'Single-point supervisor accountability from pickup inventory to final placement.',
    specs: ['Shock-Cushioned Crating', 'Dedicated Loading Crew', 'Insured Transit Options'],
  },
  {
    id: 'port-drayage',
    number: '06',
    title: 'Kutch & Port Corridor Freight',
    shortLabel: 'Port & Heavy Haul',
    summary:
      'High-frequency freight linking Mundra and Kandla (Gandhidham) port warehouses with Ahmedabad and South Gujarat mills.',
    outcome: 'Predictable turnaround slots aligned with container destuffing schedules.',
    specs: ['Gandhidham & Mundra Links', '16–22 ft Open Decks', 'Priority Return Loads'],
  },
];

export const FLEET_VEHICLES: FleetVehicle[] = [
  {
    id: 'tata-1613',
    name: 'Tata 1613 Heavy Highway Carrier',
    category: 'Heavy Highway',
    payload: '10 – 16 Tons',
    deckSize: '20 ft – 22 ft Heavy Deck',
    bestFor: 'Interstate bulk freight, industrial machinery, bagged commodities & port cargo',
    image: '/assets/aistudio/hero_Imagae_7c34f226.webp',
    imageAlt: 'Tata 1613 heavy freight truck operating on highway corridor',
    highlights: [
      'Double-layered waterproof tarpaulin & rope lashing',
      'Dual-driver teams for long-distance express hauls',
      'Engineered for steep gradients and heavy axle loads',
    ],
  },
  {
    id: 'eicher-pro',
    name: 'Eicher Pro High-Side Open Cargo',
    category: 'Medium Cargo',
    payload: '5 – 9 Tons',
    deckSize: '17 ft – 19 ft Cage Body',
    bestFor: 'Daily GIDC dispatches, textile bales, FMCG distributors & part-load linehaul',
    image: '/assets/aistudio/Service_image_2_c4b8e496.webp',
    imageAlt: 'Blue Eicher Pro medium commercial truck with high-side cargo cage',
    highlights: [
      'Tall steel side-frame prevents carton shift during transit',
      'High fuel efficiency lowers per-ton freight cost',
      'Ideal for Ankleshwar, Surat, Vadodara & Rajkot daily loops',
    ],
  },
  {
    id: 'tata-ace-cng',
    name: 'Tata Ace Gold CNG Urban Express',
    category: 'Last-Mile CNG',
    payload: '750 kg – 1,200 kg',
    deckSize: '7.2 ft Compact Pickup Deck',
    bestFor: 'Intra-city Ahmedabad deliveries, narrow market lanes & urgent small-parcel drops',
    image: '/assets/aistudio/Service_image_1_4f3f4632.webp',
    imageAlt: 'White Tata Ace Gold CNG mini truck for urban last-mile cargo delivery',
    highlights: [
      'Zero city no-entry delays in dense market zones like Sarangpur',
      'Eco-clean CNG powertrain with rapid loading turnaround',
      'Direct pickup from client shops to NH-8C Sarkhej hub',
    ],
  },
];

export const BRANCHES: BranchOffice[] = [
  {
    id: 'ahmedabad-sarkhej',
    city: 'Ahmedabad (Sarkhej HQ)',
    code: 'AMD-01',
    region: 'Central Gujarat',
    hubType: 'Headquarters',
    address: 'Sahyog Estate, National Highway 8C, Sarkhej, Near G. Dalabhai Transport, Ahmedabad 382210',
    phone: '+91 99099 69205',
    dispatchWindow: '08:00 AM – 10:00 PM',
    dailyRoutes: ['Surat', 'Bharuch', 'Rajkot', 'Gandhidham', 'Mumbai Corridor'],
  },
  {
    id: 'ahmedabad-sarangpur',
    city: 'Ahmedabad (Sarangpur)',
    code: 'AMD-02',
    region: 'Central Gujarat',
    hubType: 'Regional Hub',
    address: 'Jamnagar Warehouse, Opp. Karna Mukteshwar Mahadev, Sarangpur, Ahmedabad 380002',
    phone: '+91 98250 41205',
    dispatchWindow: '08:30 AM – 09:00 PM',
    dailyRoutes: ['Saurashtra Parcels', 'Jamnagar', 'Morbi', 'Anand', 'Nadiad'],
  },
  {
    id: 'surat',
    city: 'Surat (Palsana / Ring Road)',
    code: 'STV-03',
    region: 'South Gujarat',
    hubType: 'Regional Hub',
    address: 'NH-48 Logistics Park, Palsana Road, Surat, Gujarat 394315',
    phone: '+91 99099 69211',
    dispatchWindow: '08:00 AM – 09:30 PM',
    dailyRoutes: ['Ahmedabad', 'Bharuch', 'Vapi', 'Navsari', 'Vadodara'],
  },
  {
    id: 'bharuch-ankleshwar',
    city: 'Bharuch & Ankleshwar GIDC',
    code: 'BH-04',
    region: 'South Gujarat',
    hubType: 'Regional Hub',
    address: 'Plot 112, Near GIDC Estate Gate, Ankleshwar – Bharuch, Gujarat 393002',
    phone: '+91 99099 69214',
    dispatchWindow: '08:00 AM – 09:00 PM',
    dailyRoutes: ['Dahej SEZ', 'Ahmedabad', 'Vadodara', 'Vapi', 'Hazmat FTL'],
  },
  {
    id: 'gandhidham',
    city: 'Gandhidham & Kandla Port',
    code: 'GIM-05',
    region: 'Saurashtra & Kutch',
    hubType: 'Regional Hub',
    address: 'Sector 8 Transport Nagar, Near Kandla Port Highway, Gandhidham, Kutch 370201',
    phone: '+91 99099 69219',
    dispatchWindow: '08:30 AM – 09:00 PM',
    dailyRoutes: ['Mundra Port', 'Morbi', 'Rajkot', 'Ahmedabad'],
  },
  {
    id: 'vadodara',
    city: 'Vadodara (Makarpura)',
    code: 'BRC-06',
    region: 'Central Gujarat',
    hubType: 'Regional Hub',
    address: 'NH-48 Bypass Road, Near Makarpura GIDC, Vadodara, Gujarat 390010',
    phone: '+91 99099 69222',
    dispatchWindow: '08:30 AM – 09:00 PM',
    dailyRoutes: ['Ahmedabad', 'Anand', 'Bharuch', 'Surat', 'Halol'],
  },
  {
    id: 'rajkot',
    city: 'Rajkot (Shapar-Veraval)',
    code: 'RAJ-07',
    region: 'Saurashtra & Kutch',
    hubType: 'Regional Hub',
    address: 'Gondal Highway, Near Shapar Industrial Zone, Rajkot, Gujarat 360024',
    phone: '+91 99099 69225',
    dispatchWindow: '08:00 AM – 09:00 PM',
    dailyRoutes: ['Ahmedabad', 'Morbi', 'Jamnagar', 'Junagadh', 'Bhavnagar'],
  },
  {
    id: 'anand-nadiad',
    city: 'Anand & Nadiad',
    code: 'AND-08',
    region: 'Central Gujarat',
    hubType: 'Booking Office',
    address: 'GIDC Phase II, Vithal Udyognagar Road, Anand – Nadiad, Gujarat 388121',
    phone: '+91 99099 69228',
    dispatchWindow: '09:00 AM – 08:30 PM',
    dailyRoutes: ['Ahmedabad', 'Vadodara', 'Surat', 'Kheda'],
  },
  {
    id: 'vapi',
    city: 'Vapi (GIDC Phase III)',
    code: 'VAP-09',
    region: 'South Gujarat',
    hubType: 'Booking Office',
    address: 'Char Rasta Transport Complex, NH-48, Vapi, Gujarat 396195',
    phone: '+91 99099 69231',
    dispatchWindow: '08:30 AM – 09:00 PM',
    dailyRoutes: ['Surat', 'Bharuch', 'Valsad', 'Ahmedabad'],
  },
  {
    id: 'morbi',
    city: 'Morbi Ceramic Hub',
    code: 'MOR-10',
    region: 'Saurashtra & Kutch',
    hubType: 'Booking Office',
    address: '8A National Highway, Near Lalpar Ceramic Zone, Morbi, Gujarat 363642',
    phone: '+91 99099 69234',
    dispatchWindow: '08:30 AM – 09:00 PM',
    dailyRoutes: ['Mundra Port', 'Gandhidham', 'Rajkot', 'Ahmedabad'],
  },
  {
    id: 'jamnagar',
    city: 'Jamnagar (Dared GIDC)',
    code: 'JAM-11',
    region: 'Saurashtra & Kutch',
    hubType: 'Booking Office',
    address: 'Phase II Brass Part Estate, Dared, Jamnagar, Gujarat 361004',
    phone: '+91 99099 69237',
    dispatchWindow: '09:00 AM – 08:30 PM',
    dailyRoutes: ['Rajkot', 'Ahmedabad', 'Sarangpur Hub', 'Porbandar'],
  },
  {
    id: 'mehsana',
    city: 'Mehsana & Unjha',
    code: 'MEH-12',
    region: 'North Gujarat',
    hubType: 'Booking Office',
    address: 'Modhera Cross Road, Highway Transport Yard, Mehsana, Gujarat 384002',
    phone: '+91 99099 69240',
    dispatchWindow: '09:00 AM – 08:00 PM',
    dailyRoutes: ['Ahmedabad', 'Palanpur', 'Himmatnagar', 'Gandhidham'],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Before moving our Ankleshwar chemical dispatches to Shree Kanaiya Transport, multi-carrier delays stalled our Vadodara buyers twice a month. Over the past 3 years, every FTL drum load has arrived on schedule with intact Tremcard paperwork.',
    author: 'Rajeshbhai Patel',
    role: 'Plant Logistics Manager',
    company: 'Navkar Specialty Intermediates, Ankleshwar',
    routeMetric: '100% compliant hazmat dispatches across 180+ FTL trips',
  },
  {
    id: 't2',
    quote:
      'Our textile wholesale cartons travel daily from Sarangpur to Surat and Rajkot. Their evening parcel cutoff and transparent per-bale billing reduced our monthly regional freight spend by 16% without sacrificing delivery speed.',
    author: 'Maheshwari Shah',
    role: 'Operations Director',
    company: 'Saurashtra Yarn & Weaves Pvt. Ltd., Ahmedabad',
    routeMetric: '16% lower parcel freight cost · Next-morning Surat arrival',
  },
  {
    id: 't3',
    quote:
      'During peak ceramic export windows out of Morbi to Mundra and Gandhidham, securing clean open-body trucks is critical. Kanaiya Transport consistently places Eicher Pro and Tata 1613 vehicles within 4 hours of booking.',
    author: 'Ketanbhai Aghara',
    role: 'Supply Chain Head',
    company: 'Varmora Industrial Surfaces, Morbi',
    routeMetric: '4-hour average vehicle placement across 2025 peak season',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'What regions does Shree Kanaiya Transport Service cover?',
    answer:
      'We operate 23+ connected branches and booking offices across Gujarat—including Ahmedabad (Sarkhej NH-8C & Sarangpur), Surat, Bharuch, Ankleshwar, Vadodara, Anand, Nadiad, Gandhidham, Rajkot, Morbi, Jamnagar, Vapi, and Mehsana—along with full-truck pan-India dispatches.',
  },
  {
    question: 'Can I book both small parcels and Full Truck Loads (FTL)?',
    answer:
      'Yes. We handle single cartons and part-load consignments starting from 10 kg through our daily evening parcel service, as well as dedicated 5-ton to 16-ton FTL vehicles for factory-to-warehouse movements.',
  },
  {
    question: 'Do you handle certified hazardous or industrial chemical shipments?',
    answer:
      'Yes. Our drivers servicing Ankleshwar, Bharuch, Dahej, and Vapi corridors are trained in hazardous cargo protocols with proper MSDS documentation, spill kits, and regulatory compliance.',
  },
  {
    question: 'How quickly can I get a freight quote and vehicle placement?',
    answer:
      'Online quote requests are confirmed by our Sarkhej NH-8C dispatch desk within 15–30 minutes during operating hours, or immediately via phone at +91 99099 69205.',
  },
];
