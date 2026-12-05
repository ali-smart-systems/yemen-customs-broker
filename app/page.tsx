import Image from "next/image";
import Link from "next/link";
import {
  BrokerHeader,
  CustomsFaqAccordion,
  CustomsInquiryDesk,
  PortsDirectoryShowcase,
  ServiceCatalogMatrix,
  WorkflowAndDocsStudio,
} from "./components/CustomsInteractive";
import { getSubpagesByCategory } from "./data/subpages";

const PHONE_INTL = "967773234398";
const PHONE_DISPLAY = "+967 773 234 398";
const WHATSAPP_URL = `https://wa.me/${PHONE_INTL}`;
const TELEPHONE_URL = `tel:+${PHONE_INTL}`;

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

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 10c0 5.2-8 12-8 12S4 15.2 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function ShieldCheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
      <path d="m9 12 2 2 4-4" />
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

const MARQUEE_TAGS = [
  "ميناء الحديدة وعدن والصليف والمكلا",
  "منافذ شحن والوديعة وصرفيت وطوال وعلب",
  "مطار صنعاء وعدن وسيئون",
  "تخليص جمركي سريع ومعتمد",
  "حساب الرسوم والتعرفة الجمركية",
  "استخراج البيانات والتصاريح والإعفاءات",
  "تخليص الحاويات والسيارات والمعدات",
  "مواد غذائية وطبية وإلكترونيات",
  "الاستيراد والتصدير والترانزيت",
  "جمارك ذمار وعفار ودمت والراهدة والحزم",
];

const BROKER_PILLARS = [
  {
    code: "01",
    title: "أفضل مخلص ووكيل جمركي معتمد في اليمن",
    text: "خبرة ميدانية واسعة في لوائح الجمارك اليمنية تضمن لك تخليصاً جمركياً سريعاً عبر الموانئ البحرية والمنافذ البرية والمطارات الدولية.",
  },
  {
    code: "02",
    title: "دقة في حساب الرسوم والتعرفة الجمركية",
    text: "تصنيف سليم للبضائع وفق نظام HS Code مع وضوح مسبق لأسعار التخليص الجمركي في اليمن وتفادي أي غرامات أو فروقات تثمين.",
  },
  {
    code: "03",
    title: "استخراج البيانات والتصاريح والإعفاءات الجمركية",
    text: "نستكمل شهادات المنشأ والتصاريح الرقابية والإعفاءات الجمركية للمواد الغذائية والطبية والمعدات والسيارات والإلكترونيات.",
  },
  {
    code: "04",
    title: "خدمات الاستيراد والتصدير والترانزيت والنقل اللوجستي",
    text: "متابعة متكاملة للشحن البحري والبري والجوي وتنسيق الوكيل الملاحي والنقل اللوجستي حتى وصول البضاعة لمستودعك بأمان.",
  },
];

export default function Home() {
  const seaportPages = getSubpagesByCategory("seaport");
  const landAirPages = getSubpagesByCategory("land-air");
  const servicePages = getSubpagesByCategory("service");

  return (
    <div className="aj-shell" dir="rtl">
      {/* Executive Header */}
      <BrokerHeader />

      <main>
        {/* 1. Editorial Split Architectural Hero */}
        <section className="aj-hero" id="home">
          <div className="aj-hero-pattern" aria-hidden="true" />

          <div className="aj-container aj-hero-grid">
            <div className="aj-hero-copy">
              <div className="aj-hero-kicker">
                <span className="aj-live-dot" />
                <span>المخلّص الجمركي اليمني للتخليص الجمركي والخدمات اللوجستية</span>
              </div>

              <h1>
                <span className="aj-hero-brand-line">المخلّص الجمركي اليمني</span>
                تخليص جمركي سريع ومعتمد عبر{" "}
                <span className="aj-gold-underline">موانئ ومنافذ ومطارات</span> اليمن
              </h1>

              <p className="aj-hero-lead">
                يقدّم <strong>المخلّص الجمركي اليمني (Yemen Customs Broker)</strong>{" "}
                كافة خدمات التخليص الجمركي والوساطة والتعقيب الجمركي للشحن البحري
                والبري والجوي في الجمارك اليمنية؛ من تخليص الحاويات والبضائع
                التجارية والسيارات والمعدات الثقيلة والمواد الغذائية والطبية
                والإلكترونيات، إلى حساب الرسوم الجمركية والتعرفة الجمركية واستخراج
                البيانات الجمركية والتصاريح والإعفاءات وشهادات المنشأ.
              </p>

              <div className="aj-hero-cta-row">
                <a
                  href={`${WHATSAPP_URL}?text=${encodeURIComponent(
                    "السلام عليكم المخلّص الجمركي اليمني (Yemen Customs Broker)، أرغب في طلب خدمة تخليص جمركي."
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="aj-btn aj-btn-emerald aj-btn-lg"
                >
                  <WhatsAppIcon />
                  <span>تواصل مع المخلّص الجمركي</span>
                </a>

                <a
                  href={TELEPHONE_URL}
                  className="aj-btn aj-btn-outline aj-btn-lg"
                  dir="ltr"
                >
                  <PhoneIcon />
                  <span>{PHONE_DISPLAY}</span>
                </a>
              </div>

              <div className="aj-hero-metrics">
                <div className="aj-metric-block">
                  <strong>بحري • بري • جوي</strong>
                  <span>تغطية الموانئ والمنافذ البرية والمطارات الدولية</span>
                </div>
                <div className="aj-metric-divider" aria-hidden="true" />
                <div className="aj-metric-block">
                  <strong>HS Code</strong>
                  <span>حساب الرسوم الجمركية والتعرفة بدقة وشفافية</span>
                </div>
                <div className="aj-metric-divider" aria-hidden="true" />
                <div className="aj-metric-block">
                  <strong>معتمد وسريع</strong>
                  <span>معقّب ووسيط جمركي لخدمات الاستيراد والتصدير والترانزيت</span>
                </div>
              </div>
            </div>

            {/* Framed Asymmetric Visual Showcase */}
            <div className="aj-hero-visual-col">
              <div className="aj-hero-frame">
                <div className="aj-hero-photo-wrap">
                  <Image
                    src="/images/hero-maritime-port.jpg"
                    alt="ميناء بحري وحاويات شحن للتخليص الجمركي في اليمن - المخلّص الجمركي اليمني"
                    fill
                    priority
                    quality={88}
                    sizes="(max-width: 960px) 100vw, 48vw"
                    className="aj-hero-photo"
                  />
                  <div className="aj-hero-photo-overlay" />

                  <div className="aj-hero-top-tag">
                    <span>YEMEN CUSTOMS BROKER</span>
                    <span>•</span>
                    <span>CERTIFIED</span>
                  </div>

                  {/* Embedded Executive Operations Card */}
                  <div className="aj-hero-floating-card">
                    <div className="aj-floating-card-head">
                      <div>
                        <span className="aj-floating-eyebrow">شبكة التخليص الجمركي الشاملة</span>
                        <strong>الموانئ والمنافذ والمطارات اليمنية</strong>
                      </div>
                      <span className="aj-gold-tag">تخليص سريع</span>
                    </div>

                    <div className="aj-floating-hubs">
                      <span>ميناء الحديدة وعدن</span>
                      <span>الصليف والمكلا</span>
                      <span>شحن والوديعة</span>
                      <span>صرفيت وطوال وعلب</span>
                      <span>مطارات صنعاء وعدن وسيئون</span>
                      <span>ذمار وعفار ودمت</span>
                    </div>

                    <a href="#contact" className="aj-floating-action">
                      <span>جهّز طلب التخليص الجمركي وتواصل الآن</span>
                      <ArrowLeftIcon />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Deep Emerald Capability Strip */}
        <div className="aj-capability-band" aria-label="أبرز خدمات ومنافذ المخلّص الجمركي اليمني">
          <div className="aj-container aj-capability-inner">
            {MARQUEE_TAGS.map((tag) => (
              <span key={tag} className="aj-capability-item">
                <span className="aj-diamond-dot" aria-hidden="true" />
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* 3. Interactive Services & Cargo Matrix */}
        <section className="aj-section aj-section-ivory" id="services">
          <div className="aj-container">
            <div className="aj-section-head aj-head-split">
              <div>
                <span className="aj-section-kicker">خدمات جمركية ولوجستية متكاملة</span>
                <h2>حلول التخليص الجمركي والاستيراد والتصدير والترانزيت في اليمن</h2>
              </div>
              <p>
                نوفّر للتجار والشركات والأفراد منظومة متكاملة لإنجاز كافة المعاملات
                الجمركية عبر فريق من المخلصين الجمركيين المعتمدين؛ من استخراج البيانات
                الجمركية وحساب الرسوم والتعرفة الجمركية حتى النقل اللوجستي وتخليص الجمارك.
              </p>
            </div>

            <ServiceCatalogMatrix />
          </div>
        </section>

        {/* 4. Master-Detail Ports, Land Crossings, Airports & Internal Centers */}
        <section className="aj-section aj-section-emerald" id="ports">
          <div className="aj-container">
            <div className="aj-section-head aj-head-light aj-head-split">
              <div>
                <span className="aj-section-kicker is-gold">شبكة التغطية الجمركية في اليمن</span>
                <h2>الموانئ البحرية والمنافذ البرية والمطارات الدولية</h2>
              </div>
              <p>
                استعرض تفاصيل التخليص الجمركي في ميناء الحديدة وميناء عدن وميناء
                الصليف وميناء المكلا، ومنافذ شحن والوديعة وصرفيت وطوال وعلب، ومطار
                صنعاء الدولي ومطار عدن الدولي ومطار سيئون والمراكز الجمركية الداخلية.
              </p>
            </div>

            <PortsDirectoryShowcase />

            <div className="aj-disclaimer-bar">
              <ShieldCheckIcon />
              <p>
                تختلف متطلبات التخليص الجمركي والرسوم والتعرفة الجمركية وإمكانية
                العبور حسب نوع البضاعة ولوائح الجمارك اليمنية في كل ميناء أو منفذ أو
                مطار. يُرجى التواصل معنا قبل الشحن لتأكيد المتطلبات وتفادي أي تأخير.
              </p>
            </div>
          </div>
        </section>

        {/* 5. Clearance Workflow + Interactive Document Readiness Checker */}
        <section className="aj-section aj-section-white" id="workflow">
          <div className="aj-container">
            <div className="aj-section-head aj-head-center">
              <span className="aj-section-kicker">آلية العمل وفحص الوثائق</span>
              <h2>خطوات إنجاز معاملات التخليص الجمركي مع المخلّص الجمركي اليمني</h2>
              <p>
                مسار عمل واضح يبدأ من تدقيق المستندات وحساب الرسوم الجمركية وحتى
                إصدار إذن الفسح والنقل اللوجستي، مع أداة تفاعلية لفحص جاهزية أوراق شحنتك.
              </p>
            </div>

            <WorkflowAndDocsStudio />
          </div>
        </section>

        {/* 6. About Yemen Customs Broker */}
        <section className="aj-section aj-section-ivory" id="about">
          <div className="aj-container aj-about-layout">
            <div className="aj-about-story">
              <span className="aj-section-kicker">عن المخلّص الجمركي اليمني</span>
              <h2>وسيط ووكيل جمركي معتمد يمنح تجارتك السرعة والأمان</h2>
              <p>
                يمثّل <strong>المخلّص الجمركي اليمني للتخليص الجمركي والخدمات اللوجستية</strong>{" "}
                شريكاً موثوقاً لكل من يبحث عن شركة تخليص جمركي في اليمن أو أفضل مخلص
                جمركي معتمد لمتابعة معاملات الجمارك اليمنية بدقة واحترافية عالية.
              </p>
              <p>
                نغطي إجراءات الشحن البحري والبري والجوي ونُنجز تخليص الحاويات والبضائع
                التجارية والسيارات والمعدات الثقيلة والمواد الغذائية والطبية
                والإلكترونيات، مع التزام كامل بشفافية أسعار التخليص الجمركي في اليمن
                ودقة استخراج البيانات الجمركية والتصاريح والإعفاءات وشهادات المنشأ.
              </p>

              <div className="aj-pillars-grid">
                {BROKER_PILLARS.map((pillar) => (
                  <div key={pillar.code} className="aj-pillar-card">
                    <span className="aj-pillar-code" dir="ltr">
                      {pillar.code}
                    </span>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="aj-about-media-col">
              <div className="aj-about-photo-card">
                <Image
                  src="/images/customs-containers-hub.jpg"
                  alt="ساحة حاويات ولوجستيات للتخليص الجمركي في اليمن"
                  fill
                  sizes="(max-width: 960px) 100vw, 44vw"
                  className="aj-about-img"
                />
                <div className="aj-about-img-scrim" />

                <div className="aj-about-stamp">
                  <div className="aj-about-stamp-top">
                    <PinIcon />
                    <span>الجمهورية اليمنية • خدمات جمركية شاملة</span>
                  </div>
                  <strong>المخلّص الجمركي اليمني</strong>
                  <p>
                    Yemen Customs Broker • وسيط ووكيل ومعقّب جمركي معتمد لإنهاء
                    كافة المعاملات الجمركية واللوجستية بثقة ووضوح.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Comprehensive SEO FAQ Accordion */}
        <section className="aj-section aj-section-white" id="faq">
          <div className="aj-container aj-faq-layout">
            <div className="aj-faq-sidebar">
              <span className="aj-section-kicker">دليل المستوردين والتجار</span>
              <h2>الأسئلة الشائعة حول التخليص والجمارك اليمنية</h2>
              <p>
                إجابات واضحة حول اختيار أفضل مخلص جمركي في اليمن، وحساب الرسوم
                والتعرفة الجمركية، وأسعار التخليص الجمركي، وتخليص الشحنات عبر الموانئ
                والمنافذ البرية والمطارات الدولية.
              </p>
              <a
                href={`${WHATSAPP_URL}?text=${encodeURIComponent(
                  "السلام عليكم المخلّص الجمركي اليمني، لدي استفسار حول إجراءات ورسوم التخليص الجمركي في اليمن."
                )}`}
                target="_blank"
                rel="noreferrer"
                className="aj-btn aj-btn-emerald"
              >
                <WhatsAppIcon />
                <span>استشر المخلّص الجمركي مباشرة</span>
              </a>
            </div>

            <CustomsFaqAccordion />
          </div>
        </section>

        {/* 8. Smart Interactive Inquiry Desk & Contact Section */}
        <section className="aj-section aj-section-contact" id="contact">
          <div className="aj-container aj-contact-grid">
            <div className="aj-contact-info">
              <span className="aj-section-kicker is-gold">أرقام التواصل المباشر</span>
              <h2>تواصل مع المخلّص الجمركي اليمني وابدأ تخليص شحنتك الآن</h2>
              <p>
                إن كنت تبحث عن أرقام مخلصين جمركيين في اليمن لمتابعة شحنة بحرية أو
                برية أو جوية، حدّد الميناء أو المنفذ أو المطار ونوع البضاعة من
                البطاقة المقابلة، أو اتصل بنا مباشرة لتقديم استشارة فورية ومراجعة
                مستنداتك.
              </p>

              <div className="aj-contact-cards">
                <a href={TELEPHONE_URL} className="aj-contact-card">
                  <div className="aj-contact-card-icon">
                    <PhoneIcon />
                  </div>
                  <div>
                    <span>اتصال هاتفي مباشر</span>
                    <strong dir="ltr">{PHONE_DISPLAY}</strong>
                  </div>
                </a>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="aj-contact-card"
                >
                  <div className="aj-contact-card-icon">
                    <WhatsAppIcon />
                  </div>
                  <div>
                    <span>واتساب المخلّص الجمركي اليمني</span>
                    <strong>استقبال بوليصة الشحن والفواتير فوراً</strong>
                  </div>
                </a>

                <div className="aj-contact-card">
                  <div className="aj-contact-card-icon">
                    <PinIcon />
                  </div>
                  <div>
                    <span>نطاق الخدمات الجمركية</span>
                    <strong>الجمهورية اليمنية – الموانئ والمنافذ والمطارات</strong>
                  </div>
                </div>
              </div>
            </div>

            <CustomsInquiryDesk />
          </div>
        </section>

        {/* 8.5 Complete Subpages Directory for Seamless Internal Navigation & SEO */}
        <section className="aj-section aj-section-white aj-directory-band" id="directory">
          <div className="aj-container">
            <div className="aj-section-head aj-head-center">
              <span className="aj-section-kicker">الأدلة والصفحات التفصيلية</span>
              <h2>صفحات الموانئ والمنافذ والمطارات وخدمات التخليص الجمركي</h2>
              <p>
                انتقل مباشرةً إلى الصفحة التفصيلية لأي ميناء بحري أو منفذ بري أو
                مطار دولي أو خدمة جمركية لمعرفة المستندات، الرسوم والتعرفة
                الجمركية، وخطوات التخليص.
              </p>
            </div>

            <div className="aj-directory-columns">
              <div className="aj-directory-col">
                <h3>الموانئ البحرية اليمنية</h3>
                <ul>
                  {seaportPages.map((item) => (
                    <li key={item.slug}>
                      <Link href={`/${item.slug}`}>
                        <PinIcon />
                        <span>{item.shortTitle}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="aj-directory-col">
                <h3>المنافذ البرية والمطارات الدولية</h3>
                <ul>
                  {landAirPages.map((item) => (
                    <li key={item.slug}>
                      <Link href={`/${item.slug}`}>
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
                  {servicePages.map((item) => (
                    <li key={item.slug}>
                      <Link href={`/${item.slug}`}>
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

      {/* 9. Obsidian Charcoal Executive Footer */}
      <footer className="aj-footer">
        <div className="aj-container">
          <div className="aj-footer-grid">
            <div className="aj-footer-brand">
              <a href="#home" className="aj-brand">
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
              </a>
              <p>
                المخلّص الجمركي اليمني للتخليص الجمركي والخدمات اللوجستية — وسيط
                ووكيل ومعقّب جمركي معتمد لإنهاء معاملات التخليص الجمركي والاستيراد
                والتصدير والترانزيت والنقل اللوجستي عبر كافة موانئ ومنافذ ومطارات
                اليمن.
              </p>
            </div>

            <div>
              <h3 className="aj-footer-title">الخدمات الجمركية</h3>
              <ul className="aj-footer-list">
                {servicePages.map((item) => (
                  <li key={`fs-${item.slug}`}>
                    <Link href={`/${item.slug}`}>{item.shortTitle}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="aj-footer-title">الموانئ والمنافذ والمطارات</h3>
              <ul className="aj-footer-list">
                <li>
                  <Link href="/hodeidah-port">التخليص الجمركي في ميناء الحديدة</Link>
                </li>
                <li>
                  <Link href="/aden-port">التخليص الجمركي في ميناء عدن</Link>
                </li>
                <li>
                  <Link href="/salif-port">ميناء الصليف</Link>{" "}•{" "}
                  <Link href="/mukalla-port">ميناء المكلا</Link>
                </li>
                <li>
                  <Link href="/wadiah-port">منفذ الوديعة</Link>{" "}•{" "}
                  <Link href="/shahn-port">منفذ شحن</Link>{" "}•{" "}
                  <Link href="/sarfeet-port">منفذ صرفيت</Link>
                </li>
                <li>
                  <Link href="/sanaa-airport">مطار صنعاء</Link>{" "}•{" "}
                  <Link href="/aden-airport">مطار عدن</Link>{" "}•{" "}
                  <Link href="/seiyun-airport">مطار سيئون</Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="aj-footer-title">التواصل المباشر</h3>
              <ul className="aj-footer-list">
                <li>الجمهورية اليمنية • ذمار</li>
                <li>
                  <a href={TELEPHONE_URL} dir="ltr" className="aj-footer-mono">
                    {PHONE_DISPLAY}
                  </a>
                </li>
                <li>
                  <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                    تواصل واتساب مباشر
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
            <span>تخليص جمركي اليمن • الشحن البحري والبري والجوي • الخدمات اللوجستية</span>
          </div>
        </div>
      </footer>

      {/* Docked Floating Action Pill */}
      <div className="aj-float-dock" aria-label="التواصل السريع مع المخلّص الجمركي اليمني">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="aj-float-btn is-wa"
          aria-label="تواصل عبر واتساب المخلّص الجمركي اليمني"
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
