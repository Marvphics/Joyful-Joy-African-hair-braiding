import { siteConfig, dayNames } from "@/data/salon";
import type { BusinessHour, SalonSettings, ServiceRecord } from "@/lib/types";
import { env } from "@/lib/env";

export function salonJsonLd(
  settings: SalonSettings,
  hours: BusinessHour[],
  services: ServiceRecord[] = [],
) {
  const sameAs = Object.values(settings.socialLinks).filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    "@id": `${env.siteUrl}/#salon`,
    name: settings.salonName,
    description: settings.description,
    url: env.siteUrl,
    telephone: settings.phone,
    image: `${env.siteUrl}${settings.logoUrl}`,
    priceRange: "$$",
    currenciesAccepted: "USD",
    address: {
      "@type": "PostalAddress",
      addressLocality: settings.city,
      addressRegion: settings.state,
      addressCountry: "US",
      streetAddress: settings.address,
    },
    areaServed: {
      "@type": "City",
      name: settings.city,
    },
    sameAs,
    openingHoursSpecification: hours
      .filter((hour) => !hour.isClosed)
      .map((hour) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: `https://schema.org/${dayNames[hour.dayOfWeek]}`,
        opens: hour.openingTime,
        closes: hour.closingTime,
      })),
    makesOffer: services.slice(0, 20).map((service) => ({
      "@type": "Offer",
      name: service.name,
      price: (service.priceAmount / 100).toFixed(2),
      priceCurrency: service.currencyCode,
      itemOffered: {
        "@type": "Service",
        name: service.name,
        description: service.description,
      },
    })),
    potentialAction: {
      "@type": "ReserveAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${env.siteUrl}/book`,
        actionPlatform: [
          "https://schema.org/DesktopWebPlatform",
          "https://schema.org/MobileWebPlatform",
        ],
      },
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: env.siteUrl,
  };
}
