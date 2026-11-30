import React from "react";
import Image from "next/image";
import { Metadata } from "next";
import { siteConfig, getWhatsAppUrl } from "@/data/siteConfig";
import InquiryForm from "@/components/ui/InquiryForm";
import { MapPin, Phone, Mail, MessageSquare, Clock, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us & Factory Workshop Showroom | Bhadohi Carpet Centre",
  description: "Contact Bhadohi Carpet Centre. Get direct factory pricing, live loom video consultations, and custom dimensions quotes direct from Bhadohi, Uttar Pradesh.",
  openGraph: {
    title: "Contact Us & Factory Showroom | Bhadohi Carpet Centre",
    description: "Connect directly with master weavers in Bhadohi, UP. Inquire about Kashmiri silk, bespoke irregular shapes, and wall-to-wall fitted carpets.",
    images: ["/assets/img/carpet-client/carpet-42.jpg"]
  }
};

export default function ContactPage() {
  return (
    <div className="space-y-20 pt-28 pb-24">
      {/* 1. Header Banner */}
      <section className="relative py-16 bg-[#181818] border-b border-neutral-800 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <span className="text-xs font-bold tracking-widest text-[#CAA05C] uppercase block">
            Direct Weaver Access
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white leading-tight">
            Connect With Our Bhadohi Workshop
          </h1>
          <p className="text-sm sm:text-base text-neutral-300 max-w-2xl mx-auto leading-relaxed">
            Get direct manufacturer pricing, live pit-loom video calls, and custom &quot;aada-teda&quot; dimension quotes directly from the weavers of Bhadohi.
          </p>
        </div>
      </section>

      {/* 2. Contact Details & Inquiry Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Workshop Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-bold tracking-widest text-[#CAA05C] uppercase block">
                Showroom &amp; Loom House
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight">
                Visit Our Weaving Center in Bhadohi
              </h2>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Whether you want to inspect authentic Kashmiri silk knots in person, discuss custom blueprints, or arrange video consultations from our looms, our doors are always open.
              </p>
            </div>

            {/* Contact Cards */}
            <div className="space-y-4">
              <div className="luxury-card p-5 flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-[#CAA05C]/20 border border-[#CAA05C]/40 flex items-center justify-center shrink-0 text-[#CAA05C]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Workshop Location</h4>
                  <p className="text-xs text-neutral-400 mt-0.5">
                    {siteConfig.contact.address.label}
                  </p>
                </div>
              </div>

              <div className="luxury-card p-5 flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-[#CAA05C]/20 border border-[#CAA05C]/40 flex items-center justify-center shrink-0 text-[#CAA05C]">
                  <MessageSquare className="w-5 h-5 text-[#25D366]" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">WhatsApp Instant Response</h4>
                  <p className="text-xs text-neutral-400 mt-0.5">
                    Connect directly with Mohammed Kaif &amp; master weavers for live loom video.
                  </p>
                  <a
                    href={getWhatsAppUrl("Hello Bhadohi Carpet Centre, I am reaching out from your contact page.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#CAA05C] hover:underline inline-block mt-1"
                  >
                    Open WhatsApp Chat →
                  </a>
                </div>
              </div>

              <div className="luxury-card p-5 flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-[#CAA05C]/20 border border-[#CAA05C]/40 flex items-center justify-center shrink-0 text-[#CAA05C]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Official Email</h4>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="text-xs text-neutral-400 hover:text-white transition-colors block mt-0.5"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Workshop Photo */}
            <div className="relative aspect-[16/9] rounded-xl overflow-hidden border border-[#CAA05C]/30 shadow-xl">
              <Image
                src="/assets/img/carpet-client/carpet-42.jpg"
                alt="Bhadohi Carpet Workshop"
                fill
                className="object-cover"
              />
              <span className="absolute bottom-2 left-2 bg-black/70 text-neutral-300 text-[10px] px-2 py-1 rounded">
                Authentic Bhadohi Loom House
              </span>
            </div>
          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-7">
            <InquiryForm />
          </div>
        </div>
      </section>

      {/* 3. Google Maps Embed (Bhadohi, Uttar Pradesh) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6">
          <span className="text-xs font-bold tracking-widest text-[#CAA05C] uppercase block mb-1">
            Weaver Hub Coordinates
          </span>
          <h3 className="font-serif text-2xl font-bold text-white">
            Bhadohi, Uttar Pradesh — India&apos;s Carpet Capital
          </h3>
        </div>

        <div className="rounded-2xl overflow-hidden border border-neutral-800 shadow-2xl h-[420px] relative">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57718.57762699252!2d82.52985117467657!3d25.39438018330761!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398fd17f2fa8a893%3A0xc3ce105d1c2d334!2sBhadohi%2C%20Uttar%20Pradesh%20221401!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Bhadohi Carpet Centre Location"
          />
        </div>
      </section>
    </div>
  );
}
