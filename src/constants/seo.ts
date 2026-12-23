export const SITE_CONFIG = {
  name: "MedocBills",
  displayName: "MEDOCBILLS LLC",
  description:
    "MedocBills offers professional medical billing services, claim management, and healthcare revenue solutions. Simplify your billing process with our expert team.",
  shortDescription:
    "Professional medical billing services, claim management, and healthcare revenue solutions.",
  url: "https://www.medocbills.com",
  contact: {
    phone: "+1 201-371-3521",
    phoneE164: "tel:+12013713521",
    phoneDisplay: "(201) 371-3521",
    email: "info@medocbills.com",
    address: {
      streetAddress: "835 Wilshire Blvd, Ste 500 #513",
      addressLocality: "Los Angeles",
      addressRegion: "CA",
      postalCode: "90017",
      addressCountry: "US",
      full: "835 Wilshire Blvd, Ste 500 #513, Los Angeles, CA 90017",
    },
  },
  colors: {
    primary: "#096961",
    primaryDark: "#06514b",
    secondary: "#1B7C8C",
  },
  social: {
    facebook: "https://www.facebook.com/medocbills",
    linkedin: "https://www.linkedin.com/company/medocbills",
    instagram: "https://www.instagram.com/medocbills",
    twitter: "https://twitter.com/medocbills",
    youtube: "https://www.youtube.com/@medocbills",
  },
  logo: "https://www.medocbills.com/logo.png",
  ogImage: "https://www.medocbills.com/social-card",
  locale: "en_US",
  language: "en",
} as const;

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": SITE_CONFIG.url + "/#organization",
  name: SITE_CONFIG.name,
  alternateName: SITE_CONFIG.displayName,
  url: SITE_CONFIG.url,
  logo: SITE_CONFIG.logo,
  description: SITE_CONFIG.shortDescription,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE_CONFIG.contact.address.streetAddress,
    addressLocality: SITE_CONFIG.contact.address.addressLocality,
    addressRegion: SITE_CONFIG.contact.address.addressRegion,
    postalCode: SITE_CONFIG.contact.address.postalCode,
    addressCountry: SITE_CONFIG.contact.address.addressCountry,
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    telephone: SITE_CONFIG.contact.phone,
    email: SITE_CONFIG.contact.email,
    availableLanguage: ["English"],
  },
  sameAs: [
    SITE_CONFIG.social.facebook,
    SITE_CONFIG.social.linkedin,
    SITE_CONFIG.social.instagram,
    SITE_CONFIG.social.twitter,
  ],
};

// ============================================================================
// WEBSITE SCHEMA (Global)
// ============================================================================
export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_CONFIG.name,
  url: SITE_CONFIG.url,
  description: SITE_CONFIG.shortDescription,
  inLanguage: "en-US",
  publisher: { "@id": organizationSchema["@id"] },
};
