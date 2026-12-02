import type { Metadata } from "next";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Dementia Care · Llandaff House Care Home",
  description:
    "Llandaff House is a CIW-registered residential care home for Adults Without Nursing, including dementia care, in Llangennech near Llanelli. 21 places, rated Good in September 2026.",
  alternates: {
    canonical: "/dementia-care",
  },
  openGraph: {
    title: "Dementia Care · Llandaff House Care Home",
    description:
      "Registered dementia care in a residential care home setting in Llangennech, Carmarthenshire.",
    url: "https://www.llandaffhouse.co.uk/dementia-care",
  },
};

export default function DementiaCarePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="py-24 max-md:py-16 bg-cream-100">
          <div className="max-w-[800px] mx-auto px-6">
            <Link
              href="/"
              className="hero-enter inline-flex items-center gap-1.5 font-sans text-[15px] font-medium text-teal-600 no-underline hover:text-teal-700 mb-6"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={2} />
              Back to home
            </Link>
            <Eyebrow className="hero-enter hero-enter-delay-1 block mb-3">Dementia care</Eyebrow>
            <h1 className="hero-enter hero-enter-delay-2 mb-4">Care adapted to each person.</h1>
            <p className="hero-enter hero-enter-delay-3 text-[19px] text-ink-700 mb-0">
              Llandaff House is registered with Care Inspectorate Wales for
              residential care (Adults Without Nursing), including dementia
              care. We support residents through change while keeping their
              independence and identity at the centre of daily life.
            </p>
          </div>
        </section>

        <section className="py-24 max-md:py-16">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="grid grid-cols-[1.1fr_1fr] max-md:grid-cols-1 gap-16 items-start">
              <Reveal>
                <h2 className="mb-4">How we support residents with dementia</h2>
                <p>
                  We support residents with dementia of varying stages. Our aim
                  is to help each person maintain as independent a life as they
                  physically, emotionally and mentally can — adapting our
                  service around them, never the other way round.
                </p>
                <p>
                  With joint support from visiting professionals, we also care
                  for residents living with Parkinson&apos;s, diabetes, cancer,
                  heart conditions, arthritis and other physical needs.
                </p>
                <p>
                  Reminiscence groups and a monthly programme of activities —
                  art, cooking, quizzes, games, puzzles, spa days and visiting
                  entertainers — are part of everyday life at Llandaff House,
                  and can be especially rewarding for residents with dementia.
                </p>
                <p>
                  Care Inspectorate Wales rated the service Good in all four
                  themes in its September 2026 inspection, with no areas for
                  improvement. Services are available in Welsh and English.
                </p>
              </Reveal>
              <Reveal delay={1} className="rounded-[18px] overflow-hidden bg-cream-200 aspect-[4/5] max-md:aspect-[4/3] relative">
                <Image
                  src="/photos/lounge.jpeg"
                  alt="The main lounge at Llandaff House, with wingback chairs arranged for residents to sit and talk."
                  fill
                  sizes="(max-width: 860px) 100vw, 45vw"
                  className="object-cover"
                />
              </Reveal>
            </div>

            <Reveal className="mt-16 max-w-[760px]">
              <h2 className="mb-4">A settled home for older people</h2>
              <p>
                Llandaff House has 21 places in a quiet village setting on Mwrwg
                Road, Llangennech. Residents can bring their own furniture and
                pets where suitable, spend time in the garden and patio, and
                remain part of village life — shops, chemist, community centre,
                park and the rugby club nearby.
              </p>
              <p className="mb-8">
                If you are exploring dementia care for someone you love, we
                welcome a visit so you can see the home for yourself and ask
                anything that is on your mind.
              </p>
              <div className="flex flex-wrap gap-3">
                <LinkButton variant="primary" href="/#contact">
                  Arrange a visit
                </LinkButton>
                <LinkButton variant="secondary" href="/inspection">
                  Read our inspection summary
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
