import { ADDITIONAL_SOLD_BUSES } from './additionalSoldBuses';

/**
 * Real completed bus handover photographs extracted directly from the
 * consultancy's supplied ZIP archives (deduplicated strictly so every
 * photograph appears once).
 *
 * Guidelines observed strictly:
 * - Zero stock or generated photographs.
 * - Zero invented customer names, prices, dates, reviews, or vehicle specs.
 * - Registration numbers included ONLY where clearly legible in the photograph.
 * - All customer photographs preserved intact and displayed respectfully.
 */

export const FEATURED_SOLD_BUSES = [
  {
    id: 'sri-rama-jayam',
    title: 'Sri Rama Jayam',
    manufacturer: '',
    category: 'AC Air Bus',
    filterGroup: 'ac-tourist',
    registration: 'TN 63 BW 6699',
    saleStatus: 'Previously Sold',
    storyLabel: 'Completed Handover',
    description:
      'Evening handover moment featuring the garlanded purple-and-amber AC Air Bus livery with illuminated front cabin.',
    images: [
      {
        src: '/images/buses/sri-rama-jayam.webp',
        thumb: '/images/buses/sri-rama-jayam-thumb.webp',
        alt: 'Completed handover of Sri Rama Jayam AC Air Bus (TN 63 BW 6699) with customers in front of the garlanded vehicle',
      },
    ],
    hasCustomerPhoto: true,
    featuredInHero: true,
    featuredInShowroom: true,
    showroomAccent: '#D9A441',
  },
  {
    id: 'sri-rengha',
    title: 'Sri Rengha',
    manufacturer: '',
    category: 'Tourist Air Bus',
    filterGroup: 'ac-tourist',
    registration: '',
    saleStatus: 'Previously Sold',
    storyLabel: 'A New Journey Begins',
    description:
      'Night-time delivery photograph capturing the garlanded white-and-blue Tourist Air Bus ready for its next route.',
    images: [
      {
        src: '/images/buses/sri-rengha.webp',
        thumb: '/images/buses/sri-rengha-thumb.webp',
        alt: 'Night handover of Sri Rengha Tourist Air Bus with customers standing before the garlanded front fascia',
      },
    ],
    hasCustomerPhoto: true,
    featuredInHero: true,
    featuredInShowroom: true,
    showroomAccent: '#4C8DF6',
  },
  {
    id: 'nnl-blue',
    title: 'NNL',
    manufacturer: '',
    category: 'Route Bus',
    filterGroup: 'route-express',
    registration: '',
    saleStatus: 'Previously Sold',
    storyLabel: 'Completed Transaction',
    description:
      'Blue-and-gold NNL bus handover documented with fresh marigold garlands marking the start of a new chapter.',
    images: [
      {
        src: '/images/buses/nnl-blue.webp',
        thumb: '/images/buses/nnl-blue-thumb.webp',
        alt: 'Completed handover of blue and gold NNL bus with customers standing together in front',
      },
    ],
    hasCustomerPhoto: true,
    featuredInHero: true,
    featuredInShowroom: true,
    showroomAccent: '#3B82F6',
  },
  {
    id: 'kbl-kannappa',
    title: 'K.B.L — Kannappa',
    manufacturer: '',
    category: 'Commercial Bus',
    filterGroup: 'commercial',
    registration: 'TN 63 CY 9784',
    saleStatus: 'Previously Sold',
    storyLabel: 'Successfully Sold',
    description:
      'Document handover in front of the red-and-orange K.B.L bus with both parties completing the transaction together.',
    images: [
      {
        src: '/images/buses/kbl-kannappa.webp',
        thumb: '/images/buses/kbl-kannappa-thumb.webp',
        alt: 'Transaction document handover in front of red K.B.L Kannappa bus (TN 63 CY 9784) with customers',
      },
    ],
    hasCustomerPhoto: true,
    featuredInHero: false,
    featuredInShowroom: false,
    showroomAccent: '#E05A3A',
  },
  {
    id: 'visalatshi-rms',
    title: 'Visalatshi — RMS',
    manufacturer: '',
    category: 'Commercial Bus',
    filterGroup: 'commercial',
    registration: 'TN 63 AR 0280',
    saleStatus: 'Previously Sold',
    storyLabel: 'Successfully Sold',
    description:
      'Garlanded blue-and-white Visalatshi bus handover photographed during the completed transfer moment.',
    images: [
      {
        src: '/images/buses/visalatshi-rms.webp',
        thumb: '/images/buses/visalatshi-rms-thumb.webp',
        alt: 'Completed handover of Visalatshi RMS bus (TN 63 AR 0280) adorned with marigold garland',
      },
    ],
    hasCustomerPhoto: true,
    featuredInHero: false,
    featuredInShowroom: true,
    showroomAccent: '#22C5B8',
  },
  {
    id: 'siyaraa',
    title: 'Siyaraa',
    manufacturer: '',
    category: 'Commercial Bus',
    filterGroup: 'commercial',
    registration: 'TN 55 BM 1847',
    saleStatus: 'Previously Sold',
    storyLabel: 'Successfully Sold',
    description:
      'Traditional handover moment in front of the vibrant magenta-and-blue Siyaraa bus.',
    images: [
      {
        src: '/images/buses/siyaraa.webp',
        thumb: '/images/buses/siyaraa-thumb.webp',
        alt: 'Handover photograph in front of magenta and blue Siyaraa bus (TN 55 BM 1847)',
      },
    ],
    hasCustomerPhoto: true,
    featuredInHero: false,
    featuredInShowroom: true,
    showroomAccent: '#D9468F',
  },
  {
    id: 'ats-thangaratham',
    title: 'ATS — Thangaratham',
    manufacturer: '',
    category: 'Route Bus',
    filterGroup: 'route-express',
    registration: '',
    saleStatus: 'Previously Sold',
    storyLabel: 'Completed Transaction',
    description:
      'Handover paperwork exchanged directly in front of the multicolour ATS Thangaratham route bus.',
    images: [
      {
        src: '/images/buses/ats-thangaratham.webp',
        thumb: '/images/buses/ats-thangaratham-thumb.webp',
        alt: 'Document handover in front of ATS Thangaratham route bus with customers',
      },
    ],
    hasCustomerPhoto: true,
    featuredInHero: false,
    featuredInShowroom: false,
    showroomAccent: '#E5A93C',
  },
  {
    id: 'thillainayaki',
    title: 'Thillainayaki',
    manufacturer: '',
    category: 'Tourist Air Bus',
    filterGroup: 'ac-tourist',
    registration: '',
    saleStatus: 'Previously Sold',
    storyLabel: 'A New Journey Begins',
    description:
      'Full group handover photographed in front of the garlanded Thillainayaki Tourist Air Bus during document transfer.',
    images: [
      {
        src: '/images/buses/thillainayaki.webp',
        thumb: '/images/buses/thillainayaki-thumb.webp',
        alt: 'Group handover photograph in front of garlanded Thillainayaki Tourist Air Bus',
      },
    ],
    hasCustomerPhoto: true,
    featuredInHero: false,
    featuredInShowroom: false,
    showroomAccent: '#D9A441',
  },
  {
    id: 'nnl-sri-panndiya',
    title: 'NNL — Sri Panndiya',
    manufacturer: '',
    category: 'Commercial Bus',
    filterGroup: 'commercial',
    registration: '',
    saleStatus: 'Previously Sold',
    storyLabel: 'Successfully Sold',
    description:
      'Completed sale handover captured before the pink-and-gold NNL Sri Panndiya bus.',
    images: [
      {
        src: '/images/buses/nnl-sri-panndiya.webp',
        thumb: '/images/buses/nnl-sri-panndiya-thumb.webp',
        alt: 'Completed sale handover in front of pink NNL Sri Panndiya bus with customers',
      },
    ],
    hasCustomerPhoto: true,
    featuredInHero: false,
    featuredInShowroom: false,
    showroomAccent: '#E05798',
  },
  {
    id: 'bharathi',
    title: 'Bharathi',
    manufacturer: '',
    category: 'Route Bus',
    filterGroup: 'route-express',
    registration: '',
    saleStatus: 'Previously Sold',
    storyLabel: 'Successfully Sold',
    description:
      'Vibrant orange-and-colour graphic Bharathi route bus captured at its handover moment.',
    images: [
      {
        src: '/images/buses/bharathi.webp',
        thumb: '/images/buses/bharathi-thumb.webp',
        alt: 'Completed handover in front of orange Bharathi route bus with customers',
      },
    ],
    hasCustomerPhoto: true,
    featuredInHero: false,
    featuredInShowroom: false,
    showroomAccent: '#F27D30',
  },
  {
    id: 'sri-azhagarmalaiyan',
    title: 'Sri Azhagarmalaiyan',
    manufacturer: '',
    category: 'Express Bus',
    filterGroup: 'route-express',
    registration: 'TN 34 Q 8481',
    saleStatus: 'Previously Sold',
    storyLabel: 'Completed Handover',
    description:
      'Completed handover ceremony photographed in front of the Sri Azhagarmalaiyan Express Bus.',
    images: [
      {
        src: '/images/buses/sri-azhagarmalaiyan.webp',
        thumb: '/images/buses/sri-azhagarmalaiyan-thumb.webp',
        alt: 'Completed handover ceremony in front of Sri Azhagarmalaiyan Express Bus (TN 34 Q 8481)',
      },
    ],
    hasCustomerPhoto: true,
    featuredInHero: false,
    featuredInShowroom: false,
    showroomAccent: '#F59E0B',
  },
];

export const SOLD_BUSES = [...FEATURED_SOLD_BUSES, ...ADDITIONAL_SOLD_BUSES];

export const GALLERY_FILTERS = [
  { id: 'all', label: 'All Handovers' },
  { id: 'ac-tourist', label: 'AC & Tourist' },
  { id: 'route-express', label: 'Route & Express' },
  { id: 'commercial', label: 'Commercial' },
];

export const HERO_SHOWCASE = SOLD_BUSES.filter((b) => b.featuredInHero);

// Handover Experience showcases distinct real handovers to avoid unnecessary repetition
export const HANDOVER_EXPERIENCE_BUSES = [
  'siyaraa',
  'visalatshi-rms',
  'sri-azhagarmalaiyan',
  'nnl-sri-panndiya',
  'bharathi',
]
  .map((id) => SOLD_BUSES.find((b) => b.id === id))
  .filter(Boolean);

export const SHOWROOM_BUSES = HANDOVER_EXPERIENCE_BUSES;

export const SERVICES = [
  {
    number: '01',
    title: 'Sell Your Used Bus',
    summary:
      'Help owners connect with potential buyers and obtain the best possible market value.',
    details:
      'Share your bus photographs and basic vehicle details directly on WhatsApp. We present your vehicle to genuinely interested buyers and help you navigate offers professionally without unnecessary hassle.',
    previewImage: '/images/buses/kbl-kannappa-thumb.webp',
    previewTitle: 'K.B.L — Kannappa',
    ctaMessage:
      'Hello, I would like to sell my used bus. Please help me with the consultation and valuation process.',
  },
  {
    number: '02',
    title: 'Find Your Next Bus',
    summary:
      'Help customers identify suitable used buses that match their route and business needs.',
    details:
      'Whether you need a tourist air bus, AC coach, route bus, or commercial vehicle, tell us your preferred type and budget so we can help connect you with suitable options.',
    previewImage: '/images/buses/sri-rama-jayam-thumb.webp',
    previewTitle: 'Sri Rama Jayam',
    ctaMessage:
      'Hello, I am looking to find a suitable used bus. Could you assist me with available options?',
  },
  {
    number: '03',
    title: 'Bus Valuation Consultation',
    summary:
      'Provide practical guidance regarding a reasonable selling price before you list or negotiate.',
    details:
      'Understanding realistic market expectations helps both sellers and buyers move forward confidently. Discuss your vehicle details with us for straightforward pricing consultation.',
    previewImage: '/images/buses/nnl-blue-thumb.webp',
    previewTitle: 'NNL',
    ctaMessage:
      'Hello, I would like consultation regarding the expected selling value of my used bus.',
  },
  {
    number: '04',
    title: 'Buyer and Seller Connection',
    summary:
      'Connect interested buyers and sellers directly for smooth, convenient discussions.',
    details:
      'We bridge the gap between bus owners seeking the right buyer and operators searching for dependable vehicles — saving time and enabling clear, direct communication.',
    previewImage: '/images/buses/ats-thangaratham-thumb.webp',
    previewTitle: 'ATS — Thangaratham',
    ctaMessage:
      'Hello, I would like assistance connecting with a serious buyer or seller for a used bus.',
  },
  {
    number: '05',
    title: 'Transaction Guidance',
    summary:
      'Provide steady assistance throughout the buying and selling process from inquiry to handover.',
    details:
      'From initial enquiry and vehicle discussions through final agreement and handover, we stay reachable via phone and WhatsApp to support both sides clearly at every step.',
    previewImage: '/images/buses/thillainayaki-thumb.webp',
    previewTitle: 'Thillainayaki',
    ctaMessage:
      'Hello, I would like guidance regarding a used bus buying or selling transaction.',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Contact Us',
    description:
      'Reach out directly through Phone, WhatsApp, Instagram, or Facebook to start the conversation.',
  },
  {
    number: '02',
    title: 'Share Your Bus Details',
    description:
      'Send clear photographs along with the model, registration year, condition, and expected price.',
  },
  {
    number: '03',
    title: 'Consultation',
    description:
      'Discuss your vehicle openly and receive straightforward guidance on market positioning and pricing.',
  },
  {
    number: '04',
    title: 'Find the Right Buyer',
    description:
      'Get connected directly with genuinely interested buyers suited to your vehicle category.',
  },
  {
    number: '05',
    title: 'Complete the Sale',
    description:
      'Finalize the handover smoothly once both parties mutually agree on the terms.',
  },
];
