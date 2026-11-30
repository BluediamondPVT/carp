"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { carpets, CarpetItem } from "@/data/carpets";
import { siteConfig, getWhatsAppUrl } from "@/data/siteConfig";
import CarpetCard from "@/components/ui/CarpetCard";
import { X, MessageSquare, Gem, ZoomIn } from "lucide-react";

export default function GalleryClient() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activeCarpet, setActiveCarpet] = useState<CarpetItem | null>(null);

  const filteredCarpets = useMemo(() => {
    if (selectedCategory === "all") return carpets;
    return carpets.filter((c) => c.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div>
      {/* Category Filter Pills */}
      <div className="flex items-center justify-center flex-wrap gap-2 mb-12">
        {siteConfig.categories.map((cat) => (
          <button
            key={cat.slug}
            onClick={() => setSelectedCategory(cat.slug)}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
              selectedCategory === cat.slug
                ? "bg-[#CAA05C] text-[#121212] font-semibold shadow-lg shadow-[#CAA05C]/20"
                : "bg-[#181818] text-neutral-300 hover:bg-neutral-800 border border-neutral-800"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Grid of Carpets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredCarpets.map((carpet) => (
          <CarpetCard
            key={carpet.id}
            carpet={carpet}
            onZoom={(c) => setActiveCarpet(c)}
          />
        ))}
      </div>

      {/* Lightbox Zoom Modal */}
      {activeCarpet && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-md">
          {/* Close button */}
          <button
            onClick={() => setActiveCarpet(null)}
            className="absolute top-5 right-5 p-2 rounded-full bg-neutral-800/80 text-white hover:bg-[#CAA05C] hover:text-black transition-colors z-50"
            aria-label="Close zoom modal"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Modal Container */}
          <div className="relative max-w-4xl w-full bg-[#181818] border border-[#CAA05C]/30 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]">
            {/* Image Preview */}
            <div className="relative w-full md:w-3/5 aspect-square md:aspect-auto min-h-[320px] bg-black">
              <Image
                src={activeCarpet.image}
                alt={activeCarpet.title}
                fill
                sizes="(max-width: 768px) 100vw, 60vw"
                className="object-contain p-2"
                priority
              />
            </div>

            {/* Info Sidebar */}
            <div className="p-6 md:p-8 flex flex-col justify-between w-full md:w-2/5 overflow-y-auto">
              <div>
                <span className="text-xs font-bold tracking-widest text-[#CAA05C] uppercase block mb-1">
                  {activeCarpet.categoryLabel}
                </span>
                <h3 className="font-serif text-2xl font-bold text-white mb-3">
                  {activeCarpet.title}
                </h3>
                <span className="inline-block bg-[#CAA05C]/20 border border-[#CAA05C]/40 text-[#CAA05C] text-xs font-semibold px-2.5 py-1 rounded mb-4">
                  {activeCarpet.badge}
                </span>

                <p className="text-sm text-neutral-300 leading-relaxed mb-6">
                  {activeCarpet.description}
                </p>

                <div className="space-y-3 py-4 border-t border-b border-neutral-800 text-xs">
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Material Purity:</span>
                    <span className="text-white font-medium">{activeCarpet.material}</span>
                  </div>
                  {activeCarpet.knotDensity && (
                    <div className="flex justify-between">
                      <span className="text-neutral-400">Knot Density / Tuft:</span>
                      <span className="text-white font-medium">{activeCarpet.knotDensity}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Origin:</span>
                    <span className="text-[#CAA05C] font-medium">Bhadohi, Uttar Pradesh</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-6">
                <a
                  href={getWhatsAppUrl(`Hello Bhadohi Carpet Centre, I am inquiring about "${activeCarpet.title}" (Item #${activeCarpet.id}). Please share high-res loom video clips and price quote.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full btn-gold !py-3 flex items-center justify-center space-x-2 text-sm"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-950 fill-emerald-950" />
                  <span>Inquire on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
