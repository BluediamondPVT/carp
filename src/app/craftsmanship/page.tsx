import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { siteConfig, getWhatsAppUrl } from "@/data/siteConfig";
import {
  Gem,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Feather,
  Layers,
  MessageSquare,
  HelpCircle,
  ArrowRight
} from "lucide-react";

export const metadata: Metadata = {
  title: "The Art of Weaving & Craftsmanship | Bhadohi Carpet Centre",
  description: "Discover the ancient carpet weaving mastery of Bhadohi. Authentic pit-looms, Talim pattern graphing, Mulberry silk vs New Zealand wool, and knot count guides.",
  openGraph: {
    title: "Weaving Craftsmanship & Loom Art | Bhadohi Carpet Centre",
    description: "Generational pit-loom weaving, pure Mulberry silk grading, and carpet care guide direct from Bhadohi master weavers.",
    images: ["/assets/img/carpet-client/carpet-11.jpg"]
  }
};

export default function CraftsmanshipPage() {
  return (
    <div className="space-y-24 sm:space-y-32 pt-28 pb-24">
      {/* 1. Header Banner */}
      <section className="relative py-16 bg-[#181818] border-b border-neutral-800 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <span className="text-xs font-bold tracking-widest text-[#CAA05C] uppercase block">
            Ancient Bhadohi Tradition
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white leading-tight">
            Our Weaving Art &amp; Craftsmanship
          </h1>
          <p className="text-sm sm:text-base text-neutral-300 max-w-2xl mx-auto leading-relaxed">
            The alchemy of converting raw organic Mulberry silk and New Zealand wool into floor art that endures across generations.
          </p>
        </div>
      </section>

      {/* 2. Fiber Grading & Loom Architecture */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6">
            <span className="text-xs font-bold tracking-widest text-[#CAA05C] uppercase block">
              Fiber Purity &amp; Grading
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
              From Raw Fiber to <br />
              <span className="text-[#CAA05C]">Heirloom Masterpiece</span>
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              True luxury begins with the raw fiber. We use 100% pure Mulberry silk, renowned for its natural prism-like luster that shifts shades depending on the angle of light.
            </p>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              Our woolen rugs utilize New Zealand virgin wool, hand-spun and graded for long fiber staple length to guarantee zero shedding, ultra-soft foot-feel, and decades of resilient bounce.
            </p>

            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="bg-[#181818] p-4 rounded-xl border border-neutral-800 space-y-1">
                <span className="font-semibold text-white block flex items-center gap-1.5">
                  <Gem className="w-4 h-4 text-[#CAA05C]" />
                  Mulberry Silk (Zero Synthetic)
                </span>
                <span className="text-neutral-400">Natural thermal sheen &amp; ultra-fine knot capability.</span>
              </div>
              <div className="bg-[#181818] p-4 rounded-xl border border-neutral-800 space-y-1">
                <span className="font-semibold text-white block flex items-center gap-1.5">
                  <Feather className="w-4 h-4 text-[#CAA05C]" />
                  NZ Virgin Wool
                </span>
                <span className="text-neutral-400">Plush underfoot cushioning and high lanolin soil resistance.</span>
              </div>
            </div>
          </div>

          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#CAA05C]/30 shadow-2xl">
            <Image
              src="/assets/img/carpet-client/carpet-11.jpg"
              alt="Artisan loom craftsmanship"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* 3. The 4 Weaving Disciplines */}
      <section className="bg-[#181818] border-y border-neutral-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-widest text-[#CAA05C] uppercase block mb-2">
              Loom Techniques
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Understanding Authentic Rug Craft
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#121212] p-8 rounded-xl border border-neutral-800 space-y-4">
              <div className="w-12 h-12 rounded-lg bg-[#CAA05C]/20 border border-[#CAA05C]/40 flex items-center justify-center text-[#CAA05C]">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-white">Hand-Knotted Pit Loom</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                The apex of carpet artistry. Weavers individually tie up to 400 asymmetric Persian knots per square inch. An 8x10 ft silk carpet takes 4 to 6 months of daily mathematical precision.
              </p>
              <span className="text-xs text-[#CAA05C] font-semibold block pt-2">
                Lifespan: 80–100+ Years (Heirloom)
              </span>
            </div>

            <div className="bg-[#121212] p-8 rounded-xl border border-neutral-800 space-y-4">
              <div className="w-12 h-12 rounded-lg bg-[#CAA05C]/20 border border-[#CAA05C]/40 flex items-center justify-center text-[#CAA05C]">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-white">Hand-Tufted &amp; Carved</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Yarn is shot into an organic cotton scrim using pneumatic tools, backed with natural latex, and then hand-sheared with angled scissors to create 3D embossed contours.
              </p>
              <span className="text-xs text-[#CAA05C] font-semibold block pt-2">
                Lifespan: 15–25 Years (Modern Plush)
              </span>
            </div>

            <div className="bg-[#121212] p-8 rounded-xl border border-neutral-800 space-y-4">
              <div className="w-12 h-12 rounded-lg bg-[#CAA05C]/20 border border-[#CAA05C]/40 flex items-center justify-center text-[#CAA05C]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-white">Herbal River Wash</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Carpets undergo a traditional wash in Bhadohi waters treated with natural herbs and walnut rinds. This process eliminates loose fibers and locks in the carpet&apos;s distinctive royal luster.
              </p>
              <span className="text-xs text-[#CAA05C] font-semibold block pt-2">
                Pure Natural Luster Finish
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Carpet Care & Maintenance Guide */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-bold tracking-widest text-[#CAA05C] uppercase block mb-2">
            Carpet Care Secrets
          </span>
          <h2 className="font-serif text-3xl font-bold text-white">
            How to Preserve Lifelong Luster
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm">
          <div className="luxury-card p-6 space-y-2">
            <h4 className="font-semibold text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#CAA05C]" />
              Vacuuming Technique
            </h4>
            <p className="text-neutral-400 leading-relaxed">
              Vacuum in the direction of the pile grain using suction only (avoid harsh beater brush bars on pure silk fringes).
            </p>
          </div>

          <div className="luxury-card p-6 space-y-2">
            <h4 className="font-semibold text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#CAA05C]" />
              Spill Emergency
            </h4>
            <p className="text-neutral-400 leading-relaxed">
              Never rub liquid spills. Blot immediately with a clean dry cotton cloth from edge towards center to prevent stain spreading.
            </p>
          </div>

          <div className="luxury-card p-6 space-y-2">
            <h4 className="font-semibold text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#CAA05C]" />
              Periodic Rotation
            </h4>
            <p className="text-neutral-400 leading-relaxed">
              Rotate your carpet 180 degrees once every 6 months to ensure uniform foot traffic wear and balanced natural light exposure.
            </p>
          </div>

          <div className="luxury-card p-6 space-y-2">
            <h4 className="font-semibold text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#CAA05C]" />
              Authenticity Burning Test
            </h4>
            <p className="text-neutral-400 leading-relaxed">
              A single thread of real Mulberry silk burns slowly with the scent of burnt hair and turns to soft ash; synthetic nylon melts into a hard plastic bead.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Consultation Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="p-10 sm:p-14 rounded-2xl bg-[#181818] border border-[#CAA05C]/30 space-y-6">
          <h2 className="font-serif text-3xl font-bold text-white">
            Consult Directly With Our Master Weavers
          </h2>
          <p className="text-sm text-neutral-400 max-w-xl mx-auto">
            Get personalized advice on knot counts, New Zealand wool blends, and customized dimensions for your home.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <a
              href={getWhatsAppUrl("Hello Bhadohi Carpet Centre, I would like guidance on choosing the right carpet weave.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold text-sm"
            >
              <MessageSquare className="w-4 h-4 text-emerald-950 fill-emerald-950" />
              <span>Ask a Master Weaver</span>
            </a>
            <Link href="/collections" className="btn-outline-gold text-sm">
              <span>Explore Collections</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
