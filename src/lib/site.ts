export const site = {
  name: 'Vasara Hospital',
  shortName: 'Vasara',
  tagline: 'Multi-specialty care with 24/7 emergency support in Karimnagar.',
  description:
    'Vasara Hospital delivers women’s health, surgical care, ENT procedures, outpatient consultation, ICU support, and inpatient rooms with a calm, modern patient experience.',
  address:
    'Vemulawada Rd, near Andhra Bank, Mankamma Thota, Karimnagar, Telangana 505001',
  phoneDisplay: '073963 61899',
  phoneTel: 'tel:+917396361899',
  whatsappDigits: '919963514241',
  whatsappDisplay: '+91 9963514241',
  mapsUrl: 'https://maps.app.goo.gl/RT9qyMsxaNsa8vEg8',
  hours: 'Open 24 hours',
  logoPath: '/vasara-logo.png',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
} as const;

export type DepartmentCard = {
  slug: string;
  title: string;
  summary: string;
  eyebrow: string;
  routeLabel: string;
};

export type ServiceSection = {
  slug: string;
  title: string;
  description: string;
  routeLabel: string;
  items: string[];
};

export const navigationLinks = [
  { href: '/', label: 'Home' },
  { href: '/doctors', label: 'Doctors' },
  { href: '/services', label: 'Services' },
  { href: '/departments', label: 'Departments' },
  { href: '/contact', label: 'Contact' },
] as const;

export const departmentCards: DepartmentCard[] = [
  {
    slug: 'gynecology-maternity',
    eyebrow: 'Women’s Health',
    title: 'Gynecological & Maternity Care',
    summary: 'Safe, reassuring care for pregnancy, delivery, and women’s procedures.',
    routeLabel: 'Explore maternity care',
  },
  {
    slug: 'advanced-surgeries-specializations',
    eyebrow: 'Surgical Care',
    title: 'Advanced Surgeries & Specializations',
    summary: 'General, orthopedic, and oncological surgery pathways built for precision.',
    routeLabel: 'View surgical services',
  },
  {
    slug: 'ent-aoi-karimnagar',
    eyebrow: 'ENT / AOI',
    title: 'ENT & Advanced Otorhinolaryngology',
    summary: 'Core AOI procedures with a dedicated surgery-focused care flow.',
    routeLabel: 'See ENT procedures',
  },
  {
    slug: 'outpatient-consultation',
    eyebrow: 'Outpatient',
    title: 'Consultation Departments',
    summary: 'ENT, Gynecology, General Surgery, Orthopaedics, and Super Specialist clinics.',
    routeLabel: 'Browse clinics',
  },
  {
    slug: 'critical-care-inpatient',
    eyebrow: 'Inpatient Care',
    title: 'Critical Care & Inpatient Infrastructure',
    summary: 'ICU and room categories for recovery, observation, and longer stays.',
    routeLabel: 'Inspect infrastructure',
  },
];

export const serviceSections: ServiceSection[] = [
  {
    slug: 'gynecology-maternity',
    title: 'Gynecological & Maternity Care',
    description:
      'Focused maternal support and women’s health services for safe, responsive care.',
    routeLabel: 'Women’s health route',
    items: [
      'Normal Delivery',
      'Caesarean Section',
      'Laparoscopic Vaginal Hysterectomy',
      'Medical Termination of Pregnancy (M.T.P.)',
    ],
  },
  {
    slug: 'advanced-surgeries-specializations',
    title: 'Advanced Surgeries & Specializations',
    description:
      'A scalable surgical line-up for routine operations and advanced specialty needs.',
    routeLabel: 'Surgical route',
    items: [
      'Comprehensive Oncological Surgeries',
      'Orthopedic Care (Minor & Major Surgeries)',
      'General Surgery Operations',
    ],
  },
  {
    slug: 'ent-aoi-karimnagar',
    title: 'ENT & Advanced Otorhinolaryngology',
    description:
      'AOI procedures curated for outpatient, procedural, and surgical ENT pathways.',
    routeLabel: 'ENT route',
    items: [
      'Tonsillectomy & Adenoidectomy',
      'Septoplasty / SMR / Turbinectomy',
      'F.E.S.S. (Mini & Extensive)',
      'Endo DCR (Unilateral)',
      'Tympanoplasty, Mastoidectomy, Stapedotomy',
      'Myringotomy + Grommet (Unilateral & Bilateral options)',
      'Nasal Bone Fracture Realignment',
      'Hemithyroidectomy & Total Thyroidectomy',
      'MLS & DL Biopsy',
      'Rhinoplasty & Parotidectomy',
      'Tracheostomy',
      'Foreign Body Removal (Oesophagus & Bronchus)',
      'Advanced Snoring Surgery Solutions',
    ],
  },
  {
    slug: 'outpatient-consultation',
    title: 'Outpatient Consultation Departments',
    description: 'Fast, easy outpatient entry points for multiple specialties.',
    routeLabel: 'Outpatient route',
    items: [
      'ENT',
      'Gynecology',
      'General Surgery',
      'Orthopaedics',
      'Super Specialist Clinics',
    ],
  },
  {
    slug: 'critical-care-inpatient',
    title: 'Critical Care & Inpatient Infrastructure Amenities',
    description: 'Room and ward categories structured for recovery and long-stay comfort.',
    routeLabel: 'Infrastructure route',
    items: [
      'Intensive Care Unit (ICU)',
      'Single Rooms',
      'Twin Sharing Rooms',
      'Special Deluxe Rooms',
      'General Wards',
    ],
  },
];

export function getDepartmentCard(slug: string) {
  return departmentCards.find((item) => item.slug === slug);
}

export function getServiceSection(slug: string) {
  return serviceSections.find((item) => item.slug === slug);
}
