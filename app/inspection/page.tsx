import type { Metadata } from "next";
import { ArrowLeft, ExternalLink, ShieldCheck, Utensils } from "lucide-react";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

const CIW_REPORT_URL =
  "https://digital.careinspectorate.wales/backend/directory/service/SIN-00009093-CGLK/LatestInspectionReport";

export const metadata: Metadata = {
  title: "CIW Inspection · Llandaff House Care Home",
  description:
    "Care Inspectorate Wales rated Llandaff House Good in all four themes in its September 2026 inspection. No areas for improvement. Read the summary and open the full CIW report.",
  alternates: {
    canonical: "/inspection",
  },
  openGraph: {
    title: "CIW Inspection · Llandaff House Care Home",
    description:
      "September 2026 CIW inspection: Good in all four themes, with no areas for improvement.",
    url: "https://www.llandaffhouse.co.uk/inspection",
  },
};

export default function InspectionPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="py-24 max-md:py-16 bg-sage-100">
          <div className="max-w-[800px] mx-auto px-6">
            <Link
              href="/"
              className="hero-enter inline-flex items-center gap-1.5 font-sans text-[15px] font-medium text-teal-600 no-underline hover:text-teal-700 mb-6"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={2} />
              Back to home
            </Link>
            <Eyebrow className="hero-enter hero-enter-delay-1 block mb-3">Care Inspectorate Wales</Eyebrow>
            <h1 className="hero-enter hero-enter-delay-2 mb-4">Rated Good in every theme.</h1>
            <p className="hero-enter hero-enter-delay-3 text-[19px] text-ink-700 mb-0">
              Llandaff House is a residential care home for Adults Without
              Nursing in Llangennech. Our September 2026 Care Inspectorate Wales
              inspection rated the service Good across all four themes, with no
              areas for improvement.
            </p>
          </div>
        </section>

        <section className="py-24 max-md:py-16">
          <div className="max-w-[800px] mx-auto px-6">
            <Reveal>
              <h2 className="mb-4">What the September 2026 report found</h2>
              <p>
                Care Inspectorate Wales visited Llandaff House between 26 August
                and 7 September 2026. The published report rates the service Good
                in each theme:
              </p>
              <ul className="list-disc pl-6 mb-6 space-y-2 font-sans text-[17px] text-ink-700">
                <li>Well-being</li>
                <li>Care and support</li>
                <li>Environment</li>
                <li>Leadership and management</li>
              </ul>
              <p>
                The report recorded no areas for improvement. Care is available in
                Welsh and English. The home is registered for dementia care and
                has 21 places.
              </p>
            </Reveal>

            <div className="grid grid-cols-2 max-sm:grid-cols-1 gap-4 my-10">
              <Reveal delay={1} className="inline-flex items-start gap-3 p-5 bg-teal-50 border border-teal-200 rounded-[12px] font-sans">
                <ShieldCheck className="w-6 h-6 text-teal-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-ink-900 text-[17px] mb-1">
                    CIW registration
                  </strong>
                  <span className="text-ink-700 text-[15px]">
                    SIN-00009093-CGLK · Cathedral Care Limited
                  </span>
                </div>
              </Reveal>
              <Reveal delay={2} className="inline-flex items-start gap-3 p-5 bg-teal-50 border border-teal-200 rounded-[12px] font-sans">
                <Utensils className="w-6 h-6 text-teal-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-ink-900 text-[17px] mb-1">
                    Food hygiene 5 / 5
                  </strong>
                  <span className="text-ink-700 text-[15px]">
                    Food Standards Agency · inspected 7 March 2024
                  </span>
                </div>
              </Reveal>
            </div>

            <Reveal delay={1}>
              <p className="mb-8">
                The CIW directory entry for Llandaff House was updated on 27
                October 2026. For the full wording of the inspection findings,
                please read the official report.
              </p>

              <div className="flex flex-wrap gap-3">
                <LinkButton
                  variant="primary"
                  href={CIW_REPORT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Read the full CIW report
                  <ExternalLink className="w-[18px] h-[18px]" strokeWidth={1.75} />
                </LinkButton>
                <LinkButton variant="secondary" href="/#contact">
                  Arrange a visit
                </LinkButton>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
