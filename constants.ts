
import { ServiceItem, SlideConfig, CompanyDetails, AppSettings } from './types';

export const DEFAULT_COMPANY_DETAILS: CompanyDetails = {
  nameEn: "EXCELLENT TYPING & TRAVELS",
  nameAr: "أكسلنت للطباعة والسفريات",
  mobile: "052 134 4487",
  phone: "02 886 8690",
  location: "Musaffah, Shabiya M-11, Near Crispy Chicken",
  logo: "",
  whatsappQr: "",
  locationQr: ""
};

export const THEME_COLORS = [
  { name: 'Cyan', value: '#06b6d4' },
  { name: 'Gold', value: '#f59e0b' },
  { name: 'Wood', value: '#A0522D' }, // Sienna / Wood
  { name: 'Purple', value: '#8b5cf6' },
  { name: 'Green', value: '#10b981' },
  { name: 'Red', value: '#ef4444' },
  { name: 'Blue', value: '#3b82f6' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'airline-tickets',
    titleEn: 'Airline Tickets',
    titleAr: 'تذاكر الطيران',
    description: 'Best rates for all airlines to any destination worldwide.',
    icon: 'Ticket',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80&w=1200', // Plane wing
      'https://images.unsplash.com/photo-1542296332-2e44a996aa0d?auto=format&fit=crop&q=80&w=1200', // Passport & Tickets
      'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&q=80&w=1200'  // Airport
    ],
    features: [
      "All Major Airlines",
      "Competitive Rates",
      "Date Change & Cancellation",
      "Extra Baggage Booking",
      "Online Check-in Support"
    ]
  },
  {
    id: 'tourist-visa',
    titleEn: 'Tourist Visa',
    titleAr: 'تأشيرة سياحية',
    description: '30 Days & 60 Days tourist visas with express processing.',
    icon: 'Compass',
    image: 'https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?auto=format&fit=crop&q=80&w=1200', // Dubai Skyline
      'https://images.unsplash.com/photo-1512453979798-5ea904ac6605?auto=format&fit=crop&q=80&w=1200', // Abu Dhabi
      'https://images.unsplash.com/photo-1546412414-e1885259563a?auto=format&fit=crop&q=80&w=1200'  // Frame
    ],
    features: [
      "30 Days Single/Multiple Entry",
      "60 Days Single/Multiple Entry",
      "Inside Country Visa Extension",
      "Express Approval Service",
      "Travel Insurance Included"
    ]
  },
  {
    id: 'visa-change',
    titleEn: 'Visa Change',
    titleAr: 'تعديل الوضع',
    description: 'Seamless visa change packages via Airport or Bus.',
    icon: 'RefreshCw',
    image: 'https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?auto=format&fit=crop&q=80&w=1200', // Plane Takeoff
      'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=1200', // Bus
      'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&q=80&w=1200'  // Terminal
    ],
    features: [
      "Airport to Airport (A2A)",
      "Visa Change by Bus (Oman)",
      "Same Day Processing",
      "Ticket & Visa Package",
      "Hassle-free Handling"
    ]
  },
  {
    id: 'child-visa',
    titleEn: 'Child Visit Visa',
    titleAr: 'تأشيرة زيارة للأطفال',
    description: 'Special offers for children under 18 years old.',
    icon: 'Baby',
    image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&q=80&w=1200', // Child playing
      'https://images.unsplash.com/photo-1536640712-4d4c36ff0e4e?auto=format&fit=crop&q=80&w=1200', // Happy Family
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&q=80&w=1200'  // Vacation
    ],
    features: [
      "Discounted Rates",
      "Fast Approval for Minors",
      "Family Package Deals",
      "Minimal Documentation",
      "Extension Services"
    ]
  },
  {
    id: 'umrah',
    titleEn: 'Umrah Services',
    titleAr: 'خدمات العمرة',
    description: 'Complete Umrah packages including Visa, Transport, and Hotels.',
    icon: 'Moon',
    image: 'https://images.unsplash.com/photo-1565552629477-0d02bce148b9?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1565552629477-0d02bce148b9?auto=format&fit=crop&q=80&w=1200', // Kaaba
      'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&q=80&w=1200', // Mosque
      'https://images.unsplash.com/photo-1580418827493-f2b22c4f7ceb?auto=format&fit=crop&q=80&w=1200'  // Madinah
    ],
    features: [
      "Umrah Visa Issuance",
      "Hotel Reservations (Makkah/Madinah)",
      "Bus & Flight Transport",
      "Group Packages",
      "VIP Services Available"
    ]
  },
  {
    id: 'gcc-visa',
    titleEn: 'GCC Visas',
    titleAr: 'تأشيرات دول الخليج',
    description: 'Tourist and Business visas for Saudi Arabia, Qatar, Oman, and more.',
    icon: 'Map',
    image: 'https://images.unsplash.com/photo-1547234935-80c7142ee969?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1547234935-80c7142ee969?auto=format&fit=crop&q=80&w=1200', // Desert
      'https://images.unsplash.com/photo-1565611488470-3d8434771970?auto=format&fit=crop&q=80&w=1200', // Riyadh
      'https://images.unsplash.com/photo-1595165684062-811c759080b0?auto=format&fit=crop&q=80&w=1200'  // Doha
    ],
    features: [
      "Saudi Tourist Visa (E-Visa)",
      "Qatar Hayya/Visit Visa",
      "Oman Tourist Visa",
      "Kuwait Visit Visa",
      "Bahrain Visa Support"
    ]
  },
  {
    id: 'visa',
    titleEn: 'Family & Residence',
    titleAr: 'تأشيرات الإقامة',
    description: 'Comprehensive processing for Family, Employment, & Golden Visas.',
    icon: 'Globe',
    image: 'https://images.unsplash.com/photo-1569974498991-d3c12a504f95?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1569974498991-d3c12a504f95?auto=format&fit=crop&q=80&w=1200', // Burj Khalifa
      'https://images.unsplash.com/photo-1546412414-e1885259563a?auto=format&fit=crop&q=80&w=1200', // Dubai Frame/Skyline
      'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80&w=1200', // Airplane wing
    ],
    features: [
      "Family & Residence Visa",
      "Employment Visa Applications",
      "Golden Visa Nomination",
      "Change of Status Services",
      "Establishment Card"
    ],
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
  },
  {
    id: 'eid',
    titleEn: 'Emirates ID',
    titleAr: 'الهوية الإماراتية',
    description: 'Expert typing services for New, Renewal, and Replacement of Emirates ID.',
    icon: 'CreditCard',
    image: 'https://plus.unsplash.com/premium_photo-1661284854291-03d3c82e668c?q=80&w=2940&auto=format&fit=crop',
    gallery: [
      'https://plus.unsplash.com/premium_photo-1661284854291-03d3c82e668c?q=80&w=2940&auto=format&fit=crop', // Chip card
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200', // Cyber security / Tech
      'https://images.unsplash.com/photo-1633265486064-086b219458ec?auto=format&fit=crop&q=80&w=1200'  // Fingerprint/Bio
    ],
    features: [
      "New ID Application",
      "ID Renewal Service",
      "Lost / Damaged Replacement",
      "Personal Details Update",
      "Biometrics Appointment"
    ]
  },
  {
    id: 'tamm',
    titleEn: 'TAMM Services',
    titleAr: 'خدمات تم',
    description: 'One-stop platform for all Abu Dhabi Government digital services.',
    icon: 'Layout',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea904ac6605?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1512453979798-5ea904ac6605?auto=format&fit=crop&q=80&w=1200', // Abu Dhabi Grand Mosque
      'https://images.unsplash.com/photo-1589561084779-0e169a903d33?auto=format&fit=crop&q=80&w=1200', // Digital Tablet
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200'  // Digital Network
    ],
    features: [
      "Unified Government Services",
      "Housing & Property Services",
      "Utilities Connection",
      "Social Support Requests",
      "Event Licenses"
    ]
  },
  {
    id: 'medical',
    titleEn: 'Medical Typing',
    titleAr: 'الطباعة الطبية',
    description: 'Fast and efficient DHA & MOH Medical fitness application typing.',
    icon: 'Activity',
    image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=1200', // Doctors
      'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&q=80&w=1200', // Lab
      'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=1200'  // Medical Tech
    ],
    features: [
      "DHA Medical Fitness Applications",
      "MOH Medical Typing",
      "Occupational Health Card Typing",
      "Express Service Available",
      "Status Change Medical Typing"
    ]
  },
  {
    id: 'traffic',
    titleEn: 'Traffic Services',
    titleAr: 'خدمات المرور',
    description: 'Complete vehicle registration and traffic file management solutions.',
    icon: 'Car',
    image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=1200', // Driving
      'https://images.unsplash.com/photo-1596529846067-d86b976db202?auto=format&fit=crop&q=80&w=1200', // Highway
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1200'  // Luxury Car
    ],
    features: [
      "Vehicle Registration Renewal",
      "Traffic Fine Payment",
      "Opening Traffic File",
      "Transfer of Vehicle Ownership",
      "Number Plate Services"
    ]
  },
  {
    id: 'tawtheeq',
    titleEn: 'Tawtheeq Services',
    titleAr: 'خدمات توثيق',
    description: 'Official tenancy contract registration and attestation in Abu Dhabi.',
    icon: 'Building2',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200', // Skyscrapers
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1200', // Real Estate Keys
      'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=1200'  // Signing
    ],
    features: [
      "New Tenancy Contract Registration",
      "Contract Renewal & Cancellation",
      "Property Management Registration",
      "Update Tenant Information",
      "Commercial Lease Attestation"
    ]
  },
  {
    id: 'attestation',
    titleEn: 'Attestation',
    titleAr: 'تصديق الشهادات',
    description: 'Official MOFA & Embassy document attestation services.',
    icon: 'Stamp',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=1200', // Signing
      'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=1200', // Documents
      'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=1200'  // Gavel/Legal
    ],
    features: [
      "MOFA Attestation",
      "Embassy & Consulate Attestation",
      "Birth & Marriage Certificate Attestation",
      "Educational Degree Attestation",
      "Legal Translation Services"
    ]
  },
  {
    id: 'pro',
    titleEn: 'PRO Services',
    titleAr: 'خدمات المندوب',
    description: 'Corporate PRO services for company formation and management.',
    icon: 'Briefcase',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=1200', // Handshake
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1200', // Modern Office
      'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=1200'  // Business Team
    ],
    features: [
      "New Business Setup & Licensing",
      "Trade License Renewal",
      "Labor Card & Immigration Card",
      "Quota Approval",
      "Investor Visa Assistance"
    ]
  },
  {
    id: 'worker-insurance',
    titleEn: 'Worker Insurance',
    titleAr: 'تأمين العمال',
    description: 'Involuntary Loss of Employment (ILOE) & Worker Protection.',
    icon: 'ShieldCheck',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1200', // Safety
      'https://images.unsplash.com/photo-1504813184591-01572f98c85f?auto=format&fit=crop&q=80&w=1200', // Family Protection
      'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=1200'  // Handshake
    ],
    features: [
      "ILOE Subscription & Renewal",
      "Worker Protection Program",
      "Health Insurance Claim Support",
      "Unemployment Insurance",
      "Work Injury Compensation"
    ]
  },
  {
    id: 'legal-translation',
    titleEn: 'Legal Translation',
    titleAr: 'ترجمة قانونية',
    description: 'Certified translation services for courts and official documents.',
    icon: 'Scale',
    image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=1200', // Gavel
      'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=1200', // Signing
      'https://images.unsplash.com/photo-1561489413-985b06da5bee?auto=format&fit=crop&q=80&w=1200'  // Books
    ],
    features: [
      "Court Document Translation",
      "Marriage & Birth Certificates",
      "Educational Certificates",
      "Memorandum of Association",
      "Power of Attorney Translation"
    ]
  },
  {
    id: 'civil-defense',
    titleEn: 'Civil Defense',
    titleAr: 'الدفاع المدني',
    description: 'Civil Defense compliance and safety licensing services.',
    icon: 'HardHat',
    image: 'https://images.unsplash.com/photo-1517055729456-e24c52f6d289?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1517055729456-e24c52f6d289?auto=format&fit=crop&q=80&w=1200', // Safety Gear
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1200', // Blueprint
      'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=1200'  // Construction
    ],
    features: [
      "Safety Certificate Issuance",
      "Civil Defense Plan Approval",
      "Annual Maintenance Contract",
      "Inspection Scheduling",
      "Compliance Consulting"
    ]
  },
  {
    id: 'insurance',
    titleEn: 'Health Insurance',
    titleAr: 'تأمين صحي',
    description: 'Comprehensive health insurance plans for family and employees.',
    icon: 'FileCheck',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1200', // Planning
      'https://images.unsplash.com/photo-1504813184591-01572f98c85f?auto=format&fit=crop&q=80&w=1200', // Family
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1200'  // Healthcare
    ],
    features: [
      "Mandatory Health Insurance (DHA)",
      "Family & Dependent Insurance",
      "Employee Group Medical Insurance",
      "Car Insurance Assistance",
      "Travel Insurance"
    ]
  },
  {
    id: 'tax-vat',
    titleEn: 'Corporate Tax & VAT',
    titleAr: 'ضريبة الشركات والقيمة المضافة',
    description: 'Complete tax registration and filing services for businesses.',
    icon: 'Calculator',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=1200', // Finance
      'https://images.unsplash.com/photo-1565514020176-851543e3719e?auto=format&fit=crop&q=80&w=1200', // Calculator
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200' // Graphs
    ],
    features: [
      "Corporate Tax Registration",
      "VAT Registration & De-registration",
      "Quarterly VAT Filing",
      "Accounting & Bookkeeping",
      "Tax Audit Assistance"
    ]
  },
  {
    id: 'mawaqif',
    titleEn: 'Mawaqif Services',
    titleAr: 'خدمات مواقف',
    description: 'Resident parking permits and fine management in Abu Dhabi.',
    icon: 'CircleParking',
    image: 'https://images.unsplash.com/photo-1470224114660-3f6686c562eb?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1470224114660-3f6686c562eb?auto=format&fit=crop&q=80&w=1200', // Parking Lot
      'https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?auto=format&fit=crop&q=80&w=1200', // Car
      'https://images.unsplash.com/photo-1590674899484-13da0d1b58f5?auto=format&fit=crop&q=80&w=1200' // Traffic
    ],
    features: [
      "Resident Parking Permit",
      "Commercial Parking Permit",
      "Mawaqif Account Management",
      "Fine Payment & Dispute",
      "Visitor Parking Cards"
    ]
  },
  {
    id: 'emirates-post',
    titleEn: 'Emirates Post',
    titleAr: 'بريد الإمارات',
    description: 'P.O. Box subscription and mail management services.',
    icon: 'Mail',
    image: 'https://images.unsplash.com/photo-1579389083078-4e7018379f7e?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1579389083078-4e7018379f7e?auto=format&fit=crop&q=80&w=1200', // Mailboxes
      'https://images.unsplash.com/photo-1566125882500-87e10f726e90?auto=format&fit=crop&q=80&w=1200', // Envelope
      'https://images.unsplash.com/photo-1555421689-d68471e189f2?auto=format&fit=crop&q=80&w=1200' // Parcels
    ],
    features: [
      "New P.O. Box Subscription",
      "P.O. Box Renewal",
      "MyBox Service Registration",
      "Corporate Mailbox Setup",
      "Courier Services"
    ]
  },
  {
    id: 'sponsorship',
    titleEn: 'Local Sponsorship',
    titleAr: 'الكفيل المواطن',
    description: 'Trusted local sponsorship for trade licenses and business setup.',
    icon: 'UserPlus',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=1200', // Professional
      'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=1200', // Handshake
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1200' // Contract
    ],
    features: [
      "Corporate Sponsorship",
      "Local Service Agent",
      "Side Agreement for Protection",
      "Power of Attorney",
      "Complete Ownership Assistance"
    ]
  }
];

export const DEFAULT_APP_SETTINGS: AppSettings = {
  showTicker: true,
  tickerMessages: [
    "Welcome to EXCELLENT TYPING & TRAVELS - Your One-Stop Service Partner.",
    "✈️ Book Flight Tickets to any destination - Best Rates Guaranteed!",
    "🚌 Visa Change by Bus to Oman - Daily Trips Available.",
    "🌍 Tourist Visas (30 & 60 Days) processed urgently.",
    "✨ Golden Visa Nomination & Processing - 10 Year Residency.",
    "🆔 Fast-track Emirates ID Typing & Biometrics Appointments.",
    "🕋 Umrah Packages now available (Visa + Hotel + Transport).",
    "🏠 Tawtheeq & Tenancy Contract Registration services.",
    "🛡️ Worker Protection Insurance (ILOE) registration done here.",
    "👶 Special Offer: Child Visit Visa at reduced rates!",
    "⚖️ Legal Translation & MOFA Attestation services available.",
    "💼 Corporate Tax & VAT Registration assistance.",
    "🏥 Medical Typing for Residency - Fast & Efficient."
  ],
  showAssistantButton: true,
  showAmbience: true,
  speedMultiplier: 1,
  isAutoPlay: true,
  videoAutoPlay: true,
  themeColor: '#06b6d4', // Cyan default
  autoThemeChange: false,
  themeChangeInterval: 60, // 60 seconds
  backgroundStyle: 'default',
  fontFamily: 'outfit',
  transitionType: 'fade',
  languageMode: 'bilingual',
  timeFormat: '12h',
  clockLocale: 'en-US',
  autoToggleClock: true,
  enabledServices: SERVICES.map(s => s.id), // Default all services enabled
  // Default Visibility for other slides
  showSurpriseSlide: true,
  showReviewsSlide: true,
  showPartnersSlide: true,
  showInfoSlide: true
};

export const GOV_PARTNERS = [
  { name: 'TAMM', sub: 'Abu Dhabi Govt', color: '#5D3FD3', icon: 'Layout' }, // Indigo
  { name: 'TASHEEL', sub: 'MOHRE Services', color: '#d97706', icon: 'Briefcase' }, // Amber
  { name: 'TADBEER', sub: 'Domestic Workers', color: '#059669', icon: 'Users' }, // Emerald
  { name: 'ICP', sub: 'Identity & Citizenship', color: '#dc2626', icon: 'CreditCard' }, // Red
  { name: 'DED', sub: 'Economic Dept', color: '#db2777', icon: 'TrendingUp' }, // Pink
  { name: 'MOHAP', sub: 'Ministry of Health', color: '#2563eb', icon: 'Activity' },  // Blue
  { name: 'MOFA', sub: 'Foreign Affairs', color: '#b45309', icon: 'Globe' }, // Orange/Brown
  { name: 'ADJD', sub: 'Judicial Dept', color: '#ca8a04', icon: 'Landmark' } // Gold
];

export const REVIEWS = [
  { 
    name: "Mohammed Al Hashemi", 
    text: "Excellent service! They processed my Golden Visa very fast. Highly recommended.", 
    rating: 5 
  },
  { 
    name: "Sarah Jenkins", 
    text: "Great experience booking my family holiday tickets and visas. Very professional staff.", 
    rating: 5 
  },
  { 
    name: "Rahul Kumar", 
    text: "Best typing centre in Musaffah. Quick Emirates ID renewal and Medical typing.", 
    rating: 5 
  },
  { 
    name: "Fatima Al Ali", 
    text: "خدمة ممتازة وسريعة في تخليص معاملات الإقامة. شكراً لكم", 
    rating: 5 
  }
];

// Generate Slides: Hero -> [Service Details...] -> Surprise -> Reviews -> Partners -> Info -> Contact
export const SLIDES: SlideConfig[] = [
  { id: 1, duration: 10, type: 'hero' },
  ...SERVICES.map((service, index) => ({
    id: index + 2,
    duration: 10, 
    type: 'service-detail' as const,
    serviceId: service.id
  })),
  { id: 98, duration: 10, type: 'surprise' },
  { id: 102, duration: 10, type: 'reviews' }, // New Slide
  { id: 101, duration: 10, type: 'partners' }, 
  { id: 99, duration: 10, type: 'info' },
  { id: 100, duration: 12, type: 'contact' }
];