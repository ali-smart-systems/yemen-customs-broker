import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BrokerHeader } from "../components/CustomsInteractive";
import {
  buildPageWhatsAppUrl,
  getSubpageBySlug,
  getSubpagesByCategory,
  PHONE_DISPLAY,
  SITE_URL,
  SUBPAGES,
  TELEPHONE_URL,
} from "../data/subpages";

export const dynamicParams = false;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return SUBPAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getSubpageBySlug(slug);
  if (!page) return {};

  const canonicalUrl = `${SITE_URL}/${page.slug}`;
  const ogImage = page.heroImage ?? "/images/hero-maritime-port.jpg";

  return {
    title: page.seoTitle,
    description: page.seoDescription,
    keywords: page.keywords,
    alternates: {
      canonical: `/${page.slug}`,
    },
    openGraph: {
      title: page.seoTitle,
      description: page.seoDescription,
      url: canonicalUrl,
      siteName: "المخلّص الجمركي اليمني | Yemen Customs Broker",
      locale: "ar_YE",
      type: "article",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: page.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: page.seoTitle,
      description: page.seoDescription,
      images: [ogImage],
    },
  };
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.7a8.5 8.5 0 1 1 16.3-3.8Z" />
      <path d="M8.5 8.5c.5 2.5 2.5 4.5 5 5l1.5-1.2 2 1c-.2 1.4-1.3 2.2-2.7 2-3.8-.6-6.6-3.4-7.2-7.2-.2-1.4.6-2.5 2-2.7l1 2-1.6 1.1Z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function ArrowLeftIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 10c0 5.2-8 12-8 12S4 15.2 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export default async function CustomsSubpage({ params }: PageProps) {
  const { slug } = await params;
  const page = getSubpageBySlug(slug);

  if (!page) {
    notFound();
  }

  const pageUrl = `${SITE_URL}/${page.slug}`;
  const whatsappUrl = buildPageWhatsAppUrl(page.title);

  const relatedPages = page.relatedSlugs
    .map((s) => getSubpageBySlug(s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const portsAir = getSubpagesByCategory("ports-air");
  const centers = getSubpagesByCategory("centers");
  const services = getSubpagesByCategory("service");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}/#service`,
        name: page.title,
        serviceType: page.categoryLabel,
        description: page.seoDescription,
        url: pageUrl,
        areaServed: {
          "@type": "Place",
          name: page.locationOrScope,
        },
        provider: {
          "@type": "ProfessionalService",
          name: "المخلّص الجمركي اليمني للتخليص الجمركي والخدمات اللوجستية",
          alternateName: "Yemen Customs Broker",
          url: SITE_URL,
          telephone: "+967773234398",
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "الرئيسية",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: page.categoryLabel,
            item: `${SITE_URL}/${page.category === "service" ? "#services" : "#ports"}`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: page.shortTitle,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}/#faq`,
        mainEntity: page.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <div className="aj-shell" dir="rtl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <BrokerHeader homePrefix />

      <main>
        {/* Subpage Architectural Hero */}
        <section className="aj-sub-hero">
          <div className="aj-container">
            <nav className="aj-breadcrumb" aria-label="مسار التنقل">
              <Link href="/">الرئيسية</Link>
              <span aria-hidden="true">/</span>
              <Link href={page.category === "service" ? "/#services" : "/#ports"}>
                {page.categoryLabel}
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{page.shortTitle}</span>
            </nav>

            <div className={`aj-sub-hero-grid ${page.heroImage ? "" : "is-single"}`}>
              <div className="aj-sub-hero-copy">
                <div className="aj-sub-badges">
                  <span className="aj-sub-code" dir="ltr">
                    {page.code}
                  </span>
                  <span className="aj-sub-pill">{page.heroBadge}</span>
                </div>

                <h1>{page.title}</h1>
                <p className="aj-sub-lead">{page.lead}</p>

                <div className="aj-sub-cta-row">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="aj-btn aj-btn-gold aj-btn-lg"
                  >
                    <WhatsAppIcon />
                    <span>اطلب الخدمة عبر واتساب الآن</span>
                  </a>
                  <a
                    href={TELEPHONE_URL}
                    className="aj-btn aj-btn-dark-outline aj-btn-lg"
                    dir="ltr"
                  >
                    <PhoneIcon />
                    <span>{PHONE_DISPLAY}</span>
                  </a>
                </div>

                <div className="aj-sub-meta-bar">
                  <div className="aj-sub-meta-item">
                    <span>النطاق والموقع</span>
                    <strong>{page.locationOrScope}</strong>
                  </div>
                  <div className="aj-sub-meta-item">
                    <span>طبيعة الشحن والخدمة</span>
                    <strong>{page.shippingMode}</strong>
                  </div>
                  <div className="aj-sub-meta-item">
                    <span>الجهة المنفّذة</span>
                    <strong>المخلّص الجمركي اليمني (معتمد)</strong>
                  </div>
                </div>
              </div>

              {page.heroImage && (
                <div className="aj-sub-hero-media">
                  <Image
                    src={page.heroImage}
                    alt={page.title}
                    fill
                    priority
                    sizes="(max-width: 960px) 100vw, 42vw"
                    className="aj-sub-hero-img"
                  />
                  <div className="aj-sub-hero-scrim" />
                  <div className="aj-sub-hero-caption">
                    <span className="aj-live-dot" />
                    <span>استقبال فوري لمستندات {page.shortTitle}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Subpage Detailed Content + Sticky Action Sidebar */}
        <section className="aj-section aj-section-ivory">
          <div className="aj-container aj-sub-layout">
            <div className="aj-sub-main">
              {/* Overview */}
              <article className="aj-sub-card">
                <span className="aj-section-kicker">طبيعة العمل ونطاق التغطية</span>
                <h2>تفاصيل {page.title} مع المخلّص الجمركي اليمني</h2>
                {page.overviewParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </article>

              {/* Cargo Covered */}
              <article className="aj-sub-card">
                <span className="aj-section-kicker">الشحنات والقطاعات</span>
                <h2>أنواع البضائع والشحنات المشمولة</h2>
                <div className="aj-sub-chips-grid">
                  {page.cargoCovered.map((item) => (
                    <div key={item} className="aj-sub-cargo-chip">
                      <CheckIcon />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </article>

              {/* Required Documents */}
              <article className="aj-sub-card">
                <span className="aj-section-kicker">المستندات والوثائق</span>
                <h2>متطلبات ومستندات التخليص الجمركي</h2>
                <ul className="aj-sub-req-list">
                  {page.requirements.map((req) => (
                    <li key={req}>
                      <span className="aj-sub-check-box">
                        <CheckIcon />
                      </span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </article>

              {/* Fees & Tariffs */}
              <article className="aj-sub-card aj-sub-fees-card">
                <div className="aj-sub-fees-head">
                  <ShieldIcon />
                  <div>
                    <span className="aj-section-kicker is-gold">
                      الرسوم والتعرفة والشفافية
                    </span>
                    <h2>{page.feesAndTariffs.heading}</h2>
                  </div>
                </div>
                <p>{page.feesAndTariffs.summary}</p>
                <ul className="aj-sub-fees-points">
                  {page.feesAndTariffs.points.map((pt) => (
                    <li key={pt}>
                      <CheckIcon />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>

              {/* 4-Step Process */}
              <article className="aj-sub-card">
                <span className="aj-section-kicker">آلية التنفيذ</span>
                <h2>خطوات إنجاز المعاملة خطوة بخطوة</h2>
                <div className="aj-sub-steps-grid">
                  {page.steps.map((step) => (
                    <div key={step.num} className="aj-sub-step-box">
                      <span className="aj-sub-step-num" dir="ltr">
                        {step.num}
                      </span>
                      <h3>{step.title}</h3>
                      <p>{step.detail}</p>
                    </div>
                  ))}
                </div>
              </article>

              {/* Page-Specific FAQs */}
              <article className="aj-sub-card">
                <span className="aj-section-kicker">إجابات تخصصية</span>
                <h2>أسئلة شائعة حول {page.shortTitle}</h2>
                <div className="aj-sub-faqs">
                  {page.faqs.map((faq, idx) => (
                    <div key={faq.q} className="aj-sub-faq-item">
                      <h3>
                        <span dir="ltr">{String(idx + 1).padStart(2, "0")}.</span>{" "}
                        {faq.q}
                      </h3>
                      <p>{faq.a}</p>
                    </div>
                  ))}
                </div>
              </article>
            </div>

            {/* Sticky Sidebar */}
            <aside className="aj-sub-sidebar">
              <div className="aj-sub-cta-box">
                <span className="aj-sub-cta-kicker">تواصل مباشر وفوري</span>
                <h3>هل لديك شحنة مرتبطة بـ {page.shortTitle}؟</h3>
                <p>
                  أرسل نسخة الفاتورة أو بوليصة الشحن عبر واتساب ليراجعها المخلّص
                  الجمركي اليمني ويوضح لك المتطلبات والرسوم والخطوة التالية فوراً.
                </p>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="aj-btn aj-btn-gold aj-sub-full-btn"
                >
                  <WhatsAppIcon />
                  <span>واتساب: {page.shortTitle}</span>
                </a>

                <a
                  href={TELEPHONE_URL}
                  className="aj-btn aj-btn-dark-outline aj-sub-full-btn"
                  dir="ltr"
                >
                  <PhoneIcon />
                  <span>{PHONE_DISPLAY}</span>
                </a>

                <div className="aj-sub-guarantees">
                  <div>
                    <CheckIcon />
                    <span>تدقيق مسبق للوثائق وبنود HS Code</span>
                  </div>
                  <div>
                    <CheckIcon />
                    <span>وضوح تام في الرسوم وأسعار التخليص</span>
                  </div>
                  <div>
                    <CheckIcon />
                    <span>تحديثات مرحلية حتى إصدار إذن الفسح</span>
                  </div>
                </div>
              </div>

              <div className="aj-sub-related-box">
                <h3>صفحات وموانئ ذات صلة</h3>
                <div className="aj-sub-related-links">
                  {relatedPages.map((rel) => (
                    <Link
                      key={rel.slug}
                      href={`/${rel.slug}`}
                      className="aj-sub-related-link"
                    >
                      <span>{rel.shortTitle}</span>
                      <ArrowLeftIcon />
                    </Link>
                  ))}
                  <Link href="/" className="aj-sub-related-link is-home">
                    <span>العودة إلى الصفحة الرئيسية</span>
                    <ArrowLeftIcon />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Full Northern Yemen Subpages Directory Strip */}
        <section className="aj-section aj-section-white aj-directory-band">
          <div className="aj-container">
            <div className="aj-section-head aj-head-center">
              <span className="aj-section-kicker">دليل صفحات المخلّص الجمركي اليمني</span>
              <h2>صفحات الموانئ والمطار والمراكز الجمركية في شمال اليمن</h2>
            </div>

            <div className="aj-directory-columns">
              <div className="aj-directory-col">
                <h3>الموانئ البحرية والشحن الجوي</h3>
                <ul>
                  {portsAir.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/${item.slug}`}
                        className={item.slug === page.slug ? "is-current" : ""}
                      >
                        <PinIcon />
                        <span>{item.shortTitle}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="aj-directory-col">
                <h3>المراكز والمنافذ الجمركية في شمال اليمن</h3>
                <ul>
                  {centers.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/${item.slug}`}
                        className={item.slug === page.slug ? "is-current" : ""}
                      >
                        <PinIcon />
                        <span>{item.shortTitle}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="aj-directory-col">
                <h3>خدمات التخليص الجمركي المتخصصة</h3>
                <ul>
                  {services.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/${item.slug}`}
                        className={item.slug === page.slug ? "is-current" : ""}
                      >
                        <PinIcon />
                        <span>{item.shortTitle}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Executive Footer */}
      <footer className="aj-footer">
        <div className="aj-container">
          <div className="aj-footer-grid">
            <div className="aj-footer-brand">
              <Link href="/" className="aj-brand">
                <div className="aj-brand-seal aj-brand-seal-footer">
                  <Image
                    src="/icons/logo.svg"
                    alt="شعار المخلّص الجمركي اليمني"
                    width={46}
                    height={46}
                    className="w-[46px] h-[46px]"
                  />
                </div>
                <div className="aj-brand-text">
                  <span className="aj-brand-ar is-light">المخلّص الجمركي اليمني</span>
                  <span className="aj-brand-en is-gold">YEMEN CUSTOMS BROKER</span>
                </div>
              </Link>
              <p>
                المخلّص الجمركي اليمني للتخليص الجمركي والخدمات اللوجستية — وسيط
                ووكيل ومعقّب جمركي معتمد لإنهاء معاملات التخليص الجمركي عبر ميناء
                الحديدة وميناء الصليف ومطار صنعاء الدولي والمراكز الجمركية في شمال
                اليمن.
              </p>
            </div>

            <div>
              <h3 className="aj-footer-title">الموانئ والمراكز</h3>
              <ul className="aj-footer-list">
                {portsAir.map((item) => (
                  <li key={`fp-${item.slug}`}>
                    <Link href={`/${item.slug}`}>{item.shortTitle}</Link>
                  </li>
                ))}
                <li>
                  <Link href="/dhamar-customs">جمارك ذمار</Link> •{" "}
                  <Link href="/afar-customs">منفذ عفار</Link>
                </li>
                <li>
                  <Link href="/damt-customs">منفذ دمت</Link> •{" "}
                  <Link href="/raheda-customs">منفذ الراهدة</Link> •{" "}
                  <Link href="/hazm-customs">جمارك الحزم</Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="aj-footer-title">الخدمات الجمركية</h3>
              <ul className="aj-footer-list">
                {services.map((item) => (
                  <li key={`f-${item.slug}`}>
                    <Link href={`/${item.slug}`}>{item.shortTitle}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="aj-footer-title">التواصل المباشر</h3>
              <ul className="aj-footer-list">
                <li>ذمار – شمال اليمن</li>
                <li>
                  <a href={TELEPHONE_URL} dir="ltr" className="aj-footer-mono">
                    {PHONE_DISPLAY}
                  </a>
                </li>
                <li>
                  <a href={whatsappUrl} target="_blank" rel="noreferrer">
                    واتساب: {page.shortTitle}
                  </a>
                </li>
                <li dir="ltr" className="aj-footer-domain">
                  www.yemencustomsbroker.com
                </li>
              </ul>
            </div>
          </div>

          <div className="aj-footer-bottom">
            <span>
              © {new Date().getFullYear()} المخلّص الجمركي اليمني (Yemen Customs
              Broker). جميع الحقوق محفوظة.
            </span>
            <span>{page.title} • www.yemencustomsbroker.com</span>
          </div>
        </div>
      </footer>

      {/* Docked Floating Action Pill */}
      <div className="aj-float-dock" aria-label="التواصل السريع">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="aj-float-btn is-wa"
          aria-label={`تواصل عبر واتساب حول ${page.title}`}
        >
          <WhatsAppIcon />
          <span>واتساب</span>
        </a>
        <a
          href={TELEPHONE_URL}
          className="aj-float-btn is-call"
          aria-label="اتصال مباشر بالمخلّص الجمركي اليمني"
        >
          <PhoneIcon />
          <span>اتصال</span>
        </a>
      </div>
    </div>
  );
}
