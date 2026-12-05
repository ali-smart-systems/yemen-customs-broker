"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const PHONE = "967773234389";
const PHONE_DISPLAY = "+967 773 234 389";
const WHATSAPP_BASE = `https://wa.me/${PHONE}`;
const TELEPHONE = `tel:+${PHONE}`;

function buildWhatsAppUrl(message: string) {
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}

/* ===========================
   Reusable Inline Icons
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

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 10c0 5.2-8 12-8 12S4 15.2 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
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

function CheckCircleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" />
      <path d="m8.5 12.3 2.3 2.3 4.8-5" />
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

function ArrowLeftIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M19 12H5M11 6l-6 6 6 6" />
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

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

/* ===========================
   1. Adaptive Glass Header
=========================== */

const NAV_LINKS = [
  { href: "#home", id: "home", label: "الرئيسية" },
  { href: "#services", id: "services", label: "الخدمات" },
  { href: "#about", id: "about", label: "عن المكتب" },
  { href: "#locations", id: "locations", label: "الموانئ والمراكز" },
  { href: "#process", id: "process", label: "خطوات التخليص" },
  { href: "#contact", id: "contact", label: "اتصل بنا" },
];

export function HeaderNav() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sectionIds = NAV_LINKS.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="container header-inner">
        <a href="#home" className="brand" aria-label="Yemen Customs Broker">
          <div className="brand-mark">
            <Image
              src="/icons/logo.svg"
              alt="شعار Yemen Customs Broker"
              width={46}
              height={46}
              priority
            />
          </div>
          <span>
            <span className="brand-title">YEMEN BROKER</span>
            <span className="brand-subtitle">CUSTOMS BROKERAGE • YEMEN</span>
          </span>
        </a>

        <nav className="main-nav" aria-label="القائمة الرئيسية">
          {NAV_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={activeId === item.id ? "is-active" : ""}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a
            className="btn btn-gold header-cta"
            href={buildWhatsAppUrl(
              "السلام عليكم مكتب Yemen Customs Broker، أرغب في التواصل مع المخلص الجمركي."
            )}
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon />
            استشارة مخلص جمركي
          </a>

          <a
            className="btn btn-gold mobile-contact"
            href={buildWhatsAppUrl(
              "السلام عليكم مكتب Yemen Customs Broker، أرغب في التواصل مع المخلص الجمركي."
            )}
            target="_blank"
            rel="noreferrer"
          >
            تواصل الآن
          </a>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${menuOpen ? "is-open" : ""}`} aria-hidden={!menuOpen}>
        <div className="container mobile-drawer-inner">
          <nav className="mobile-nav-links" aria-label="القائمة الجانبية">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={activeId === item.id ? "is-active" : ""}
                onClick={() => setMenuOpen(false)}
              >
                <span>{item.label}</span>
                <ArrowLeftIcon />
              </a>
            ))}
          </nav>
          <div className="mobile-drawer-footer">
            <a
              className="btn btn-gold"
              href={buildWhatsAppUrl(
                "السلام عليكم مكتب Yemen Customs Broker، أرغب في طلب خدمة تخليص جمركي."
              )}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              <WhatsAppIcon />
              واتساب المخلص
            </a>
            <a
              className="btn btn-outline-dark"
              href={TELEPHONE}
              dir="ltr"
              onClick={() => setMenuOpen(false)}
            >
              <PhoneIcon />
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

/* ===========================
   2. Hero Live Customs Console
=========================== */

type ClearanceScenario = {
  id: string;
  label: string;
  portName: string;
  mode: "بحري" | "بري";
  declarationId: string;
  cargoSpec: string;
  origin: string;
  destination: string;
  progress: number;
  activeStage: number;
  statusText: string;
  stages: { title: string; meta: string }[];
};

const CLEARANCE_SCENARIOS: ClearanceScenario[] = [
  {
    id: "hodeidah",
    label: "ميناء الحديدة",
    portName: "ميناء الحديدة البحري",
    mode: "بحري",
    declarationId: "YCB-HDH-5104",
    cargoSpec: "حاوية 40 قدم مرتفعة (40HC)",
    origin: "ميناء الحديدة",
    destination: "مستودع العميل • ذمار",
    progress: 78,
    activeStage: 2,
    statusText: "قيد الترسيم والمعاينة الميدانية",
    stages: [
      { title: "استلام بوليصة الشحن والفاتورة", meta: "مكتمل" },
      { title: "تصنيف البنود وتدقيق الملف", meta: "مكتمل" },
      { title: "المعاينة والترسيم في الميناء", meta: "قيد الإجراء" },
      { title: "إصدار إذن الخروج والتسليم", meta: "المرحلة القادمة" },
    ],
  },
  {
    id: "afar",
    label: "جمارك عفار",
    portName: "مركز جمارك عفار",
    mode: "بري",
    declarationId: "YCB-AFR-3278",
    cargoSpec: "شحنة تجارية • نقل ثقيل بري",
    origin: "مسار الدخول البري",
    destination: "مركز جمارك عفار",
    progress: 92,
    activeStage: 3,
    statusText: "تم الترسيم وجاهز لإذن الفسح",
    stages: [
      { title: "فتح ملف الوساطة ومطابقة الأوراق", meta: "مكتمل" },
      { title: "تقديم البيان الجمركي للمركز", meta: "مكتمل" },
      { title: "اعتماد المعاينة والرسوم", meta: "مكتمل" },
      { title: "إصدار إذن الفسح وإشعار العميل", meta: "جارٍ التأكيد" },
    ],
  },
  {
    id: "dhamar",
    label: "جمارك ذمار",
    portName: "مركز جمارك ذمار",
    mode: "بري",
    declarationId: "YCB-DMR-6490",
    cargoSpec: "بضائع استيراد عامة • طرود تجارية",
    origin: "مكتب الوساطة • ذمار",
    destination: "مركز جمارك ذمار",
    progress: 54,
    activeStage: 1,
    statusText: "جاري الفحص المسبق للوثائق",
    stages: [
      { title: "تسجيل الطلب واستلام الفواتير", meta: "مكتمل" },
      { title: "تدقيق شهادة المنشأ والمتطلبات", meta: "قيد الإجراء" },
      { title: "إنجاز البيان والمعاينة", meta: "الخطوة التالية" },
      { title: "الفسح الجمركي وإغلاق المعاملة", meta: "قريباً" },
    ],
  },
];

export function LiveCustomsTracker() {
  const [selectedId, setSelectedId] = useState<string>(CLEARANCE_SCENARIOS[0].id);
  const active =
    CLEARANCE_SCENARIOS.find((s) => s.id === selectedId) ?? CLEARANCE_SCENARIOS[0];

  return (
    <aside className="hero-console" aria-label="عرض تفاعلي لمراحل الوساطة والتخليص الجمركي">
      <div className="console-glow" aria-hidden="true" />

      <div className="console-header">
        <div className="console-live-pill">
          <span className="pulse-dot" />
          <span>لوحة متابعة مسار المعاملة</span>
        </div>
        <span className="console-code" dir="ltr">
          {active.declarationId}
        </span>
      </div>

      {/* Route Switcher Tabs */}
      <div className="console-tabs" role="tablist" aria-label="اختر منفذ التخليص">
        {CLEARANCE_SCENARIOS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === active.id}
            className={`console-tab ${item.id === active.id ? "is-active" : ""}`}
            onClick={() => setSelectedId(item.id)}
          >
            <span className="console-tab-icon">
              {item.mode === "بحري" ? <ShipIcon /> : <TruckIcon />}
            </span>
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      {/* Visual Container & Corridor Telemetry */}
      <div className="console-shipment-card">
        <div className="console-shipment-top">
          <div>
            <span className="console-mini-label">نقطة التخليص الجمركي</span>
            <strong>{active.portName}</strong>
          </div>
          <span className={`console-mode-badge ${active.mode === "بحري" ? "is-sea" : "is-land"}`}>
            ملف {active.mode}
          </span>
        </div>

        <div className="console-route-visual">
          <div className="route-endpoint">
            <span className="route-dot is-done" />
            <span>{active.origin}</span>
          </div>

          <div className="route-track" aria-hidden="true">
            <div
              className="route-track-fill"
              style={{ width: `${active.progress}%` }}
            />
            <span
              className="route-vessel-marker"
              style={{ insetInlineStart: `calc(${active.progress}% - 14px)` }}
            >
              {active.mode === "بحري" ? <ShipIcon /> : <TruckIcon />}
            </span>
          </div>

          <div className="route-endpoint is-end">
            <span className="route-dot" />
            <span>{active.destination}</span>
          </div>
        </div>

        <div className="console-meta-row">
          <span className="console-spec">{active.cargoSpec}</span>
          <span className="console-percent" dir="ltr">
            {active.progress}%
          </span>
        </div>
      </div>

      {/* Live Clearance Stages */}
      <div className="console-stages" role="list">
        {active.stages.map((stage, idx) => {
          const state =
            idx < active.activeStage
              ? "done"
              : idx === active.activeStage
                ? "active"
                : "pending";
          return (
            <div key={stage.title} className={`console-stage is-${state}`} role="listitem">
              <div className="stage-indicator">
                {state === "done" ? (
                  <CheckCircleIcon />
                ) : (
                  <span className="stage-num">{idx + 1}</span>
                )}
              </div>
              <div className="stage-copy">
                <strong>{stage.title}</strong>
                <span>{stage.meta}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="console-footer">
        <div className="console-status">
          <span className="status-label">حالة المسار النموذجي:</span>
          <strong>{active.statusText}</strong>
        </div>
        <a
          className="console-cta"
          href={buildWhatsAppUrl(
            `السلام عليكم مكتب Yemen Customs Broker، أرغب في الاستفسار عن التخليص عبر ${active.portName} لشحنة (${active.cargoSpec}).`
          )}
          target="_blank"
          rel="noreferrer"
        >
          <span>اطلب تقييم</span>
          <ArrowLeftIcon />
        </a>
      </div>
    </aside>
  );
}

/* ===========================
   3. Ports & Customs Centers Network
=========================== */

type CustomsLocation = {
  id: string;
  name: string;
  type: "ميناء بحري" | "مركز جمركي";
  corridor: string;
  description: string;
  capabilities: string[];
  coords: { x: number; y: number };
  featured?: boolean;
};

const LOCATIONS: CustomsLocation[] = [
  {
    id: "hodeidah",
    name: "ميناء الحديدة",
    type: "ميناء بحري",
    corridor: "البوابة البحرية الغربية • البحر الأحمر",
    description:
      "وساطة وتخليص شامل للحاويات والشحنات البحرية الواردة عبر الميناء، من مطابقة البوليصة حتى إنهاء الترسيم وإخراج البضاعة.",
    capabilities: ["تخليص حاويات 20/40 قدم", "البضائع العامة والسلع", "مراجعة قبل الرسو"],
    coords: { x: 185, y: 150 },
    featured: true,
  },
  {
    id: "dhamar",
    name: "جمارك ذمار",
    type: "مركز جمركي",
    corridor: "المقر المركزي • قلب المرتفعات الوسطى",
    description:
      "مركز عمليات المكتب ونقطة التنسيق الرئيسية لإدارة ملفات التخليص ومراجعة المستندات وتقديم الاستشارات الجمركية المباشرة.",
    capabilities: ["إدارة مركزية للملفات", "إشراف مخلص معتمد"],
    coords: { x: 350, y: 165 },
  },
  {
    id: "afar",
    name: "جمارك عفار",
    type: "مركز جمركي",
    corridor: "البوابة الشرقية • محافظة البيضاء",
    description:
      "إنهاء معاملات التخليص والبيانات الجمركية للشحنات التجارية العابرة عبر مركز عفار مع متابعة ميدانية دقيقة.",
    capabilities: ["تخليص الشاحنات التجارية", "تجهيز البيان والترسيم"],
    coords: { x: 465, y: 195 },
  },
  {
    id: "damt",
    name: "جمارك دمت",
    type: "مركز جمركي",
    corridor: "المحور الجنوبي الأوسط",
    description:
      "متابعة مستندات ومعاملات البضائع الواردة عبر مركز جمارك دمت وتنسيق إجراءات الفحص والفسح الجمركي بسلاسة.",
    capabilities: ["تدقيق استباقي للأوراق", "متابعة فورية للترسيم"],
    coords: { x: 385, y: 242 },
  },
  {
    id: "raheda",
    name: "جمارك الراهدة",
    type: "مركز جمركي",
    corridor: "المحور الجنوبي • تعز",
    description:
      "تمثيل المستوردين وإنجاز الإجراءات الجمركية للشحنات التجارية عبر مركز جمارك الراهدة مع تقارير متابعة مستمرة.",
    capabilities: ["تنسيق عبور الشحنات", "تقارير واتساب مرحلية"],
    coords: { x: 295, y: 278 },
  },
  {
    id: "hazm",
    name: "جمارك الحزم",
    type: "مركز جمركي",
    corridor: "المحور الشمالي الشرقي • الجوف",
    description:
      "دعم التجار في استيفاء الأوراق وتخليص البضائع الواردة عبر مركز جمارك الحزم وفق الأنظمة والإجراءات المعتمدة.",
    capabilities: ["وساطة الشحن البري", "إرشاد المتطلبات والرسوم"],
    coords: { x: 455, y: 82 },
  },
];

export function PortsNetworkShowcase() {
  const [filter, setFilter] = useState<"all" | "sea" | "land">("all");
  const [activeLocId, setActiveLocId] = useState<string>("hodeidah");

  const filteredLocations = LOCATIONS.filter((loc) => {
    if (filter === "sea") return loc.type === "ميناء بحري";
    if (filter === "land") return loc.type === "مركز جمركي";
    return true;
  });

  const activeLoc = LOCATIONS.find((l) => l.id === activeLocId) ?? LOCATIONS[0];
  const dhamarHub = LOCATIONS.find((l) => l.id === "dhamar")!;

  return (
    <div className="locations-interactive">
      {/* Interactive Filter & Corridor Map Panel */}
      <div className="network-command-bar">
        <div className="network-map-panel">
          <div className="network-map-header">
            <div className="network-map-title">
              <span className="pulse-dot is-gold" />
              <span>خريطة نطاق التغطية والممرات الجمركية</span>
            </div>
            <span className="network-map-hint">اختر أي نقطة لعرض تفاصيل الخدمة</span>
          </div>

          <div className="corridor-map-wrap">
            <svg
              viewBox="0 0 600 330"
              className="corridor-map-svg"
              role="img"
              aria-label="خريطة تفاعلية لموانئ ومراكز عمل مكتب Yemen Customs Broker في اليمن"
            >
              <defs>
                <radialGradient id="seaGlow" cx="25%" cy="50%" r="55%">
                  <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="#0b1b3a" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="brokerRoute" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="50%" stopColor="#e86b1a" />
                  <stop offset="100%" stopColor="#ff9c54" />
                </linearGradient>
              </defs>

              {/* Subtle Radar & Grid Background */}
              <rect width="600" height="330" fill="url(#seaGlow)" />
              <g stroke="rgba(148,184,235,0.11)" strokeWidth="1">
                <line x1="0" y1="82" x2="600" y2="82" />
                <line x1="0" y1="165" x2="600" y2="165" />
                <line x1="0" y1="248" x2="600" y2="248" />
                <line x1="150" y1="0" x2="150" y2="330" />
                <line x1="300" y1="0" x2="300" y2="330" />
                <line x1="450" y1="0" x2="450" y2="330" />
              </g>

              {/* Stylized Red Sea Coastline Curve */}
              <path
                d="M 135 15 C 148 75, 165 125, 175 185 C 185 245, 215 288, 255 322 L 0 322 L 0 15 Z"
                fill="rgba(14, 165, 233, 0.1)"
                stroke="rgba(56, 189, 248, 0.38)"
                strokeWidth="1.5"
                strokeDasharray="5 5"
              />
              <text x="64" y="160" fill="rgba(125, 211, 252, 0.72)" fontSize="13" fontWeight="700">
                البحر الأحمر
              </text>

              {/* Radar Rings around Dhamar HQ */}
              <circle
                cx={dhamarHub.coords.x}
                cy={dhamarHub.coords.y}
                r="48"
                fill="none"
                stroke="rgba(232,107,26,0.22)"
                strokeDasharray="3 5"
              />
              <circle
                cx={dhamarHub.coords.x}
                cy={dhamarHub.coords.y}
                r="92"
                fill="none"
                stroke="rgba(232,107,26,0.12)"
              />

              {/* Corridor Connections from Dhamar Hub */}
              {LOCATIONS.filter((l) => l.id !== "dhamar").map((loc) => {
                const isSelected = activeLocId === loc.id || activeLocId === "dhamar";
                const midX = (dhamarHub.coords.x + loc.coords.x) / 2;
                const midY = (dhamarHub.coords.y + loc.coords.y) / 2 - 18;
                return (
                  <path
                    key={`route-${loc.id}`}
                    d={`M ${dhamarHub.coords.x} ${dhamarHub.coords.y} Q ${midX} ${midY} ${loc.coords.x} ${loc.coords.y}`}
                    fill="none"
                    stroke={isSelected ? "url(#brokerRoute)" : "rgba(255,156,84,0.28)"}
                    strokeWidth={isSelected ? "2.6" : "1.5"}
                    strokeDasharray={isSelected ? "6 4" : "3 5"}
                    className={isSelected ? "corridor-line-animated" : ""}
                  />
                );
              })}

              {/* Interactive Location Nodes */}
              {LOCATIONS.map((loc) => {
                const isSelected = activeLocId === loc.id;
                const isSea = loc.type === "ميناء بحري";
                const isHQ = loc.id === "dhamar";
                return (
                  <g
                    key={loc.id}
                    className="map-node"
                    onClick={() => setActiveLocId(loc.id)}
                    onMouseEnter={() => setActiveLocId(loc.id)}
                    role="button"
                    tabIndex={0}
                    aria-label={loc.name}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveLocId(loc.id);
                      }
                    }}
                  >
                    {isSelected && (
                      <circle
                        cx={loc.coords.x}
                        cy={loc.coords.y}
                        r="20"
                        fill={isSea ? "rgba(14,165,233,0.26)" : "rgba(232,107,26,0.28)"}
                      />
                    )}
                    <circle
                      cx={loc.coords.x}
                      cy={loc.coords.y}
                      r={isSelected ? 9 : isHQ ? 8 : 6.5}
                      fill={isSea ? "#38bdf8" : isHQ ? "#ff9c54" : "#e86b1a"}
                      stroke="#07132c"
                      strokeWidth="2.5"
                    />
                    <rect
                      x={loc.coords.x - 48}
                      y={loc.coords.y + 13}
                      width="96"
                      height="24"
                      rx="6"
                      fill={isSelected ? "rgba(232,107,26,0.96)" : "rgba(11, 27, 58, 0.9)"}
                      stroke={isSelected ? "#ff9c54" : "rgba(255,255,255,0.18)"}
                      strokeWidth="1"
                    />
                    <text
                      x={loc.coords.x}
                      y={loc.coords.y + 29}
                      textAnchor="middle"
                      fill={isSelected ? "#ffffff" : "#e6eefb"}
                      fontSize="11.5"
                      fontWeight="800"
                    >
                      {loc.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Selected Node Live Summary Card */}
        <div className="network-spotlight-card">
          <div className="spotlight-badge-row">
            <span className={`spotlight-type ${activeLoc.type === "ميناء بحري" ? "is-sea" : ""}`}>
              {activeLoc.type === "ميناء بحري" ? <ShipIcon /> : <PinIcon />}
              {activeLoc.type}
            </span>
            <span className="spotlight-corridor">{activeLoc.corridor}</span>
          </div>

          <h3>{activeLoc.name}</h3>
          <p>{activeLoc.description}</p>

          <div className="spotlight-tags">
            {activeLoc.capabilities.map((cap) => (
              <span key={cap} className="spotlight-tag">
                {cap}
              </span>
            ))}
          </div>

          <div className="spotlight-actions">
            <a
              className="btn btn-gold"
              href={buildWhatsAppUrl(
                `السلام عليكم مكتب Yemen Customs Broker، أود الاستفسار عن متطلبات التخليص الجمركي في ${activeLoc.name}.`
              )}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon />
              اطلب مخلصاً في {activeLoc.name}
            </a>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="locations-filter-bar" role="tablist" aria-label="تصفية نقاط التخليص">
        <button
          type="button"
          role="tab"
          aria-selected={filter === "all"}
          className={`filter-pill ${filter === "all" ? "is-active" : ""}`}
          onClick={() => setFilter("all")}
        >
          كافة النقاط <span>6</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={filter === "sea"}
          className={`filter-pill ${filter === "sea" ? "is-active" : ""}`}
          onClick={() => setFilter("sea")}
        >
          الميناء البحري <span>1</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={filter === "land"}
          className={`filter-pill ${filter === "land" ? "is-active" : ""}`}
          onClick={() => setFilter("land")}
        >
          المراكز الجمركية <span>5</span>
        </button>
      </div>

      {/* Location Cards Grid */}
      <div className="locations-grid">
        {filteredLocations.map((location, index) => {
          const isFeaturedSea = location.featured;
          const isActive = activeLocId === location.id;
          return (
            <article
              key={location.id}
              className={`location-card ${isFeaturedSea ? "location-port" : ""} ${
                isActive ? "is-selected" : ""
              }`}
              onMouseEnter={() => setActiveLocId(location.id)}
              onClick={() => setActiveLocId(location.id)}
            >
              {isFeaturedSea && (
                <div className="location-port-media" aria-hidden="true">
                  <Image
                    src="/images/hodeidah-seaport.jpg"
                    alt="ميناء الحديدة البحري"
                    fill
                    sizes="(max-width: 900px) 100vw, 50vw"
                    className="location-port-img"
                  />
                  <div className="location-port-scrim" />
                </div>
              )}

              <div className="location-card-top">
                <div className="location-symbol">
                  {location.type === "ميناء بحري" ? <ShipIcon /> : <PinIcon />}
                </div>
                <div className="location-number" dir="ltr">
                  {String(index + 1).padStart(2, "0")}
                </div>
              </div>

              <div className="location-copy">
                <div className="location-meta-badges">
                  <span className="location-type">{location.type}</span>
                  <span className="location-corridor">{location.corridor}</span>
                </div>
                <h3>{location.name}</h3>
                <p>{location.description}</p>
              </div>

              <div className="location-card-footer">
                <div className="location-mini-pills">
                  {location.capabilities.slice(0, 2).map((cap) => (
                    <span key={cap}>{cap}</span>
                  ))}
                </div>
                <a
                  href={buildWhatsAppUrl(
                    `السلام عليكم مكتب Yemen Customs Broker، أرغب في معرفة إجراءات التخليص عبر ${location.name}.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="location-ask-link"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span>استفسر</span>
                  <ArrowLeftIcon />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

/* ===========================
   4. Interactive Clearance Process
=========================== */

type ClearanceStep = {
  number: string;
  title: string;
  description: string;
  icon: "doc" | "shield" | "ship" | "pin";
  deliverables: string[];
  note: string;
};

const PROCESS_STEPS: ClearanceStep[] = [
  {
    number: "01",
    title: "استلام بيانات ومستندات الشحنة",
    description:
      "شاركنا تفاصيل البضاعة والمنفذ المستهدف عبر واتساب أو الاتصال لنفتح ملف الوساطة الجمركية فوراً.",
    icon: "doc",
    deliverables: [
      "تفاصيل الأصناف والكميات",
      "تحديد الميناء أو المركز الجمركي",
      "نسخة بوليصة الشحن والفاتورة الأولية",
    ],
    note: "رد سريع من المخلص المسؤول في مكتب ذمار لتوجيهك منذ الخطوة الأولى.",
  },
  {
    number: "02",
    title: "الفحص المسبق وتدقيق الأوراق",
    description:
      "ندقق الفاتورة التجارية وقائمة التعبئة وشهادة المنشأ للتحقق من مطابقتها للوائح وتفادي أي ملاحظات جمركية.",
    icon: "shield",
    deliverables: [
      "مطابقة الأوزان والبنود والأوصاف",
      "التحقق من التصاريح والموافقات اللازمة",
      "تنبيهك لأي نواقص قبل وصول الشحنة",
    ],
    note: "المراجعة المبكرة للوثائق تحميك من التأخير وغرامات التخزين.",
  },
  {
    number: "03",
    title: "اعتماد الخطة والتكاليف بوضوح",
    description:
      "نوضح لك نطاق الوساطة والخطوات الإجرائية والرسوم التقديرية بشفافية كاملة قبل المباشرة في الترسيم.",
    icon: "ship",
    deliverables: [
      "خارطة تنفيذ مخصصة للمنفذ",
      "وضوح تام في الأتعاب والمتطلبات",
      "موافقة رسمية لبدء الإجراءات",
    ],
    note: "التزام كامل بالشفافية المالية والإجرائية دون أي مفاجآت.",
  },
  {
    number: "04",
    title: "المتابعة الميدانية حتى الفسح",
    description:
      "يباشر فريقنا إجراءات البيان والمعاينة والترسيم ميدانياً مع تزويدك بتحديثات متتابعة حتى خروج الشحنة.",
    icon: "pin",
    deliverables: [
      "تحديثات فورية عبر واتساب",
      "متابعة المعاينة واستكمال الترسيم",
      "استلام إذن الفسح وتنسيق التسليم",
    ],
    note: "مرافقة مهنية لملفك الجمركي حتى تصل بضاعتك بسلام.",
  },
];

function renderStepIcon(icon: ClearanceStep["icon"]) {
  switch (icon) {
    case "doc":
      return <DocumentIcon />;
    case "shield":
      return <ShieldIcon />;
    case "ship":
      return <ShipIcon />;
    case "pin":
      return <PinIcon />;
  }
}

export function InteractiveClearanceProcess() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PROCESS_STEPS[activeIndex];
  const progressPercent = ((activeIndex + 1) / PROCESS_STEPS.length) * 100;

  return (
    <div className="process-interactive-wrapper">
      {/* Connected Progress Track */}
      <div className="process-track-bar" aria-hidden="true">
        <div
          className="process-track-progress"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="process-grid">
        {PROCESS_STEPS.map((step, index) => {
          const isActive = index === activeIndex;
          const isPassed = index < activeIndex;
          return (
            <button
              key={step.number}
              type="button"
              className={`process-item ${isActive ? "is-active" : ""} ${
                isPassed ? "is-passed" : ""
              }`}
              onClick={() => setActiveIndex(index)}
              onMouseEnter={() => setActiveIndex(index)}
              aria-pressed={isActive}
            >
              <div className="process-item-top">
                <div className="process-icon">{renderStepIcon(step.icon)}</div>
                <span className="process-number" dir="ltr">
                  {step.number}
                </span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              <div className="process-step-cue">
                <span>{isActive ? "الخطوة المحددة" : "عرض المخرجات"}</span>
                <ArrowLeftIcon />
              </div>
            </button>
          );
        })}
      </div>

      {/* Live Step Details Panel */}
      <div className="process-detail-panel" aria-live="polite">
        <div className="process-detail-head">
          <div className="process-detail-badge">
            <span dir="ltr">{current.number}</span>
            <strong>{current.title}</strong>
          </div>
          <p className="process-detail-note">{current.note}</p>
        </div>

        <div className="process-deliverables">
          {current.deliverables.map((item) => (
            <div key={item} className="deliverable-chip">
              <CheckCircleIcon />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ===========================
   5. Quick Clearance WhatsApp Builder
=========================== */

const PORT_OPTIONS = [
  "ميناء الحديدة",
  "جمارك ذمار",
  "جمارك عفار",
  "جمارك دمت",
  "جمارك الراهدة",
  "جمارك الحزم",
];

const CARGO_OPTIONS = [
  "حاوية بحرية (20 / 40 قدم)",
  "شحنة برية / شاحنة بضائع",
  "بضائع استيراد تجارية",
  "تدقيق مستندات واستشارة جمركية",
];

export function QuickClearanceBuilder() {
  const [selectedPort, setSelectedPort] = useState(PORT_OPTIONS[0]);
  const [selectedCargo, setSelectedCargo] = useState(CARGO_OPTIONS[0]);

  const message = `السلام عليكم مكتب المخلص الجمركي المعتمد (Yemen Customs Broker)، أرغب في طلب خدمة تخليص جمركي:\n- المنفذ أو المركز: ${selectedPort}\n- نوع الشحنة: ${selectedCargo}`;

  return (
    <div className="quick-builder">
      <div className="quick-builder-header">
        <span className="pulse-dot is-gold" />
        <strong>أرسل تفاصيل شحنتك للمخلص مباشرة</strong>
      </div>

      <div className="quick-builder-group">
        <span className="quick-builder-label">1. حدّد الميناء أو المركز الجمركي:</span>
        <div className="quick-chips">
          {PORT_OPTIONS.map((port) => (
            <button
              key={port}
              type="button"
              className={`quick-chip ${selectedPort === port ? "is-selected" : ""}`}
              onClick={() => setSelectedPort(port)}
            >
              {port}
            </button>
          ))}
        </div>
      </div>

      <div className="quick-builder-group">
        <span className="quick-builder-label">2. اختر طبيعة الشحنة أو الخدمة المطلوبة:</span>
        <div className="quick-chips">
          {CARGO_OPTIONS.map((cargo) => (
            <button
              key={cargo}
              type="button"
              className={`quick-chip ${selectedCargo === cargo ? "is-selected" : ""}`}
              onClick={() => setSelectedCargo(cargo)}
            >
              {cargo}
            </button>
          ))}
        </div>
      </div>

      <div className="quick-builder-summary">
        <div className="quick-summary-text">
          <span>ملخص الطلب المختار:</span>
          <strong>
            {selectedPort} • {selectedCargo}
          </strong>
        </div>

        <a
          className="btn btn-gold quick-builder-cta"
          href={buildWhatsAppUrl(message)}
          target="_blank"
          rel="noreferrer"
        >
          <WhatsAppIcon />
          تواصل عبر واتساب الآن
        </a>
      </div>
    </div>
  );
}
