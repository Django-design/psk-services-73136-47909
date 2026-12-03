// Single source of truth for company details used in header, footer, forms and SEO.
// Fill in `address` and `registrationNo` when available; empty values are hidden in the UI.
export const COMPANY = {
  name: 'Best HR Solutions Pvt. Ltd.',
  short: 'Best HR Solutions',
  licence: '1190',
  registrationNo: '',
  email: 'admin@hrsolutions.com.np',
  whatsapp: '+9779743208282',
  phoneDisplay: '+977 974-3208282',
  city: 'Kathmandu, Nepal',
  address: '',
  site: 'https://hrsolutions.com.np',
} as const;

export const whatsappLink = (text = 'Hello Best HR Solutions, I would like to discuss a manpower requirement.') =>
  `https://wa.me/${COMPANY.whatsapp.replace('+', '')}?text=${encodeURIComponent(text)}`;
