import type { Metadata } from "next";
import Image from "next/image";
import { ArrowLeft, MessageCircle, Phone, Mail } from "lucide-react";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Fees & Funding · Llandaff House Care Home",
  description:
    "How fees work at Llandaff House Care Home in Llangennech. Talk to us about self-funding or local authority support — ring 01554 821689 or email llandaffhouse@aol.com.",
  alternates: {
    canonical: "/fees",
  },
  openGraph: {
    title: "Fees & Funding · Llandaff House Care Home",
    description:
      "Funding should not be stressful. We will guide you through self-funding or local authority support step by step.",
    url: "https://www.llandaffhouse.co.uk/fees",
  },
};

export default function FeesPage() {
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
            <Eyebrow className="hero-enter hero-enter-delay-1 block mb-3">Fees &amp; funding</Eyebrow>
            <h1 className="hero-enter hero-enter-delay-2 mb-4">Funding shouldn&apos;t be stressful.</h1>
            <p className="hero-enter hero-enter-delay-3 text-[19px] text-ink-700 mb-0">
              We know this can feel overwhelming. Whether you are self-funding
              or exploring local authority support, we will guide you through it
              step by step.
            </p>
          </div>
        </section>

        <section className="py-24 max-md:py-16">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="grid grid-cols-[1.1fr_1fr] max-md:grid-cols-1 gap-16 items-start">
              <Reveal>
                <h2 className="mb-4">How fees work in general</h2>
                <p>
                  Care home fees vary depending on each person&apos;s needs and
                  the support arranged around them. Some families pay privately
                  (self-funding). Others receive help through their local
                  authority after a care and financial assessment.
                </p>
                <p>
                  We do not publish fee figures on this website. The right
                  conversation is a personal one — about the care needed,
                  funding routes that may apply, and what a move to Llandaff
                  House would look like for your family.
                </p>
                <p>
                  When you get in touch, we can explain the process in plain
                  language, point you towards the next steps with social
                  services where relevant, and arrange a visit so you can see
                  the home for yourself.
                </p>

                <h2 className="mt-10 mb-4">Talk to us</h2>
                <p>
                  Ring or email the home, or send a message through our contact
                  form. We will aim to get back to you within one working day.
                </p>

                <div className="flex flex-col gap-4 my-6 font-sans text-[17px] text-ink-900">
                  <div className="flex gap-3.5 items-center">
                    <Phone className="w-[22px] h-[22px] text-teal-600 shrink-0" strokeWidth={1.75} />
                    <a href="tel:01554821689" className="text-ink-900 font-semibold no-underline hover:text-teal-600">
                      01554 821689
                    </a>
                  </div>
                  <div className="flex gap-3.5 items-center">
                    <Mail className="w-[22px] h-[22px] text-teal-600 shrink-0" strokeWidth={1.75} />
                    <a
                      href="mailto:llandaffhouse@aol.com"
                      className="text-ink-900 no-underline hover:text-teal-600"
                    >
                      llandaffhouse@aol.com
                    </a>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <LinkButton variant="primary" href="/#contact">
                    <MessageCircle className="w-[18px] h-[18px]" strokeWidth={1.75} />
                    Talk to us about fees
                  </LinkButton>
                  <LinkButton variant="secondary" href="/visiting">
                    Visiting information
                  </LinkButton>
                </div>
              </Reveal>

              <Reveal delay={1} className="rounded-[18px] overflow-hidden bg-cream-200 aspect-[4/5] max-md:aspect-[4/3] relative">
                <Image
                  src="/photos/garden.jpeg"
                  alt="The garden at Llandaff House Care Home"
                  fill
                  sizes="(max-width: 860px) 100vw, 45vw"
                  className="object-cover"
                />
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
