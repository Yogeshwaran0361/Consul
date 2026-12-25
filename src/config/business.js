export const BUSINESS = {
  name: 'Sri Sabari Bus Consulting Karaikudi',
  shortName: 'SRI SABARI',
  subtitle: 'BUS CONSULTING · KARAIKUDI',
  address: 'V.O.C Road, Karaikudi',
  regionLabel: 'V.O.C Road, Karaikudi, Sivaganga District, Tamil Nadu',
  owner: {
    name: 'K. SABARI',
    qualification: 'DME',
    displayName: 'K. SABARI, DME',
    photo: '/images/owner/k-sabari.webp',
    video: '/videos/owner-message.mp4',
    videoPoster: '/videos/owner-message-poster.webp',
    videoDuration: '0:19',
  },
  mobileDisplay: '+91 95979 77336',
  telHref: 'tel:+919597977336',
  whatsappNumber: '919597977336',
  instagramHandle: '@srisabaribusconsultingkkdipdkt',
  instagramUrl:
    'https://www.instagram.com/srisabaribusconsultingkkdipdkt/',
  facebookUrl: 'https://www.facebook.com/share/1Qa2LR2ycP/',
  description:
    'Sri Sabari Bus Consulting Karaikudi (V.O.C Road, Karaikudi, Sivaganga District, Tamil Nadu) — professional used bus buying, selling and consultancy connecting the right buses with the right people.',
  messages: {
    default:
      'Hello, I visited your bus consultancy website and would like to know more about your bus buying and selling services.',
    sellBus:
      'Hello, I would like to sell my used bus. Please help me with the consultation and valuation process.',
    buyBus:
      'Hello, I am looking to buy a used bus. Please share suitable available options and guidance.',
  },
};

export function getWhatsAppUrl(message = BUSINESS.messages.default) {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildSellEnquiryMessage(form) {
  const lines = [
    'Hello Sri Sabari Bus Consulting,',
    'I would like to SELL my used bus. Here are the details:',
    '',
    `Name: ${form.name.trim()}`,
    `Mobile: ${form.mobile.trim()}`,
    `Bus Manufacturer: ${form.manufacturer.trim()}`,
    `Bus Model: ${form.model.trim()}`,
    `Registration Year: ${form.year.trim()}`,
    `Expected Price: ${form.expectedPrice.trim()}`,
    `Bus Condition: ${form.condition.trim()}`,
  ];

  if (form.details.trim()) {
    lines.push(`Additional Details: ${form.details.trim()}`);
  }

  lines.push('', 'Please guide me with valuation and the next steps.');
  return lines.join('\n');
}

export function buildBuyEnquiryMessage(form) {
  const lines = [
    'Hello Sri Sabari Bus Consulting,',
    'I am looking to BUY a used bus. Here are my requirements:',
    '',
    `Name: ${form.name.trim()}`,
    `Mobile: ${form.mobile.trim()}`,
    `Preferred Bus Type: ${form.busType.trim()}`,
    `Budget: ${form.budget.trim()}`,
    `Preferred Manufacturer: ${form.preferredManufacturer.trim()}`,
  ];

  if (form.requirements.trim()) {
    lines.push(`Additional Requirements: ${form.requirements.trim()}`);
  }

  lines.push('', 'Please connect me with suitable options.');
  return lines.join('\n');
}

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'success-stories', label: 'Success Stories' },
  { id: 'sold-buses', label: 'Sold Buses' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'contact', label: 'Contact' },
];
