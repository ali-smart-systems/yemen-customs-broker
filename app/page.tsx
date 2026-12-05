import Image from "next/image";
import {
  HeaderNav,
  InteractiveClearanceProcess,
  LiveCustomsTracker,
  PortsNetworkShowcase,
  QuickClearanceBuilder,
} from "./components/CustomsInteractive";

const PHONE_INTL = "967773234389";
const PHONE_DISPLAY = "+967 773 234 389";
const WHATSAPP_URL = `https://wa.me/${PHONE_INTL}`;
const TELEPHONE_URL = `tel:+${PHONE_INTL}`;

function whatsappServiceUrl(serviceTitle: string) {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(
    `السلام عليكم مكتب المخلص الجمركي المعتمد (Yemen Customs Broker)، أرغب في الاستفسار عن خدمة: ${serviceTitle}.`
  )}`;
}

function ShipIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 17h18l-2.5 4h-13L3 17Z" />
      <path d="M6 17V8h12v9M9 8V5h6v3M12 5V2.5" />
      <path d="M2.5 21.8c2-.9 3.5-.9 5.5 0s3.5.9 5.5 0 3.5-.9 5.5 0 2.5.7 3 .2" />
    </svg>
  );
}

function DocumentIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
      <path d="M14 2v6h6M8 13h8M8 17h6M8 9h2" />
    </svg>
  );
}

function TruckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 6h11v11H3zM14 10h4.5L21 13.5V17h-7z" />
      <circle cx="7.5" cy="18.5" r="2" />
      <circle cx="17.5" cy="18.5" r="2" />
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

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" />
      <path d="M2.5 12h19M12 2.5a14.5 14.5 0 0 1 0 19M12 2.5a14.5 14.5 0 0 0 0 19" />
    </svg>
  );
}

function HeadsetIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.5 14v-2.5a8.5 8.5 0 0 1 17 0V14" />
      <rect x="3" y="13" width="4" height="6.5" rx="2" />
      <rect x="17" y="13" width="4" height="6.5" rx="2" />
      <path d="M17 19.5c-1 2-3 2-5 2" />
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

function ArrowLeftIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}

const stats = [
  {
    value: "06",
    label: "نقاط تخليص وموانئ",
    detail: "ميناء الحديدة البحري و5 مراكز جمركية",
    accent: "gold",
  },
  {
    value: "04",
    label: "خطوات وساطة دقيقة",
    detail: "من استلام الملف حتى إصدار إذن الخروج",
    accent: "teal",
  },
  {
    value: "معتمد",
    label: "تمثيل جمركي رسمي",
    detail: "تجهيز البيانات وتدقيق التعريفة والوثائق",
    accent: "gold",
  },
  {
    value: "فوري",
    label: "متابعة مكتب ذمار",
    detail: "إشراف ميداني وتقارير مستمرة عبر واتساب",
    accent: "teal",
  },
];

const services = [
  {
    code: "01",
    category: "وساطة جمركية",
    title: "الوساطة والتخليص الجمركي المتكامل",
    description:
      "تمثيل رسمي للتجار والمستوردين في إعداد وتقديم البيانات الجمركية، وإنهاء إجراءات المعاينة والترسيم حتى استلام الفسح النظامي.",
    tags: ["تنظيم البيان الجمركي", "المعاينة والترسيم"],
    icon: <DocumentIcon />,
  },
  {
    code: "02",
    category: "الموانئ البحرية",
    title: "تخليص الحاويات والشحنات البحرية",
    description:
      "إدارة ملفات الحاويات والبضائع الواردة بحراً قبل رسوّ السفينة لتفادي غرامات الأرضيات وتسريع خروج الشحنة من الميناء.",
    tags: ["حاويات 20 و40 قدم", "تقليل زمن الأرضيات"],
    icon: <ShipIcon />,
  },
  {
    code: "03",
    category: "حركة الشحنات",
    title: "التنسيق الميداني والربط بين المراكز",
    description:
      "تنسيق مستمر بين مناديب الميناء والمراكز الجمركية الداخلية لمتابعة عبور الشاحنات واستكمال الأختام والتصاريح دون انقطاع.",
    tags: ["مناديب ميدانيون", "متابعة خط السير"],
    icon: <TruckIcon />,
  },
  {
    code: "04",
    category: "استشارات التعريفة",
    title: "الاستشارات الجمركية وتصنيف البضائع",
    description:
      "توجيه المستوردين مسبقاً حول البنود الجمركية، الاشتراطات الرقابية، والأذونات المطلوبة لكل صنف قبل إبرام صفقة الاستيراد.",
    tags: ["توضيح الاشتراطات", "استشارة قبل الشحن"],
    icon: <GlobeIcon />,
  },
  {
    code: "05",
    category: "سلامة الملفات",
    title: "تدقيق ومطابقة مستندات الاستيراد",
    description:
      "مراجعة دقيقة للفاتورة التجارية، بوليصة الشحن، بيان العبوة، وشهادة المنشأ لاكتشاف أي تضارب ومعالجته قبل وصول الشحنة.",
    tags: ["فحص البوليصة والفاتورة", "مطابقة شهادة المنشأ"],
    icon: <ShieldIcon />,
  },
  {
    code: "06",
    category: "خدمة العملاء",
    title: "متابعة مباشرة وتقارير مرحلية",
    description:
      "خط تواصل مباشر مع المخلص المسؤول في مكتب ذمار لتقديم إجابات فورية وإرسال تحديثات واضحة عند إتمام كل مرحلة جمركية.",
    tags: ["تواصل واتساب مباشر", "شفافية في كل مرحلة"],
    icon: <HeadsetIcon />,
  },
];

const aboutFeatures = [
  {
    title: "مخلص جمركي يتولى ملفك مباشرة",
    description: "تعامل مباشر مع فريق المكتب في ذمار دون وسطاء إضافيين أو تعقيد.",
    icon: <HeadsetIcon />,
  },
  {
    title: "مراجعة استباقية تمنع التأخير",
    description: "فحص كامل للوثائق وتوضيح الرسوم والمتطلبات النظامية قبل الشروع في التنفيذ.",
    icon: <ShieldIcon />,
  },
  {
    title: "توثيق وتحديثات في كل محطة",
    description: "تقارير سريعة عبر واتساب تضعك في صورة وضع الشحنة حتى الفسح النهائي.",
    icon: <DocumentIcon />,
  },
  {
    title: "حضور فعال في الميناء والمراكز",
    description: "تغطية ممتدة من ميناء الحديدة إلى مراكز ذمار وعفار ودمت والراهدة والحزم.",
    icon: <PinIcon />,
  },
];

export default function Home() {
  return (
    <div className="site-shell" dir="rtl">
      {/* Executive Topbar */}
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-contact">
            <a href={TELEPHONE_URL} className="topbar-phone" dir="ltr">
              <PhoneIcon />
              <span>{PHONE_DISPLAY}</span>
            </a>
            <span className="topbar-divider" aria-hidden="true" />
            <span className="topbar-location">
              <PinIcon />
              <span>مكتب الوساطة الجمركية: ذمار – الجمهورية اليمنية</span>
            </span>
          </div>

          <div className="topbar-status">
            <span className="pulse-dot" />
            <span>مخلص جمركي معتمد • استقبال طلبات التخليص على مدار الساعة</span>
          </div>
        </div>
      </div>

      {/* Adaptive Glassmorphic Header */}
      <HeaderNav />

      <main>
        {/* Hero Section */}
        <section className="hero" id="home">
          <div className="hero-backdrop" aria-hidden="true">
            <Image
              src="/images/hero-maritime-port.jpg"
              alt="ميناء تجاري وحاويات شحن بحري للتخليص الجمركي في اليمن"
              fill
              priority
              quality={88}
              sizes="100vw"
              className="hero-bg-image"
            />
            <div className="hero-scrim" />
            <div className="hero-grid-overlay" />
            <div className="hero-ambient-glow" />
          </div>

          <div className="container hero-container">
            <div className="hero-grid">
              <div className="hero-content">
                <div className="eyebrow-pill">
                  <span className="pulse-dot is-gold" />
                  <span>مكتب ومخلص جمركي معتمد في اليمن • Yemen Customs Broker</span>
                </div>

                <h1>
                  مخلصك الجمركي المعتمد{" "}
                  <span className="text-gold-gradient">لإنجاز شحناتك</span>
                  <br />
                  عبر موانئ ومراكز اليمن
                </h1>

                <p className="hero-description">
                  في <strong>Yemen Customs Broker</strong> نتولى عنك كافة إجراءات
                  الوساطة والتخليص الجمركي للحاويات والبضائع التجارية، بدءاً من
                  فحص الوثائق وتجهيز البيانات قبل الوصول وحتى الفسح الميداني عبر
                  ميناء الحديدة والمراكز الجمركية الرئيسية.
                </p>

                <div className="hero-actions">
                  <a
                    className="btn btn-gold btn-lg"
                    href={`${WHATSAPP_URL}?text=${encodeURIComponent(
                      "السلام عليكم مكتب Yemen Customs Broker، أرغب في التواصل مع المخلص الجمركي لطلب خدمة تخليص."
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <WhatsAppIcon />
                    <span>تحدث مع المخلص الآن</span>
                  </a>
                  <a className="btn btn-glass btn-lg" href="#locations">
                    <span>تصفح الموانئ والمراكز</span>
                    <ArrowLeftIcon />
                  </a>
                </div>

                <div className="hero-trust-row">
                  <div className="hero-trust-chip">
                    <ShipIcon />
                    <span>وساطة ميناء الحديدة</span>
                  </div>
                  <div className="hero-trust-chip">
                    <ShieldIcon />
                    <span>تدقيق مستندات قبل الشحن</span>
                  </div>
                  <div className="hero-trust-chip">
                    <PinIcon />
                    <span>إشراف مباشر من ذمار</span>
                  </div>
                </div>
              </div>

              {/* Interactive Live Clearance Tracker Card */}
              <LiveCustomsTracker />
            </div>
          </div>
        </section>

        {/* Elevated Glassmorphic KPI Bridge */}
        <section className="stats-bridge" aria-label="أرقام ومؤشرات مكتب المخلص الجمركي">
          <div className="container">
            <div className="stats-grid">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className={`stat-card stat-accent-${stat.accent}`}
                >
                  <div className="stat-value" dir="ltr">
                    {stat.value}
                  </div>
                  <div className="stat-copy">
                    <strong>{stat.label}</strong>
                    <span>{stat.detail}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="section services-section" id="services">
          <div className="container">
            <div className="section-heading">
              <span className="section-kicker">خدمات الوساطة الجمركية</span>
              <h2>حلول تخليص جمركي مصممة للتجار والمستوردين</h2>
              <p>
                نجمع بين الخبرة النظامية والمتابعة الميدانية لتخليص بضائعك بسلاسة
                ودقة، وتفادي أي عقبات إجرائية في الموانئ البحرية والمراكز البرية.
              </p>
            </div>

            <div className="services-grid">
              {services.map((service) => (
                <article className="service-card" key={service.title}>
                  <div className="service-card-head">
                    <div className="service-icon">{service.icon}</div>
                    <div className="service-head-meta">
                      <span className="service-category">{service.category}</span>
                      <span className="service-code" dir="ltr">
                        {service.code}
                      </span>
                    </div>
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <div className="service-tags">
                    {service.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <a
                    href={whatsappServiceUrl(service.title)}
                    target="_blank"
                    rel="noreferrer"
                    className="service-link"
                  >
                    <span>استشر المخلص حول هذه الخدمة</span>
                    <ArrowLeftIcon />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="section section-soft about-section" id="about">
          <div className="container about-grid">
            <div className="about-visual-frame">
              <div className="about-visual">
                <Image
                  src="/images/customs-containers-hub.jpg"
                  alt="محطة حاويات ولوجستيات للتخليص الجمركي في اليمن"
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  className="about-photo"
                />
                <div className="about-photo-scrim" />

                {/* Floating Coordinates Glass Pill */}
                <div className="about-floating-coords">
                  <span className="pulse-dot" />
                  <span dir="ltr">14.54° N, 44.40° E</span>
                  <span>• مكتب ذمار</span>
                </div>

                {/* Bottom Glass Executive Badge */}
                <div className="about-label">
                  <div className="about-label-top">
                    <div>
                      <strong>Yemen Customs Broker</strong>
                      <span>مكتب ومخلص جمركي معتمد – محافظة ذمار</span>
                    </div>
                    <span className="about-verified-pill">وساطة معتمدة</span>
                  </div>
                  <div className="about-label-metrics">
                    <span>تمثيل رسمي</span>
                    <span>•</span>
                    <span>تدقيق قبل الوصول</span>
                    <span>•</span>
                    <span>متابعة فورية</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="about-content">
              <span className="section-kicker">عن مكتب المخلص الجمركي</span>
              <h2>التزام مهني وحضور ميداني يحمي شحنتك ووقتك</h2>
              <p>
                يُعد مكتب <strong>Yemen Customs Broker</strong> كياناً متخصصاً في
                أعمال الوساطة والتخليص الجمركي في اليمن، يعمل من مقره المركزي في
                محافظة ذمار لخدمة المستوردين والشركات التجارية. نرتكز على التدقيق
                المسبق، المعرفة الدقيقة بمتطلبات كل منفذ، والشفافية الكاملة في
                التعامل حتى وصول بضاعتك بأمان.
              </p>

              <div className="feature-grid">
                {aboutFeatures.map((feature) => (
                  <div className="feature-card" key={feature.title}>
                    <div className="feature-icon">{feature.icon}</div>
                    <div>
                      <strong>{feature.title}</strong>
                      <span>{feature.description}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Dark Maritime Ports & Customs Centers Network Showcase */}
        <section className="locations-showcase" id="locations">
          <div className="locations-ambient" aria-hidden="true" />
          <div className="container locations-container">
            <div className="section-heading section-heading-light">
              <span className="section-kicker">نطاق التغطية الميدانية</span>
              <h2>الموانئ والمراكز الجمركية التي نعمل بها</h2>
              <p>
                تصفح خريطة نقاط الوساطة الجمركية التي يغطيها مكتبنا داخل اليمن،
                واختر المنفذ لمعرفة تفاصيل الخدمة والتواصل المباشر مع المخلص المختص.
              </p>
            </div>

            <PortsNetworkShowcase />

            <div className="location-note">
              <ShieldIcon />
              <p>
                تخضع إجراءات التخليص والمتطلبات التنظيمية لطبيعة البضاعة ولوائح
                كل منفذ أو مركز جمركي. نوصي بالتواصل مع مكتبنا قبل الشحن لمراجعة
                الأوراق وتأكيد نطاق العمل بدقة.
              </p>
            </div>
          </div>
        </section>

        {/* Interactive 4-Step Clearance Journey */}
        <section className="section section-soft process-section" id="process">
          <div className="container">
            <div className="section-heading">
              <span className="section-kicker">منهجية العمل</span>
              <h2>مسار واضح لإنجاز معاملتك الجمركية</h2>
              <p>
                انقر على أي خطوة لاستعراض المستندات والمخرجات المطلوبة، لتكون على
                بيّنة كاملة من مسار شحنتك منذ فتح الملف وحتى استلام إذن الفسح.
              </p>
            </div>

            <InteractiveClearanceProcess />
          </div>
        </section>

        {/* Executive CTA + Interactive WhatsApp Clearance Builder */}
        <section className="cta" id="contact">
          <div className="cta-grid-bg" aria-hidden="true" />
          <div className="container cta-layout">
            <div className="cta-copy">
              <span className="section-kicker section-kicker-gold">
                مكتب التواصل المباشر
              </span>
              <h2>تحتاج مخلصاً جمركياً معتمداً لشحنتك القادمة؟</h2>
              <p>
                اختر المنفذ ونوع البضاعة من البطاقة التفاعلية لإرسال ملخص جاهز عبر
                واتساب، أو اتصل بنا مباشرة للتنسيق مع المخلص المسؤول ومراجعة
                المستندات فوراً.
              </p>

              <div className="cta-direct-cards">
                <a href={TELEPHONE_URL} className="cta-info-pill">
                  <div className="cta-info-icon">
                    <PhoneIcon />
                  </div>
                  <div>
                    <span>الخط الساخن والاتصال</span>
                    <strong dir="ltr">{PHONE_DISPLAY}</strong>
                  </div>
                </a>

                <div className="cta-info-pill">
                  <div className="cta-info-icon">
                    <PinIcon />
                  </div>
                  <div>
                    <span>مقر مكتب الوساطة</span>
                    <strong>محافظة ذمار – اليمن</strong>
                  </div>
                </div>
              </div>
            </div>

            <QuickClearanceBuilder />
          </div>
        </section>
      </main>

      {/* Executive Footer */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-about">
              <a href="#home" className="brand">
                <div className="brand-mark brand-mark-dark">
                  <Image
                    src="/icons/logo.svg"
                    alt="شعار Yemen Customs Broker"
                    width={46}
                    height={46}
                  />
                </div>
                <span>
                  <span className="brand-title footer-brand-title">
                    YEMEN CUSTOMS BROKER
                  </span>
                  <span className="brand-subtitle footer-brand-subtitle">
                    CERTIFIED BROKERAGE • YEMEN
                  </span>
                </span>
              </a>
              <p>
                مكتب ومخلص جمركي معتمد في اليمن لإنهاء معاملات التخليص الجمركي
                للحاويات والشحنات التجارية ومراجعة المستندات عبر ميناء الحديدة
                والمراكز الجمركية الرئيسية.
              </p>
            </div>

            <div>
              <div className="footer-title">روابط سريعة</div>
              <div className="footer-links">
                <a href="#services">خدمات الوساطة الجمركية</a>
                <a href="#about">عن المكتب</a>
                <a href="#locations">الموانئ والمراكز</a>
                <a href="#process">خطوات التخليص</a>
                <a href="#contact">طلب مخلص جمركي</a>
              </div>
            </div>

            <div>
              <div className="footer-title">الموانئ والمراكز</div>
              <div className="footer-links">
                <a href="#locations">ميناء الحديدة البحري</a>
                <a href="#locations">جمارك ذمار وعفار</a>
                <a href="#locations">جمارك دمت والراهدة</a>
                <a href="#locations">جمارك الحزم</a>
              </div>
            </div>

            <div>
              <div className="footer-title">بيانات التواصل</div>
              <div className="footer-links">
                <span>ذمار – الجمهورية اليمنية</span>
                <a href={TELEPHONE_URL} dir="ltr" className="footer-phone-link">
                  {PHONE_DISPLAY}
                </a>
                <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                  محادثة واتساب المباشرة
                </a>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} Yemen Customs Broker. جميع الحقوق
              محفوظة.
            </span>
            <span>ذمار – اليمن • مكتب ومخلص جمركي معتمد</span>
          </div>
        </div>
      </footer>

      {/* Floating Quick Contact Actions */}
      <div className="floating-contact" aria-label="أزرار التواصل الفوري">
        <a
          className="floating-whatsapp"
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          aria-label="تواصل مع المخلص الجمركي عبر واتساب"
        >
          <WhatsAppIcon />
          <span>واتساب</span>
        </a>

        <a
          className="floating-phone"
          href={TELEPHONE_URL}
          aria-label="اتصال مباشر بالمخلص الجمركي"
        >
          <PhoneIcon />
          <span>اتصال</span>
        </a>
      </div>
    </div>
  );
}
