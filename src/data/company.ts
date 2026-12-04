// Single source of truth for company details used in header, footer, forms and SEO.
// Fill in `address` and `registrationNo` when available; empty values are hidden in the UI.
export const COMPANY = {
  name: 'Best HR Solutions Pvt. Ltd.',
  short: 'Best HR Solutions',
  licence: '1190',
  registrationNo: '',
  email: 'admin@hrsolutions.com.np',
  whatsapp: '+9779829997364',
  phoneDisplay: '+977 982-9997364',
  city: 'Kathmandu, Nepal',
  address: '',
  site: 'https://hrsolutions.com.np',
} as const;

export const whatsappLink = (text = 'Hello Best HR Solutions, I would like to discuss a manpower requirement.') =>
  `https://wa.me/${COMPANY.whatsapp.replace('+', '')}?text=${encodeURIComponent(text)}`;

export const withBrand = (title: string) =>
  title.includes(COMPANY.short) ? title : `${title} | ${COMPANY.short}`;
