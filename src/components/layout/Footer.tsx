import React from "react";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";

export default function Footer() {
  return (
    <footer className="footer-section overflow-hidden">
      <div
        className="footer-bg"
        style={{ backgroundImage: "url('/assets/img/bg-img/footer-bg.png')" }}
      ></div>
      <div className="footer-shade"></div>
      <div className="container container-2">
        <div className="row footer-wrap">
          <div className="col-lg-3 col-md-6">
            <div className="footer-widget">
              <div className="widget-header">
                <div className="footer-logo">
                  <Link href="/" className="custom-brand-logo">
                    <span className="brand-main text-white">Bhadohi</span>
                    <span className="brand-sub">Carpet Centre</span>
                  </Link>
                </div>
              </div>
              <p className="mb-10">
                Direct manufacturers from Bhadohi, India&apos;s legendary carpet capital. Weaving handcrafted luxury since generations.
              </p>
              <p className="mb-0">Bhadohi, Uttar Pradesh - 221401, India</p>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="footer-widget footer-col-2">
              <ul className="footer-list">
                <li>
                  <Link href="/about">About Our Legacy</Link>
                </li>
                <li>
                  <Link href="/collections">Carpet Collections</Link>
                </li>
                <li>
                  <Link href="/custom-carpets">Custom Carpets</Link>
                </li>
                <li>
                  <Link href="/gallery">Photo Lookbook</Link>
                </li>
                <li>
                  <Link href="/craftsmanship">The Weaving Art</Link>
                </li>
                <li>
                  <Link href="/contact">Contact Us</Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="footer-widget footer-col-2 pl-0">
              <ul className="footer-list">
                <li>
                  <Link href="/collections">Kashmiri Silk Carpets</Link>
                </li>
                <li>
                  <Link href="/collections">Hand Tufted Carpets</Link>
                </li>
                <li>
                  <Link href="/collections">Persian & Turkish Rugs</Link>
                </li>
                <li>
                  <Link href="/collections">Shaggy Carpets</Link>
                </li>
                <li>
                  <Link href="/custom-carpets">Wall-to-Wall Carpets</Link>
                </li>
                <li>
                  <Link href="/custom-carpets">Bespoke Custom Shapes</Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="footer-widget">
              <div className="footer-address">
                <a
                  className="number"
                  href={siteConfig.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fa-brands fa-whatsapp text-success me-1"></i> WhatsApp Us
                </a>
                <a className="mail" href={`mailto:${siteConfig.contact.email}`}>
                  {siteConfig.contact.email}
                </a>
                <ul className="social-list">
                  <li>
                    <a href="#">Facebook</a>
                  </li>
                  <li>
                    <a href="#">Instagram</a>
                  </li>
                  <li>
                    <a href={siteConfig.socials.whatsapp} target="_blank" rel="noopener noreferrer">
                      WhatsApp
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="copyright-area">
        <div className="container">
          <div className="copyright-content">
            <p>© 2026 Bhadohi Carpet Centre (Bhadohicarpetcentre.in). All Rights Reserved.</p>
          </div>
        </div>
      </div>
      <div className="footer-text">
        <span>BHADOHI</span>
      </div>
    </footer>
  );
}
