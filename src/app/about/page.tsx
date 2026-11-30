import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { siteConfig, getWhatsAppUrl } from "@/data/siteConfig";
import {
  Gem,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  MessageSquare,
  Award,
  Sparkles,
  Users
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Our Legacy & Grandfather's Heritage | Bhadohi Carpet Centre",
  description: "Discover the generational carpet weaving heritage of Bhadohi Carpet Centre. Four decades of pit-loom mastery, pure Mulberry silk, and Bhadohi GI Tag pride.",
  openGraph: {
    title: "About Our Legacy & Heritage | Bhadohi Carpet Centre",
    description: "Four decades and 3 generations of master carpet weaving direct from Bhadohi, India's Carpet Capital.",
    images: ["/assets/img/carpet-client/carpet-25.jpg"]
  }
};

export default function AboutPage() {
  return (
    <div className="space-y-24 sm:space-y-32 pt-28 pb-24">
      {/* 1. Header Banner */}
      <section className="relative py-16 sm:py-24 bg-[#181818] border-b border-neutral-800 text-center overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-4">
          <span className="text-xs font-bold tracking-widest text-[#CAA05C] uppercase block">
            Generations of Weaving Mastery
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Our Heritage &amp; Virasat
          </h1>
          <p className="text-sm sm:text-base text-neutral-300 max-w-2xl mx-auto leading-relaxed">
            From humble pit-looms in our grandfather&apos;s era to dressing India&apos;s most prestigious luxury homes and villas with authentic Bhadohi artistry.
          </p>
        </div>
      </section>

      {/* 2. The Story & Grandfather's Legacy */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#CAA05C]/30 shadow-2xl">
            <Image
              src="/assets/img/carpet-client/carpet-26.jpg"
              alt="Artisan weaving carpet on pit loom"
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="space-y-6">
            <span className="text-xs font-bold tracking-widest text-[#CAA05C] uppercase block">
              Dada Ji Ke Zamane Ki Virasat
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
              Preserving The Royal Art Of <br />
              <span className="text-[#CAA05C]">Authentic Bhadohi Weaving</span>
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              Bhadohi, nestled in Uttar Pradesh, has been known globally for centuries as the &quot;Carpet City of India&quot; and holds the prestigious Geographical Indication (GI) Tag.
            </p>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              Our business was born out of deep respect for this traditional craft. What started with our grandfather&apos;s traditional pit-looms (khadda) in local weaver villages has evolved into a premier direct-to-home manufacturing house that upholds uncompromising fiber purity and density.
            </p>

            <div className="pt-2 grid grid-cols-2 gap-4 border-t border-neutral-800 text-xs">
              <div>
                <span className="font-serif text-2xl font-bold text-[#CAA05C] block">100%</span>
                <span className="text-neutral-400">Mulberry Silk &amp; NZ Wool</span>
              </div>
              <div>
                <span className="font-serif text-2xl font-bold text-[#CAA05C] block">0%</span>
                <span className="text-neutral-400">Middlemen Commission</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Four Decades of Artistry Timeline */}
      <section className="bg-[#181818] border-y border-neutral-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-widest text-[#CAA05C] uppercase block mb-2">
              Our Journey
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Four Decades of Ancestral Artistry
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-[#121212] p-6 rounded-xl border border-neutral-800 space-y-3">
              <span className="font-serif text-xl font-bold text-[#CAA05C] block">1980s</span>
              <h4 className="text-base font-semibold text-white">Founding Looms</h4>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Grandfather established traditional pit-looms in Bhadohi villages, weaving traditional wool rugs.
              </p>
            </div>

            <div className="bg-[#121212] p-6 rounded-xl border border-neutral-800 space-y-3">
              <span className="font-serif text-xl font-bold text-[#CAA05C] block">1998</span>
              <h4 className="text-base font-semibold text-white">Kashmiri Silk</h4>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Pioneered high-density Mulberry silk hand-knotting with up to 400 knots per square inch.
              </p>
            </div>

            <div className="bg-[#121212] p-6 rounded-xl border border-neutral-800 space-y-3">
              <span className="font-serif text-xl font-bold text-[#CAA05C] block">2012</span>
              <h4 className="text-base font-semibold text-white">Bespoke Sizing</h4>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Introduced custom-shaped &quot;aada-teda&quot; weaving for non-standard curved and diagonal luxury room layouts.
              </p>
            </div>

            <div className="bg-[#121212] p-6 rounded-xl border border-neutral-800 space-y-3">
              <span className="font-serif text-xl font-bold text-[#CAA05C] block">Present</span>
              <h4 className="text-base font-semibold text-white">Direct-to-Customer</h4>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Delivering factory-rate heirloom floor art nationwide with live loom video consultations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Weaving Process (Cleaned from template) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-[#CAA05C] uppercase block mb-2">
            Artisan Craft
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
            Our Generational Weaving Process
          </h2>
          <p className="text-sm text-neutral-400 mt-2">
            Every carpet requires months of patience, ancestral mathematical graphing, and knot-by-knot dedication.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="luxury-card p-6 space-y-4">
            <div className="relative aspect-video rounded-lg overflow-hidden">
              <Image src="/assets/img/carpet-client/carpet-25.jpg" alt="Fiber Selection" fill className="object-cover" />
            </div>
            <span className="font-serif text-sm font-bold text-[#CAA05C]">01. Fiber Selection</span>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Hand-sorting 100% pure Mulberry silk and high-grade New Zealand virgin wool.
            </p>
          </div>

          <div className="luxury-card p-6 space-y-4">
            <div className="relative aspect-video rounded-lg overflow-hidden">
              <Image src="/assets/img/carpet-client/carpet-26.jpg" alt="Talim Graphing" fill className="object-cover" />
            </div>
            <span className="font-serif text-sm font-bold text-[#CAA05C]">02. Talim Graph &amp; Palette</span>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Master graphers map intricate medallions, bespoke dimensions, and natural organic dyes.
            </p>
          </div>

          <div className="luxury-card p-6 space-y-4">
            <div className="relative aspect-video rounded-lg overflow-hidden">
              <Image src="/assets/img/carpet-client/carpet-27.jpg" alt="Pit Loom Knotting" fill className="object-cover" />
            </div>
            <span className="font-serif text-sm font-bold text-[#CAA05C]">03. Pit-Loom Knotting</span>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Generational artisans tie up to 400 knots per sq. inch on authentic village khadda looms.
            </p>
          </div>

          <div className="luxury-card p-6 space-y-4">
            <div className="relative aspect-video rounded-lg overflow-hidden">
              <Image src="/assets/img/carpet-client/carpet-28.jpg" alt="Wash and Finish" fill className="object-cover" />
            </div>
            <span className="font-serif text-sm font-bold text-[#CAA05C]">04. Wash, Shearing &amp; Finish</span>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Natural herbal river wash for dual luster, dimensional hand-carving and reinforced edge binding.
            </p>
          </div>
        </div>
      </section>

      {/* 5. CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="p-10 sm:p-14 rounded-2xl bg-[#181818] border border-[#CAA05C]/30 space-y-6">
          <h2 className="font-serif text-3xl font-bold text-white">
            Experience Authentic Bhadohi Weaves
          </h2>
          <p className="text-sm text-neutral-400 max-w-xl mx-auto">
            Order an authentic heirloom Kashmiri silk or custom room-sized carpet directly from our looms.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <a
              href={getWhatsAppUrl("Hello Bhadohi Carpet Centre, I read your story and would like to order a carpet.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold text-sm"
            >
              <MessageSquare className="w-4 h-4 text-emerald-950 fill-emerald-950" />
              <span>Connect with Master Weavers</span>
            </a>
            <Link href="/gallery" className="btn-outline-gold text-sm">
              <span>View 58 Lookbook Photos</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
