"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig, getWhatsAppUrl } from "@/data/siteConfig";
import { X, MessageSquare, Phone, Mail, MapPin } from "lucide-react";

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileDrawer({ isOpen, onClose }: MobileDrawerProps) {
  const pathname = usePathname();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div className="fixed inset-y-0 right-0 max-w-xs w-full bg-[#181818] border-l border-[#CAA05C]/30 p-6 flex flex-col justify-between shadow-2xl z-50">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-6 border-b border-neutral-800">
            <Link href="/" onClick={onClose} className="flex flex-col">
              <span className="font-serif text-lg font-bold tracking-[0.2em] text-white">
                BHADOHI
              </span>
              <span className="text-[10px] font-bold tracking-[0.25em] text-[#CAA05C] uppercase">
                CARPET CENTRE
              </span>
            </Link>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-neutral-800 text-neutral-400 hover:text-white"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Nav Items */}
          <nav className="mt-6 flex flex-col space-y-1">
            {siteConfig.navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={onClose}
                  className={`px-3 py-2.5 rounded-md text-base font-medium transition-colors ${
                    isActive
                      ? "bg-[#CAA05C]/15 text-[#CAA05C] font-semibold border-l-2 border-[#CAA05C]"
                      : "text-neutral-300 hover:bg-neutral-800/60 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer Contact */}
        <div className="pt-6 border-t border-neutral-800 space-y-4">
          <div className="space-y-2 text-xs text-neutral-400">
            <div className="flex items-start space-x-2">
              <MapPin className="w-4 h-4 text-[#CAA05C] shrink-0 mt-0.5" />
              <span>Bhadohi, Uttar Pradesh - 221401</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4 text-[#CAA05C] shrink-0" />
              <span>{siteConfig.contact.email}</span>
            </div>
          </div>

          <a
            href={getWhatsAppUrl("Hello Bhadohi Carpet Centre, I am connecting from your mobile site.")}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full btn-gold !py-3 flex items-center justify-center space-x-2 text-sm"
          >
            <MessageSquare className="w-4 h-4 text-emerald-950 fill-emerald-950" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
