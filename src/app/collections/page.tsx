import React from "react";
import { Metadata } from "next";
import CollectionsClient from "@/components/ui/CollectionsClient";

export const metadata: Metadata = {
  title: "Carpet Collections & Varieties | Bhadohi Carpet Centre",
  description: "Browse authentic handcrafted carpet collections by Bhadohi Carpet Centre: Kashmiri Silk, Hand-Tufted Wool, Persian & Turkish Rugs, and Custom Sized Carpets.",
  openGraph: {
    title: "Carpet Collections | Bhadohi Carpet Centre - Handcrafted Luxury",
    description: "Explore pure Mulberry silk and New Zealand virgin wool carpets crafted by master weavers in Bhadohi. Request instant WhatsApp quotes.",
    images: ["/assets/img/carpet-client/carpet-1.jpg"]
  }
};

export default function CollectionsPage() {
  return (
    <div className="space-y-16 pt-28 pb-24">
      {/* Header Banner */}
      <section className="relative py-16 bg-[#181818] border-b border-neutral-800 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <span className="text-xs font-bold tracking-widest text-[#CAA05C] uppercase block">
            Direct Loom Catalog
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white leading-tight">
            Handcrafted Carpet Collections
          </h1>
          <p className="text-sm sm:text-base text-neutral-300 max-w-2xl mx-auto leading-relaxed">
            Pure Mulberry silk medallions, plush New Zealand wool rugs, and bespoke architectural floor coverings directly from our Bhadohi workshops.
          </p>
        </div>
      </section>

      {/* Interactive Catalog Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CollectionsClient />
      </section>
    </div>
  );
}
