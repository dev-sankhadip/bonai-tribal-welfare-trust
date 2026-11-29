const siteUrl = import.meta.env?.VITE_SITE_URL || 'https://example.org';

export const site = {
  name: 'Bonai Tribal Welfare Development Trust',
  shortName: 'Bonai Trust',
  region: 'Bonai, Sabang, West Midnapore, West Bengal, India',
  siteUrl: siteUrl.replace(/\/$/, ''),
  description:
    'Bonai Tribal Welfare Development Trust is based in Bonai, West Bengal. Its stated charitable objects include education, health, livelihoods, heritage and community development.',
  guidingPrinciple: 'Empowering Communities, Preserving Heritage, Building Sustainable Futures.',
  contact: {
    phone: '9434805661',
    email: 'bonaitribalweldevtrust@gmail.com',
  },
  address: {
    village: 'Bonai',
    policeStation: 'Sabang',
    district: 'West Midnapore',
    state: 'West Bengal',
    postalCode: '721467',
    country: 'India',
  },
};

export const navigation = [
  { label: 'About us', to: '/about' },
  { label: 'Focus areas', to: '/focus-areas' },
  { label: 'Projects', to: '/projects' },
  { label: 'Our impact', to: '/impact' },
  { label: 'Gallery', to: '/gallery' },
];
