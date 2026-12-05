import type { Metadata, Viewport } from "next";
import { Geist_Mono, IBM_Plex_Sans_Arabic, Tajawal } from "next/font/google";
import "./globals.css";

const SITE_URL = "https://www.yemencustomsbroker.com";

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-body",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const tajawal = Tajawal({
  variable: "--font-display",
  subsets: ["arabic", "latin"],
  weight: ["500", "700", "800", "900"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0e221e",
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
      "مكتب الجميلي للتخليص الجمركي والخدمات اللوجستية في اليمن | Al-Jumaili Customs Office",
    template: "%s | مكتب الجميلي للتخليص الجمركي",
  },

  description:
    "مكتب الجميلي للتخليص الجمركي والخدمات اللوجستية في اليمن (Al-Jumaili Customs Office) — مخلص جمركي معتمد لتخليص الحاويات والبضائع والشاحنات والمعدات والمواد الغذائية ومواد البناء عبر ميناء الحديدة وجمارك ذمار ومنفذ عفار ودمت والراهدة والحزم، مع إعداد البيان الجمركي وتصنيف HS Code وتنسيق الوكيل الملاحي. تواصل مباشر: +967773234389.",

  keywords: [
    "مكتب الجميلي",
    "مكتب الجميلي للتخليص الجمركي",
    "مكتب الجميلي للخدمات اللوجستية",
    "Al-Jumaili Customs Office",
    "Al-Jumaili Customs Broker",
    "مخلص جمركي",
    "مخلص جمركي معتمد",
    "مخلص جمركي في اليمن",
    "مكتب تخليص جمركي",
    "مكتب تخليص جمركي في اليمن",
    "تخليص جمركي اليمن",
    "التخليص الجمركي في اليمن",
    "تخليص جمركي ميناء الحديدة",
    "ميناء الحديدة البحري",
    "جمارك ذمار",
    "مكتب تخليص جمركي ذمار",
    "منفذ عفار",
    "جمارك عفار",
    "منفذ دمت",
    "جمارك دمت",
    "منفذ الراهدة",
    "جمارك الراهدة",
    "جمارك الحزم",
    "منفذ الحزم",
    "تخليص بضائع",
    "تخليص حاويات",
    "تخليص حاويات 20 قدم",
    "تخليص حاويات 40 قدم",
    "بيان جمركي",
    "إعداد البيان الجمركي",
    "نظام ترميز HS Code",
    "تصنيف البضائع HS Code",
    "التعريفة الجمركية في اليمن",
    "شحن وتخليص",
    "استيراد وتصدير اليمن",
    "رسوم جمركية",
    "احتساب الرسوم الجمركية اليمن",
    "متابعة معاملات جمركية",
    "وكيل ملاحي",
    "تنسيق وكيل ملاحي ميناء الحديدة",
    "تخليص شاحنات",
    "تخليص مركبات وآليات",
    "تخليص معدات",
    "تخليص معدات ثقيلة وقطع غيار",
    "تخليص مواد غذائية",
    "تخليص مواد بناء",
    "تخليص حديد وأسمنت",
    "تدقيق بوليصة الشحن والفاتورة التجارية",
    "شهادة المنشأ وقائمة التعبئة",
    "إذن الفسح الجمركي",
    "Yemen Customs Broker",
    "Customs Broker Yemen",
    "Yemen Customs Clearance",
  ],

  openGraph: {
    title:
      "مكتب الجميلي للتخليص الجمركي والخدمات اللوجستية في اليمن | Al-Jumaili Customs Office",
    description:
      "مكتب الجميلي — شريكك المعتمد في التخليص الجمركي وتخليص الحاويات والبضائع والشاحنات والمعدات عبر ميناء الحديدة ومنافذ ذمار وعفار ودمت والراهدة والحزم.",
    url: SITE_URL,
    siteName: "مكتب الجميلي للتخليص الجمركي | Al-Jumaili Customs Office",
    locale: "ar_YE",
    type: "website",
    images: [
      {
        url: "/images/hero-maritime-port.jpg",
        width: 1200,
        height: 630,
        alt: "مكتب الجميلي للتخليص الجمركي والخدمات اللوجستية في اليمن",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "مكتب الجميلي للتخليص الجمركي في اليمن | Al-Jumaili Customs Office",
    description:
      "تخليص حاويات وبضائع وشاحنات ومعدات ومواد غذائية ومواد بناء عبر ميناء الحديدة وجمارك ذمار وعفار ودمت والراهدة والحزم.",
    images: ["/images/hero-maritime-port.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#organization`,
      name: "مكتب الجميلي للتخليص الجمركي والخدمات اللوجستية",
      alternateName: [
        "مكتب الجميلي",
        "Al-Jumaili Customs Office",
        "Yemen Customs Broker",
      ],
      url: SITE_URL,
      telephone: "+967773234389",
      image: `${SITE_URL}/images/hero-maritime-port.jpg`,
      logo: `${SITE_URL}/icons/logo.svg`,
      description:
        "مكتب الجميلي للتخليص الجمركي والخدمات اللوجستية في اليمن — مخلص جمركي معتمد لتخليص الحاويات والبضائع والشاحنات والمعدات والمواد الغذائية ومواد البناء عبر ميناء الحديدة وجمارك ذمار وعفار ودمت والراهدة والحزم.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "ذمار",
        addressRegion: "ذمار",
        addressCountry: "YE",
      },
      areaServed: [
        { "@type": "Country", name: "Yemen" },
        { "@type": "Place", name: "ميناء الحديدة" },
        { "@type": "Place", name: "جمارك ذمار" },
        { "@type": "Place", name: "منفذ عفار" },
        { "@type": "Place", name: "منفذ دمت" },
        { "@type": "Place", name: "منفذ الراهدة" },
        { "@type": "Place", name: "جمارك الحزم" },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+967773234389",
        contactType: "customer service",
        availableLanguage: ["Arabic", "English"],
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "ما هي المستندات المطلوبة لبدء التخليص الجمركي في ميناء الحديدة ومنافذ اليمن؟",
          acceptedAnswer: {
            "@type": "Answer",
            text: "يتطلب تخليص البضائع والحاويات في اليمن عادةً الفاتورة التجارية الأصلية، بوليصة الشحن (B/L)، قائمة التعبئة (Packing List)، شهادة المنشأ، وأي تصاريح رقابية أو شهادات مواصفات خاصة بنوع البضاعة كالمواد الغذائية أو المعدات.",
          },
        },
        {
          "@type": "Question",
          name: "ما هي المنافذ والمراكز الجمركية التي يغطيها مكتب الجميلي في اليمن؟",
          acceptedAnswer: {
            "@type": "Answer",
            text: "ينطلق مكتب الجميلي للتخليص الجمركي من مقره الرئيسي في محافظة ذمار لتغطية ميناء الحديدة البحري، وجمارك ذمار، ومنفذ عفار، ومنفذ دمت، ومنفذ الراهدة، وجمارك الحزم.",
          },
        },
        {
          "@type": "Question",
          name: "كيف يساعد مكتب الجميلي في تصنيف HS Code وتقدير الرسوم الجمركية؟",
          acceptedAnswer: {
            "@type": "Answer",
            text: "يقوم فريقنا بمراجعة أوصاف البضاعة وتحديد البند الجمركي الدقيق وفق نظام الترميز المنسق (HS Code) وإعداد البيان الجمركي وتوضيح المتطلبات والرسوم الجمركية المتوقعة قبل الشحن لتفادي الغرامات والتأخير.",
          },
        },
        {
          "@type": "Question",
          name: "هل يخلّص مكتب الجميلي المواد الغذائية ومواد البناء والمعدات والشاحنات؟",
          acceptedAnswer: {
            "@type": "Answer",
            text: "نعم، يتخصص مكتب الجميلي في تخليص الحاويات البحرية 20 و40 قدم، وتخليص الشاحنات البرية، والمواد الغذائية والاستهلاكية، ومواد البناء والحديد، والمعدات الثقيلة وقطع الغيار والبضائع التجارية العامة.",
          },
        },
      ],
    },
  ],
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
      className={`${ibmPlexArabic.variable} ${tajawal.variable} ${geistMono.variable}`}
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
