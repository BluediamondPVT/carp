"use client";

import React, { useState } from "react";
import Link from "next/link";

interface FeatureItem {
  id: string;
  number: string;
  title: string;
  href: string;
  img: string;
  text: string;
}

const features: FeatureItem[] = [
  {
    id: "f1",
    number: "01",
    title: "Irregular Room Shapes (Aada-Teda)",
    href: "/custom-carpets",
    img: "/assets/img/carpet-client/carpet-3.jpg",
    text: "Precision-measured carpets woven to accommodate difficult angles, curved perimeters, and distinctive room layouts.",
  },
  {
    id: "f2",
    number: "02",
    title: "Wall-to-Wall Fitted Carpeting",
    href: "/custom-carpets",
    img: "/assets/img/carpet-client/carpet-7.jpg",
    text: "Continuous, plush floor coverings installed with expert precision for luxury villas, hotels, and corporate suites.",
  },
  {
    id: "f3",
    number: "03",
    title: "Custom Materials & Pile Height",
    href: "/custom-carpets",
    img: "/assets/img/carpet-client/carpet-6.jpg",
    text: "Select from fine mulberry silk, New Zealand wool, plush shaggy pile, or durable hybrid commercial blends.",
  },
  {
    id: "f4",
    number: "04",
    title: "Color & Design Customization",
    href: "/custom-carpets",
    img: "/assets/img/carpet-client/carpet-1.jpg",
    text: "Customize palettes and motifs to flawlessly complement your wallpapers, upholstery, and furniture.",
  },
  {
    id: "f5",
    number: "05",
    title: "Staircase & Hallway Runners",
    href: "/custom-carpets",
    img: "/assets/img/carpet-client/carpet-13.jpg",
    text: "High-traffic luxury stair runners and corridor carpets with hand-bound serged edges and non-slip backing.",
  },
];

export default function FeatureSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeFeature = features[activeIndex];

  return (
    <section className="feature-section pt-150 pb-110 overflow-hidden tl-bg-color fade-wrapper">
      <div className="container container-2">
        <div className="row section-heading-wrap fade-top feature-top">
          <div className="shape">
            <img src="/assets/img/shapes/section-heading.png" alt="shape" />
          </div>
          <div className="col-lg-4 col-md-12">
            <div className="section-heading mb-0">
              <h4 className="sub-heading">BESPOKE CUSTOM SOLUTIONS</h4>
            </div>
          </div>
          <div className="col-lg-8 col-md-12">
            <div className="section-heading section-heading-2 mb-0">
              <h2 className="section-title cursor-effect title-2">
                Customized Carpets <span>Crafted for Any Space & Shape</span>
              </h2>
              <p className="mb-0">
                Whether your room has irregular angles (aada-teda), curved architecture, or requires
                seamless wall-to-wall carpeting, we weave carpets engineered precisely to your floor
                plan.
              </p>
            </div>
          </div>
        </div>
        <div className="row fade-top">
          <div className="col-lg-6">
            <div className="feature-item-imgs">
              <div className="feature-img">
                <img
                  src={activeFeature.img}
                  alt={activeFeature.title}
                  style={{ transition: "opacity 0.4s ease" }}
                />
                <div className="img-content">
                  <p>{activeFeature.text}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="feature-item-list feature-item-list-1">
              {features.map((item, index) => (
                <div
                  key={item.id}
                  className={`feature-item ${index === activeIndex ? "active" : ""}`}
                  onMouseEnter={() => setActiveIndex(index)}
                  style={{ cursor: "pointer" }}
                >
                  <span className="number">{item.number}</span>
                  <h3 className="title">
                    <Link href={item.href}>{item.title}</Link>
                  </h3>
                  <Link href={item.href} className="arrow" aria-label={`View ${item.title}`}>
                    <i className="fa-regular fa-arrow-right"></i>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
