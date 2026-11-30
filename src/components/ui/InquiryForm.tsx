"use client";

import React, { useState } from "react";
import { getWhatsAppUrl } from "@/data/siteConfig";
import { Send, MessageSquare, CheckCircle, AlertCircle } from "lucide-react";

export default function InquiryForm() {
  const [formData, setFormData] = useState({
    fullname: "",
    phone: "",
    email: "",
    specialty: "",
    dimensions: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (error) setError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.fullname.trim() || !formData.phone.trim()) {
      setError("Please provide both your Name and WhatsApp phone number.");
      return;
    }

    // Prepare WhatsApp Message
    const lines = [
      "🏛️ *Bhadohi Carpet Centre - Website Inquiry*",
      "----------------------------------",
      `👤 *Name:* ${formData.fullname.trim()}`,
      `📞 *Phone:* ${formData.phone.trim()}`
    ];

    if (formData.email.trim()) {
      lines.push(`✉️ *Email:* ${formData.email.trim()}`);
    }
    if (formData.specialty.trim()) {
      lines.push(`🧵 *Carpet Specialty:* ${formData.specialty.trim()}`);
    }
    if (formData.dimensions.trim()) {
      lines.push(`📐 *Room Dimensions:* ${formData.dimensions.trim()}`);
    }
    if (formData.message.trim()) {
      lines.push(`💬 *Inquiry Details:* ${formData.message.trim()}`);
    }
    lines.push("----------------------------------");
    lines.push("Please send me a quote & weave availability.");

    const waUrl = getWhatsAppUrl(lines.join("\n"));

    setSubmitted(true);

    // Open WhatsApp
    window.open(waUrl, "_blank");
  };

  return (
    <div className="bg-[#181818] border border-neutral-800 rounded-xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
      <div className="absolute top-0 right-0 w-48 h-48 bg-[#CAA05C]/5 rounded-full blur-3xl pointer-events-none" />

      <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mb-2">
        Request Factory Quote & Loom Video
      </h3>
      <p className="text-sm text-neutral-400 mb-6">
        Share your required carpet size, design taste, or custom aada-teda room contours. Our master weavers will respond directly.
      </p>

      {error && (
        <div className="mb-6 p-4 rounded-lg bg-red-950/60 border border-red-500/40 text-red-200 text-sm flex items-center space-x-2">
          <AlertCircle className="w-5 h-5 shrink-0 text-red-400" />
          <span>{error}</span>
        </div>
      )}

      {submitted && (
        <div className="mb-6 p-4 rounded-lg bg-emerald-950/60 border border-emerald-500/40 text-emerald-200 text-sm flex items-start space-x-3">
          <CheckCircle className="w-5 h-5 shrink-0 text-emerald-400 mt-0.5" />
          <div>
            <strong>Thank you, {formData.fullname}!</strong> Your inquiry has been formatted. WhatsApp has opened in a new tab to connect you directly with our Bhadohi loom house.
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-neutral-300 mb-1">
              Your Name *
            </label>
            <input
              type="text"
              name="fullname"
              value={formData.fullname}
              onChange={handleChange}
              placeholder="e.g. Mohammed Kaif"
              required
              className="w-full bg-[#121212] border border-neutral-700 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#CAA05C] transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-neutral-300 mb-1">
              Phone / WhatsApp Number *
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              required
              className="w-full bg-[#121212] border border-neutral-700 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#CAA05C] transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-neutral-300 mb-1">
              Email Address (Optional)
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="client@example.com"
              className="w-full bg-[#121212] border border-neutral-700 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#CAA05C] transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-neutral-300 mb-1">
              Carpet Specialty
            </label>
            <input
              type="text"
              name="specialty"
              value={formData.specialty}
              onChange={handleChange}
              placeholder="e.g. Kashmiri Silk, Aada-Teda"
              className="w-full bg-[#121212] border border-neutral-700 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#CAA05C] transition-colors"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-neutral-300 mb-1">
            Room Dimensions / Size (e.g. 8x10 ft, or Curved Shape)
          </label>
          <input
            type="text"
            name="dimensions"
            value={formData.dimensions}
            onChange={handleChange}
            placeholder="e.g. 9x12 ft, L-shape corridor, or staircase cut"
            className="w-full bg-[#121212] border border-neutral-700 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#CAA05C] transition-colors"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-neutral-300 mb-1">
            Inquiry Details or Questions
          </label>
          <textarea
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            placeholder="Describe your room, color preferences, or request live video from looms.."
            className="w-full bg-[#121212] border border-neutral-700 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#CAA05C] transition-colors"
          />
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
          <button
            type="submit"
            className="w-full sm:w-auto btn-gold !py-3 !px-8 text-sm"
          >
            <span>Submit Inquiry</span>
            <Send className="w-4 h-4 ml-1" />
          </button>

          <a
            href={getWhatsAppUrl("Hello Bhadohi Carpet Centre, I have an urgent carpet inquiry.")}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto btn-outline-gold !py-3 !px-6 text-sm"
          >
            <MessageSquare className="w-4 h-4 mr-1 text-[#25D366]" />
            <span>Instant WhatsApp Chat</span>
          </a>
        </div>
      </form>
    </div>
  );
}
