"use client";

import React from "react";
import { getWhatsAppUrl } from "@/data/siteConfig";

export default function WhatsAppFloat() {
  return (
    <a
      href={getWhatsAppUrl("Hello Bhadohi Carpet Centre, I am interested in your carpets.")}
      className="whatsapp-floating-btn"
      target="_blank"
      rel="noopener noreferrer"
      title="Chat on WhatsApp"
    >
      <i className="fa-brands fa-whatsapp"></i>
    </a>
  );
}
