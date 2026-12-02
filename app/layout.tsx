import type { Metadata } from "next";
import { Lora, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-lora",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.llandaffhouse.co.uk"),
  title: "Llandaff House Care Home · Llangennech, Llanelli",
  description:
    "A safe, comfortable residential and dementia care home in the heart of Llangennech, near Llanelli. 21 places, rated Good by Care Inspectorate Wales (September 2026). Caring since 1991.",
  openGraph: {
    title: "Llandaff House Care Home",
    description:
      "Residential and dementia care in Llangennech since 1991. CIW rated Good in all four themes (September 2026).",
    images: ["/photos/patio.jpeg"],
    locale: "en_GB",
    type: "website",
    url: "https://www.llandaffhouse.co.uk",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${lora.variable} ${inter.variable}`}>
      <body>
        <Script id="motion-boot" strategy="beforeInteractive">
          {`try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('motion-ready')}}catch(e){}`}
        </Script>
        <Script
          defer
          data-website-id="dfid_Nc0jpX0RiMgflrx2oEO1G"
          data-domain="llandaffhouse.co.uk"
          src="https://datafa.st/js/script.js"
          strategy="afterInteractive"
        />
        {children}
      </body>
    </html>
  );
}
