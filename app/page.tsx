import Image from "next/image";
import {
  AlJumailiHeader,
  CustomsFaqAccordion,
  JumailiInquiryDesk,
  PortsDirectoryShowcase,
  ServiceCatalogMatrix,
  WorkflowAndDocsStudio,
} from "./components/CustomsInteractive";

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
  "ميناء الحديدة البحري",
  "جمارك ذمار",
  "منفذ عفار",
  "منفذ دمت",
  "منفذ الراهدة",
  "جمارك الحزم",
  "تخليص حاويات 20 و40 قدم",
  "نظام ترميز HS Code",
  "إعداد البيان الجمركي",
  "تنسيق الوكيل الملاحي",
  "تخليص شاحنات ومعدات",
  "مواد غذائية ومواد بناء",
];

const JUMAILI_PILLARS = [
  {
    code: "A1",
    title: "خبرة عملية في الموانئ والمنافذ اليمنية",
    text: "معرفة ميدانية دقيقة بمتطلبات ميناء الحديدة وجمارك ذمار وعفار ودمت والراهدة والحزم لتجنيب شحنتك أي توقف.",
  },
  {
    code: "A2",
    title: "دقة في تصنيف HS Code والبيان الجمركي",
    text: "نحرص على مطابقة أوصاف البضاعة وتحديد البند الجمركي الصحيح وتوضيح الرسوم الجمركية قبل البدء.",
  },
  {
    code: "A3",
    title: "تنسيق مباشر مع الوكيل الملاحي والميدان",
    text: "متابعة حثيثة لإذن التسليم والمعاينة والترسيم لتقليل أيام الأرضيات وتسريع خروج الحاويات والشاحنات.",
  },
  {
    code: "A4",
    title: "شفافية وتواصل مباشر مع مكتب الجميلي",
    text: "خط تواصل فوري عبر الهاتف وواتساب مع المخلص المسؤول في ذمار لتلقي تحديثات واضحة في كل خطوة.",
  },
];

export default function Home() {
  return (
    <div className="aj-shell" dir="rtl">
      {/* Executive Header */}
      <AlJumailiHeader />

      <main>
        {/* 1. Editorial Split Architectural Hero (Warm Ivory + Framed Emerald Visual) */}
        <section className="aj-hero" id="home">
          <div className="aj-hero-pattern" aria-hidden="true" />

          <div className="aj-container aj-hero-grid">
            <div className="aj-hero-copy">
              <div className="aj-hero-kicker">
                <span className="aj-live-dot" />
                <span>مكتب الجميلي للتخليص الجمركي والخدمات اللوجستية • ذمار – اليمن</span>
              </div>

              <h1>
                <span className="aj-hero-brand-line">مكتب الجميلي</span>
                مخلصك الجمركي المعتمد لتخليص{" "}
                <span className="aj-gold-underline">الحاويات والبضائع</span> في اليمن
              </h1>

              <p className="aj-hero-lead">
                نقدّم في <strong>مكتب الجميلي (Al-Jumaili Customs Office)</strong>{" "}
                خدمات شحن وتخليص جمركي متكاملة لعمليات الاستيراد والتصدير في اليمن؛
                من إعداد البيان الجمركي وتصنيف البضائع وفق نظام ترميز{" "}
                <strong dir="ltr">HS Code</strong> وتنسيق الوكيل الملاحي، حتى الفسح
                الجمركي عبر ميناء الحديدة وجمارك ذمار ومنفذ عفار ودمت والراهدة والحزم.
              </p>

              <div className="aj-hero-cta-row">
                <a
                  href={`${WHATSAPP_URL}?text=${encodeURIComponent(
                    "السلام عليكم مكتب الجميلي للتخليص الجمركي، أرغب في طلب خدمة تخليص جمركي."
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="aj-btn aj-btn-emerald aj-btn-lg"
                >
                  <WhatsAppIcon />
                  <span>تواصل مع مكتب الجميلي</span>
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
                  <strong dir="ltr">06</strong>
                  <span>موانئ ومنافذ جمركية مغطاة في اليمن</span>
                </div>
                <div className="aj-metric-divider" aria-hidden="true" />
                <div className="aj-metric-block">
                  <strong>HS Code</strong>
                  <span>تصنيف دقيق وتقدير مسبق للرسوم الجمركية</span>
                </div>
                <div className="aj-metric-divider" aria-hidden="true" />
                <div className="aj-metric-block">
                  <strong>مباشر</strong>
                  <span>إشراف ميداني من مكتب ذمار المركزي</span>
                </div>
              </div>
            </div>

            {/* Framed Asymmetric Visual Showcase */}
            <div className="aj-hero-visual-col">
              <div className="aj-hero-frame">
                <div className="aj-hero-photo-wrap">
                  <Image
                    src="/images/hero-maritime-port.jpg"
                    alt="ميناء بحري وحاويات شحن للتخليص الجمركي بإشراف مكتب الجميلي في اليمن"
                    fill
                    priority
                    quality={88}
                    sizes="(max-width: 960px) 100vw, 48vw"
                    className="aj-hero-photo"
                  />
                  <div className="aj-hero-photo-overlay" />

                  <div className="aj-hero-top-tag">
                    <span>AL-JUMAILI CUSTOMS OFFICE</span>
                    <span>•</span>
                    <span>YEMEN</span>
                  </div>

                  {/* Embedded Executive Operations Card */}
                  <div className="aj-hero-floating-card">
                    <div className="aj-floating-card-head">
                      <div>
                        <span className="aj-floating-eyebrow">نطاق التخليص المعتمد</span>
                        <strong>ميناء الحديدة و5 منافذ جمركية</strong>
                      </div>
                      <span className="aj-gold-tag">وساطة معتمدة</span>
                    </div>

                    <div className="aj-floating-hubs">
                      <span>ميناء الحديدة</span>
                      <span>جمارك ذمار</span>
                      <span>منفذ عفار</span>
                      <span>منفذ دمت</span>
                      <span>منفذ الراهدة</span>
                      <span>جمارك الحزم</span>
                    </div>

                    <a href="#contact" className="aj-floating-action">
                      <span>ابدأ تجهيز طلب التخليص الجمركي الآن</span>
                      <ArrowLeftIcon />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Deep Emerald Capability Strip */}
        <div className="aj-capability-band" aria-label="أبرز خدمات ومنافذ مكتب الجميلي">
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
                <span className="aj-section-kicker">خدمات مكتب الجميلي</span>
                <h2>منظومة متكاملة للتخليص الجمركي والخدمات اللوجستية</h2>
              </div>
              <p>
                نوفّر للتجار والمستوردين حلولاً شاملة تشمل إعداد البيان الجمركي،
                تخليص الحاويات والشاحنات، تنسيق الوكيل الملاحي، وتصنيف البضائع بنظام{" "}
                <span dir="ltr">HS Code</span> لإنهاء معاملات الاستيراد والتصدير بثقة
                ووضوح.
              </p>
            </div>

            <ServiceCatalogMatrix />
          </div>
        </section>

        {/* 4. Master-Detail Customs Ports & Checkpoints Directory (Deep Emerald Section) */}
        <section className="aj-section aj-section-emerald" id="ports">
          <div className="aj-container">
            <div className="aj-section-head aj-head-light aj-head-split">
              <div>
                <span className="aj-section-kicker is-gold">الموانئ والمنافذ المعتمدة</span>
                <h2>نطاق عمل مكتب الجميلي عبر موانئ ومراكز اليمن</h2>
              </div>
              <p>
                اختر الميناء أو المركز الجمركي من القائمة لاستعراض تفاصيل خدمات
                التخليص، أنواع البضائع المغطاة، وآلية متابعة المعاملات الجمركية في كل
                موقع.
              </p>
            </div>

            <PortsDirectoryShowcase />

            <div className="aj-disclaimer-bar">
              <ShieldCheckIcon />
              <p>
                تخضع إجراءات التخليص والرسوم الجمركية والاشتراطات الرقابية لطبيعة
                كل بضاعة والأنظمة المعمول بها في الميناء أو المركز الجمركي. يُنصح
                بالتواصل مع مكتب الجميلي قبل الشحن لمراجعة الوثائق وتأكيد المتطلبات.
              </p>
            </div>
          </div>
        </section>

        {/* 5. Clearance Workflow + Interactive Document Readiness Checker */}
        <section className="aj-section aj-section-white" id="workflow">
          <div className="aj-container">
            <div className="aj-section-head aj-head-center">
              <span className="aj-section-kicker">خطوات التخليص وفحص المستندات</span>
              <h2>كيف يُنجز مكتب الجميلي معاملتك الجمركية خطوة بخطوة؟</h2>
              <p>
                اتبع المسار الواضح أدناه، واستخدم فاحص جاهزية المستندات التفاعلي
                لمعرفة الأوراق المكتملة لديك قبل إرسالها إلى المخلص الجمركي.
              </p>
            </div>

            <WorkflowAndDocsStudio />
          </div>
        </section>

        {/* 6. About Al-Jumaili Customs Office */}
        <section className="aj-section aj-section-ivory" id="about">
          <div className="aj-container aj-about-layout">
            <div className="aj-about-story">
              <span className="aj-section-kicker">عن مكتب الجميلي</span>
              <h2>شريك موثوق للتجار والمستوردين في الاستيراد والتصدير باليمن</h2>
              <p>
                يعمل <strong>مكتب الجميلي للتخليص الجمركي والخدمات اللوجستية</strong>{" "}
                انطلاقاً من مقره الرئيسي في محافظة ذمار كوسيط ومخلص جمركي معتمد
                يتولى متابعة معاملات التخليص في ميناء الحديدة والمراكز الجمركية
                الرئيسية (ذمار، عفار، دمت، الراهدة، الحزم).
              </p>
              <p>
                نركّز على حماية مصالح العميل عبر الفحص المبكر للفواتير وبوليصة الشحن،
                وتدقيق رموز <strong dir="ltr">HS Code</strong>، والتنسيق الفعّال مع
                الوكيل الملاحي والجهات المختصة لتخليص المواد الغذائية، مواد البناء،
                المعدات، الشاحنات، والحاويات بأعلى درجات الالتزام والدقة.
              </p>

              <div className="aj-pillars-grid">
                {JUMAILI_PILLARS.map((pillar) => (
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
                  alt="ساحة حاويات وشحن لوجستي يخدمها مكتب الجميلي للتخليص الجمركي"
                  fill
                  sizes="(max-width: 960px) 100vw, 44vw"
                  className="aj-about-img"
                />
                <div className="aj-about-img-scrim" />

                <div className="aj-about-stamp">
                  <div className="aj-about-stamp-top">
                    <PinIcon />
                    <span>ذمار – الجمهورية اليمنية</span>
                  </div>
                  <strong>مكتب الجميلي للتخليص الجمركي</strong>
                  <p>
                    Al-Jumaili Customs Office • إشراف مباشر، تدقيق مستندات، ومتابعة
                    ميدانية حتى الفسح والتسليم.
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
              <span className="aj-section-kicker">إجابات واضحة للمستوردين</span>
              <h2>الأسئلة الشائعة حول التخليص الجمركي في اليمن</h2>
              <p>
                جمعنا لك أكثر الاستفسارات تداولاً حول المستندات، الرسوم الجمركية،
                نظام <span dir="ltr">HS Code</span>، وتخليص الحاويات والبضائع في
                ميناء الحديدة والمنافذ الجمركية.
              </p>
              <a
                href={`${WHATSAPP_URL}?text=${encodeURIComponent(
                  "السلام عليكم مكتب الجميلي للتخليص الجمركي، لدي سؤال خاص حول إجراءات التخليص الجمركي."
                )}`}
                target="_blank"
                rel="noreferrer"
                className="aj-btn aj-btn-emerald"
              >
                <WhatsAppIcon />
                <span>اطرح سؤالك على المخلص</span>
              </a>
            </div>

            <CustomsFaqAccordion />
          </div>
        </section>

        {/* 8. Smart Interactive Inquiry Desk & Contact Section */}
        <section className="aj-section aj-section-contact" id="contact">
          <div className="aj-container aj-contact-grid">
            <div className="aj-contact-info">
              <span className="aj-section-kicker is-gold">تواصل مباشر مع المكتب</span>
              <h2>ابدأ إجراءات تخليص شحنتك مع مكتب الجميلي اليوم</h2>
              <p>
                سواء كانت لديك حاوية قادمة إلى ميناء الحديدة أو شحنة برية عبر جمارك
                ذمار أو عفار أو دمت أو الراهدة أو الحزم، فريقنا جاهز لمراجعة أوراقك
                وتولي كامل المعاملة الجمركية بكل أمانة ووضوح.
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
                    <span>واتساب مكتب الجميلي</span>
                    <strong>استقبال المستندات والطلبات فوراً</strong>
                  </div>
                </a>

                <div className="aj-contact-card">
                  <div className="aj-contact-card-icon">
                    <PinIcon />
                  </div>
                  <div>
                    <span>المقر الرئيسي للمكتب</span>
                    <strong>محافظة ذمار – الجمهورية اليمنية</strong>
                  </div>
                </div>
              </div>
            </div>

            <JumailiInquiryDesk />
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
                    alt="شعار مكتب الجميلي للتخليص الجمركي"
                    width={44}
                    height={44}
                  />
                </div>
                <div className="aj-brand-text">
                  <span className="aj-brand-ar is-light">مكتب الجميلي</span>
                  <span className="aj-brand-en is-gold">
                    AL-JUMAILI CUSTOMS OFFICE
                  </span>
                </div>
              </a>
              <p>
                مكتب الجميلي للتخليص الجمركي والخدمات اللوجستية في اليمن — مخلص
                جمركي معتمد لتخليص الحاويات والبضائع والشاحنات والمعدات والمواد
                الغذائية ومواد البناء عبر ميناء الحديدة والمراكز الجمركية الرئيسية.
              </p>
            </div>

            <div>
              <h3 className="aj-footer-title">أقسام الموقع</h3>
              <ul className="aj-footer-list">
                <li>
                  <a href="#services">الخدمات الجمركية واللوجستية</a>
                </li>
                <li>
                  <a href="#ports">الموانئ والمنافذ المعتمدة</a>
                </li>
                <li>
                  <a href="#workflow">خطوات التخليص وفحص الأوراق</a>
                </li>
                <li>
                  <a href="#about">عن مكتب الجميلي</a>
                </li>
                <li>
                  <a href="#faq">الأسئلة الشائعة</a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="aj-footer-title">الموانئ والمنافذ</h3>
              <ul className="aj-footer-list">
                <li>
                  <a href="#ports">تخليص جمركي ميناء الحديدة</a>
                </li>
                <li>
                  <a href="#ports">جمارك ذمار (المقر الرئيسي)</a>
                </li>
                <li>
                  <a href="#ports">منفذ وجمارك عفار</a>
                </li>
                <li>
                  <a href="#ports">منفذ وجمارك دمت</a>
                </li>
                <li>
                  <a href="#ports">منفذ الراهدة وجمارك الحزم</a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="aj-footer-title">التواصل المباشر</h3>
              <ul className="aj-footer-list">
                <li>ذمار – الجمهورية اليمنية</li>
                <li>
                  <a href={TELEPHONE_URL} dir="ltr" className="aj-footer-mono">
                    {PHONE_DISPLAY}
                  </a>
                </li>
                <li>
                  <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                    واتساب مكتب الجميلي المباشر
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
              © {new Date().getFullYear()} مكتب الجميلي للتخليص الجمركي (Al-Jumaili
              Customs Office). جميع الحقوق محفوظة.
            </span>
            <span>تخليص جمركي اليمن • ميناء الحديدة • ذمار • عفار • دمت • الراهدة • الحزم</span>
          </div>
        </div>
      </footer>

      {/* Docked Floating Action Pill */}
      <div className="aj-float-dock" aria-label="التواصل السريع مع مكتب الجميلي">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="aj-float-btn is-wa"
          aria-label="تواصل عبر واتساب مكتب الجميلي"
        >
          <WhatsAppIcon />
          <span>واتساب</span>
        </a>
        <a
          href={TELEPHONE_URL}
          className="aj-float-btn is-call"
          aria-label="اتصال مباشر بمكتب الجميلي"
        >
          <PhoneIcon />
          <span>اتصال</span>
        </a>
      </div>
    </div>
  );
}
