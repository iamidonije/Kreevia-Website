/**
 * Centralized Kreevia brand configuration using the supplied logo variations,
 * extracted brand gold (#FDB415), and Abuja WhatsApp Business contact details.
 */
export const BRAND_CONFIG = {
  name: 'Kreevia',
  logos: {
    /** Amber mark + white wordmark + amber dot (primary lockup on charcoal black) */
    primaryOnDark: '/assets/aistudio/4_595831b6.png',
    /** White mark + white wordmark + amber dot */
    whiteOnDark: '/assets/aistudio/3_a86808dd.png',
    /** Black mark + black wordmark + amber dot (for light contexts) */
    primaryOnLight: '/assets/aistudio/2_221985c6.png',
    /** Standalone amber icon mark */
    iconAmber: '/assets/aistudio/8_fa3954a5.png',
    /** Standalone white icon mark on black */
    iconWhiteOnBlack: '/assets/aistudio/9_fb4e7689.png',
  },
  colors: {
    charcoal: '#121214',
    charcoalElevated: '#18181B',
    brandGold: '#FDB415',
    brandGoldHover: '#E5A00D',
  },
  location: {
    city: 'Abuja',
    country: 'Nigeria',
    district: 'Wuse II, Abuja, FCT',
    timezone: 'WAT (UTC+1)',
    hours: 'Monday – Friday, 8:30 AM – 6:00 PM WAT',
  },
  contact: {
    email: 'hello@kreevia.com',
    phone: '+234 915 765 2399',
    phoneHref: 'tel:+2349157652399',
    whatsappNumber: '2349157652399',
  },
} as const;
