import React from "react";
import { Metadata } from "next";
import GalleryClient from "@/components/ui/GalleryClient";

export const metadata: Metadata = {
  title: "Photo Lookbook & Gallery | 58 Authentic Weaves | Bhadohi Carpet Centre",
  description: "Explore all 58 authentic handcrafted carpet creations photographed directly at our Bhadohi workshops. Kashmiri silk, hand-tufted wool & bespoke irregular rugs.",
  openGraph: {
    title: "58-Carpet HD Photo Lookbook | Bhadohi Carpet Centre",
    description: "Inspect high-resolution weave details, knot density, and authentic textures directly from our Bhadohi loom houses.",
    images: ["/assets/img/carpet-client/carpet-1.jpg"]
  }
};

export default function GalleryPage() {
  return (
    <div className="space-y-16 pt-28 pb-24">
      {/* Header Banner */}
      <section className="relative py-16 bg-[#181818] border-b border-neutral-800 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <span className="text-xs font-bold tracking-widest text-[#CAA05C] uppercase block">
            Real Artisan Weaves
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white leading-tight">
            Complete Artisan Lookbook (58 Creations)
          </h1>
          <p className="text-sm sm:text-base text-neutral-300 max-w-2xl mx-auto leading-relaxed">
            Every carpet pictured below represents hours of meticulous hand-knotting, tufting, and herbal finishing at our Bhadohi workshops. Click on any photo to inspect high-resolution weave details, or message us directly on WhatsApp.
          </p>
        </div>
      </section>

      {/* Interactive Gallery Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <GalleryClient />
      </section>
    </div>
  );
}
