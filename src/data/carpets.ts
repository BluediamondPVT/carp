export interface CarpetItem {
  id: number;
  title: string;
  category: "silk" | "tufted" | "persian" | "turkish" | "custom" | "wall-to-wall" | "shaggy";
  categoryLabel: string;
  badge: string;
  material: string;
  image: string;
  description: string;
  knotDensity?: string;
  featured?: boolean;
}

// Map of categories and specific metadata for all 58 client carpets
export const carpets: CarpetItem[] = Array.from({ length: 58 }, (_, i) => {
  const id = i + 1;
  const image = `/assets/img/carpet-client/carpet-${id}.jpg`;

  // Curated category distributions based on client WhatsApp inventory
  if (id === 1 || id === 3 || id === 7 || id === 13 || id === 19 || id === 25 || id === 31 || id === 37 || id === 43 || id === 49 || id === 55) {
    return {
      id,
      title: id === 1 ? "Royal Kashmiri Silk Medallion" : `Imperial Kashmiri Silk Rug #${id}`,
      category: "silk",
      categoryLabel: "Kashmiri Silk",
      badge: "100% Mulberry Silk",
      material: "Pure Mulberry Silk",
      image,
      knotDensity: "350-400 KPSI",
      description: "Hand-knotted on traditional village pit-looms with intricate floral medallion patterns and natural dual-luster sheen.",
      featured: id <= 12
    };
  }

  if (id === 2 || id === 8 || id === 14 || id === 20 || id === 26 || id === 32 || id === 38 || id === 44 || id === 50 || id === 56) {
    return {
      id,
      title: id === 2 ? "Modern Abstract Hand-Tufted Rug" : `Contemporary Hand-Tufted Wool #${id}`,
      category: "tufted",
      categoryLabel: "Hand-Tufted Wool",
      badge: "NZ Virgin Wool",
      material: "100% New Zealand Wool",
      image,
      knotDensity: "High Density Tuft",
      description: "Plush New Zealand virgin wool tufted by master artisans with carved dimensional contours for modern luxury homes.",
      featured: id <= 12
    };
  }

  if (id === 4 || id === 10 || id === 16 || id === 22 || id === 28 || id === 34 || id === 40 || id === 46 || id === 52 || id === 58) {
    return {
      id,
      title: id === 4 ? "Bespoke Curved Rug (Aada-Teda)" : `Custom Shaped Irregular Rug #${id}`,
      category: "custom",
      categoryLabel: "Customized Shapes",
      badge: "Aada-Teda Sizing",
      material: "Wool / Silk Blend",
      image,
      knotDensity: "Bespoke Contour",
      description: "Custom-molded to fit curved staircases, bay corners, polygon layouts, and unconventional interior floorplans.",
      featured: id <= 12
    };
  }

  if (id === 5 || id === 11 || id === 17 || id === 23 || id === 29 || id === 35 || id === 41 || id === 47 || id === 53) {
    return {
      id,
      title: id === 5 ? "Timeless Persian Heritage Rug" : `Vintage Persian Floral Weave #${id}`,
      category: "persian",
      categoryLabel: "Iranian & Persian",
      badge: "Antique Motif",
      material: "Hand-Spun Wool & Silk",
      image,
      knotDensity: "300 KPSI",
      description: "Timeless antique floral motifs dyed with organic vegetable extracts, offering lifetime durability and heirloom charm.",
      featured: id <= 12
    };
  }

  if (id === 6 || id === 12 || id === 18 || id === 24 || id === 30 || id === 36 || id === 42 || id === 48 || id === 54) {
    return {
      id,
      title: id === 6 ? "Luxury Wall-to-Wall Fitted Carpet" : `Broadloom Wall-to-Wall Weave #${id}`,
      category: "wall-to-wall",
      categoryLabel: "Wall-to-Wall Fitted",
      badge: "Commercial & Villa",
      material: "Heavy-Duty Wool / Nylon",
      image,
      knotDensity: "Seamless Broadloom",
      description: "Tailored full-room floor carpeting with acoustic sound dampening, heavy foot-traffic resilience and plush underfoot cushioning.",
      featured: id <= 12
    };
  }

  // Turkish & Shaggy remaining
  return {
    id,
    title: `Turkish Royal Plush Weave #${id}`,
    category: "turkish",
    categoryLabel: "Turkish Carpets",
    badge: "Plush Texture",
    material: "Fine Blended Wool & Bamboo Silk",
    image,
    knotDensity: "Dense Weft",
    description: "Soft plush texture combining royal geometric borders with contemporary neutral palettes for understated opulence.",
    featured: id <= 12
  };
});
