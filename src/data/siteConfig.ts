/**
 * Bhadohi Carpet Centre - Global Site Configuration
 * Update phone, address, or social links here to reflect site-wide.
 */
export const siteConfig = {
  name: "Bhadohi Carpet Centre",
  legalName: "Bhadohi Carpet Centre",
  tagline: "Handcrafted Luxury • Since Generations",
  description: "Direct manufacturers of authentic handcrafted luxury carpets, Kashmiri silk rugs, hand-tufted wool carpets, and custom irregular (aada-teda) shaped rugs from Bhadohi, Uttar Pradesh.",
  url: "https://bhadohicarpetcentre.in",
  
  // WhatsApp Configuration (Change number here to update everywhere)
  whatsappNumber: "919876543210", // 10 or 12 digit format with country code
  
  contact: {
    phoneDisplay: "+91 98765 43210",
    email: "info@bhadohicarpetcentre.in",
    address: {
      street: "Main Carpet Bazaar, Near Railway Station",
      city: "Bhadohi",
      state: "Uttar Pradesh",
      postalCode: "221401",
      country: "India",
      label: "Bhadohi, Uttar Pradesh - 221401, India (The Carpet Capital)"
    },
    geo: {
      latitude: "25.394380",
      longitude: "82.529851"
    }
  },

  socials: {
    facebook: "https://facebook.com/bhadohicarpetcentre",
    instagram: "https://instagram.com/bhadohicarpetcentre",
    whatsapp: "https://wa.me/919876543210"
  },

  navLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Collections", href: "/collections" },
    { label: "Custom Carpets", href: "/custom-carpets" },
    { label: "Gallery", href: "/gallery" },
    { label: "Craftsmanship", href: "/craftsmanship" },
    { label: "Contact", href: "/contact" }
  ],

  categories: [
    { slug: "all", name: "All Varieties", count: 58 },
    { slug: "silk", name: "Kashmiri Silk", count: 14 },
    { slug: "tufted", name: "Hand-Tufted Wool", count: 16 },
    { slug: "persian", name: "Persian & Turkish", count: 10 },
    { slug: "custom", name: "Custom Shapes (Aada-Teda)", count: 8 },
    { slug: "wall-to-wall", name: "Wall-to-Wall Fitted", count: 6 },
    { slug: "shaggy", name: "Shaggy Deep Pile", count: 4 }
  ]
};

/**
 * Helper to generate direct WhatsApp chat links with prefilled messages
 */
export function getWhatsAppUrl(customMessage?: string): string {
  const defaultMsg = "Hello Bhadohi Carpet Centre, I am interested in your handcrafted luxury carpets.";
  const msg = customMessage || defaultMsg;
  const num = siteConfig.whatsappNumber.replace(/[^0-9]/g, '');
  return `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
}
