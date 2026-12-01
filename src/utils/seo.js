import { site } from '../data/site.js';

export const prerenderedRoutes = [
  '/',
  '/about',
  '/focus-areas',
  '/projects',
  '/impact',
  '/gallery',
  '/get-involved',
  '/contact',
];

export const pageMetadata = {
  '/': {
    title: `${site.name} | Community-led development`,
    description:
      'Explore Bonai Tribal Welfare & Development Trust’s guiding principle, charitable objectives and initial priorities in Paschinbanga.',
  },
  '/about': {
    title: `About us | ${site.shortName}`,
    description:
      'Learn about the charitable purpose, guiding principle and initial area of operation described in the Trust Deed.',
  },
  '/focus-areas': {
    title: `Our focus areas | ${site.shortName}`,
    description:
      'Explore the Trust Deed’s charitable objectives in education, livelihoods, health, heritage, environment and community development.',
  },
  '/projects': {
    title: `Our projects | ${site.shortName}`,
    description:
      'Review initial development priorities named in the Trust Deed; active projects and outcomes are not documented here.',
  },
  '/impact': {
    title: `Our impact | ${site.shortName}`,
    description:
      'The supplied Trust Deed describes charitable objectives, not measured programme outcomes or impact figures.',
  },
  '/gallery': {
    title: `Gallery | ${site.shortName}`,
    description:
      'A visual introduction to the landscapes, learning and community life that inspire our work.',
  },
  '/get-involved': {
    title: `Get involved | ${site.shortName}`,
    description:
      'Find ways to connect with Bonai Tribal Welfare & Development Trust and support community-led development.',
  },
  '/contact': {
    title: `Contact us | ${site.shortName}`,
    description:
      'Get in touch with Bonai Tribal Welfare & Development Trust to share a question or explore working together.',
  },
  '/404': {
    title: `Page not found | ${site.shortName}`,
    description: 'The page you are looking for could not be found.',
  },
};

export function getPageMetadata(pathname) {
  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  return pageMetadata[normalizedPath] || pageMetadata['/404'];
}

export function canonicalUrl(pathname, origin = site.siteUrl) {
  const path = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  return `${origin.replace(/\/$/, '')}${path}`;
}
