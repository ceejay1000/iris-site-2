export default function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.iris337security.com/#organization",
        "name": "Iris 337 Security Services Ltd",
        "url": "https://www.iris337security.com",
        "logo": "https://www.iris337security.com/images/iris-logo.jpeg",
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+233-59-532-5864",
          "contactType": "customer service",
          "areaServed": "GH",
          "availableLanguage": "English"
        }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://www.iris337security.com/#localbusiness",
        "name": "Iris 337 Security Services Ltd",
        "image": "https://www.iris337security.com/images/security_guards.png",
        "telephone": "0595325864",
        "email": "info@iris337security.com",
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Accra",
          "addressRegion": "Greater Accra",
          "addressCountry": "GH"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "5.6037",
          "longitude": "-0.1870"
        }
      },
      {
        "@type": "SecurityService",
        "name": "Iris 337 Physical Security & Guarding",
        "description": "Professional security guard services with highly trained and vetted personnel in Ghana.",
        "provider": {
          "@id": "https://www.iris337security.com/#organization"
        }
      },
      {
        "@type": "SecurityService",
        "name": "Iris 337 CCTV Surveillance & Monitoring",
        "description": "24/7 remote video surveillance monitoring with real-time AI analytics and dispatch.",
        "provider": {
          "@id": "https://www.iris337security.com/#organization"
        }
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
