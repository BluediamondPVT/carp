import React from "react";
import { siteConfig } from "@/data/siteConfig";

export default function JsonLd() {
  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": `${siteConfig.url}/#business`,
        "name": siteConfig.name,
        "legalName": siteConfig.legalName,
        "url": siteConfig.url,
        "logo": `${siteConfig.url}/favicon.png`,
        "image": `${siteConfig.url}/assets/img/carpet-client/carpet-1.jpg`,
        "description": siteConfig.description,
        "telephone": siteConfig.contact.phoneDisplay,
        "email": siteConfig.contact.email,
        "priceRange": "$$",
        "currenciesAccepted": "INR, USD, EUR, AED",
        "paymentAccepted": "Cash, Credit Card, Bank Transfer, UPI",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": siteConfig.contact.address.street,
          "addressLocality": siteConfig.contact.address.city,
          "addressRegion": siteConfig.contact.address.state,
          "postalCode": siteConfig.contact.address.postalCode,
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": siteConfig.contact.geo.latitude,
          "longitude": siteConfig.contact.geo.longitude
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday"
            ],
            "opens": "09:00",
            "closes": "20:00"
          }
        ],
        "sameAs": [
          siteConfig.socials.facebook,
          siteConfig.socials.instagram
        ]
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        "url": siteConfig.url,
        "name": siteConfig.name,
        "description": siteConfig.description,
        "publisher": {
          "@id": `${siteConfig.url}/#business`
        }
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
}
