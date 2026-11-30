"use client";

import React, { useState, useMemo } from "react";
import { carpets, CarpetItem } from "@/data/carpets";
import { siteConfig } from "@/data/siteConfig";
import CarpetCard from "@/components/ui/CarpetCard";
import { Search, Gem, Feather, Ruler, MessageSquare, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function CollectionsClient() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filtered = useMemo(() => {
    return carpets.filter((carpet) => {
      const matchesCategory =
        selectedCategory === "all" || carpet.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        carpet.title.toLowerCase().includes(q) ||
        carpet.material.toLowerCase().includes(q) ||
        carpet.categoryLabel.toLowerCase().includes(q) ||
        carpet.description.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      {/* Sidebar Filters */}
      <div className="space-y-6">
        {/* Search Input */}
        <div className="bg-[#181818] border border-neutral-800 rounded-xl p-5">
          <h3 className="font-serif text-base font-semibold text-white mb-3 flex items-center space-x-2">
            <Search className="w-4 h-4 text-[#CAA05C]" />
            <span>Search Collections</span>
          </h3>
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="e.g. Silk, Abstract, Aada-Teda..."
              className="w-full bg-[#121212] border border-neutral-700 rounded-lg pl-3 pr-8 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#CAA05C]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-2.5 text-xs text-neutral-400 hover:text-white"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Categories */}
        <div className="bg-[#181818] border border-neutral-800 rounded-xl p-5">
          <h3 className="font-serif text-base font-semibold text-white mb-3 border-l-2 border-[#CAA05C] pl-2.5">
            Carpet Varieties
          </h3>
          <ul className="space-y-1 text-xs">
            {siteConfig.categories.map((cat) => {
              const isSelected = selectedCategory === cat.slug;
              return (
                <li key={cat.slug}>
                  <button
                    onClick={() => setSelectedCategory(cat.slug)}
                    className={`w-full text-left px-3 py-2 rounded-md transition-colors flex items-center justify-between ${
                      isSelected
                        ? "bg-[#CAA05C]/15 text-[#CAA05C] font-semibold"
                        : "text-neutral-300 hover:bg-neutral-800/60 hover:text-white"
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span className="text-[10px] text-neutral-500">
                      ({cat.slug === "all" ? carpets.length : carpets.filter(c => c.category === cat.slug).length})
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Factory Pricing Guarantee Box */}
        <div className="bg-gradient-to-br from-[#1c1a16] to-[#121212] border border-[#CAA05C]/30 rounded-xl p-5 space-y-3">
          <div className="flex items-center space-x-2 text-[#CAA05C]">
            <Gem className="w-5 h-5 text-[#CAA05C]" />
            <span className="font-serif text-sm font-bold tracking-wide">Direct Factory Rates</span>
          </div>
          <p className="text-xs text-neutral-400 leading-relaxed">
            Eliminate wholesale & showroom margins. Save 40%–60% directly from Bhadohi loom workshops.
          </p>
          <Link
            href="/contact"
            className="w-full btn-outline-gold !py-2 text-xs flex items-center justify-center"
          >
            Request Rate Card
          </Link>
        </div>

        {/* Weaving Checklist */}
        <div className="bg-[#181818] border border-neutral-800 rounded-xl p-5 space-y-3 text-xs">
          <h4 className="font-serif text-sm font-semibold text-white mb-2">Artisan Guarantee</h4>
          <div className="space-y-2 text-neutral-300">
            <div className="flex items-start space-x-2">
              <ShieldCheck className="w-4 h-4 text-[#CAA05C] shrink-0 mt-0.5" />
              <span>100% Genuine Mulberry Silk & NZ Virgin Wool</span>
            </div>
            <div className="flex items-start space-x-2">
              <Ruler className="w-4 h-4 text-[#CAA05C] shrink-0 mt-0.5" />
              <span>Bespoke Sizing for Irregular (Aada-Teda) Rooms</span>
            </div>
            <div className="flex items-start space-x-2">
              <Feather className="w-4 h-4 text-[#CAA05C] shrink-0 mt-0.5" />
              <span>Non-toxic natural vegetable and herbal river wash</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="lg:col-span-3 space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-neutral-800 text-xs text-neutral-400">
          <span>
            Showing <strong className="text-white">{filtered.length}</strong> creations
            {selectedCategory !== "all" && ` in ${siteConfig.categories.find(c => c.slug === selectedCategory)?.name}`}
          </span>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="text-[#CAA05C] hover:underline"
            >
              Clear search &quot;{searchQuery}&quot;
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20 bg-[#181818] rounded-xl border border-neutral-800">
            <p className="text-neutral-400 text-sm mb-4">No carpets matched your search or filter.</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
              }}
              className="btn-gold !py-2 !px-6 text-xs"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filtered.map((carpet) => (
              <CarpetCard key={carpet.id} carpet={carpet} />
            ))}
          </div>
        )}

        {/* Lookbook / Custom Callout */}
        <div className="mt-12 p-8 bg-[#181818] border border-neutral-800 rounded-2xl text-center space-y-4">
          <h3 className="font-serif text-xl font-bold text-white">
            Need an Irregular Aada-Teda Cut or Wall-to-Wall Fitting?
          </h3>
          <p className="text-sm text-neutral-400 max-w-xl mx-auto">
            From curved staircases and polygon rooms to commercial banquet halls, our weavers craft custom dimensions with millimeter accuracy.
          </p>
          <div className="flex justify-center gap-4 flex-wrap pt-2">
            <Link href="/custom-carpets" className="btn-gold text-sm">
              Explore Custom Sizing
            </Link>
            <Link href="/gallery" className="btn-outline-gold text-sm">
              View All 58 Lookbook Photos
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
