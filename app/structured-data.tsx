import { company, services, site } from "./site";

const organizationId = new URL("#organization", site.url).href;
const websiteId = new URL("#website", site.url).href;

const serviceGraph = Object.entries(services).map(([key, service]) => ({
  "@type": "Service",
  "@id": new URL(`#${key}`, site.url).href,
  name: service.name,
  description: service.description,
  url: service.href,
  provider: { "@id": organizationId },
}));

const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: site.name,
      alternateName: site.koreanName,
      legalName: company.legalName,
      url: site.url,
      description: site.description,
      logo: new URL("/images/company-logo.png", site.url).href,
      email: company.email,
      telephone: company.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: company.address.street,
        addressLocality: company.address.city,
        addressRegion: company.address.region,
        addressCountry: "KR",
      },
      identifier: {
        "@type": "PropertyValue",
        propertyID: "Business Registration Number",
        value: company.registrationNumber,
      },
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: site.name,
      alternateName: site.koreanName,
      url: site.url,
      inLanguage: "ko-KR",
      publisher: { "@id": organizationId },
    },
    {
      "@type": "WebPage",
      "@id": new URL("#webpage", site.url).href,
      name: site.title,
      url: site.url,
      description: site.description,
      inLanguage: "ko-KR",
      isPartOf: { "@id": websiteId },
      about: [{ "@id": organizationId }, ...serviceGraph.map((service) => ({ "@id": service["@id"] }))],
    },
    ...serviceGraph,
  ],
};

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
