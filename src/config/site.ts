// Single source of truth for site-wide configuration.

export const SITE = {
  name: 'The Crux',
  brand: 'The Crux',
  domain: 'thecruxco.com',
  url: 'https://thecruxco.com',
  tagline: 'Cut through the noise.',
  description:
    'The Crux: hands-on courses with a verifiable certificate for professionals and students, a daily read on India and the world, and daily lifestyle blogs.',
  email: 'hello@thecruxco.com',
  location: 'India',
  city: 'Mumbai',
  // WhatsApp community invite link (https://chat.whatsapp.com/...).
  // The community widget and the Subscribe button stay hidden until this is set.
  community: '',
} as const;

// Brand colours referenced in non-CSS contexts.
export const COLOURS = {
  ink: '#0E0E0E',
  paper: '#FBFAF7',
  accent: '#6F1D1B',
} as const;
