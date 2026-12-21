import type { Metadata } from "next";
import { Montserrat, Open_Sans } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { SITE_CONFIG } from "@/data/content";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-open-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://caturelang.com"),
  title: {
    default: "PT Catur Elang Perkasa — EPC, Construction & O&M Solutions Since 1994",
    template: "%s | PT Catur Elang Perkasa",
  },
  description:
    "Indonesian national EPC, general construction, operation & maintenance (O&M), and energy investment company serving oil & gas, power, and industrial leaders since 1994.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "PT Catur Elang Perkasa — Solusi EPC, Konstruksi & O&M",
    description:
      "30+ tahun menghadirkan layanan EPC, konstruksi sipil & mekanikal, serta O&M tersertifikasi ISO di seluruh Indonesia.",
    type: "website",
    locale: "id_ID",
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_CONFIG.companyName,
  url: "https://caturelang.com",
  foundingDate: "1994",
  telephone: "+62217503355",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl. Margasatwa No. 111, Pondok Labu, Cilandak Barat",
    addressLocality: "Jakarta Selatan",
    postalCode: "12450",
    addressCountry: "ID",
  },
  sameAs: [SITE_CONFIG.linkedinUrl, SITE_CONFIG.instagramUrl, SITE_CONFIG.youtubeUrl],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${montserrat.variable} ${openSans.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </LanguageProvider>
      </body>
    </html>
  );
}
