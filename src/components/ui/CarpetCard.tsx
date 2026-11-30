"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { CarpetItem } from "@/data/carpets";
import { getWhatsAppUrl } from "@/data/siteConfig";
import { MessageSquare, Ruler, Gem } from "lucide-react";

interface CarpetCardProps {
  carpet: CarpetItem;
  onZoom?: (carpet: CarpetItem) => void;
}

export default function CarpetCard({ carpet, onZoom }: CarpetCardProps) {
  const quoteMsg = `Hello Bhadohi Carpet Centre, I am inquiring about "${carpet.title}" (Item #${carpet.id}). Please share quote and availability.`;

  return (
    <div className="luxury-card overflow-hidden group flex flex-col justify-between h-full bg-[#181818] border border-neutral-800 hover:border-[#CAA05C]/50 transition-all duration-300">
      {/* Image Thumbnail */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-900 cursor-pointer" onClick={() => onZoom && onZoom(carpet)}>
        <Image
          src={carpet.image}
          alt={carpet.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

        {/* Badge */}
        <span className="absolute top-3 left-3 bg-[#CAA05C] text-[#121212] font-semibold text-[11px] px-2.5 py-0.5 rounded shadow">
          {carpet.badge}
        </span>

        {/* Quick Zoom Pill */}
        <span className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-sm text-neutral-200 text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
          Click to Zoom
        </span>
      </div>

      {/* Card Body */}
      <div className="p-5 flex flex-col flex-1 justify-between">
        <div>
          <span className="text-[11px] font-semibold tracking-wider uppercase text-[#CAA05C] block mb-1">
            {carpet.categoryLabel}
          </span>
          <h3 className="font-serif text-lg font-semibold text-white group-hover:text-[#CAA05C] transition-colors line-clamp-1 mb-2">
            {carpet.title}
          </h3>
          <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed mb-4">
            {carpet.description}
          </p>
        </div>

        {/* Bottom Specs & Action */}
        <div className="pt-3 border-t border-neutral-800/80 flex items-center justify-between gap-2">
          <div className="flex items-center space-x-1 text-xs text-neutral-400">
            <Gem className="w-3.5 h-3.5 text-[#CAA05C]" />
            <span className="truncate max-w-[110px]">{carpet.material}</span>
          </div>

          <a
            href={getWhatsAppUrl(quoteMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1.5 bg-[#25D366]/15 hover:bg-[#25D366] text-[#25D366] hover:text-white font-medium text-xs px-3 py-1.5 rounded-full transition-all shrink-0"
          >
            <MessageSquare className="w-3.5 h-3.5 fill-current" />
            <span>Get Quote</span>
          </a>
        </div>
      </div>
    </div>
  );
}
