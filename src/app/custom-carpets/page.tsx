import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { siteConfig, getWhatsAppUrl } from "@/data/siteConfig";
import FaqAccordion from "@/components/ui/FaqAccordion";
import {
  Ruler,
  Compass,
  MessageSquare,
  CheckCircle2,
  ShieldCheck,
  Layers,
  ArrowRight
} from "lucide-react";

export const metadata: Metadata = {
  title: "Custom Carpets for Irregular & Curved Rooms (Aada-Teda) | Bhadohi Carpet Centre",
  description: "Bespoke carpets made to order in Bhadohi. Tailored shapes for curved walls, polygon layouts, staircases, and wall-to-wall fitted carpeting.",
  openGraph: {
    title: "Custom Carpets for Irregular & Curved Rooms | Bhadohi Carpet Centre",
    description: "Isme jo aada-teda hai wo customize hota hai. Direct manufacturer pricing for bespoke dimension carpets.",
    images: ["/assets/img/carpet-client/carpet-4.jpg"]
  }
};

const customFaqs = [
  {
    question: "Can you weave carpets for non-rectangular or curved ('aada-teda') room shapes?",
    answer: "Yes, absolutely! That is our signature specialty ('Isme jo aada-teda hai, wo customize hota hai'). Whether your room has curved walls, circular bay seating, diagonal fireplace cutouts, or L-shaped corridors, we weave to exact blueprint dimensions with millimeter-precise reinforced edge binding."
  },
  {
    question: "How do I take measurements for an irregular or curved room?",
    answer: "You can simply share a rough hand-drawn sketch with measurements, an architectural CAD floorplan, or connect with our master weavers on a WhatsApp video call. We guide you step-by-step on taking diagonal triangulation measurements."
  },
  {
    question: "What materials and pile heights can I choose for custom rugs?",
    answer: "You have complete freedom: pure Mulberry silk, 100% New Zealand virgin wool, bamboo silk, viscose, or durable blends. You can specify pile heights ranging from low profile (8mm) to ultra-plush high pile (25mm) or textured 3D multi-level carving."
  },
  {
    question: "What is the typical crafting timeline for a custom bespoke carpet?",
    answer: "Custom hand-tufted carpets typically take 2 to 4 weeks depending on size and carving intricacy. Hand-knotted silk heirloom rugs take 6 to 12 weeks. We provide regular photo and video progress updates directly from the village pit-looms."
  }
];

export default function CustomCarpetsPage() {
  return (
    <div className="space-y-24 sm:space-y-32 pt-28 pb-24">
      {/* 1. Header Banner */}
      <section className="relative py-16 bg-[#181818] border-b border-neutral-800 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <span className="text-xs font-bold tracking-widest text-[#CAA05C] uppercase block">
            Bespoke Architectural Weaving
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white leading-tight">
            Custom Carpets &amp; Wall-to-Wall
          </h1>
          <p className="text-sm sm:text-base text-neutral-300 max-w-2xl mx-auto leading-relaxed">
            Tailored carpet craftsmanship for non-standard room geometries, curved bay corners, staircase runners, and full wall-to-wall fitted carpeting.
          </p>
        </div>
      </section>

      {/* 2. Core Highlight: "Isme Jo Aada Teda Hai Wo Customize Hota Hai" */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6">
            <span className="text-xs font-bold tracking-widest text-[#CAA05C] uppercase block">
              Precision Floor Architecture
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
              Carpets Tailored To Any Dimension — <br />
              <span className="text-[#CAA05C]">Including Irregular (&quot;Aada-Teda&quot;) Spaces</span>
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              Standard retail showrooms only stock standard rectangular rugs (5x7, 8x10, 9x12). But luxury villas, modern architectural apartments, and duplexes feature curved corridors, spiral staircases, and polygon drawing rooms.
            </p>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              At Bhadohi Carpet Centre, our generational master weavers craft every bespoke carpet from scratch on adaptable loom frames, guaranteeing that your rug hugs every curve and diagonal angle seamlessly.
            </p>

            <div className="pt-4 grid grid-cols-2 gap-4 text-xs font-medium text-neutral-300">
              <div className="bg-[#181818] p-4 rounded-xl border border-neutral-800 flex items-center space-x-2.5">
                <Compass className="w-5 h-5 text-[#CAA05C] shrink-0" />
                <span>Any Curved Geometry</span>
              </div>
              <div className="bg-[#181818] p-4 rounded-xl border border-neutral-800 flex items-center space-x-2.5">
                <Ruler className="w-5 h-5 text-[#CAA05C] shrink-0" />
                <span>Millimeter Precision</span>
              </div>
            </div>
          </div>

          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#CAA05C]/30 shadow-2xl">
            <Image
              src="/assets/img/carpet-client/carpet-4.jpg"
              alt="Bespoke Aada-Teda Carpet"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* 3. 4-Step Custom Order Process */}
      <section className="bg-[#181818] border-y border-neutral-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-widest text-[#CAA05C] uppercase block mb-2">
              Simple 4-Step Process
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              How to Order Your Custom Carpet
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#121212] p-6 rounded-xl border border-neutral-800 space-y-3 relative">
              <span className="w-8 h-8 rounded-full bg-[#CAA05C] text-[#121212] font-bold text-sm flex items-center justify-center">
                1
              </span>
              <h4 className="text-base font-semibold text-white">Space &amp; Blueprint</h4>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Share your room measurements, rough sketch, or architect CAD plan directly on WhatsApp.
              </p>
            </div>

            <div className="bg-[#121212] p-6 rounded-xl border border-neutral-800 space-y-3 relative">
              <span className="w-8 h-8 rounded-full bg-[#CAA05C] text-[#121212] font-bold text-sm flex items-center justify-center">
                2
              </span>
              <h4 className="text-base font-semibold text-white">Fiber &amp; Pile Height</h4>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Choose pure Mulberry silk, New Zealand virgin wool, viscose, or blend with your preferred pile thickness.
              </p>
            </div>

            <div className="bg-[#121212] p-6 rounded-xl border border-neutral-800 space-y-3 relative">
              <span className="w-8 h-8 rounded-full bg-[#CAA05C] text-[#121212] font-bold text-sm flex items-center justify-center">
                3
              </span>
              <h4 className="text-base font-semibold text-white">Pattern &amp; Dyes</h4>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Review and approve the digitized loom graph, color swatches, and contour carvings before weaving.
              </p>
            </div>

            <div className="bg-[#121212] p-6 rounded-xl border border-neutral-800 space-y-3 relative">
              <span className="w-8 h-8 rounded-full bg-[#CAA05C] text-[#121212] font-bold text-sm flex items-center justify-center">
                4
              </span>
              <h4 className="text-base font-semibold text-white">Loom Weaving &amp; Delivery</h4>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Master weavers handcraft your carpet with reinforced edge-binding and dispatch safely to your doorstep.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Wall-to-Wall Fitted Carpets */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#CAA05C]/30 shadow-2xl order-2 lg:order-1">
            <Image
              src="/assets/img/carpet-client/carpet-6.jpg"
              alt="Wall to Wall Fitted Carpets"
              fill
              className="object-cover"
            />
          </div>

          <div className="space-y-6 order-1 lg:order-2">
            <span className="text-xs font-bold tracking-widest text-[#CAA05C] uppercase block">
              Commercial &amp; Villa Suites
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
              Wall-to-Wall Luxury Fitted Carpets
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              Designed for luxury master bedrooms, executive boardroom suites, home theaters, and hotel banquet halls. Wall-to-wall carpeting provides complete acoustic sound-dampening, thermal insulation, and uninterrupted foot comfort.
            </p>

            <ul className="space-y-2 text-xs sm:text-sm text-neutral-300">
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#CAA05C]" />
                <span>Heavy foot-traffic durability with high tuft density</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#CAA05C]" />
                <span>Zero seam visibility with master broadloom fitting</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#CAA05C]" />
                <span>Stain-resistant and eco-friendly natural fiber grading</span>
              </li>
            </ul>

            <div className="pt-2">
              <a
                href={getWhatsAppUrl("Hello Bhadohi Carpet Centre, I need a quote for wall-to-wall fitted carpeting for my space.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold !py-3 !px-7 text-sm"
              >
                <MessageSquare className="w-4 h-4 text-emerald-950 fill-emerald-950" />
                <span>Inquire for Wall-to-Wall</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Custom FAQs Accordion */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-bold tracking-widest text-[#CAA05C] uppercase block mb-2">
            Got Questions?
          </span>
          <h2 className="font-serif text-3xl font-bold text-white">
            Custom Carpet FAQs
          </h2>
        </div>

        <FaqAccordion faqs={customFaqs} />
      </section>
    </div>
  );
}
