"use client";

import Image from "next/image";
import Link from "next/link";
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

function PlaneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2Z" />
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
   1. Yemen Customs Broker Header
=========================== */

const NAV_ITEMS = [
  { href: "#home", id: "home", label: "الرئيسية" },
  { href: "#services", id: "services", label: "الخدمات الجمركية" },
  { href: "#ports", id: "ports", label: "الموانئ والمنافذ" },
  { href: "#workflow", id: "workflow", label: "خطوات التخليص" },
  { href: "#about", id: "about", label: "من نحن" },
  { href: "#faq", id: "faq", label: "الأسئلة الشائعة" },
  { href: "#contact", id: "contact", label: "تواصل معنا" },
];

export function BrokerHeader({ homePrefix = false }: { homePrefix?: boolean } = {}) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState(homePrefix ? "" : "home");
  const [menuOpen, setMenuOpen] = useState(false);

  const navHref = (hash: string) => (homePrefix ? `/${hash}` : hash);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (homePrefix) {
      return () => {
        window.removeEventListener("scroll", onScroll);
      };
    }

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
  }, [homePrefix]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className={`aj-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="aj-container aj-header-bar">
        <Link href={homePrefix ? "/" : "#home"} className="aj-brand" aria-label="المخلّص الجمركي اليمني">
          <div className="aj-brand-seal">
            <Image
              src="/icons/logo.svg"
              alt="شعار المخلّص الجمركي اليمني - Yemen Customs Broker"
              width={46}
              height={46}
              className="w-[46px] h-[46px]"
              priority
            />
          </div>
          <div className="aj-brand-text">
            <span className="aj-brand-ar">المخلّص الجمركي اليمني</span>
            <span className="aj-brand-en">YEMEN CUSTOMS BROKER</span>
          </div>
        </Link>

        <nav className="aj-nav" aria-label="التنقل الرئيسي">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.id}
              href={navHref(item.href)}
              className={activeSection === item.id ? "is-active" : ""}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="aj-header-actions">
          <a href={TELEPHONE} className="aj-hotline-chip" dir="ltr">
            <PhoneIcon />
            <span>{PHONE_DISPLAY}</span>
          </a>

          <a
            href={buildWhatsAppUrl(
              "السلام عليكم المخلّص الجمركي اليمني (Yemen Customs Broker)، أرغب في الاستفسار عن خدمة تخليص جمركي."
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
            aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`aj-drawer ${menuOpen ? "is-open" : ""}`} aria-hidden={!menuOpen}>
        <div className="aj-container aj-drawer-body">
          <nav className="aj-drawer-links" aria-label="قائمة الجوال">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.id}
                href={navHref(item.href)}
                className={activeSection === item.id ? "is-active" : ""}
                onClick={() => setMenuOpen(false)}
              >
                <span>{item.label}</span>
                <ArrowLeftIcon />
              </Link>
            ))}
          </nav>

          <div className="aj-drawer-cta">
            <a
              href={buildWhatsAppUrl(
                "السلام عليكم المخلّص الجمركي اليمني، أرغب في التواصل مع مخلص جمركي معتمد."
              )}
              target="_blank"
              rel="noreferrer"
              className="aj-btn aj-btn-emerald"
              onClick={() => setMenuOpen(false)}
            >
              <WhatsAppIcon />
              <span>محادثة واتساب</span>
            </a>
            <a
              href={TELEPHONE}
              dir="ltr"
              className="aj-btn aj-btn-outline"
              onClick={() => setMenuOpen(false)}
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

type ServiceCategory = "all" | "clearance" | "shipping" | "tariff";

type ServiceItem = {
  id: string;
  code: string;
  category: Exclude<ServiceCategory, "all">;
  badge: string;
  title: string;
  summary: string;
  bullets: string[];
  href?: string;
  featured?: boolean;
};

const SERVICES_LIST: ServiceItem[] = [
  {
    id: "fast-clearance",
    code: "01",
    category: "clearance",
    badge: "التخليص والبيان الجمركي",
    title: "تخليص جمركي سريع واستخراج البيانات الجمركية",
    summary:
      "بصفتنا وسيطاً ووكيلاً ومعقّباً جمركياً معتمداً أمام الجمارك اليمنية، نُنجز معاملات تخليص الجمارك وتخليص الحاويات والبضائع التجارية من إعداد البيان الجمركي حتى إصدار إذن الفسح بأعلى سرعة ودقة.",
    bullets: [
      "استخراج البيانات الجمركية بدقة",
      "معقّب ووكيل جمركي ميداني",
      "متابعة معاملات جمركية فورية",
    ],
    href: "/customs-clearance-containers",
    featured: true,
  },
  {
    id: "sea-air-land",
    code: "02",
    category: "shipping",
    badge: "الشحن البحري والبري والجوي",
    title: "تخليص الشحن البحري والبري والجوي وتنسيق الوكيل الملاحي",
    summary:
      "تغطية متكاملة لتخليص الحاويات في موانئ الحديدة وعدن والصليف والمكلا، والشحنات البرية في شحن والوديعة وصرفيت وطوال وعلب، والشحن الجوي في مطار صنعاء الدولي ومطار عدن الدولي ومطار سيئون.",
    bullets: [
      "تخليص حاويات 20 و40 قدم",
      "تنسيق الوكيل الملاحي وإذن التسليم",
      "تخليص الشحن الجوي والطرود السريعة",
    ],
    href: "/customs-clearance-containers",
  },
  {
    id: "tariff-hs",
    code: "03",
    category: "tariff",
    badge: "التعرفة والرسوم الجمركية",
    title: "حساب الرسوم الجمركية والتعرفة الجمركية ونظام HS Code",
    summary:
      "تحديد البند الجمركي الصحيح وفق التعرفة الجمركية اليمنية ونظام الترميز المنسق (HS Code)، وتقديم تقدير شفاف لحساب الرسوم الجمركية وأسعار التخليص الجمركي في اليمن قبل شحن البضاعة.",
    bullets: [
      "تصنيف دقيق وفق نظام HS Code",
      "شفافية أسعار التخليص الجمركي",
      "تلافي فروقات التثمين والغرامات",
    ],
    href: "/customs-duties-tariffs",
  },
  {
    id: "permits-exemptions",
    code: "04",
    category: "tariff",
    badge: "التصاريح والإعفاءات",
    title: "استخراج التصاريح والإعفاءات الجمركية وشهادات المنشأ",
    summary:
      "مراجعة شاملة للفاتورة التجارية وبوليصة الشحن وقائمة التعبئة، واستكمال إجراءات استخراج التصاريح الرقابية والإعفاءات الجمركية وشهادات المنشأ للمشاريع والمنظمات والمستوردين.",
    bullets: [
      "متابعة الإعفاءات الجمركية النظامية",
      "مراجعة شهادات المنشأ والمطابقة",
      "تصاريح المواد الغذائية والطبية",
    ],
    href: "/customs-declarations-permits",
  },
  {
    id: "vehicles-equipment",
    code: "05",
    category: "clearance",
    badge: "تخليص متخصص",
    title: "تخليص السيارات والمعدات الثقيلة والبضائع الحساسة",
    summary:
      "خدمات جمركية متخصصة لتخليص السيارات والمركبات والمعدات الثقيلة، إضافة إلى المعالجة السريعة للشحنات الغذائية والطبية والأدوية والإلكترونيات ومواد البناء وفق ضوابط الجمارك اليمنية.",
    bullets: [
      "تخليص السيارات والمعدات الثقيلة",
      "أولوية فسح للمواد الغذائية والطبية",
      "تخليص الإلكترونيات ومواد البناء",
    ],
    href: "/customs-clearance-containers",
  },
  {
    id: "transit-logistics",
    code: "06",
    category: "shipping",
    badge: "الاستيراد والتصدير والترانزيت",
    title: "خدمات الاستيراد والتصدير والترانزيت والنقل اللوجستي في اليمن",
    summary:
      "حلول مترابطة تغطي الاستيراد والتصدير وعبور الترانزيت والنقل اللوجستي البري بين الموانئ البحرية والمنافذ الحدودية والمراكز الجمركية الداخلية حتى تسليم البضاعة إلى مستودعاتك.",
    bullets: [
      "تخليص معاملات الاستيراد والتصدير",
      "إجراءات الترانزيت والنقل اللوجستي",
      "إشراف مخلص جمركي معتمد",
    ],
    href: "/import-export-transit-yemen",
  },
];

const CARGO_SPECIALTIES = [
  {
    title: "تخليص الحاويات والبضائع التجارية",
    detail: "حاويات 20 و40 قدم الجافة والمبردة والمجمّعة عبر الموانئ اليمنية.",
  },
  {
    title: "تخليص السيارات والمركبات",
    detail: "استكمال إجراءات ترسيم وتخليص السيارات والشاحنات والآليات وفق الأنظمة.",
  },
  {
    title: "تخليص المعدات الثقيلة والآلات",
    detail: "المعدات الصناعية، خطوط الإنتاج، المولدات، وقطع الغيار التخصصية.",
  },
  {
    title: "تخليص المواد الغذائية والاستهلاكية",
    detail: "تسريع الفحوصات والتصاريح والفسح الجمركي للحفاظ على سلامة وجودة السلع.",
  },
  {
    title: "تخليص المواد الطبية والأدوية",
    detail: "معاملات دقيقة للمستلزمات الطبية والأجهزة والأدوية مع استيفاء التصاريح.",
  },
  {
    title: "تخليص الإلكترونيات ومواد البناء",
    detail: "الأجهزة الإلكترونية، منظومات الطاقة الشمسية، الحديد، الأسمنت، ومواد المقاولات.",
  },
];

function serviceIcon(cat: Exclude<ServiceCategory, "all">) {
  if (cat === "shipping") return <ShipIcon />;
  if (cat === "tariff") return <CompassIcon />;
  return <DocumentIcon />;
}

export function ServiceCatalogMatrix() {
  const [tab, setTab] = useState<ServiceCategory>("all");

  const visibleServices =
    tab === "all" ? SERVICES_LIST : SERVICES_LIST.filter((s) => s.category === tab);

  return (
    <div className="aj-services-wrap">
      <div className="aj-tabs-bar" role="tablist" aria-label="تصنيف الخدمات الجمركية">
        {[
          { id: "all" as const, label: "كافة الخدمات الجمركية", count: 6 },
          { id: "clearance" as const, label: "التخليص والبيان الجمركي", count: 2 },
          { id: "shipping" as const, label: "الشحن البحري والبري والجوي", count: 2 },
          { id: "tariff" as const, label: "التعرفة والرسوم والتصاريح", count: 2 },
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

            <div className="aj-card-links-row">
              <a
                href={buildWhatsAppUrl(
                  `السلام عليكم المخلّص الجمركي اليمني (Yemen Customs Broker)، أرغب في الاستفسار عن خدمة: ${service.title}.`
                )}
                target="_blank"
                rel="noreferrer"
                className="aj-card-link"
              >
                <span>اطلب عبر واتساب</span>
                <ArrowLeftIcon />
              </a>

              {service.href && (
                <Link href={service.href} className="aj-card-subpage-link">
                  <span>صفحة التفاصيل</span>
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Cargo Specialties Strip */}
      <div className="aj-cargo-strip">
        <div className="aj-cargo-head">
          <div>
            <span className="aj-eyebrow-sm">تغطية شاملة لمختلف القطاعات التجارية</span>
            <h3>أنواع البضائع والشحنات التي نُخلّصها في الجمارك اليمنية</h3>
          </div>
          <a href="#contact" className="aj-inline-anchor">
            <span>احصل على تقدير فوري لشحنتك</span>
            <ArrowLeftIcon />
          </a>
        </div>

        <div className="aj-cargo-grid">
          {CARGO_SPECIALTIES.map((cargo) => (
            <a
              key={cargo.title}
              href={buildWhatsAppUrl(
                `السلام عليكم المخلّص الجمركي اليمني، لدي استفسار بخصوص (${cargo.title}).`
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
   3. Master-Detail Ports, Land Crossings, Airports & Internal Centers Directory
=========================== */

type HubGroup = "sea" | "land" | "air" | "internal";

type HubItem = {
  id: string;
  group: HubGroup;
  code: string;
  name: string;
  shortName: string;
  kind: "ميناء بحري" | "منفذ بري" | "مطار دولي" | "مركز جمركي";
  region: string;
  headline: string;
  description: string;
  cargoTypes: string[];
  keySteps: string[];
  image?: string;
};

const CUSTOMS_HUBS: HubItem[] = [
  // Seaports
  {
    id: "hodeidah",
    group: "sea",
    code: "HDH",
    name: "ميناء الحديدة",
    shortName: "ميناء الحديدة",
    kind: "ميناء بحري",
    region: "البحر الأحمر • البوابة البحرية الغربية",
    headline: "التخليص الجمركي في ميناء الحديدة للحاويات والبضائع البحرية",
    description:
      "نقدّم خدمات تخليص جمركي سريع في ميناء الحديدة لتخليص الحاويات والبضائع التجارية والمواد الغذائية ومواد البناء والمعدات الثقيلة، مع التنسيق المباشر مع الوكيل الملاحي واستخراج البيانات الجمركية وتقليل غرامات الأرضيات.",
    cargoTypes: ["تخليص حاويات 20/40 قدم", "مواد غذائية وطبية", "معدات ثقيلة ومواد بناء", "بضائع استيراد عامة"],
    keySteps: [
      "فحص بوليصة الشحن والفاتورة قبل رسو السفينة",
      "مراجعة الوكيل الملاحي واستخراج إذن التسليم",
      "تقديم البيان الجمركي وإنهاء المعاينة والفسح",
    ],
    image: "/images/hodeidah-seaport.jpg",
  },
  {
    id: "aden-port",
    group: "sea",
    code: "ADE",
    name: "ميناء عدن",
    shortName: "ميناء عدن",
    kind: "ميناء بحري",
    region: "خليج عدن • محطة الحاويات الدولية",
    headline: "التخليص الجمركي في ميناء عدن ومحطة الحاويات",
    description:
      "تمثيل جمركي متكامل للمستوردين والمصدرين عبر ميناء عدن لتخليص الحاويات والسيارات والإلكترونيات والمواد الغذائية والطبية، مع حساب الرسوم الجمركية والتعرفة الجمركية وتنسيق النقل اللوجستي والترانزيت.",
    cargoTypes: ["تخليص الحاويات التجارية", "تخليص السيارات والمركبات", "إلكترونيات ومواد طبية", "خدمات الترانزيت والتصدير"],
    keySteps: [
      "تدقيق المستندات وتصنيف البضاعة بنظام HS Code",
      "متابعة إجراءات الوكيل الملاحي والجمارك اليمنية",
      "إصدار الفسح الجمركي وتنسيق النقل الداخلي",
    ],
    image: "/images/hero-maritime-port.jpg",
  },
  {
    id: "salif",
    group: "sea",
    code: "SLF",
    name: "ميناء الصليف",
    shortName: "ميناء الصليف",
    kind: "ميناء بحري",
    region: "الحديدة • ميناء البضائع السائبة والمواد الغذائية",
    headline: "التخليص الجمركي في ميناء الصليف للشحنات السائبة والغذائية",
    description:
      "متابعة دقيقة لمعاملات التخليص الجمركي في ميناء الصليف خاصةً لشحنات الحبوب والمواد الغذائية والبضائع التجارية السائبة، مع استيفاء الفحوصات والتصاريح الرقابية وتخليص الجمارك بانسيابية.",
    cargoTypes: ["المواد الغذائية والحبوب", "البضائع السائبة والتجارية", "تصاريح المواصفات والصحة", "نقل لوجستي من الميناء"],
    keySteps: [
      "تجهيز أوراق الشحنة والتصاريح قبل وصول الباخرة",
      "استخراج البيان الجمركي ومتابعة الفحص المخبري",
      "إتمام الترسيم وتنسيق تفريغ ونقل البضاعة",
    ],
  },
  {
    id: "mukalla",
    group: "sea",
    code: "MKL",
    name: "ميناء المكلا",
    shortName: "ميناء المكلا",
    kind: "ميناء بحري",
    region: "حضرموت • البوابة البحرية الشرقية",
    headline: "التخليص الجمركي في ميناء المكلا للشحن البحري والتجاري",
    description:
      "وسيط ومعقّب جمركي معتمد لإنهاء إجراءات التخليص الجمركي في ميناء المكلا للحاويات والسيارات والمعدات ومواد البناء والمواد الغذائية، مع متابعة مستمرة للاستيراد والتصدير والنقل اللوجستي.",
    cargoTypes: ["حاويات وبضائع تجارية", "سيارات ومعدات ثقيلة", "مواد غذائية ومواد بناء", "استيراد وتصدير حضرموت"],
    keySteps: [
      "مراجعة الفاتورة وشهادة المنشأ وبوليصة الشحن",
      "تنظيم البيان الجمركي وحساب الرسوم بدقة",
      "إنجاز المعاينة وإصدار إذن خروج البضاعة",
    ],
  },
  // Land Crossings
  {
    id: "shahn",
    group: "land",
    code: "SHN",
    name: "منفذ شحن",
    shortName: "منفذ شحن",
    kind: "منفذ بري",
    region: "المهرة • المنفذ البري الشرقي (سلطنة عُمان)",
    headline: "التخليص الجمركي في منفذ شحن للشاحنات والترانزيت البري",
    description:
      "تخليص جمركي سريع ومعتمد في منفذ شحن البري للشاحنات التجارية، السيارات، المعدات الثقيلة، الإلكترونيات، والمواد الغذائية القادمة أو العابرة بالترانزيت عبر سلطنة عُمان.",
    cargoTypes: ["الشحن البري والشاحنات", "تخليص السيارات والمعدات", "الإلكترونيات والبضائع التجارية", "معاملات الترانزيت البري"],
    keySteps: [
      "تجهيز ملف المعاملة قبل وصول الشاحنة للمنفذ",
      "استخراج البيان الجمركي وإنهاء الترسيم السريع",
      "إتمام الفسح ومرافقة مسار النقل اللوجستي",
    ],
  },
  {
    id: "wadiah",
    group: "land",
    code: "WDA",
    name: "منفذ الوديعة",
    shortName: "منفذ الوديعة",
    kind: "منفذ بري",
    region: "حضرموت • المنفذ البري الشمالي الشرقي (السعودية)",
    headline: "التخليص الجمركي في منفذ الوديعة للبضائع والشاحنات",
    description:
      "معقّب ووكيل جمركي لإنهاء إجراءات التخليص الجمركي في منفذ الوديعة للشحن البري، والسيارات، والمواد الغذائية والطبية، ومواد البناء، وشحنات الاستيراد والتصدير بين اليمن والسعودية.",
    cargoTypes: ["بضائع الاستيراد والتصدير", "تخليص السيارات والشاحنات", "المواد الغذائية والطبية", "الطرود والشحنات التجارية"],
    keySteps: [
      "مراجعة الفواتير وشهادة المنشأ وتصاريح العبور",
      "تقديم البيان الجمركي وسداد الرسوم الجمركية",
      "إخراج الشاحنة بأسرع وقت وتحديث العميل",
    ],
  },
  {
    id: "sarfeet",
    group: "land",
    code: "SRF",
    name: "منفذ صرفيت",
    shortName: "منفذ صرفيت",
    kind: "منفذ بري",
    region: "المهرة • المحور الساحلي الشرقي",
    headline: "التخليص الجمركي في منفذ صرفيت للشحن البري والتجاري",
    description:
      "خدمات تخليص جمركي ومعاملات جمركية متكاملة في منفذ صرفيت للشحنات التجارية والمركبات والمستلزمات التموينية، مع تدقيق مسبق للوثائق لضمان عبور سريع ومنظّم.",
    cargoTypes: ["الشحن البري التجاري", "السيارات وقطع الغيار", "المواد الغذائية والاستهلاكية", "خدمات الاستيراد والتصدير"],
    keySteps: [
      "التحقق من اكتمال الفواتير وشهادات المنشأ",
      "تنظيم البيان الجمركي ومتابعة المعاينة",
      "إصدار إذن الفسح وتنسيق النقل الداخلي",
    ],
  },
  {
    id: "tuwal",
    group: "land",
    code: "TWL",
    name: "منفذ طوال",
    shortName: "منفذ طوال",
    kind: "منفذ بري",
    region: "حجة • المحور البري الشمالي الغربي",
    headline: "التخليص الجمركي والاستشارات الإجرائية في منفذ طوال",
    description:
      "توفير الإرشاد الجمركي وإعداد المستندات والبيانات الجمركية ومتابعة إجراءات العبور والتخليص الجمركي المرتبطة بمنفذ طوال وفق الأنظمة والتعليمات السارية لدى الجمارك اليمنية.",
    cargoTypes: ["استشارات التخليص البري", "البيانات الجمركية والوثائق", "شحنات الاستيراد والتصدير", "متابعة التصاريح"],
    keySteps: [
      "تأكيد المتطلبات والأنظمة السارية قبل الشحن",
      "تدقيق الفاتورة التجارية وبنود HS Code",
      "متابعة المعاملة والتوجيه الإجرائي المستمر",
    ],
  },
  {
    id: "alab",
    group: "land",
    code: "ALB",
    name: "منفذ علب",
    shortName: "منفذ علب",
    kind: "منفذ بري",
    region: "صعدة • المحور البري الشمالي",
    headline: "خدمات التخليص الجمركي وتدقيق المستندات لمنفذ علب",
    description:
      "دعم المستوردين والتجار بالاستشارات الجمركية وتجهيز ملفات التخليص والتصاريح والبيانات الجمركية المرتبطة بمنفذ علب وفق الضوابط النظامية المعتمدة.",
    cargoTypes: ["الشحن البري والتجاري", "تجهيز البيانات والتصاريح", "حساب التعرفة الجمركية", "إرشاد الاستيراد والتصدير"],
    keySteps: [
      "التحقق المسبق من شروط ونطاق العبور",
      "إعداد ومطابقة الوثائق وشهادات المنشأ",
      "متابعة المعاملة الجمركية وتحديث التاجر",
    ],
  },
  // International Airports
  {
    id: "sanaa-air",
    group: "air",
    code: "SAH",
    name: "مطار صنعاء الدولي",
    shortName: "مطار صنعاء الدولي",
    kind: "مطار دولي",
    region: "صنعاء • الشحن الجوي والطرود الحساسة",
    headline: "التخليص الجمركي في مطار صنعاء الدولي للشحن الجوي",
    description:
      "تخليص جمركي سريع عبر مطار صنعاء الدولي لشحنات الشحن الجوي العاجلة، والمواد الطبية والأدوية، والإلكترونيات، وقطع الغيار، والطرود التجارية مع متابعة استخراج التصاريح والإعفاءات الجمركية.",
    cargoTypes: ["الشحن الجوي العاجل", "المواد الطبية والأدوية", "الإلكترونيات وقطع الغيار", "الإعفاءات الجمركية والطرود"],
    keySteps: [
      "استلام بوليصة الشحن الجوي (AWB) والفاتورة",
      "استخراج التصاريح أو الإعفاءات الجمركية اللازمة",
      "إنهاء البيان الجمركي والفسح السريع من المطار",
    ],
  },
  {
    id: "aden-air",
    group: "air",
    code: "ADE-AIR",
    name: "مطار عدن الدولي",
    shortName: "مطار عدن الدولي",
    kind: "مطار دولي",
    region: "عدن • بوابة الشحن الجوي الجنوبية",
    headline: "التخليص الجمركي في مطار عدن الدولي للشحن الجوي والبضائع",
    description:
      "وسيط ومعقّب جمركي متخصص في تخليص الشحن الجوي في مطار عدن الدولي للمستلزمات الطبية والأدوية، والإلكترونيات، والعينات التجارية، والطرود المستعجلة مع توصيل لوجستي منسّق.",
    cargoTypes: ["بضائع الشحن الجوي", "المستلزمات الطبية والأدوية", "الإلكترونيات والأجهزة الدقيقة", "الطرود التجارية والعينات"],
    keySteps: [
      "فحص بوليصة الشحن الجوي وتصنيف HS Code",
      "تقديم البيان الجمركي واستيفاء الموافقات",
      "الفسح الجمركي الفوري وتسليم الشحنة",
    ],
  },
  {
    id: "seiyun-air",
    group: "air",
    code: "GXF",
    name: "مطار سيئون",
    shortName: "مطار سيئون",
    kind: "مطار دولي",
    region: "حضرموت • بوابة الشحن الجوي الشرقية",
    headline: "التخليص الجمركي في مطار سيئون للشحنات الجوية",
    description:
      "إنجاز معاملات التخليص الجمركي في مطار سيئون للطرود التجارية، المواد الطبية، الإلكترونيات، وقطع غيار المعدات مع متابعة ميدانية دقيقة وتخليص جمركي سريع.",
    cargoTypes: ["الشحن الجوي والطرود", "الأدوية والمستلزمات الطبية", "الإلكترونيات وقطع الغيار", "معاملات الاستيراد السريع"],
    keySteps: [
      "استلام مستندات الشحن الجوي ومراجعتها",
      "استخراج البيان الجمركي وسداد الرسوم",
      "إتمام الفسح والتسليم السريع في حضرموت",
    ],
  },
  // Internal Customs Centers
  {
    id: "dhamar",
    group: "internal",
    code: "DMR",
    name: "جمارك ذمار",
    shortName: "جمارك ذمار",
    kind: "مركز جمركي",
    region: "ذمار • المركز الرئيسي للتنسيق والمتابعة",
    headline: "التخليص الجمركي ومتابعة المعاملات في جمارك ذمار",
    description:
      "نُشرف مباشرةً من ذمار على تدقيق الوثائق، حساب الرسوم الجمركية، تصنيف HS Code، وإنهاء كافة معاملات جمارك ذمار وتنسيق الربط اللوجستي مع الموانئ والمنافذ اليمنية.",
    cargoTypes: ["البضائع التجارية العامة", "الشاحنات والنقل البري", "المواد الغذائية ومواد البناء", "استشارات التعرفة والرسوم"],
    keySteps: [
      "مراجعة شاملة للفواتير وشهادات المنشأ",
      "تنظيم البيان الجمركي واستكمال الترسيم",
      "إصدار الفسح ومتابعة التسليم",
    ],
    image: "/images/customs-containers-hub.jpg",
  },
  {
    id: "afar",
    group: "internal",
    code: "AFR",
    name: "منفذ عفار",
    shortName: "منفذ عفار",
    kind: "مركز جمركي",
    region: "البيضاء • المحور الشرقي الداخلي",
    headline: "تخليص الشاحنات والبضائع عبر منفذ وجمارك عفار",
    description:
      "معقّب ومخلص جمركي لإنهاء إجراءات التخليص الجمركي والبيانات الجمركية للشاحنات والبضائع العابرة عبر منفذ عفار بانسيابية وسرعة عالية.",
    cargoTypes: ["شاحنات النقل التجاري", "مواد غذائية ومواد بناء", "إلكترونيات وبضائع عامة", "متابعة العبور والترسيم"],
    keySteps: [
      "تجهيز أوراق الشاحنة قبل الوصول للمركز",
      "متابعة المعاينة وتثبيت الرسوم الجمركية",
      "استلام إذن الفسح وإبلاغ التاجر فوراً",
    ],
  },
  {
    id: "damt",
    group: "internal",
    code: "DMT",
    name: "منفذ دمت",
    shortName: "منفذ دمت",
    kind: "مركز جمركي",
    region: "المحور الجنوبي الأوسط",
    headline: "إنجاز المعاملات الجمركية في منفذ وجمارك دمت",
    description:
      "تخليص جمركي سريع ومراجعة استباقية للوثائق للشحنات التجارية والمعدات وقطع الغيار الواردة عبر منفذ دمت لتقليل زمن الانتظار في المركز الجمركي.",
    cargoTypes: ["بضائع تجارية ومجمّعة", "معدات ثقيلة وقطع غيار", "مواد بناء ومستلزمات", "شاحنات نقل بري"],
    keySteps: [
      "فحص الفاتورة التجارية وبيان العبوة مسبقاً",
      "تقديم البيان الجمركي ومتابعة التقييم",
      "إتمام الفسح وتسليم المعاملة",
    ],
  },
  {
    id: "raheda",
    group: "internal",
    code: "RHD",
    name: "منفذ الراهدة",
    shortName: "منفذ الراهدة",
    kind: "مركز جمركي",
    region: "تعز • المحور الجنوبي الداخلي",
    headline: "التخليص الجمركي ومتابعة الشحنات عبر منفذ الراهدة",
    description:
      "وساطة جمركية متكاملة في منفذ الراهدة لإنهاء إجراءات تخليص البضائع والسيارات والمعدات والمواد الغذائية مع تقارير تحديث مستمرة للعميل.",
    cargoTypes: ["سيارات وشاحنات تجارية", "مواد غذائية وطبية", "معدات وآلات", "بضائع استيراد عامة"],
    keySteps: [
      "مطابقة المستندات والتصاريح قبل الوصول",
      "إنهاء المعاينة وتثبيت بند HS Code",
      "إصدار الفسح وتحديث العميل عبر واتساب",
    ],
  },
  {
    id: "hazm",
    group: "internal",
    code: "HZM",
    name: "جمارك الحزم",
    shortName: "جمارك الحزم",
    kind: "مركز جمركي",
    region: "الجوف • المحور الشمالي الشرقي",
    headline: "خدمات التخليص الجمركي للشحنات عبر جمارك الحزم",
    description:
      "دعم التجار والمستوردين في تنظيم البيان الجمركي واستكمال إجراءات التخليص الجمركي للشاحنات والبضائع العابرة عبر جمارك الحزم وفق الأنظمة المعتمدة.",
    cargoTypes: ["الشحن البري والشاحنات", "مواد بناء وحديد", "معدات وقطع غيار", "بضائع تجارية متنوعة"],
    keySteps: [
      "مراجعة مستندات الشحنة وتحديد المتطلبات",
      "تنظيم البيان الجمركي ومتابعة المعاملة",
      "إصدار الفسح وتنسيق استمرار خط السير",
    ],
  },
];

const HUB_SUBPAGE_MAP: Record<string, string> = {
  hodeidah: "/hodeidah-port",
  "aden-port": "/aden-port",
  salif: "/salif-port",
  mukalla: "/mukalla-port",
  shahn: "/shahn-port",
  wadiah: "/wadiah-port",
  sarfeet: "/sarfeet-port",
  "sanaa-air": "/sanaa-airport",
  "aden-air": "/aden-airport",
  "seiyun-air": "/seiyun-airport",
};

const HUB_GROUPS: { id: HubGroup; label: string; count: number }[] = [
  { id: "sea", label: "الموانئ البحرية", count: 4 },
  { id: "land", label: "المنافذ البرية", count: 5 },
  { id: "air", label: "المطارات الدولية", count: 3 },
  { id: "internal", label: "المراكز الجمركية", count: 5 },
];

export function PortsDirectoryShowcase() {
  const [group, setGroup] = useState<HubGroup>("sea");
  const [selectedId, setSelectedId] = useState<string>("hodeidah");

  const groupHubs = CUSTOMS_HUBS.filter((h) => h.group === group);
  const current =
    CUSTOMS_HUBS.find((h) => h.id === selectedId) ?? groupHubs[0] ?? CUSTOMS_HUBS[0];

  const handleGroupChange = (nextGroup: HubGroup) => {
    setGroup(nextGroup);
    const firstInGroup = CUSTOMS_HUBS.find((h) => h.group === nextGroup);
    if (firstInGroup) setSelectedId(firstInGroup.id);
  };

  const handleDirectSelect = (hub: HubItem) => {
    setGroup(hub.group);
    setSelectedId(hub.id);
  };

  return (
    <div className="aj-ports-directory">
      {/* Group Filter Pills */}
      <div className="aj-port-group-tabs" role="tablist" aria-label="تصنيف المنافذ والموانئ اليمنية">
        {HUB_GROUPS.map((g) => (
          <button
            key={g.id}
            type="button"
            role="tab"
            aria-selected={group === g.id}
            className={`aj-port-group-btn ${group === g.id ? "is-active" : ""}`}
            onClick={() => handleGroupChange(g.id)}
          >
            <span>{g.label}</span>
            <span className="aj-port-group-count" dir="ltr">
              {g.count}
            </span>
          </button>
        ))}
      </div>

      <div className="aj-ports-master-detail">
        {/* Right Rail: Vertical Selector */}
        <div className="aj-ports-rail" role="tablist" aria-label="اختر الميناء أو المنفذ أو المطار">
          {groupHubs.map((hub) => {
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
                  <span
                    className={`aj-port-kind ${
                      hub.group === "sea" || hub.group === "air" ? "is-sea" : ""
                    }`}
                  >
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
                alt={`التخليص الجمركي في ${current.name}`}
                fill
                sizes="(max-width: 960px) 100vw, 60vw"
                className="aj-dossier-img"
              />
              <div className="aj-dossier-scrim" />
              <div className="aj-dossier-media-badge">
                <span className="aj-live-dot" />
                <span>تخليص جمركي معتمد • {current.name}</span>
              </div>
            </div>
          ) : (
            <div className="aj-dossier-banner">
              <div className="aj-dossier-banner-icon">
                {current.group === "air" ? (
                  <PlaneIcon />
                ) : current.group === "sea" ? (
                  <ShipIcon />
                ) : (
                  <TruckIcon />
                )}
              </div>
              <div>
                <span className="aj-dossier-banner-code" dir="ltr">
                  YEMEN CUSTOMS // {current.code}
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
                <h4>إجراءات التخليص في {current.shortName}</h4>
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
                  `السلام عليكم المخلّص الجمركي اليمني (Yemen Customs Broker)، أرغب في الاستفسار عن التخليص الجمركي في ${current.name}.`
                )}
                target="_blank"
                rel="noreferrer"
                className="aj-btn aj-btn-gold"
              >
                <WhatsAppIcon />
                <span>اطلب مخلصاً في {current.shortName}</span>
              </a>
              {HUB_SUBPAGE_MAP[current.id] && (
                <Link
                  href={HUB_SUBPAGE_MAP[current.id]}
                  className="aj-btn aj-btn-dark-outline"
                >
                  <span>الدليل التفصيلي</span>
                  <ArrowLeftIcon />
                </Link>
              )}
              <a href={TELEPHONE} className="aj-btn aj-btn-dark-outline" dir="ltr">
                <PhoneIcon />
                <span>{PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Complete Index of All Yemeni Seaports, Land Crossings, Airports & Customs Centers */}
      <div className="aj-all-hubs-index" aria-label="دليل الموانئ والمنافذ والمطارات اليمنية">
        {CUSTOMS_HUBS.map((hub) => (
          <button
            key={`idx-${hub.id}`}
            type="button"
            className={`aj-port-mini ${hub.id === current.id ? "is-active" : ""}`}
            onClick={() => handleDirectSelect(hub)}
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
    title: "استلام مستندات الشحن وتدقيق الملف الجمركي",
    desc: "أرسل نسخة بوليصة الشحن البحري أو البري أو الجوي والفاتورة التجارية عبر واتساب ليبدأ المخلّص الجمركي اليمني فحص الأوراق فوراً.",
  },
  {
    num: "02",
    title: "حساب الرسوم الجمركية وتصنيف التعرفة (HS Code)",
    desc: "نحدد البند الجمركي الدقيق وفق التعرفة الجمركية اليمنية ونظام HS Code ونوضح لك الرسوم وأسعار التخليص الجمركي بشفافية تامة قبل التنفيذ.",
  },
  {
    num: "03",
    title: "استخراج البيانات الجمركية والتصاريح والإعفاءات",
    desc: "نعدّ البيان الجمركي ونستكمل شهادات المنشأ والتصاريح الرقابية أو الإعفاءات الجمركية، مع التنسيق المباشر مع الوكيل الملاحي في الموانئ.",
  },
  {
    num: "04",
    title: "المعاينة الميدانية والترسيم ومتابعة المعاملات الجمركية",
    desc: "يتولى فريقنا من المخلصين والمعقّبين الجمركيين المعاينة الجمركية والترسيم وسداد الرسوم الرسمية مع إرسال تحديثات مرحلية مستمرة.",
  },
  {
    num: "05",
    title: "إصدار إذن الفسح الجمركي والنقل اللوجستي",
    desc: "استلام إذن الفسح الرسمي وإخراج الحاوية أو الشاحنة أو الشحنة الجوية وتنسيق النقل اللوجستي أو الترانزيت حتى مستودعك بأمان.",
  },
];

const DOC_CHECKLIST = [
  { id: "bl", label: "بوليصة الشحن البحري (B/L) أو الجوي (AWB) أو بيان الشاحنة", required: true },
  { id: "invoice", label: "الفاتورة التجارية الأصلية (Commercial Invoice)", required: true },
  { id: "packing", label: "قائمة التعبئة والأوزان (Packing List)", required: true },
  { id: "origin", label: "شهادة المنشأ المصدّقة (Certificate of Origin)", required: true },
  { id: "hscode", label: "أوصاف السلع أو رموز التعرفة الجمركية (HS Code)", required: false },
  { id: "permits", label: "التصاريح الرقابية أو الإعفاءات الجمركية (للغذاء/الدواء/المعدات)", required: false },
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
    "السلام عليكم المخلّص الجمركي اليمني (Yemen Customs Broker)، قمت بفحص جاهزية مستندات شحنتي:",
    `- نسبة الجاهزية: ${readiness}%`,
    readyLabels.length ? `- المستندات المتوفرة: ${readyLabels.join("، ")}` : "- لا توجد مستندات جاهزة حالياً",
    missingLabels.length
      ? `- أحتاج مساعدة في استكمال: ${missingLabels.join("، ")}`
      : "- كافة المستندات جاهزة لبدء التخليص الجمركي.",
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
            <span className="aj-doc-kicker">أداة فحص سريعة للمستوردين</span>
            <h3>فاحص جاهزية مستندات التخليص الجمركي</h3>
          </div>
        </div>

        <p className="aj-doc-intro">
          حدّد الوثائق المتوفرة لديك حالياً لتقييم جاهزية ملفك الجمركي، ثم أرسل
          الملخص مباشرة إلى المخلّص الجمركي اليمني لمراجعة الأوراق واستكمال أي نواقص.
        </p>

        <div className="aj-readiness-bar-wrap">
          <div className="aj-readiness-meta">
            <span>مؤشر جاهزية المعاملة الجمركية</span>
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
          <span>أرسل حالة مستنداتك للمخلّص الجمركي</span>
        </a>
      </aside>
    </div>
  );
}

/* ===========================
   5. Comprehensive SEO FAQ Accordion
=========================== */

const FAQ_ITEMS = [
  {
    q: "كيف أختار أفضل مخلص جمركي معتمد في اليمن وما المستندات المطلوبة لبدء التخليص؟",
    a: "لاختيار أفضل مخلص جمركي في اليمن تأكد من خبرته العملية بإجراءات الجمارك اليمنية وقدرته على تدقيق المستندات قبل الشحن. لإتمام التخليص الجمركي نحتاج عادةً إلى الفاتورة التجارية، بوليصة الشحن (بحري، بري، أو جوي)، قائمة التعبئة، وشهادة المنشأ، إضافةً إلى التصاريح أو الإعفاءات الجمركية عند الحاجة.",
  },
  {
    q: "ما هي الموانئ والمنافذ البرية والمطارات التي يغطيها المخلّص الجمركي اليمني؟",
    a: "نقدّم خدماتنا كوسيط ووكيل جمركي عبر الموانئ البحرية (ميناء الحديدة، ميناء عدن، ميناء الصليف، ميناء المكلا)، والمنافذ البرية (منفذ شحن، منفذ الوديعة، منفذ صرفيت، منفذ طوال، منفذ علب)، والمطارات الدولية (مطار صنعاء الدولي، مطار عدن الدولي، مطار سيئون)، بالإضافة إلى المراكز الجمركية الداخلية في ذمار وعفار ودمت والراهدة والحزم.",
  },
  {
    q: "كيف يتم حساب الرسوم الجمركية والتعرفة الجمركية وتحديد أسعار التخليص الجمركي في اليمن؟",
    a: "يعتمد حساب الرسوم الجمركية على قيمة البضاعة وتصنيفها الدقيق في التعرفة الجمركية وفق نظام الترميز المنسق (HS Code). كما تُحدّد أسعار التخليص الجمركي في اليمن بناءً على المنفذ ونوع الشحنة وحجمها؛ ونقدّم لك تقديراً واضحاً ومسبقاً للتكاليف والرسوم قبل الشروع في أي إجراء.",
  },
  {
    q: "هل تشمل خدماتكم تخليص السيارات والمعدات الثقيلة والمواد الغذائية والطبية والإلكترونيات؟",
    a: "نعم، نُنجز معاملات تخليص الحاويات والبضائع التجارية، وتخليص السيارات والمركبات، والمعدات الثقيلة والآلات، والمواد الغذائية والاستهلاكية، والمواد الطبية والأدوية، والإلكترونيات ومواد البناء، مع استخراج البيانات الجمركية والتصاريح والإعفاءات الجمركية وشهادات المنشأ.",
  },
  {
    q: "هل نوفّر خدمات الشحن البحري والبري والجوي والترانزيت والنقل اللوجستي في اليمن؟",
    a: "بكل تأكيد؛ نعمل كشركة ومنظومة تخليص جمركي في اليمن تقدّم حلول الاستيراد والتصدير والترانزيت والنقل اللوجستي المتكاملة، بما يشمل التنسيق مع الوكيل الملاحي في الموانئ، وتخليص الشحن البحري والبري والجوي، ومتابعة نقل البضائع حتى مستودعات التاجر.",
  },
  {
    q: "أبحث عن أرقام مخلصين جمركيين في اليمن للتواصل السريع؛ كيف أتواصل معكم الآن؟",
    a: "يمكنك التواصل مباشرةً مع المخلّص الجمركي اليمني عبر الاتصال الهاتفي أو واتساب على الرقم +967 773 234 398، أو تعبئة بطاقة تجهيز الطلب أسفل الصفحة لاختيار الميناء أو المنفذ أو المطار ونوع الشحنة والحصول على استجابة فورية.",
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
   6. Smart Customs Brokerage Inquiry Desk
=========================== */

const HUB_OPTIONS = [
  "ميناء الحديدة",
  "ميناء عدن",
  "ميناء الصليف",
  "ميناء المكلا",
  "منفذ شحن",
  "منفذ الوديعة",
  "منفذ صرفيت",
  "مطار صنعاء الدولي",
  "مطار عدن الدولي",
  "مطار سيئون",
  "جمارك ذمار / عفار / دمت",
  "منفذ طوال / علب / الراهدة / الحزم",
];

const CARGO_TYPES = [
  "حاويات وبضائع تجارية",
  "سيارات ومركبات",
  "معدات ثقيلة وآلات",
  "مواد غذائية واستهلاكية",
  "مواد طبية وأدوية",
  "إلكترونيات ومواد بناء",
];

const SERVICE_TYPES = [
  "تخليص جمركي سريع واستخراج بيان جمركي",
  "حساب الرسوم الجمركية والتعرفة (HS Code)",
  "استخراج تصاريح وإعفاءات وشهادات منشأ",
  "شحن بحري/بري/جوي وترانزيت ونقل لوجستي",
];

export function CustomsInquiryDesk() {
  const [hub, setHub] = useState(HUB_OPTIONS[0]);
  const [cargo, setCargo] = useState(CARGO_TYPES[0]);
  const [service, setService] = useState(SERVICE_TYPES[0]);
  const [note, setNote] = useState("");

  const cleanNote = note.trim();
  const fullMessage = [
    "السلام عليكم المخلّص الجمركي اليمني (Yemen Customs Broker)، أرغب في تقديم طلب خدمة جمركية:",
    `- الميناء أو المنفذ أو المطار: ${hub}`,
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
          <span className="aj-inquiry-kicker">طلب تخليص واستشارة فورية</span>
          <h3>جهّز طلبك وأرسله مباشرة إلى المخلّص الجمركي اليمني</h3>
        </div>
        <span className="aj-inquiry-badge">
          <span className="aj-live-dot" />
          رد فوري عبر واتساب
        </span>
      </div>

      <div className="aj-inquiry-group">
        <label className="aj-inquiry-label">1. اختر الميناء أو المنفذ أو المطار:</label>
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
        <label className="aj-inquiry-label">2. اختر نوع الشحنة أو البضاعة:</label>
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
        <label className="aj-inquiry-label">3. اختر الخدمة الجمركية المطلوبة:</label>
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
          placeholder="مثال: حاوية 40 قدم مواد غذائية عبر ميناء الحديدة أو شحنة جوية لمطار عدن..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </div>

      <div className="aj-inquiry-footer">
        <div className="aj-inquiry-preview">
          <span>ملخص الطلب المختار:</span>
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
