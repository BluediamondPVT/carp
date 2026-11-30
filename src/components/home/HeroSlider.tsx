"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

interface SlideItem {
  subHeading: string;
  title: React.ReactNode;
  desc: string;
  btnText: string;
  btnLink: string;
  elementNumber: string;
  elementTitle: React.ReactNode;
  elementPoints: React.ReactNode;
  bgImg: string;
  thumbImg: string;
}

const slides: SlideItem[] = [
  {
    subHeading: "DIRECT FROM BHADOHI • CARPET CAPITAL OF INDIA",
    title: (
      <>
        Handcrafted Luxury <br /> Carpets & Royal Rugs
      </>
    ),
    desc: "Woven with passion since our grandfather's era. Discover authentic Kashmiri Silk, Persian, Turkish, Hand-Tufted & Shaggy carpets at direct factory prices.",
    btnText: "Explore Collections",
    btnLink: "/collections",
    elementNumber: "3+",
    elementTitle: (
      <>
        Generations of <br /> Master Craftsmanship
      </>
    ),
    elementPoints: (
      <>
        100% Pure Silk & Wool <br />
        Bespoke Custom Sizes <br />
        Worldwide Delivery
      </>
    ),
    bgImg: "/assets/img/bg-img/slider-img-1.png",
    thumbImg: "/assets/img/images/slider-thumb-1.png",
  },
  {
    subHeading: "• BESPOKE SHAPES & SIZES",
    title: (
      <>
        Custom Carpets For <br /> Any Unique Room
      </>
    ),
    desc: "Irregular floor dimensions, curved walls, luxury staircases, or seamless wall-to-wall carpeting. We craft your bespoke carpets to exact measurements.",
    btnText: "Custom Carpets",
    btnLink: "/custom-carpets",
    elementNumber: "500+",
    elementTitle: (
      <>
        Bespoke Carpets <br /> Custom Crafted
      </>
    ),
    elementPoints: (
      <>
        Irregular Room Cuts <br />
        Wall-to-Wall Fitting <br />
        Color Matched Designs
      </>
    ),
    bgImg: "/assets/img/bg-img/slider-img-2.png",
    thumbImg: "/assets/img/images/slider-thumb-1.png",
  },
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(1); // Default to Slide 2 (matches user's screenshot) or toggle
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section
      className="slider-section slider-ready overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      style={{ position: "relative" }}
    >
      <div className="antra-slider swiper-container">
        <div className="swiper-wrapper" style={{ position: "relative", minHeight: "850px" }}>
          {slides.map((slide, index) => {
            const isActive = index === currentSlide;
            return (
              <div
                key={index}
                className={`swiper-slide ${isActive ? "swiper-slide-active" : ""}`}
                style={{
                  position: isActive ? "relative" : "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  opacity: isActive ? 1 : 0,
                  visibility: isActive ? "visible" : "hidden",
                  transition: "opacity 0.8s ease-in-out, visibility 0.8s ease-in-out",
                  zIndex: isActive ? 2 : 1,
                  display: "block",
                }}
              >
                <div className="slider-item">
                  <div
                    className="bg-img"
                    style={{
                      backgroundImage: `url(${slide.bgImg})`,
                    }}
                  ></div>
                  <div className="container slider-container">
                    <div className="slider-content-wrap">
                      <div className="slider-content">
                        <div className="section-heading white-content">
                          <h4 className="sub-heading">{slide.subHeading}</h4>
                          <h2 className="section-title cursor-effect">{slide.title}</h2>
                        </div>
                        <div className="bottom-content">
                          <div className="antra-desc">
                            <p>{slide.desc}</p>
                          </div>
                          <div className="antra-btn">
                            <Link href={slide.btnLink} className="tl-primary-btn white-btn">
                              {slide.btnText}{" "}
                              <span className="icon">
                                <i className="fa-regular fa-arrow-right"></i>
                              </span>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="slider-element-wrap">
                    <div className="slider-element">
                      <h3 className="element-title">{slide.elementNumber}</h3>
                      <span>{slide.elementTitle}</span>
                      <p>{slide.elementPoints}</p>
                    </div>
                    <div className="slider-thumb">
                      <img src={slide.thumbImg} alt="Bhadohi Bespoke Carpet Showcase" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Slide navigation controls */}
        <div
          style={{
            position: "absolute",
            bottom: "30px",
            left: "80px",
            zIndex: 10,
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              style={{
                width: idx === currentSlide ? "32px" : "12px",
                height: "12px",
                borderRadius: "6px",
                backgroundColor: idx === currentSlide ? "#CAA05C" : "rgba(255, 255, 255, 0.4)",
                border: "none",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
