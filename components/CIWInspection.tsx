import { Utensils, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Eyebrow } from "./ui/Eyebrow";
import { Reveal } from "./motion/Reveal";

const CIW_REPORT_URL =
  "https://digital.careinspectorate.wales/backend/directory/service/SIN-00009093-CGLK/LatestInspectionReport";

export function CIWInspection() {
  return (
    <section className="py-24 max-md:py-16 bg-sage-100" id="inspection">
      <div className="max-w-[1200px] mx-auto px-6">
        <Reveal className="max-w-[760px] mb-12">
          <Eyebrow className="block mb-3">Care Inspectorate Wales</Eyebrow>
          <h2 className="mb-3">Rated Good in every theme.</h2>
          <p className="text-[19px] text-ink-700">
            Our September 2026 Care Inspectorate Wales inspection rated Llandaff
            House Good across all four themes, with no areas for improvement.
          </p>
        </Reveal>

        <Reveal className="grid grid-cols-[1.4fr_1fr] max-md:grid-cols-1 gap-16 items-center p-12 max-md:p-8 bg-white border border-ink-100 rounded-[18px] shadow-sm">
          <div>
            <p className="font-serif text-[27px] max-md:text-[22px] text-ink-900 leading-[1.25] m-0 mb-4">
              Good · Well-being · Care and support · Environment · Leadership
              and management
            </p>
            <p className="font-sans text-[17px] text-ink-700 leading-[1.55] m-0 mb-4">
              Inspection visits took place between 26 August and 7 September
              2026. Llandaff House is registered for residential care (Adults
              Without Nursing), including dementia care, with 21 places.
              Services are available in Welsh and English.
            </p>
            <p className="font-sans text-[17px] text-ink-700 leading-[1.55] m-0">
              <Link href="/inspection" className="text-teal-700 font-medium">
                Read our inspection summary
              </Link>
              {" · "}
              <a
                href={CIW_REPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-700 font-medium"
              >
                full CIW report
              </a>
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <div className="inline-flex items-center gap-3 p-[14px_18px] bg-teal-50 border border-teal-200 rounded-[12px] font-sans">
              <Utensils className="w-6 h-6 text-teal-700 shrink-0" />
              <div>
                <strong className="text-[27px] text-teal-700 block leading-none">
                  5 / 5
                </strong>
                <span className="text-ink-700 text-[15px]">
                  Food Hygiene Rating · inspected 7 Mar 2024
                </span>
              </div>
            </div>
            <div className="inline-flex items-center gap-3 p-[14px_18px] bg-teal-50 border border-teal-200 rounded-[12px] font-sans">
              <ShieldCheck className="w-6 h-6 text-teal-700 shrink-0" />
              <div>
                <strong className="text-[27px] text-teal-700 block leading-none">
                  SIN-00009093-CGLK
                </strong>
                <span className="text-ink-700 text-[15px]">
                  CIW registration · Cathedral Care Limited
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
