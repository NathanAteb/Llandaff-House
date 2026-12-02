import { SiteHeader } from "@/components/SiteHeader";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { OurCare } from "@/components/OurCare";
import { LifeWithUs } from "@/components/LifeWithUs";
import { CIWInspection } from "@/components/CIWInspection";
import { Fees } from "@/components/Fees";
import { AnnualReturn } from "@/components/AnnualReturn";
import { Contact } from "@/components/Contact";
import { SiteFooter } from "@/components/SiteFooter";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "MedicalBusiness"],
  name: "Llandaff House Care Home",
  url: "https://www.llandaffhouse.co.uk",
  description:
    "Residential and dementia care home in Llangennech, Carmarthenshire. Adults Without Nursing. 21 places. Rated Good in all four Care Inspectorate Wales themes (September 2026).",
  telephone: "+44 1554 821689",
  image: "https://www.llandaffhouse.co.uk/photos/patio.jpeg",
  address: {
    "@type": "PostalAddress",
    streetAddress: "6 Mwrwg Road",
    addressLocality: "Llangennech",
    addressRegion: "Carmarthenshire",
    postalCode: "SA14 8UA",
    addressCountry: "GB",
  },
  areaServed: [
    {
      "@type": "Place",
      name: "Llangennech",
    },
    {
      "@type": "Place",
      name: "Llanelli",
    },
    {
      "@type": "Place",
      name: "Swansea",
    },
    {
      "@type": "AdministrativeArea",
      name: "Carmarthenshire",
    },
  ],
  makesOffer: [
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Residential care",
        description:
          "Residential care for older people (Adults Without Nursing).",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Dementia care",
        description:
          "Registered dementia care within a residential care home setting.",
      },
    },
  ],
  additionalProperty: [
    {
      "@type": "PropertyValue",
      name: "Care Inspectorate Wales rating",
      value: "Good in all four themes (September 2026 inspection)",
    },
    {
      "@type": "PropertyValue",
      name: "CIW service ID",
      value: "SIN-00009093-CGLK",
    },
    {
      "@type": "PropertyValue",
      name: "Registered places",
      value: "21",
    },
  ],
  parentOrganization: {
    "@type": "Organization",
    name: "Cathedral Care Limited",
  },
  identifier: "SIN-00009093-CGLK",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />
      <Hero />
      <About />
      <OurCare />
      <LifeWithUs />
      <CIWInspection />
      <Fees />
      <AnnualReturn />
      <Contact />
      <SiteFooter />
    </>
  );
}
