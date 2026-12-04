// Company-wide contact used by the floating buttons on general pages.
// Override with NEXT_PUBLIC_COMPANY_PHONE / NEXT_PUBLIC_COMPANY_WHATSAPP.
// The default is Hotel Finch Grand's reservation number, the only verified one so far.
export const siteConfig = {
  phone: process.env.NEXT_PUBLIC_COMPANY_PHONE ?? '9289977124',
  whatsApp: process.env.NEXT_PUBLIC_COMPANY_WHATSAPP ?? '9289977124',
}

/** Indian number in international form without "+", from any formatting. */
export const intl = (number: string) => `91${number.replace(/\D/g, '').slice(-10)}`
