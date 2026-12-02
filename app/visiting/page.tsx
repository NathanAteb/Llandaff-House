import type { Metadata } from "next";
import Image from "next/image";
import { ArrowLeft, MapPin, Phone, Mail } from "lucide-react";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Visiting · Llandaff House Care Home",
  description:
    "Visit Llandaff House Care Home at 6 Mwrwg Road, Llangennech, SA14 8UA — close to the M4 near Llanelli and Swansea. Ring 01554 821689 to arrange a visit.",
  alternates: {
    canonical: "/visiting",
  },
  openGraph: {
    title: "Visiting · Llandaff House Care Home",
    description:
      "Find us in Llangennech, close to the M4 near Llanelli and Swansea. Arrange a visit any day that suits you.",
    url: "https://www.llandaffhouse.co.uk/visiting",
  },
};

export default function VisitingPage() {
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
            <Eyebrow className="hero-enter hero-enter-delay-1 block mb-3">Visiting</Eyebrow>
            <h1 className="hero-enter hero-enter-delay-2 mb-4">Come and see us.</h1>
            <p className="hero-enter hero-enter-delay-3 text-[19px] text-ink-700 mb-0">
              We welcome visits any day that suits you. Give us a ring first so
              we can put the kettle on and show you round.
            </p>
          </div>
        </section>

        <section className="py-24 max-md:py-16">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="grid grid-cols-[1.1fr_1fr] max-md:grid-cols-1 gap-16 items-start">
              <Reveal>
                <h2 className="mb-4">Where to find us</h2>
                <p>
                  Llandaff House sits on Mwrwg Road in the village of
                  Llangennech, in the Llanelli area of Carmarthenshire. We are
                  close to the M4, which makes the home straightforward to reach
                  for families travelling from Llanelli, Swansea and the wider
                  region.
                </p>
                <p>
                  The village has local shops, a chemist, restaurants, a
                  community centre with cafe and library, a park with bowling,
                  and the rugby club at the end of Mwrwg Road. Church and chapels
                  are nearby, and a minister visits Llandaff House monthly for
                  services.
                </p>

                <div className="flex flex-col gap-5 my-8 font-sans text-[17px] text-ink-900">
                  <div className="flex gap-3.5 items-start">
                    <MapPin className="w-[22px] h-[22px] text-teal-600 shrink-0 mt-0.5" strokeWidth={1.75} />
                    <div>
                      6 Mwrwg Road
                      <br />
                      Llangennech, Llanelli
                      <br />
                      SA14 8UA
                    </div>
                  </div>
                  <div className="flex gap-3.5 items-start">
                    <Phone className="w-[22px] h-[22px] text-teal-600 shrink-0 mt-0.5" strokeWidth={1.75} />
                    <div>
                      <a href="tel:01554821689" className="text-ink-900 font-semibold no-underline hover:text-teal-600">
                        01554 821689
                      </a>
                      <br />
                      <span className="text-ink-500 text-[15px]">
                        Mrs Rhian Siddell-Owen, Manager
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-3.5 items-start">
                    <Mail className="w-[22px] h-[22px] text-teal-600 shrink-0 mt-0.5" strokeWidth={1.75} />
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
                    Arrange a visit
                  </LinkButton>
                  <LinkButton variant="secondary" href="tel:01554821689">
                    Call 01554 821689
                  </LinkButton>
                </div>
              </Reveal>

              <div className="flex flex-col gap-4">
                <Reveal delay={1} className="rounded-[18px] overflow-hidden bg-cream-200 aspect-[4/3] relative">
                  <Image
                    src="/photos/exterior.jpeg"
                    alt="The front of Llandaff House on Mwrwg Road, Llangennech."
                    fill
                    sizes="(max-width: 860px) 100vw, 45vw"
                    className="object-cover"
                  />
                </Reveal>
                <Reveal delay={2} className="h-[260px] rounded-[12px] overflow-hidden border border-ink-100">
                  <iframe
                    src="https://www.google.com/maps?q=Llandaff+House+Care+Home,+6+Mwrwg+Road,+Llangennech,+Llanelli,+SA14+8UA&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Llandaff House location on Google Maps"
                  />
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
