// Single source of truth for site-wide configuration.

export const SITE = {
  name: 'The Crux',
  brand: 'The Crux',
  domain: 'thecruxco.com',
  url: 'https://thecruxco.com',
  tagline: 'Cut through the noise.',
  description:
    'The Crux: hands-on professional courses with a verifiable certificate, a daily read on India and the world, and a Sunday lifestyle essay.',
  email: 'hello@thecruxco.com',
  location: 'India',
} as const;

// Brand colours referenced in non-CSS contexts.
export const COLOURS = {
  ink: '#0E0E0E',
  paper: '#FBFAF7',
  accent: '#6F1D1B',
} as const;
