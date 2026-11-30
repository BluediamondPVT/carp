"use client";

import React, { useState } from "react";

interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "“We ordered a pure Kashmiri silk carpet and a custom hand-tufted rug for our new villa. The knot density, softness, and colors look even more breathtaking in person. Truly an authentic Bhadohi legacy!”",
    author: "R. K. Singhania",
    role: "Homeowner, Delhi NCR",
    avatar: "/assets/img/testi/testi-author-1.png",
  },
  {
    id: "t2",
    quote:
      "“Their bespoke irregular room rug solved our curved living room layout issue perfectly. The factory-direct pricing was unmatched compared to retail stores in Mumbai.”",
    author: "Sunita Deshmukh",
    role: "Interior Architect, Mumbai",
    avatar: "/assets/img/testi/testi-author-1.png",
  },
];

export default function TestimonialSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const current = testimonials[currentIndex];

  return (
    <section className="testimonial-section pt-150 fade-wrapper">
      <div className="container container-2">
        <div className="row section-heading-wrap fade-top">
          <div className="shape">
            <img src="/assets/img/shapes/section-heading.png" alt="shape" />
          </div>
          <div className="col-lg-4 col-md-12">
            <div className="section-heading mb-0">
              <h4 className="sub-heading">CLIENT REVIEWS</h4>
            </div>
          </div>
          <div className="col-lg-8 col-md-12">
            <div className="section-heading section-heading-2 mb-0">
              <h2 className="section-title cursor-effect title-2">
                What Our <span>Valued Patrons</span> Say About Us
              </h2>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-6">
            <div className="testi-img slide-anim">
              <img src="/assets/img/testi/testi-img-1.png" alt="Happy Carpet Customer" />
            </div>
          </div>
          <div className="col-lg-6">
            <div className="testi-carousel-wrap slide-anim">
              <div className="testi-top-content">
                <div className="left-content">
                  <h3 className="rating">4.95</h3>
                  <div className="rating-list">
                    <ul>
                      <li>
                        <i className="fa-solid fa-star"></i>
                      </li>
                      <li>
                        <i className="fa-solid fa-star"></i>
                      </li>
                      <li>
                        <i className="fa-solid fa-star"></i>
                      </li>
                      <li>
                        <i className="fa-solid fa-star"></i>
                      </li>
                      <li>
                        <i className="fa-solid fa-star"></i>
                      </li>
                    </ul>
                    <span>Direct from Bhadohi Weavers</span>
                  </div>
                </div>
                <div className="right-content">
                  <p>
                    Authentic quality, pure silk luster, and factory prices. The custom sizing
                    precision for our irregular room was astounding!
                  </p>
                </div>
              </div>
              <div className="testi-carousel swiper">
                <div className="swiper-wrapper">
                  <div className="swiper-slide swiper-slide-active">
                    <div className="testi-item">
                      <p>{current.quote}</p>
                      <div className="testi-author">
                        <div className="author-img">
                          <img src={current.avatar} alt={current.author} />
                        </div>
                        <h4 className="name">
                          {current.author} <span>{current.role}</span>
                        </h4>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
