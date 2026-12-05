import type { Metadata, Viewport } from "next";
import { Cairo, Geist_Mono } from "next/font/google";
import "./globals.css";

const SITE_URL = "https://www.yemencustomsbroker.com";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0b1b3a",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  alternates: {
    canonical: "/",
  },

  title: {
    default:
      "مخلص جمركي معتمد في اليمن | Yemen Customs Broker للوساطة والتخليص الجمركي",
    template: "%s | Yemen Customs Broker",
  },

  description:
    "مكتب ومخلص جمركي معتمد في اليمن (Yemen Customs Broker) متخصص في الوساطة الجمركية وتخليص الحاويات والبضائع عبر ميناء الحديدة والمراكز الجمركية في ذمار وعفار ودمت والراهدة والحزم. تواصل مباشر عبر واتساب +967773234389.",

  keywords: [
    "مخلص جمركي في اليمن",
    "مخلص جمركي معتمد",
    "مكتب تخليص جمركي في اليمن",
    "الوساطة الجمركية اليمن",
    "Yemen Customs Broker",
    "Customs Broker Yemen",
    "تخليص جمركي ميناء الحديدة",
    "مخلص جمركي ذمار",
    "جمارك عفار",
    "جمارك دمت",
    "جمارك الراهدة",
    "جمارك الحزم",
    "تخليص حاويات وبضائع اليمن",
  ],

  openGraph: {
    title:
      "Yemen Customs Broker | مكتب ومخلص جمركي معتمد في اليمن",
    description:
      "خدمات الوساطة والتخليص الجمركي للشحنات البحرية والبرية وتدقيق المستندات عبر ميناء الحديدة والمراكز الجمركية في اليمن بإدارة مكتب ذمار.",
    url: SITE_URL,
    siteName: "Yemen Customs Broker",
    locale: "ar_YE",
    type: "website",
    images: [
      {
        url: "/images/hero-maritime-port.jpg",
        width: 1200,
        height: 630,
        alt: "Yemen Customs Broker - مكتب ومخلص جمركي معتمد في اليمن",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Yemen Customs Broker | مكتب ومخلص جمركي معتمد في اليمن",
    description:
      "مكتب وساطة وتخليص جمركي معتمد في اليمن لتخليص الحاويات والشحنات عبر ميناء الحديدة والمراكز الجمركية الرئيسية.",
    images: ["/images/hero-maritime-port.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Yemen Customs Broker - مكتب ومخلص جمركي معتمد في اليمن",
  alternateName: "Yemen Customs Broker",
  url: SITE_URL,
  telephone: "+967773234389",
  image: `${SITE_URL}/images/hero-maritime-port.jpg`,
  description:
    "مكتب ومخلص جمركي معتمد في اليمن لتخليص الحاويات والبضائع وتدقيق المستندات الجمركية عبر ميناء الحديدة والمراكز الجمركية الرئيسية.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "ذمار",
    addressRegion: "ذمار",
    addressCountry: "YE",
  },
  areaServed: {
    "@type": "Country",
    name: "Yemen",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+967773234389",
    contactType: "customer service",
    availableLanguage: ["Arabic", "English"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${geistMono.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
