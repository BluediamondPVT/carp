import React from "react";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import HeroSlider from "@/components/home/HeroSlider";
import FeatureSection from "@/components/home/FeatureSection";
import ProjectSection from "@/components/home/ProjectSection";
import TestimonialSection from "@/components/home/TestimonialSection";
import TeamSection from "@/components/home/TeamSection";

export const metadata = {
  title: "Bhadohi Carpet Centre - Handcrafted Luxury Carpets & Rugs | Bhadohi",
  description:
    "Authentic Kashmiri silk carpets, woolen hand-tufted rugs & bespoke irregular shaped carpets directly from master weavers in Bhadohi at factory prices.",
};

export default function HomePage() {
  return (
    <>
      {/* 1. Exact Hero Slider matching HTML & user screenshot */}
      <HeroSlider />

      {/* 2. Service Specialities Section (Light Theme #f6f6f6) */}
      <section className="service-section pt-150 pb-110 overflow-hidden tl-bg-color fade-wrapper">
        <div
          className="bg-shape"
          style={{ backgroundImage: "url('/assets/img/shapes/service-bg-shape-1.png')" }}
        ></div>
        <div className="container">
          <div className="row section-heading-wrap fade-top">
            <div className="shape">
              <img src="/assets/img/shapes/section-heading.png" alt="shape" />
            </div>
            <div className="col-lg-4 col-md-12">
              <div className="section-heading mb-0">
                <h4 className="sub-heading">OUR CARPET SPECIALITIES</h4>
              </div>
            </div>
            <div className="col-lg-8 col-md-12">
              <div className="section-heading section-heading-2 mb-0">
                <h2 className="section-title cursor-effect">
                  Explore <span>Our Handcrafted</span> Collections
                </h2>
                <p className="mb-0">
                  From ultra-fine Kashmiri silk rugs to durable modern hand-tufted carpets, every
                  piece is a testament to Bhadohi&apos;s glorious hand-weaving tradition.
                </p>
              </div>
            </div>
          </div>
          <div className="row gy-xl-0 gy-4">
            <div className="col-xl-3 col-lg-6 col-md-12">
              <div className="service-item slide-anim">
                <div className="service-top">
                  <h3 className="title">
                    <Link href="/collections">
                      Kashmiri Silk <br /> Carpets
                    </Link>
                  </h3>
                  <div className="icon">
                    <i
                      className="fa-sharp fa-regular fa-gem"
                      style={{ fontSize: "32px", color: "#CAA05C" }}
                    ></i>
                  </div>
                </div>
                <p>
                  Hand-knotted with pure mulberry silk yarns, offering brilliant natural sheen,
                  microscopic knot detail, and timeless royal medallions.
                </p>
              </div>
            </div>
            <div className="col-xl-3 col-lg-6 col-md-12">
              <div className="service-item slide-anim">
                <div className="service-top">
                  <h3 className="title">
                    <Link href="/collections">
                      Hand-Tufted <br /> Woolen Rugs
                    </Link>
                  </h3>
                  <div className="icon">
                    <i
                      className="fa-sharp fa-regular fa-feather"
                      style={{ fontSize: "32px", color: "#CAA05C" }}
                    ></i>
                  </div>
                </div>
                <p>
                  Woven with 100% pure New Zealand & Indian wool for plush underfoot comfort, high
                  durability, and rich contemporary patterns.
                </p>
              </div>
            </div>
            <div className="col-xl-3 col-lg-6 col-md-12">
              <div className="service-item slide-anim">
                <div className="service-top">
                  <h3 className="title">
                    <Link href="/collections">
                      Persian & <br /> Turkish Rugs
                    </Link>
                  </h3>
                  <div className="icon">
                    <i
                      className="fa-sharp fa-regular fa-chess-king"
                      style={{ fontSize: "32px", color: "#CAA05C" }}
                    ></i>
                  </div>
                </div>
                <p>
                  Exquisite antique patterns and royal color combinations that reflect centuries-old
                  Middle Eastern and Anatolian weaving heritage.
                </p>
              </div>
            </div>
            <div className="col-xl-3 col-lg-6 col-md-12">
              <div className="service-item slide-anim">
                <div className="service-top">
                  <h3 className="title">
                    <Link href="/custom-carpets">
                      Custom Shapes <br /> & Wall-to-Wall
                    </Link>
                  </h3>
                  <div className="icon">
                    <i
                      className="fa-sharp fa-regular fa-ruler-combined"
                      style={{ fontSize: "32px", color: "#CAA05C" }}
                    ></i>
                  </div>
                </div>
                <p>
                  Bespoke carpets crafted for irregular room dimensions (aada-teda), curved walls,
                  custom staircases, and seamless wall-to-wall luxury flooring.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. About Section (Heritage & Legacy) */}
      <section className="about-section overflow-hidden">
        <div
          className="about-bg"
          style={{ backgroundImage: "url('/assets/img/bg-img/about-bg.png')" }}
        ></div>
        <div className="about-text">
          <span>BHADOHI</span>
        </div>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="about-content white-content slide-anim">
                <div className="section-heading white-content mb-30">
                  <h4 className="sub-heading">OUR HERITAGE & LEGACY</h4>
                  <h2 className="section-title cursor-effect">
                    Generations of Craftsmanship, <br /> Rooted in{" "}
                    <span>Our Grandfather&apos;s Era</span>
                  </h2>
                </div>
                <ul className="about-list">
                  <li>
                    <img src="/assets/img/icon/about-1.png" alt="about" />
                    100% Authentic Bhadohi Weaving
                  </li>
                  <li>
                    <img src="/assets/img/icon/about-1.png" alt="about" />
                    Pure Silk & New Zealand Wool
                  </li>
                  <li>
                    <img src="/assets/img/icon/about-1.png" alt="about" />
                    Bespoke Custom Sizes & Shapes
                  </li>
                  <li>
                    <img src="/assets/img/icon/about-1.png" alt="about" />
                    Direct Factory & Manufacturer Rates
                  </li>
                </ul>
                <p>
                  Bhadohi is known globally as South Asia&apos;s carpet capital. Starting with our
                  grandfather&apos;s traditional wooden looms, our family has dedicated decades to
                  perfecting hand-knotted and hand-tufted carpets that bring royal sophistication to
                  any home or office space.
                </p>
                <div className="about-btn">
                  <Link href="/about" className="tl-primary-btn white-btn">
                    Discover Our Legacy{" "}
                    <span className="icon">
                      <i className="fa-regular fa-arrow-right"></i>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="about-img slide-anim">
                <img src="/assets/img/carpet-client/carpet-2.jpg" alt="Bhadohi Carpet Craft" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Bespoke Custom Solutions (Interactive "Aada-Teda") */}
      <FeatureSection />

      {/* 5. Counter Section */}
      <section className="counter-section counter-1">
        <div className="counter-text">
          <span>BHADOHI</span>
        </div>
        <div className="counter-element scroll-area">
          <img className="scroll-img" src="/assets/img/images/counter-img-1.png" alt="counter" />
        </div>
        <div className="container container-2">
          <div className="row gy-5 fade-wrapper">
            <div className="col-lg-3 col-md-6 fade-top">
              <div className="counter-item">
                <h3 className="title">
                  <span className="odometer">40</span>
                  <span className="icon">+</span>
                </h3>
                <h4 className="sub-title">Years of Heritage</h4>
                <p>
                  Handcrafting royal carpets <br /> since our grandfather&apos;s era
                </p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 fade-top">
              <div className="counter-item">
                <h3 className="title">
                  <span className="odometer">15,000</span>
                  <span className="icon">+</span>
                </h3>
                <h4 className="sub-title">Carpets Delivered</h4>
                <p>
                  Adorning luxury homes, villas <br /> and royal spaces
                </p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 fade-top">
              <div className="counter-item">
                <h3 className="title">
                  <span className="odometer">120</span>
                  <span className="icon">+</span>
                </h3>
                <h4 className="sub-title">Master Weavers</h4>
                <p>
                  Preserving generations of <br /> authentic Bhadohi artistry
                </p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 fade-top">
              <div className="counter-item">
                <h3 className="title">
                  <span className="odometer">100</span>
                  <span className="icon">%</span>
                </h3>
                <h4 className="sub-title">Pure Authenticity</h4>
                <p>
                  Genuine silk, pure wool <br /> and direct manufacturer rates
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Weaving Process Section */}
      <section className="process-section overflow-hidden fade-wrapper">
        <div
          className="bg-shape"
          style={{ backgroundImage: "url('/assets/img/shapes/process-shape-1.png')" }}
        ></div>
        <div className="container container-2">
          <div className="heading-space align-items-end">
            <div className="section-heading mb-0">
              <h4 className="sub-heading">OUR WEAVING HERITAGE</h4>
              <h2 className="section-title cursor-effect title-2">
                The Traditional <span>Art of Weaving</span> From Loom to Luxury
              </h2>
            </div>
            <div className="process-desc">
              <p className="mb-0">
                Every carpet tells a story of patience, skill, and heritage. Here is how raw silk
                and natural wool are transformed into everlasting heirloom floor art.
              </p>
            </div>
          </div>
          <div className="row gy-xl-0 gy-4 process-wrap fade-wrapper">
            <div className="col-xl-3 col-lg-6 col-md-6">
              <div className="process-item fade-top">
                <div className="process-thumb">
                  <img src="/assets/img/carpet-client/carpet-8.jpg" alt="process" />
                </div>
                <div className="process-content">
                  <h3 className="title">
                    <span>01</span>. Fiber Selection & Dyeing
                  </h3>
                  <p>
                    Carefully selected pure silk & New Zealand wool dyed with rich, lasting colors.
                  </p>
                </div>
                <span className="number">01</span>
              </div>
            </div>
            <div className="col-xl-3 col-lg-6 col-md-6">
              <div className="process-item fade-top">
                <div className="process-thumb">
                  <img src="/assets/img/carpet-client/carpet-9.jpg" alt="process" />
                </div>
                <div className="process-content">
                  <h3 className="title">
                    <span>02</span>. Loom & Pattern Graph
                  </h3>
                  <p>
                    Calibrating traditional looms (khadda) with master floral & geometric nakshas.
                  </p>
                </div>
                <span className="number">02</span>
              </div>
            </div>
            <div className="col-xl-3 col-lg-6 col-md-6">
              <div className="process-item fade-top">
                <div className="process-thumb">
                  <img src="/assets/img/carpet-client/carpet-10.jpg" alt="process" />
                </div>
                <div className="process-content">
                  <h3 className="title">
                    <span>03</span>. Knotting & Tufting
                  </h3>
                  <p>
                    Artisans tying thousands of individual knots with patience and millimeter
                    precision.
                  </p>
                </div>
                <span className="number">03</span>
              </div>
            </div>
            <div className="col-xl-3 col-lg-6 col-md-6">
              <div className="process-item fade-top">
                <div className="process-thumb">
                  <img src="/assets/img/carpet-client/carpet-11.jpg" alt="process" />
                </div>
                <div className="process-content">
                  <h3 className="title">
                    <span>04</span>. Wash, Shear & Finishing
                  </h3>
                  <p>
                    Natural luster washing, hand clipping pile levels, and reinforced edge binding.
                  </p>
                </div>
                <span className="number">04</span>
              </div>
            </div>
          </div>
          <div className="process-text">
            <h5 className="bottom-text">
              Looking for a custom sized carpet for your home?{" "}
              <Link href="/custom-carpets">Order Custom Size</Link>
            </h5>
          </div>
        </div>
      </section>

      {/* 7. Signature Carpets Showcase */}
      <ProjectSection />

      {/* 8. Testimonials Section */}
      <TestimonialSection />

      {/* 9. Sponsor / Client Trust Bar */}
      <section className="sponsor-section sponsor-1 bg-grey pt-120 pb-130 overflow-hidden">
        <div className="container">
          <div className="sponsor-text-wrap text-center mb-5">
            <h5 className="sponsor-text">
              Trusted by <span style={{ color: "#CAA05C" }}>75,000+</span> Luxury Homeowners &
              Interior Designers
            </h5>
          </div>
          <div className="d-flex flex-wrap justify-content-center align-items-center gap-4">
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <div key={num} className="sponsor-item px-3 py-2">
                <img
                  src={`/assets/img/sponsor/sponsor-${num}.png`}
                  alt={`Sponsor ${num}`}
                  style={{ maxHeight: "40px", opacity: 0.7 }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Interior Ambience / Panorama Area */}
      <div className="antra-panoroma-area fade-wrapper py-5">
        <div className="container">
          <div className="section-heading text-center align-items-center fade-top mb-4">
            <h4 className="sub-heading">Interior Ambience</h4>
            <h2 className="section-title cursor-effect title-2">
              Handcrafted Carpets <span>In Bespoke Living Spaces</span>
            </h2>
          </div>
        </div>
        <div className="antra-panoroma-container container fade-top text-center">
          <img
            src="/assets/img/bg-img/virtual-tours.jpg"
            alt="Interior Ambience with Bhadohi Carpets"
            style={{ width: "100%", maxHeight: "550px", objectFit: "cover", borderRadius: "24px" }}
          />
        </div>
      </div>

      {/* 11. Artisan Disciplines */}
      <TeamSection />

      {/* 12. Video Heritage Section */}
      <section
        className="video-section text-center py-5"
        style={{
          backgroundImage: "url('/assets/img/bg-img/video-bg-1.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
          padding: "120px 0",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.6)",
            zIndex: 1,
          }}
        />
        <div className="container container-2" style={{ position: "relative", zIndex: 2 }}>
          <div className="video-content text-white">
            <div className="play-btn mb-4">
              <a
                className="video-popup venobox"
                href="https://youtu.be/JwC-Qx1lJso"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  width: "80px",
                  height: "80px",
                  borderRadius: "50%",
                  backgroundColor: "#CAA05C",
                  color: "#fff",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "24px",
                }}
              >
                <i className="fa-solid fa-play"></i>
              </a>
            </div>
            <h2 className="video-title text-white mb-3" style={{ fontSize: "40px" }}>
              Experience The Magic of <br /> Authentic Bhadohi Weaving
            </h2>
            <p className="text-white-50 max-w-xl mx-auto">
              Watch how generations of handloom mastery turn raw silk and wool into timeless heirloom
              floor art.
            </p>
          </div>
        </div>
      </section>

      {/* 13. Carpet Knowledge & Care Guides (Blog) */}
      <section className="blog-section pt-150 pb-110 fade-wrapper tl-bg-color">
        <div className="container container-2">
          <div className="row section-heading-wrap fade-top">
            <div className="shape">
              <img src="/assets/img/shapes/section-heading.png" alt="shape" />
            </div>
            <div className="col-lg-4 col-md-12">
              <div className="section-heading mb-0">
                <h4 className="sub-heading">CARPET KNOWLEDGE & CARE</h4>
              </div>
            </div>
            <div className="col-lg-8 col-md-12">
              <div className="section-heading section-heading-2 mb-0">
                <h2 className="section-title cursor-effect title-2">
                  Expert Guides on <span>Carpets, Rugs & Maintenance</span>
                </h2>
              </div>
            </div>
          </div>
          <div className="row gy-4">
            <div className="col-lg-4 col-md-6">
              <div className="post-card">
                <div className="post-thumb">
                  <img src="/assets/img/carpet-client/carpet-14.jpg" alt="Silk vs Wool Guide" />
                  <span className="category">Silk vs Wool</span>
                </div>
                <div className="post-content">
                  <ul className="post-meta">
                    <li>Bhadohi Guide</li>
                    <li>
                      By <span>Master Weaver</span>
                    </li>
                  </ul>
                  <h3 className="title">
                    <Link href="/craftsmanship">
                      How to Choose Between Kashmiri Silk & Pure Wool Rugs
                    </Link>
                  </h3>
                  <p>
                    Understanding knot count, natural sheen, foot-traffic durability, and texture
                    variations for each space.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="post-card">
                <div className="post-thumb">
                  <img src="/assets/img/carpet-client/carpet-15.jpg" alt="Custom Sizing Guide" />
                  <span className="category">Custom Sizing</span>
                </div>
                <div className="post-content">
                  <ul className="post-meta">
                    <li>Bhadohi Guide</li>
                    <li>
                      By <span>Master Weaver</span>
                    </li>
                  </ul>
                  <h3 className="title">
                    <Link href="/custom-carpets">
                      Measuring Irregular (Aada-Teda) Rooms for Custom Carpets
                    </Link>
                  </h3>
                  <p>
                    Step-by-step room measurement guide to order carpets cut to exact curved and
                    angular contours.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="post-card">
                <div className="post-thumb">
                  <img src="/assets/img/carpet-client/carpet-16.jpg" alt="Care & Cleaning Guide" />
                  <span className="category">Care & Cleaning</span>
                </div>
                <div className="post-content">
                  <ul className="post-meta">
                    <li>Bhadohi Guide</li>
                    <li>
                      By <span>Master Weaver</span>
                    </li>
                  </ul>
                  <h3 className="title">
                    <Link href="/craftsmanship">
                      Care & Maintenance Secrets for Lifelong Carpet Lustre
                    </Link>
                  </h3>
                  <p>
                    How to preserve pure silk luster, vacuum wool rugs correctly, and treat
                    accidental spills safely.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 14. HD Lookbook Gallery Strip */}
      <div className="gallary-section overflow-hidden py-4">
        <div className="gallary-text">
          <span>CARPETS</span>
        </div>
        <div className="container-fluid px-0">
          <div className="d-flex gap-3 justify-content-center overflow-x-auto py-2">
            {[6, 7, 8, 9, 10, 11, 12, 13].map((num) => (
              <div
                key={num}
                style={{
                  minWidth: "260px",
                  height: "200px",
                  borderRadius: "16px",
                  overflow: "hidden",
                }}
              >
                <img
                  src={`/assets/img/carpet-client/carpet-${num}.jpg`}
                  alt={`Carpet Lookbook ${num}`}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 15. Direct Factory WhatsApp Inquiry CTA (Light Theme tl-bg-color) */}
      <section className="newsletter-section pb-130 pt-80 overflow-hidden tl-bg-color fade-wrapper">
        <div
          className="bg-shape"
          style={{ backgroundImage: "url('/assets/img/shapes/newsletter-shape.png')" }}
        ></div>
        <div className="container">
          <div className="newsletter-wrap">
            <div className="section-heading text-center fade-top">
              <h4 className="sub-heading">DIRECT FACTORY INQUIRIES</h4>
              <h2 className="section-title cursor-effect">
                Looking for a Custom Carpet or <span>Wholesale Catalog?</span>
              </h2>
              <p className="fade-top">
                Connect directly with our workshop in Bhadohi on WhatsApp for live photo selections,
                room dimension consultations, and direct manufacturer rates.
              </p>
            </div>
            <div className="text-center mt-4">
              <a
                href={siteConfig.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="tl-primary-btn"
                style={{
                  padding: "16px 40px",
                  fontSize: "17px",
                  borderRadius: "4px",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "#CAA05C",
                  color: "#ffffff",
                  border: "none",
                }}
              >
                <i className="fa-brands fa-whatsapp me-2" style={{ fontSize: "22px" }}></i>
                Inquire on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
