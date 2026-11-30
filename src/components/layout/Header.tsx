"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/siteConfig";

export default function Header() {
  const pathname = usePathname();
  const [isSticky, setIsSticky] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className={`header sticky-active ${isSticky ? "fixed" : ""}`}>
        <div className="primary-header">
          <div className="container">
            <div className="primary-header-inner header-nav-centered">
              {/* Brand Logo */}
              <div className="header-logo-wrap">
                <div className="header-logo d-lg-block">
                  <Link href="/" className="custom-brand-logo">
                    <span className="brand-main">Bhadohi</span>
                    <span className="brand-sub">Carpet Centre</span>
                  </Link>
                </div>
              </div>

              {/* Centered Desktop Menu */}
              <div className="header-menu-wrap">
                <div className="mobile-menu-items">
                  <ul>
                    <li className={pathname === "/" ? "active" : ""}>
                      <Link href="/">Home</Link>
                    </li>
                    <li className={pathname === "/about" ? "active" : ""}>
                      <Link href="/about">About Us</Link>
                    </li>
                    <li className={pathname === "/collections" ? "active" : ""}>
                      <Link href="/collections">Collections</Link>
                    </li>
                    <li className={pathname === "/custom-carpets" ? "active" : ""}>
                      <Link href="/custom-carpets">Custom Carpets</Link>
                    </li>
                    <li className={pathname === "/gallery" ? "active" : ""}>
                      <Link href="/gallery">Gallery</Link>
                    </li>
                    <li className={pathname === "/craftsmanship" ? "active" : ""}>
                      <Link href="/craftsmanship">Craftsmanship</Link>
                    </li>
                    <li className={pathname === "/contact" ? "active" : ""}>
                      <Link href="/contact">Contact</Link>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Spacer on desktop to keep navigation dead-center */}
              <div className="header-spacer-wrap d-none d-lg-block"></div>

              {/* Mobile Toggle Button */}
              <div className="header-right-item d-lg-none mobile-side-menu-toggle">
                <a
                  href="javascript:void(0)"
                  onClick={() => setMobileMenuOpen(true)}
                  aria-label="Open mobile menu"
                >
                  <i className="fa-sharp fa-solid fa-bars"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer (Matches Antra HTML .mobile-side-menu) */}
      <div className={`mobile-side-menu ${mobileMenuOpen ? "is-open" : ""}`}>
        <div className="side-menu-content">
          <div className="side-menu-head">
            <Link href="/" onClick={() => setMobileMenuOpen(false)} className="custom-brand-logo">
              <span className="brand-main">Bhadohi</span>
              <span className="brand-sub">Carpet Centre</span>
            </Link>
            <button
              className="mobile-side-menu-close"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
            >
              <i className="fa-regular fa-xmark"></i>
            </button>
          </div>

          <div className="side-menu-wrap">
            <ul style={{ listStyle: "none", padding: "20px 0", margin: 0 }}>
              <li style={{ padding: "10px 0" }}>
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  style={{ color: pathname === "/" ? "#CAA05C" : "#fff", fontSize: "16px", fontWeight: 600 }}
                >
                  Home
                </Link>
              </li>
              <li style={{ padding: "10px 0" }}>
                <Link
                  href="/about"
                  onClick={() => setMobileMenuOpen(false)}
                  style={{ color: pathname === "/about" ? "#CAA05C" : "#fff", fontSize: "16px", fontWeight: 600 }}
                >
                  About Us
                </Link>
              </li>
              <li style={{ padding: "10px 0" }}>
                <Link
                  href="/collections"
                  onClick={() => setMobileMenuOpen(false)}
                  style={{ color: pathname === "/collections" ? "#CAA05C" : "#fff", fontSize: "16px", fontWeight: 600 }}
                >
                  Collections
                </Link>
              </li>
              <li style={{ padding: "10px 0" }}>
                <Link
                  href="/custom-carpets"
                  onClick={() => setMobileMenuOpen(false)}
                  style={{ color: pathname === "/custom-carpets" ? "#CAA05C" : "#fff", fontSize: "16px", fontWeight: 600 }}
                >
                  Custom Carpets
                </Link>
              </li>
              <li style={{ padding: "10px 0" }}>
                <Link
                  href="/gallery"
                  onClick={() => setMobileMenuOpen(false)}
                  style={{ color: pathname === "/gallery" ? "#CAA05C" : "#fff", fontSize: "16px", fontWeight: 600 }}
                >
                  Gallery
                </Link>
              </li>
              <li style={{ padding: "10px 0" }}>
                <Link
                  href="/craftsmanship"
                  onClick={() => setMobileMenuOpen(false)}
                  style={{ color: pathname === "/craftsmanship" ? "#CAA05C" : "#fff", fontSize: "16px", fontWeight: 600 }}
                >
                  Craftsmanship
                </Link>
              </li>
              <li style={{ padding: "10px 0" }}>
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  style={{ color: pathname === "/contact" ? "#CAA05C" : "#fff", fontSize: "16px", fontWeight: 600 }}
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="side-menu-contact">
            <div className="side-menu-header">
              <h3>Contact Bhadohi Carpets</h3>
            </div>
            <ul className="side-menu-list">
              <li>
                <i className="fas fa-map-marker-alt"></i>
                <p>Bhadohi, Uttar Pradesh, India - Carpet Capital</p>
              </li>
              <li>
                <i className="fab fa-whatsapp"></i>
                <a href={siteConfig.socials.whatsapp} target="_blank" rel="noopener noreferrer">
                  Chat with Us on WhatsApp
                </a>
              </li>
              <li>
                <i className="fas fa-envelope-open-text"></i>
                <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div
        className={`mobile-side-menu-overlay ${mobileMenuOpen ? "is-open" : ""}`}
        onClick={() => setMobileMenuOpen(false)}
      ></div>
    </>
  );
}
