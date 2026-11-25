// RE:SOLE — site configuration.
// Fill in REAL values here when they exist. Nothing below is invented:
// empty strings mean "not configured yet" and the UI handles that honestly.
export const SOCIAL_LINKS = [
  { id: 'instagram', label: 'Instagram', url: '' },
  { id: 'tiktok', label: 'TikTok', url: '' },
  { id: 'x', label: 'X / Twitter', url: '' },
  // Discord is only shown once a real invite link is configured.
  { id: 'discord', label: 'Discord', url: '', hideUntilConfigured: true },
];

// Official support inbox
export const CONTACT_EMAIL = 'resolekicks@gmail.com';
export const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}`;
