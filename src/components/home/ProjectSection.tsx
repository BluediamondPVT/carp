"use client";

import React, { useState } from "react";
import Link from "next/link";

interface ProjectItem {
  id: string;
  img: string;
  tags: { label: string; href: string }[];
  title: string;
  href: string;
  subtitle: React.ReactNode;
}

const projects: ProjectItem[] = [
  {
    id: "p1",
    img: "/assets/img/carpet-client/carpet-1.jpg",
    tags: [
      { label: "Kashmiri Silk", href: "/collections" },
      { label: "Hand-Knotted", href: "/collections" },
    ],
    title: "Royal Kashmiri Silk Medallion",
    href: "/collections",
    subtitle: (
      <>
        High Knot Density <br />
        Living Room Showcase
      </>
    ),
  },
  {
    id: "p2",
    img: "/assets/img/carpet-client/carpet-2.jpg",
    tags: [
      { label: "Hand Tufted", href: "/collections" },
      { label: "Pure Wool", href: "/collections" },
    ],
    title: "Modern Abstract Hand-Tufted Rug",
    href: "/collections",
    subtitle: (
      <>
        New Zealand Wool <br />
        Contemporary Lounge
      </>
    ),
  },
  {
    id: "p3",
    img: "/assets/img/carpet-client/carpet-3.jpg",
    tags: [
      { label: "Persian Style", href: "/collections" },
      { label: "Traditional", href: "/collections" },
    ],
    title: "Timeless Persian Floral Medallion",
    href: "/collections",
    subtitle: (
      <>
        Rich Heritage Dyes <br />
        Master Drawing Room
      </>
    ),
  },
  {
    id: "p4",
    img: "/assets/img/carpet-client/carpet-4.jpg",
    tags: [
      { label: "Custom Shape", href: "/custom-carpets" },
      { label: "Aada-Teda Cut", href: "/custom-carpets" },
    ],
    title: "Bespoke Curved & Angular Rug",
    href: "/custom-carpets",
    subtitle: (
      <>
        Custom Engineered <br />
        Architectural Villa
      </>
    ),
  },
  {
    id: "p5",
    img: "/assets/img/carpet-client/carpet-5.jpg",
    tags: [
      { label: "Wall-to-Wall", href: "/custom-carpets" },
      { label: "Plush Cushion", href: "/custom-carpets" },
    ],
    title: "Luxury Fitted Wall-to-Wall",
    href: "/custom-carpets",
    subtitle: (
      <>
        Seamless Installation <br />
        Presidential Suite
      </>
    ),
  },
];

export default function ProjectSection() {
  const [startIndex, setStartIndex] = useState(0);

  const nextProject = () => {
    setStartIndex((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setStartIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  // Display 3 visible projects on desktop
  const visibleProjects = [
    projects[startIndex % projects.length],
    projects[(startIndex + 1) % projects.length],
    projects[(startIndex + 2) % projects.length],
  ];

  return (
    <section className="project-section pt-130 tl-bg-color fade-wrapper">
      <div
        className="bg-shape"
        style={{ backgroundImage: "url('/assets/img/shapes/project-shape-1.png')" }}
      ></div>
      <div className="project-text">
        <span>CARPETS</span>
      </div>
      <div className="container container-2">
        <div className="row section-heading-wrap fade-top">
          <div className="shape">
            <img src="/assets/img/shapes/section-heading.png" alt="shape" />
          </div>
          <div className="col-lg-4 col-md-12">
            <div className="section-heading mb-0">
              <h4 className="sub-heading">FEATURED CREATIONS</h4>
            </div>
          </div>
          <div className="col-lg-8 col-md-12">
            <div className="section-heading section-heading-2 mb-0">
              <h2 className="section-title cursor-effect title-2">
                Signature Carpets <span>That Elevate Luxury</span> Living Spaces
              </h2>
              <p className="mb-0">
                From grand family residences to modern architectural penthouses, explore how our
                handwoven creations bring timeless elegance to every room.
              </p>
            </div>
          </div>
        </div>

        {/* Carousel controls */}
        <div className="d-flex justify-content-end mb-4 gap-2">
          <button
            onClick={prevProject}
            aria-label="Previous project"
            className="btn btn-outline-secondary rounded-circle d-flex align-items-center justify-center"
            style={{ width: "45px", height: "45px", borderColor: "#CAA05C", color: "#191919" }}
          >
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <button
            onClick={nextProject}
            aria-label="Next project"
            className="btn btn-outline-secondary rounded-circle d-flex align-items-center justify-center"
            style={{ width: "45px", height: "45px", borderColor: "#CAA05C", color: "#191919" }}
          >
            <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>

        <div className="project-carousel swiper fade-top">
          <div className="row gy-4">
            {visibleProjects.map((item) => (
              <div key={item.id} className="col-lg-4 col-md-6">
                <div className="project-item">
                  <div className="project-img">
                    <img src={item.img} alt={item.title} />
                    <ul>
                      {item.tags.map((tag, idx) => (
                        <li key={idx}>
                          <Link href={tag.href}>{tag.label}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="project-content">
                    <h3 className="title">
                      <Link href={item.href}>{item.title}</Link>
                    </h3>
                    <span>{item.subtitle}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="project-house-img">
        <img src="/assets/img/images/project-house.png" alt="img" />
      </div>
    </section>
  );
}
