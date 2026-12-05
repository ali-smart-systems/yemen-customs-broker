"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const PHONE = "967773234398";
const PHONE_DISPLAY = "+967 773 234 398";
const WHATSAPP_BASE = `https://wa.me/${PHONE}`;
const TELEPHONE = `tel:+${PHONE}`;

function buildWhatsAppUrl(message: string) {
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}

/* ===========================
   Minimalist Architectural Icons
=========================== */

function ShipIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 17h18l-2.5 4h-13L3 17Z" />
      <path d="M6 17V8h12v9M9 8V5h6v3M12 5V2.5" />
      <path d="M2.5 21.8c2-.9 3.5-.9 5.5 0s3.5.9 5.5 0 3.5-.9 5.5 0 2.5.7 3 .2" />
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

function DocumentIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
      <path d="M14 2v6h6M8 13h8M8 17h6M8 9h2" />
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

function LayersIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m12 2 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5" />
      <path d="m3 17 9 5 9-5" />
    </svg>
  );
}

function CompassIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" />
      <polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5" />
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

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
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

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h11" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

/* ===========================
   1. Al-Jumaili Executive Header
=========================== */

const NAV_ITEMS = [
  { href: "#home", id: "home", label: "الرئيسية" },
  { href: "#services", id: "services", label: "الخدمات" },
  { href: "#ports", id: "ports", label: "المنافذ والموانئ" },
  { href: "#workflow", id: "workflow", label: "آلية التخليص" },
  { href: "#about", id: "about", label: "مكتب الجميلي" },
  { href: "#faq", id: "faq", label: "الأسئلة الشائعة" },
  { href: "#contact", id: "contact", label: "طلب تخليص" },
];

export function AlJumailiHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const elements = NAV_ITEMS.map((i) => document.getElementById(i.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const top = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (top[0]?.target.id) setActiveSection(top[0].target.id);
      },
      { rootMargin: "-22% 0px -58% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <header className={`aj-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="aj-container aj-header-bar">
        <a href="#home" className="aj-brand" aria-label="مكتب الجميلي للتخليص الجمركي">
          <div className="aj-brand-seal">
            <Image
              src="/icons/logo.svg"
              alt="شعار مكتب الجميلي للتخليص الجمركي"
              width={44}
              height={44}
              priority
            />
          </div>
          <div className="aj-brand-text">
            <span className="aj-brand-ar">مكتب الجميلي</span>
            <span className="aj-brand-en">AL-JUMAILI CUSTOMS OFFICE</span>
          </div>
        </a>

        <nav className="aj-nav" aria-label="التنقل الرئيسي">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={activeSection === item.id ? "is-active" : ""}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="aj-header-actions">
          <a href={TELEPHONE} className="aj-hotline-chip" dir="ltr">
            <PhoneIcon />
            <span>{PHONE_DISPLAY}</span>
          </a>

          <a
            href={buildWhatsAppUrl(
              "السلام عليكم مكتب الجميلي للتخليص الجمركي، أرغب في الاستفسار عن خدمة تخليص جمركي."
            )}
            target="_blank"
            rel="noreferrer"
            className="aj-btn aj-btn-emerald aj-header-wa"
          >
            <WhatsAppIcon />
            <span>واتساب مباشر</span>
          </a>

          <button
            type="button"
            className="aj-menu-btn"
            aria-label={mobileOpen ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`aj-drawer ${mobileOpen ? "is-open" : ""}`} aria-hidden={!mobileOpen}>
        <div className="aj-container aj-drawer-body">
          <nav className="aj-drawer-links" aria-label="قائمة الجوال">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={activeSection === item.id ? "is-active" : ""}
                onClick={() => setMobileOpen(false)}
              >
                <span>{item.label}</span>
                <ArrowLeftIcon />
              </a>
            ))}
          </nav>

          <div className="aj-drawer-cta">
            <a
              href={buildWhatsAppUrl(
                "السلام عليكم مكتب الجميلي للتخليص الجمركي، أود التواصل مع المخلص الجمركي."
              )}
              target="_blank"
              rel="noreferrer"
              className="aj-btn aj-btn-emerald"
              onClick={() => setMobileOpen(false)}
            >
              <WhatsAppIcon />
              <span>محادثة واتساب</span>
            </a>
            <a
              href={TELEPHONE}
              dir="ltr"
              className="aj-btn aj-btn-outline"
              onClick={() => setMobileOpen(false)}
            >
              <PhoneIcon />
              <span>{PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

/* ===========================
   2. Interactive Tabbed Services & Cargo Matrix
=========================== */

type ServiceCategory = "all" | "clearance" | "maritime" | "advisory";

type ServiceItem = {
  id: string;
  code: string;
  category: Exclude<ServiceCategory, "all">;
  badge: string;
  title: string;
  summary: string;
  bullets: string[];
  featured?: boolean;
};

const SERVICES_LIST: ServiceItem[] = [
  {
    id: "full-clearance",
    code: "01",
    category: "clearance",
    badge: "التخليص والبيان الجمركي",
    title: "إعداد البيان الجمركي والتخليص الشامل للبضائع",
    summary:
      "يتولى مكتب الجميلي تمثيل التجار والمستوردين في تنظيم وتقديم البيان الجمركي، وإنهاء المعاينة والترسيم وسداد الرسوم الجمركية حتى إصدار إذن الفسح النظامي بأسرع وقت.",
    bullets: ["تنظيم البيان الجمركي بدقة", "متابعة معاملات جمركية ميدانياً", "تخليص بضائع استيراد وتصدير اليمن"],
    featured: true,
  },
  {
    id: "containers-maritime",
    code: "02",
    category: "maritime",
    badge: "الموانئ والحاويات",
    title: "تخليص حاويات ميناء الحديدة وتنسيق الوكيل الملاحي",
    summary:
      "متابعة متكاملة لإجراءات تخليص حاويات 20 قدم و40 قدم، والتنسيق المباشر مع الوكيل الملاحي لاستلام إذن التسليم وتفادي غرامات الأرضيات والتأخير في الميناء.",
    bullets: ["تنسيق الوكيل الملاحي وإذن التسليم", "تخليص حاويات بحرية كاملة ومجمّعة", "تقليل تكاليف الأرضيات والانتظار"],
  },
  {
    id: "hs-code-tariff",
    code: "03",
    category: "advisory",
    badge: "التصنيف والرسوم",
    title: "تصنيف البضائع بنظام ترميز HS Code وتقدير الرسوم الجمركية",
    summary:
      "دراسة دقيقة لأوصاف السلع وتحديد البند الجمركي الصحيح وفق نظام ترميز HS Code لتقدير الرسوم الجمركية والاشتراطات الرقابية قبل شحن البضاعة.",
    bullets: ["تحديد رمز HS Code المعتمد", "حساب تقديري للرسوم الجمركية", "تجنب فروقات التثمين والغرامات"],
  },
  {
    id: "land-trucks",
    code: "04",
    category: "clearance",
    badge: "المنافذ البرية",
    title: "تخليص الشاحنات والمركبات عبر المراكز الجمركية",
    summary:
      "إنجاز سريع لمعاملات الشاحنات البرية والبضائع العابرة عبر جمارك ذمار ومنفذ عفار ومنفذ دمت ومنفذ الراهدة وجمارك الحزم مع متابعة خط السير خطوة بخطوة.",
    bullets: ["تخليص شاحنات وبرادات النقل", "تنسيق العبور في 5 مراكز حيوية", "تحديثات واتساب فورية للتاجر"],
  },
  {
    id: "docs-audit",
    code: "05",
    category: "advisory",
    badge: "تدقيق الوثائق",
    title: "فحص ومطابقة مستندات الشحن والاستيراد قبل الوصول",
    summary:
      "مراجعة استباقية للفاتورة التجارية وبوليصة الشحن وقائمة التعبئة وشهادة المنشأ وتصاريح المواصفات لضمان جاهزية الملف قبل وصول الشحنة للمنفذ.",
    bullets: ["مطابقة الفاتورة وبوليصة الشحن", "مراجعة شهادة المنشأ وقائمة التعبئة", "استيفاء متطلبات الجهات المختصة"],
  },
  {
    id: "shipping-logistics",
    code: "06",
    category: "maritime",
    badge: "شحن وتخليص",
    title: "حلول شحن وتخليص متكاملة للشركات والمستوردين",
    summary:
      "إدارة مترابطة لعمليات الاستيراد والتصدير في اليمن من ميناء الوصول حتى تسليم الشحنة لمستودعات العميل بإشراف مخلص جمركي مخصص من مكتب الجميلي.",
    bullets: ["ربط الميناء بالمراكز الداخلية", "إدارة ملفات المشاريع والتوريدات", "تقارير مرحلية موثقة"],
  },
];

const CARGO_SPECIALTIES = [
  {
    title: "تخليص مواد غذائية",
    detail: "استيفاء الفحوصات والتصاريح وتسريع فسح الشحنات الغذائية والاستهلاكية.",
  },
  {
    title: "تخليص مواد بناء",
    detail: "الحديد، الأسمنت، الأخشاب، السيراميك، ومستلزمات المقاولات والمشاريع.",
  },
  {
    title: "تخليص معدات ثقيلة",
    detail: "الآلات الصناعية، المولدات، خطوط الإنتاج، وقطع الغيار المتخصصة.",
  },
  {
    title: "تخليص شاحنات ومركبات",
    detail: "الشاحنات التجارية، القاطرات، ووسائل النقل عبر الميناء والمنافذ.",
  },
  {
    title: "تخليص حاويات 20 / 40 قدم",
    detail: "الحاويات الجافة والمبردة والمرتفعة (HC) مع متابعة الوكيل الملاحي.",
  },
  {
    title: "بضائع تجارية واستيراد عام",
    detail: "الملابس، الإلكترونيات، الطاقة الشمسية، وكافة الواردات التجارية.",
  },
];

function serviceIcon(cat: Exclude<ServiceCategory, "all">) {
  if (cat === "maritime") return <ShipIcon />;
  if (cat === "advisory") return <CompassIcon />;
  return <DocumentIcon />;
}

export function ServiceCatalogMatrix() {
  const [tab, setTab] = useState<ServiceCategory>("all");

  const visibleServices =
    tab === "all" ? SERVICES_LIST : SERVICES_LIST.filter((s) => s.category === tab);

  return (
    <div className="aj-services-wrap">
      <div className="aj-tabs-bar" role="tablist" aria-label="تصنيف خدمات مكتب الجميلي">
        {[
          { id: "all" as const, label: "كافة الخدمات", count: 6 },
          { id: "clearance" as const, label: "التخليص والبيان الجمركي", count: 2 },
          { id: "maritime" as const, label: "الحاويات والوكيل الملاحي", count: 2 },
          { id: "advisory" as const, label: "HS Code والرسوم والوثائق", count: 2 },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            className={`aj-tab-btn ${tab === item.id ? "is-active" : ""}`}
            onClick={() => setTab(item.id)}
          >
            <span>{item.label}</span>
            <span className="aj-tab-count" dir="ltr">
              {item.count}
            </span>
          </button>
        ))}
      </div>

      <div className="aj-bento-grid">
        {visibleServices.map((service) => (
          <article
            key={service.id}
            className={`aj-service-card ${
              service.featured && tab === "all" ? "is-featured" : ""
            }`}
          >
            <div className="aj-service-top">
              <span className="aj-service-icon">{serviceIcon(service.category)}</span>
              <span className="aj-service-badge">{service.badge}</span>
              <span className="aj-service-num" dir="ltr">
                {service.code}
              </span>
            </div>

            <h3>{service.title}</h3>
            <p>{service.summary}</p>

            <ul className="aj-service-bullets">
              {service.bullets.map((b) => (
                <li key={b}>
                  <CheckIcon />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <a
              href={buildWhatsAppUrl(
                `السلام عليكم مكتب الجميلي، أرغب في الاستفسار عن خدمة: ${service.title}.`
              )}
              target="_blank"
              rel="noreferrer"
              className="aj-card-link"
            >
              <span>اطلب هذه الخدمة عبر واتساب</span>
              <ArrowLeftIcon />
            </a>
          </article>
        ))}
      </div>

      {/* Cargo Specialties Strip */}
      <div className="aj-cargo-strip">
        <div className="aj-cargo-head">
          <div>
            <span className="aj-eyebrow-sm">تغطية شاملة لكافة القطاعات</span>
            <h3>أنواع البضائع والشحنات التي يخلّصها مكتب الجميلي</h3>
          </div>
          <a href="#contact" className="aj-inline-anchor">
            <span>جهّز طلب شحنتك الآن</span>
            <ArrowLeftIcon />
          </a>
        </div>

        <div className="aj-cargo-grid">
          {CARGO_SPECIALTIES.map((cargo) => (
            <a
              key={cargo.title}
              href={buildWhatsAppUrl(
                `السلام عليكم مكتب الجميلي للتخليص الجمركي، لدي استفسار بخصوص (${cargo.title}).`
              )}
              target="_blank"
              rel="noreferrer"
              className="aj-cargo-tile"
            >
              <div className="aj-cargo-tile-top">
                <LayersIcon />
                <strong>{cargo.title}</strong>
              </div>
              <span>{cargo.detail}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ===========================
   3. Master-Detail Ports & Customs Hubs Directory
=========================== */

type HubItem = {
  id: string;
  code: string;
  name: string;
  shortName: string;
  kind: "ميناء بحري" | "منفذ ومركز جمركي";
  region: string;
  headline: string;
  description: string;
  cargoTypes: string[];
  keySteps: string[];
  image?: string;
};

const CUSTOMS_HUBS: HubItem[] = [
  {
    id: "hodeidah",
    code: "HDH",
    name: "ميناء الحديدة البحري",
    shortName: "ميناء الحديدة",
    kind: "ميناء بحري",
    region: "ساحل البحر الأحمر • البوابة البحرية الرئيسية",
    headline: "تخليص جمركي ميناء الحديدة للحاويات والشحنات البحرية",
    description:
      "يمثّل مكتب الجميلي المستوردين في ميناء الحديدة لإنجاز كافة إجراءات تخليص الحاويات والبضائع البحرية، بدايةً من مراجعة بوليصة الشحن والتنسيق مع الوكيل الملاحي حتى الترسيم والفسح وخروج الحاويات دون تأخير.",
    cargoTypes: ["حاويات 20 و40 قدم", "تخليص مواد غذائية", "تخليص مواد بناء ومعدات", "بضائع استيراد عامة"],
    keySteps: [
      "استلام البوليصة والفاتورة قبل وصول الباخرة",
      "مراجعة الوكيل الملاحي واستخراج إذن التسليم",
      "تقديم البيان الجمركي وإنهاء المعاينة والرسوم",
    ],
    image: "/images/hodeidah-seaport.jpg",
  },
  {
    id: "dhamar",
    code: "DMR",
    name: "جمارك ذمار (المقر الرئيسي)",
    shortName: "جمارك ذمار",
    kind: "منفذ ومركز جمركي",
    region: "محافظة ذمار • المركز الإداري لمكتب الجميلي",
    headline: "مكتب الجميلي المركزي لمتابعة معاملات جمارك ذمار",
    description:
      "يقع مقر مكتب الجميلي الرئيسي في محافظة ذمار، حيث نشرف مباشرةً على تدقيق المستندات وتصنيف البضائع وفق نظام HS Code ومتابعة معاملات جمارك ذمار وتنسيق الربط بين الميناء والمراكز الجمركية.",
    cargoTypes: ["بضائع تجارية عامة", "شاحنات نقل بري", "مواد غذائية واستهلاكية", "استشارات HS Code والرسوم"],
    keySteps: [
      "استقبال مباشر للعملاء وفحص أوراق الشحنة",
      "إعداد البيان الجمركي ومطابقة شهادة المنشأ",
      "متابعة ميدانية فورية حتى الفسح النهائي",
    ],
    image: "/images/customs-containers-hub.jpg",
  },
  {
    id: "afar",
    code: "AFR",
    name: "منفذ وجمارك عفار",
    shortName: "منفذ عفار",
    kind: "منفذ ومركز جمركي",
    region: "محافظة البيضاء • المحور الشرقي",
    headline: "تخليص الشاحنات والبضائع عبر منفذ عفار الجمركي",
    description:
      "نقدّم خدمات التخليص الجمركي ومتابعة المعاملات للشحنات التجارية والشاحنات العابرة عبر منفذ عفار، مع تنظيم البيان الجمركي وتدقيق الفواتير مسبقاً لضمان انسيابية العبور.",
    cargoTypes: ["تخليص شاحنات وبرادات", "تخليص مواد غذائية", "تخليص مواد بناء", "بضائع تجارية واستهلاكية"],
    keySteps: [
      "تجهيز ملف الشاحنة قبل وصولها إلى منفذ عفار",
      "متابعة الترسيم والمعاينة الجمركية ميدانياً",
      "إشعار التاجر فور صدور إذن الفسح والعبور",
    ],
  },
  {
    id: "damt",
    code: "DMT",
    name: "منفذ وجمارك دمت",
    shortName: "منفذ دمت",
    kind: "منفذ ومركز جمركي",
    region: "المحور الجنوبي الأوسط",
    headline: "إنجاز معاملات التخليص الجمركي في منفذ دمت",
    description:
      "يتابع فريق مكتب الجميلي إجراءات تخليص البضائع والواردات المارة عبر منفذ دمت، مع مراجعة استباقية للأوراق وتقدير المتطلبات لتقليل زمن بقاء الشاحنات في المركز الجمركي.",
    cargoTypes: ["شحنات تجارية برية", "تخليص معدات وقطع غيار", "مواد بناء ومستلزمات", "طرود وبضائع مجمّعة"],
    keySteps: [
      "فحص الفاتورة التجارية وبيان العبوة مسبقاً",
      "تقديم البيان الجمركي ومتابعة التقييم والرسوم",
      "استكمال إجراءات الفسح وتسليم الأوراق",
    ],
  },
  {
    id: "raheda",
    code: "RHD",
    name: "منفذ وجمارك الراهدة",
    shortName: "منفذ الراهدة",
    kind: "منفذ ومركز جمركي",
    region: "محافظة تعز • المحور الجنوبي",
    headline: "متابعة وتخليص الشحنات عبر منفذ الراهدة",
    description:
      "خدمات وساطة وتخليص جمركي متكاملة في منفذ الراهدة للشحنات التجارية والمركبات والمعدات، بإشراف مخلصين ذوي خبرة عملية بإجراءات المركز ومتطلباته النظامية.",
    cargoTypes: ["تخليص شاحنات ومركبات", "مواد غذائية وتجارية", "معدات وآلات", "بضائع استيراد عامة"],
    keySteps: [
      "التحقق من اكتمال التصاريح والمستندات قبل الوصول",
      "متابعة المعاينة وتثبيت البند الجمركي HS Code",
      "تزويد العميل بتقارير مرحلية حتى خروج الشحنة",
    ],
  },
  {
    id: "hazm",
    code: "HZM",
    name: "جمارك ومنفذ الحزم",
    shortName: "جمارك الحزم",
    kind: "منفذ ومركز جمركي",
    region: "محافظة الجوف • المحور الشمالي الشرقي",
    headline: "تخليص جمركي ومراجعة وثائق في جمارك الحزم",
    description:
      "نساند المستوردين والتجار في إنهاء معاملات الشحن البري والتخليص الجمركي عبر جمارك الحزم، مع توضيح الرسوم والمتطلبات مسبقاً ومتابعة ملف الشحنة حتى الفسح.",
    cargoTypes: ["شحنات برية وشاحنات", "تخليص مواد بناء", "معدات ثقيلة وقطع غيار", "سلع تجارية متنوعة"],
    keySteps: [
      "مراجعة مستندات الشحن وتحديد المتطلبات",
      "تنظيم البيان الجمركي ومتابعة المعاملة بالموقع",
      "إصدار الفسح وتنسيق مواصلة خط السير",
    ],
  },
];

export function PortsDirectoryShowcase() {
  const [selectedId, setSelectedId] = useState<string>(CUSTOMS_HUBS[0].id);
  const current = CUSTOMS_HUBS.find((h) => h.id === selectedId) ?? CUSTOMS_HUBS[0];

  return (
    <div className="aj-ports-directory">
      <div className="aj-ports-master-detail">
        {/* Right Rail: Vertical Selector */}
        <div className="aj-ports-rail" role="tablist" aria-label="اختر الميناء أو المنفذ الجمركي">
          {CUSTOMS_HUBS.map((hub) => {
            const isActive = hub.id === current.id;
            return (
              <button
                key={hub.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`aj-port-tab ${isActive ? "is-active" : ""}`}
                onClick={() => setSelectedId(hub.id)}
              >
                <div className="aj-port-tab-meta">
                  <span className="aj-port-code" dir="ltr">
                    {hub.code}
                  </span>
                  <span className={`aj-port-kind ${hub.kind === "ميناء بحري" ? "is-sea" : ""}`}>
                    {hub.kind}
                  </span>
                </div>
                <strong className="aj-port-tab-name">{hub.name}</strong>
                <span className="aj-port-tab-region">{hub.region}</span>
              </button>
            );
          })}
        </div>

        {/* Left Stage: Detailed Hub Dossier */}
        <div className="aj-port-dossier" role="tabpanel">
          {current.image ? (
            <div className="aj-dossier-media">
              <Image
                src={current.image}
                alt={current.name}
                fill
                sizes="(max-width: 960px) 100vw, 60vw"
                className="aj-dossier-img"
              />
              <div className="aj-dossier-scrim" />
              <div className="aj-dossier-media-badge">
                <span className="aj-live-dot" />
                <span>تغطية فعالة • {current.name}</span>
              </div>
            </div>
          ) : (
            <div className="aj-dossier-banner">
              <div className="aj-dossier-banner-icon">
                <TruckIcon />
              </div>
              <div>
                <span className="aj-dossier-banner-code" dir="ltr">
                  HUB // {current.code}
                </span>
                <strong>{current.region}</strong>
              </div>
            </div>
          )}

          <div className="aj-dossier-body">
            <div className="aj-dossier-head">
              <span className="aj-dossier-pill">{current.kind}</span>
              <h3>{current.headline}</h3>
              <p>{current.description}</p>
            </div>

            <div className="aj-dossier-cols">
              <div className="aj-dossier-box">
                <h4>أبرز الشحنات المغطاة</h4>
                <div className="aj-dossier-chips">
                  {current.cargoTypes.map((c) => (
                    <span key={c}>{c}</span>
                  ))}
                </div>
              </div>

              <div className="aj-dossier-box">
                <h4>آلية التنفيذ في {current.shortName}</h4>
                <ul className="aj-dossier-steps">
                  {current.keySteps.map((step) => (
                    <li key={step}>
                      <CheckIcon />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="aj-dossier-actions">
              <a
                href={buildWhatsAppUrl(
                  `السلام عليكم مكتب الجميلي للتخليص الجمركي، أرغب في الاستفسار عن التخليص في ${current.name}.`
                )}
                target="_blank"
                rel="noreferrer"
                className="aj-btn aj-btn-gold"
              >
                <WhatsAppIcon />
                <span>تواصل للتخليص عبر {current.shortName}</span>
              </a>
              <a href={TELEPHONE} className="aj-btn aj-btn-dark-outline" dir="ltr">
                <PhoneIcon />
                <span>{PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Compact All-Hubs Index Row for Instant Scannability & SEO */}
      <div className="aj-ports-index-strip">
        {CUSTOMS_HUBS.map((hub) => (
          <button
            key={`idx-${hub.id}`}
            type="button"
            className={`aj-port-mini ${hub.id === current.id ? "is-active" : ""}`}
            onClick={() => setSelectedId(hub.id)}
          >
            <PinIcon />
            <span>{hub.shortName}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ===========================
   4. Workflow Timeline + Interactive Document Readiness Checker
=========================== */

const WORKFLOW_STAGES = [
  {
    num: "01",
    title: "استلام بيانات الشحنة ومراجعة الأوراق الأولية",
    desc: "تُرسل لنا نسخة بوليصة الشحن والفاتورة التجارية وتفاصيل البضاعة عبر واتساب مكتب الجميلي لفتح ملف تخليص فوري.",
  },
  {
    num: "02",
    title: "تصنيف البضاعة (HS Code) وتقدير الرسوم الجمركية",
    desc: "نحدد رمز الترميز المنسق HS Code المناسب لكل صنف ونوضح لك الرسوم الجمركية والتصاريح المطلوبة بشفافية كاملة قبل التنفيذ.",
  },
  {
    num: "03",
    title: "تنظيم البيان الجمركي وتنسيق الوكيل الملاحي",
    desc: "نعدّ البيان الجمركي بدقة عالية ونتواصل مع الوكيل الملاحي في ميناء الحديدة أو إدارة المركز الجمركي لاستكمال الأذونات.",
  },
  {
    num: "04",
    title: "المعاينة الميدانية والترسيم ومتابعة المعاملة",
    desc: "يباشر فريقنا الميداني حضور المعاينة الجمركية وإنهاء إجراءات الترسيم وسداد الرسوم الرسمية مع إرسال تحديثات فورية لك.",
  },
  {
    num: "05",
    title: "إصدار إذن الفسح الجمركي وتنسيق الاستلام",
    desc: "استلام إذن الفسح الجمركي الرسمي وإخراج الحاوية أو الشاحنة وتنسيق وصولها إلى مستودعك بسلام وأمان.",
  },
];

const DOC_CHECKLIST = [
  { id: "bl", label: "بوليصة الشحن (B/L) أو بيان الشاحنة البري", required: true },
  { id: "invoice", label: "الفاتورة التجارية (Commercial Invoice)", required: true },
  { id: "packing", label: "قائمة التعبئة والأوزان (Packing List)", required: true },
  { id: "origin", label: "شهادة المنشأ المصدّقة (Certificate of Origin)", required: true },
  { id: "hscode", label: "وصف الأصناف أو رموز HS Code الأولية", required: false },
  { id: "permits", label: "شهادات المواصفات / تصاريح المواد الغذائية أو المعدات", required: false },
];

export function WorkflowAndDocsStudio() {
  const [checkedDocs, setCheckedDocs] = useState<string[]>(["bl", "invoice"]);

  const toggleDoc = (id: string) => {
    setCheckedDocs((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const readiness = Math.round((checkedDocs.length / DOC_CHECKLIST.length) * 100);
  const readyLabels = DOC_CHECKLIST.filter((d) => checkedDocs.includes(d.id)).map((d) => d.label);
  const missingLabels = DOC_CHECKLIST.filter((d) => !checkedDocs.includes(d.id)).map(
    (d) => d.label
  );

  const checklistMessage = [
    "السلام عليكم مكتب الجميلي للتخليص الجمركي، قمت بفحص جاهزية مستندات شحنتي:",
    `- نسبة الجاهزية: ${readiness}%`,
    readyLabels.length ? `- المستندات الجاهزة: ${readyLabels.join("، ")}` : "- لا توجد مستندات جاهزة حالياً",
    missingLabels.length
      ? `- أحتاج مساعدة في: ${missingLabels.join("، ")}`
      : "- كافة المستندات جاهزة للتخليص.",
  ].join("\n");

  return (
    <div className="aj-workflow-grid">
      {/* Right Column: Vertical 5-Step Timeline */}
      <div className="aj-timeline">
        {WORKFLOW_STAGES.map((stage) => (
          <div key={stage.num} className="aj-timeline-step">
            <div className="aj-timeline-marker" dir="ltr">
              {stage.num}
            </div>
            <div className="aj-timeline-card">
              <h3>{stage.title}</h3>
              <p>{stage.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Left Column: Interactive Document Readiness Checker */}
      <aside className="aj-doc-checker" aria-label="فاحص جاهزية مستندات التخليص الجمركي">
        <div className="aj-doc-checker-head">
          <div className="aj-doc-icon">
            <ShieldIcon />
          </div>
          <div>
            <span className="aj-doc-kicker">أداة مجانية من مكتب الجميلي</span>
            <h3>فاحص جاهزية مستندات شحنتك</h3>
          </div>
        </div>

        <p className="aj-doc-intro">
          حدّد الأوراق المتوفرة لديك حالياً لمعرفة جاهزية ملفك الجمركي، ثم أرسل
          الحالة مباشرة إلى المخلص الجمركي لمراجعتها واستكمال النواقص.
        </p>

        <div className="aj-readiness-bar-wrap">
          <div className="aj-readiness-meta">
            <span>مؤشر جاهزية الملف الجمركي</span>
            <strong dir="ltr">{readiness}%</strong>
          </div>
          <div className="aj-readiness-track" aria-hidden="true">
            <div className="aj-readiness-fill" style={{ width: `${readiness}%` }} />
          </div>
        </div>

        <div className="aj-checklist">
          {DOC_CHECKLIST.map((doc) => {
            const checked = checkedDocs.includes(doc.id);
            return (
              <button
                key={doc.id}
                type="button"
                className={`aj-check-row ${checked ? "is-checked" : ""}`}
                onClick={() => toggleDoc(doc.id)}
                aria-pressed={checked}
              >
                <span className="aj-checkbox">{checked && <CheckIcon />}</span>
                <span className="aj-check-label">{doc.label}</span>
                <span className="aj-check-tag">
                  {doc.required ? "أساسي" : "حسب الصنف"}
                </span>
              </button>
            );
          })}
        </div>

        <a
          href={buildWhatsAppUrl(checklistMessage)}
          target="_blank"
          rel="noreferrer"
          className="aj-btn aj-btn-emerald aj-doc-cta"
        >
          <WhatsAppIcon />
          <span>أرسل حالة مستنداتك لمكتب الجميلي</span>
        </a>
      </aside>
    </div>
  );
}

/* ===========================
   5. SEO-Rich FAQ Accordion
=========================== */

const FAQ_ITEMS = [
  {
    q: "ما هي المستندات المطلوبة لبدء التخليص الجمركي في ميناء الحديدة ومنافذ اليمن؟",
    a: "لإتمام تخليص البضائع والحاويات دون تأخير نحتاج عادةً إلى الفاتورة التجارية الأصلية، بوليصة الشحن (B/L) أو بيان الشاحنة، قائمة التعبئة (Packing List)، وشهادة المنشأ، إضافةً إلى تصاريح المواصفات أو الصحة إذا كانت الشحنة مواد غذائية أو معدات خاصة. يقوم مكتب الجميلي بمراجعة كافة الأوراق مسبقاً للتأكد من مطابقتها.",
  },
  {
    q: "ما هي المنافذ والمراكز الجمركية التي يغطيها مكتب الجميلي للتخليص الجمركي؟",
    a: "نعمل من مقرنا الرئيسي في محافظة ذمار ونغطي عمليات التخليص الجمركي في ميناء الحديدة البحري، وجمارك ذمار، ومنفذ عفار، ومنفذ دمت، ومنفذ الراهدة، وجمارك الحزم، مع متابعة ميدانية متواصلة للمعاملات في كل منفذ.",
  },
  {
    q: "كيف يتم تصنيف البضائع وفق نظام ترميز HS Code وتقدير الرسوم الجمركية؟",
    a: "يعتمد تحديد الرسوم الجمركية في اليمن على التصنيف الصحيح للسلعة ضمن نظام الترميز المنسق (HS Code). يساعدك فريق مكتب الجميلي قبل الشحن على تحديد البند الجمركي الدقيق، وتوضيح الرسوم الجمركية المتوقعة والاشتراطات الرقابية لتفادي أي فروقات أو تأخير عند الترسيم.",
  },
  {
    q: "هل يتخصص مكتب الجميلي في تخليص المواد الغذائية ومواد البناء والمعدات والشاحنات؟",
    a: "نعم، لدينا خبرة عملية واسعة في تخليص الحاويات (20 و40 قدم)، وتخليص الشاحنات البرية والمركبات، وتخليص المواد الغذائية والاستهلاكية، وتخليص مواد البناء كالحديد والأسمنت، وتخليص المعدات الثقيلة وقطع الغيار وكافة بضائع الاستيراد والتصدير في اليمن.",
  },
  {
    q: "ما دور المخلص الجمركي في التنسيق مع الوكيل الملاحي وتقليل غرامات الأرضيات؟",
    a: "يبدأ مكتب الجميلي بتدقيق المستندات وتجهيز ملف البيان الجمركي قبل رسو الباخرة في ميناء الحديدة، ثم ينسّق مباشرةً مع الوكيل الملاحي لاستصدار إذن التسليم وإنهاء المعاينة والترسيم بسرعة، مما يختصر أيام بقاء الحاوية ويحمي المستورد من غرامات الأرضيات والتأخير.",
  },
  {
    q: "كيف يمكنني التواصل مع مكتب الجميلي لطلب خدمة شحن وتخليص أو متابعة معاملة جمركية؟",
    a: "يمكنك التواصل معنا مباشرةً عبر الاتصال الهاتفي أو واتساب على الرقم +967 773 234 398، أو استخدام نموذج تجهيز الطلب في أسفل الصفحة لتحديد المنفذ ونوع البضاعة والحصول على استشارة فورية من المخلص المسؤول.",
  },
];

export function CustomsFaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <div className="aj-faq-list">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q} className={`aj-faq-item ${isOpen ? "is-open" : ""}`}>
            <button
              type="button"
              className="aj-faq-trigger"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
            >
              <span className="aj-faq-num" dir="ltr">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="aj-faq-question">{item.q}</span>
              <span className="aj-faq-chevron">
                <ChevronDownIcon />
              </span>
            </button>
            <div className="aj-faq-panel" aria-hidden={!isOpen}>
              <div className="aj-faq-answer">
                <p>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ===========================
   6. Smart Al-Jumaili Inquiry Desk
=========================== */

const HUB_OPTIONS = [
  "ميناء الحديدة",
  "جمارك ذمار",
  "منفذ عفار",
  "منفذ دمت",
  "منفذ الراهدة",
  "جمارك الحزم",
];

const CARGO_TYPES = [
  "تخليص حاويات (20 / 40 قدم)",
  "تخليص مواد غذائية",
  "تخليص مواد بناء وحديد",
  "تخليص معدات ثقيلة وآلات",
  "تخليص شاحنات ومركبات",
  "بضائع تجارية عامة",
];

const SERVICE_TYPES = [
  "تخليص جمركي كامل وبيان جمركي",
  "تصنيف HS Code وتقدير الرسوم الجمركية",
  "مراجعة مستندات قبل الشحن",
  "تنسيق وكيل ملاحي ومتابعة معاملة",
];

export function JumailiInquiryDesk() {
  const [hub, setHub] = useState(HUB_OPTIONS[0]);
  const [cargo, setCargo] = useState(CARGO_TYPES[0]);
  const [service, setService] = useState(SERVICE_TYPES[0]);
  const [note, setNote] = useState("");

  const cleanNote = note.trim();
  const fullMessage = [
    "السلام عليكم مكتب الجميلي للتخليص الجمركي، أرغب في تقديم طلب خدمة:",
    `- الميناء أو المنفذ: ${hub}`,
    `- نوع الشحنة: ${cargo}`,
    `- الخدمة المطلوبة: ${service}`,
    cleanNote ? `- تفاصيل إضافية: ${cleanNote}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className="aj-inquiry-desk">
      <div className="aj-inquiry-header">
        <div>
          <span className="aj-inquiry-kicker">مكتب الطلبات المباشرة</span>
          <h3>جهّز طلب التخليص وأرسله إلى مكتب الجميلي</h3>
        </div>
        <span className="aj-inquiry-badge">
          <span className="aj-live-dot" />
          رد فوري عبر واتساب
        </span>
      </div>

      <div className="aj-inquiry-group">
        <label className="aj-inquiry-label">1. اختر الميناء أو المركز الجمركي:</label>
        <div className="aj-chip-group">
          {HUB_OPTIONS.map((item) => (
            <button
              key={item}
              type="button"
              className={`aj-chip ${hub === item ? "is-selected" : ""}`}
              onClick={() => setHub(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="aj-inquiry-group">
        <label className="aj-inquiry-label">2. اختر نوع البضاعة أو الشحنة:</label>
        <div className="aj-chip-group">
          {CARGO_TYPES.map((item) => (
            <button
              key={item}
              type="button"
              className={`aj-chip ${cargo === item ? "is-selected" : ""}`}
              onClick={() => setCargo(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="aj-inquiry-group">
        <label className="aj-inquiry-label">3. الخدمة المطلوبة:</label>
        <div className="aj-chip-group">
          {SERVICE_TYPES.map((item) => (
            <button
              key={item}
              type="button"
              className={`aj-chip ${service === item ? "is-selected" : ""}`}
              onClick={() => setService(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="aj-inquiry-group">
        <label htmlFor="cargo-note" className="aj-inquiry-label">
          4. ملاحظة سريعة حول الشحنة (اختياري):
        </label>
        <input
          id="cargo-note"
          type="text"
          className="aj-inquiry-input"
          placeholder="مثال: حاوية 40 قدم مواد غذائية قادمة إلى ميناء الحديدة..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </div>

      <div className="aj-inquiry-footer">
        <div className="aj-inquiry-preview">
          <span>ملخص الطلب:</span>
          <strong>
            {hub} • {cargo}
          </strong>
        </div>

        <a
          href={buildWhatsAppUrl(fullMessage)}
          target="_blank"
          rel="noreferrer"
          className="aj-btn aj-btn-gold aj-inquiry-submit"
        >
          <WhatsAppIcon />
          <span>إرسال الطلب عبر واتساب</span>
        </a>
      </div>
    </div>
  );
}
