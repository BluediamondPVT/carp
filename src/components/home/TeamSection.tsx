"use client";

import React, { useState } from "react";
import Link from "next/link";

interface Discipline {
  id: string;
  number: string;
  title: string;
  mid: string;
  img: string;
  href: string;
}

const disciplines: Discipline[] = [
  {
    id: "d1",
    number: "01",
    title: "Kashmiri Silk Hand-Knotting",
    mid: "High Density Knot Art",
    img: "/assets/img/carpet-client/carpet-1.jpg",
    href: "/craftsmanship",
  },
  {
    id: "d2",
    number: "02",
    title: "Hand-Tufted Wool Crafting",
    mid: "Dense Cushion Pile",
    img: "/assets/img/carpet-client/carpet-2.jpg",
    href: "/craftsmanship",
  },
  {
    id: "d3",
    number: "03",
    title: "Traditional Pit-Loom Weaving",
    mid: "Authentic Khadda Loom",
    img: "/assets/img/carpet-client/carpet-11.jpg",
    href: "/craftsmanship",
  },
  {
    id: "d4",
    number: "04",
    title: "Herbal Wash & Luster Treatment",
    mid: "Natural Sheen & Softness",
    img: "/assets/img/carpet-client/carpet-3.jpg",
    href: "/craftsmanship",
  },
  {
    id: "d5",
    number: "05",
    title: "Bespoke Edge Binding & Shaping",
    mid: "Custom Contour Finishing",
    img: "/assets/img/carpet-client/carpet-12.jpg",
    href: "/custom-carpets",
  },
];

export default function TeamSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeDiscipline = disciplines[activeIndex];

  return (
    <section className="team-section bg-grey pt-140 pb-140 tl-bg-color fade-wrapper">
      <div className="bg-shape">
        <img src="/assets/img/shapes/team-bg-shape-1.png" alt="shape" />
      </div>
      <div className="container container-2">
        <div className="row section-heading-wrap fade-top">
          <div className="shape">
            <img src="/assets/img/shapes/section-heading.png" alt="shape" />
          </div>
          <div className="col-lg-4 col-md-12">
            <div className="section-heading mb-0">
              <h4 className="sub-heading">ARTISAN DISCIPLINES</h4>
            </div>
          </div>
          <div className="col-lg-8 col-md-12">
            <div className="section-heading section-heading-2 mb-0">
              <h2 className="section-title cursor-effect title-2">
                Generations of <span>Master Weaving</span> Expertise
              </h2>
            </div>
          </div>
        </div>
        <div className="row team-wrap">
          <div className="col-lg-4">
            <div className="team-img slide-anim">
              <img
                src={activeDiscipline.img}
                alt={activeDiscipline.title}
                style={{ transition: "all 0.4s ease" }}
              />
            </div>
          </div>
          <div className="col-lg-8">
            <div className="team-item-list slide-anim">
              {disciplines.map((item, index) => (
                <div
                  key={item.id}
                  className={`team-item ${index === activeIndex ? "active" : ""}`}
                  onMouseEnter={() => setActiveIndex(index)}
                  style={{ cursor: "pointer" }}
                >
                  <div className="left-content">
                    <span className="number">{item.number}</span>
                    <h3 className="title">
                      <Link href={item.href}>{item.title}</Link>
                    </h3>
                  </div>
                  <div className="mid-content">
                    <span>{item.mid}</span>
                  </div>
                  <div className="arrow">
                    <Link href={item.href} aria-label={`Learn more about ${item.title}`}>
                      <i className="fa-solid fa-arrow-right"></i>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
