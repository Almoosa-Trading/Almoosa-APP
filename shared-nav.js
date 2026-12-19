(function () {
  const SUPPORTED_LANGS = {
    ar: { code: "AR", native: "العربية", english: "Arabic", dir: "rtl" },
    en: { code: "EN", native: "English", english: "English", dir: "ltr" },
    hi: { code: "HI", native: "हिन्दी", english: "Hindi", dir: "ltr" },
    ur: { code: "UR", native: "اردو", english: "Urdu", dir: "rtl" }
  };

  const NAV_CONFIG = [
    {
      section: {
        ar: "القائمة الرئيسية",
        en: "Menu",
        hi: "मुख्य मेनू",
        ur: "مرکزی مینو"
      },
      items: [
        {
          type: "link",
          href: "./index.html",
          icon: "fa-table-cells-large",
          label: {
            ar: "لوحة التحكم",
            en: "Dashboard",
            hi: "डैशबोर्ड",
            ur: "ڈیش بورڈ"
          }
        },
        {
          type: "group",
          id: "sales",
          icon: "fa-cart-shopping",
          label: {
            ar: "المبيعات",
            en: "Sales",
            hi: "बिक्री",
            ur: "سیلز"
          },
          children: [
            {
              href: "./sales.html",
              label: {
                ar: "ملخص المبيعات",
                en: "Sales Summary",
                hi: "बिक्री सारांश",
                ur: "سیلز کا خلاصہ"
              }
            },
            {
              href: "./hourly_branch_sales.html",
              label: {
                ar: "المبيعات بالساعة",
                en: "Hourly Sales",
                hi: "प्रति घंटा बिक्री",
                ur: "فی گھنٹہ سیلز"
              }
            },
            {
              href: "./sales_group.html",
              label: {
                ar: "المبيعات حسب المجموعة",
                en: "Sales by Group",
                hi: "ग्रुप के अनुसार बिक्री",
                ur: "گروپ کے مطابق سیلز"
              }
            },
            {
              href: "./supplier_sales.html",
              label: {
                ar: "المبيعات حسب المورد",
                en: "Sales per Supplier",
                hi: "सप्लायर के अनुसार बिक्री",
                ur: "سپلائر کے مطابق سیلز"
              }
            },
            {
              href: "./sales_per_day.html",
              label: {
                ar: "المبيعات اليومية",
                en: "Sales per Day",
                hi: "दैनिक बिक्री",
                ur: "روزانہ سیلز"
              }
            },
            {
              href: "./hourly_branch_sales-v7.html",
              label: {
                ar: "مبيعات الفروع بالساعه",
                en: "Hourly Branch Sales",
                hi: "प्रति घंटा शाखा बिक्री",
                ur: "فی گھنٹہ برانچ سیلز"
              }
            },
            {
              href: "./sales_invoices_offers.html",
              label: {
                ar: "فواتير المبيعات والعروض",
                en: "Sales Invoices & Offers",
                hi: "बिक्री चालान और ऑफ़र",
                ur: "سیلز انوائسز اور آفرز"
              }
            }
          ]
        },
        {
          type: "group",
          id: "purchase",
          icon: "fa-bag-shopping",
          label: {
            ar: "المشتريات",
            en: "Purchase",
            hi: "खरीद",
            ur: "خریداری"
          },
          children: [
            {
              href: "./purchases.html",
              label: {
                ar: "قوائم المشتريات",
                en: "Purchases List",
                hi: "खरीद सूची",
                ur: "خریداری کی فہرست"
              }
            },
            {
              href: "./purchase_comparieso.html",
              label: {
                ar: "تحليل المشتريات والمبيعات",
                en: "Purchase & Sales Analysis",
                hi: "खरीद और बिक्री विश्लेषण",
                ur: "خرید و فروخت کا تجزیہ"
              }
            },
            {
              href: "./LCV_Valuation_Report-v2.html",
              label: {
                ar: "تقييم Landed Cost",
                en: "Landed Cost Valuation",
                hi: "लैंडेड कॉस्ट मूल्यांकन",
                ur: "لینڈڈ کاسٹ ویلیوایشن"
              }
            }
          ]
        },
        {
          type: "group",
          id: "warehouse",
          icon: "fa-warehouse",
          label: {
            ar: "إدارة المستودعات",
            en: "Warehouse Management",
            hi: "वेयरहाउस प्रबंधन",
            ur: "ویئر ہاؤس مینجمنٹ"
          },
          children: [
            {
              href: "./warhouse.html",
              label: {
                ar: "أداء موظفي المستودع",
                en: "Warehouse Staff Performance",
                hi: "वेयरहाउस स्टाफ प्रदर्शन",
                ur: "ویئر ہاؤس اسٹاف کارکردگی"
              }
            }
          ]
        }
      ]
    },
    {
      section: {
        ar: "الحساب والنظام",
        en: "System",
        hi: "सिस्टम",
        ur: "سسٹم"
      },
      items: [
        {
          type: "link",
          href: "./index.html",
          icon: "fa-arrow-right-from-bracket",
          label: {
            ar: "العودة للوحة الرئيسية",
            en: "Back to Dashboard",
            hi: "डैशबोर्ड पर वापस जाएं",
            ur: "ڈیش بورڈ پر واپس جائیں"
          }
        }
      ]
    }
  ];

  const UI_STRINGS = {
    sidebarBtn: {
      ar: "القائمة الجانبية",
      en: "Sidebar",
      hi: "साइडबार",
      ur: "سائڈ بار"
    },
    refreshBtn: {
      ar: "تحديث البيانات",
      en: "Refresh",
      hi: "डेटा रिफ़्रेश करें",
      ur: "ڈیٹا ریفریش کریں"
    },
    themeBtn: {
      ar: "الوضع الليلي",
      en: "Theme",
      hi: "थीम",
      ur: "تھیم"
    },
    fullscreenBtn: {
      ar: "ملء الشاشة",
      en: "Fullscreen",
      hi: "फ़ुल स्क्रीन",
      ur: "فل سکرین"
    },
    langBtnTitle: {
      ar: "اختيار اللغة",
      en: "Select Language",
      hi: "भाषा चुनें",
      ur: "زبان منتخب کریں"
    },
    defaultBrandTitle: {
      ar: "الموسى ERP",
      en: "Almoosa ERP",
      hi: "अलमूसा ERP",
      ur: "الموسیٰ ERP"
    },
    defaultBrandSubtitle: {
      ar: "Financial & Retail",
      en: "Financial & Retail",
      hi: "Financial & Retail",
      ur: "Financial & Retail"
    }
  };

  // لوحة ألوان احترافية متوازنة: هيدر أبيض نقي مع لمسات أزرق ياقوتي، وقائمة جانبية كحلي-أردوازي أنيق
  const SHARED_PALETTE = {
    light: {
      "--navy-sidebar": "#090d16",
      "--navy-topbar": "#0e1525",
      "--blue-primary": "#2563eb",
      "--blue-accent": "#3b82f6",
      "--bg-body": "#f4f6f9",
      "--bg-card": "#ffffff",
      "--text-main": "#0f172a",
      "--text-muted": "#64748b",
      "--border": "#e2e8f0",
      "--accent": "#2563eb",
      "--accent-light": "#eff6ff",
      "--accent-border": "#bfdbfe",
      "--menu-bg": "#090d16",
      "--menu-text": "#cbd5e1",
      "--menu-muted": "#64748b",
      "--menu-hover": "rgba(255, 255, 255, 0.06)",
      "--menu-active-bg": "rgba(37, 99, 235, 0.2)",
      "--menu-active-text": "#ffffff",
      "--submenu-bg": "rgba(2, 6, 23, 0.45)",
      "--submenu-text": "#94a3b8",
      "--submenu-active": "#60a5fa"
    },
    dark: {
      "--navy-sidebar": "#070b13",
      "--navy-topbar": "#0c1220",
      "--blue-primary": "#3b82f6",
      "--blue-accent": "#60a5fa",
      "--bg-body": "#060911",
      "--bg-card": "#111827",
      "--text-main": "#f8fafc",
      "--text-muted": "#94a3b8",
      "--border": "#1e293b",
      "--accent": "#3b82f6",
      "--accent-light": "rgba(59, 130, 246, 0.14)",
      "--accent-border": "#1e40af",
      "--menu-bg": "#070b13",
      "--menu-text": "#cbd5e1",
      "--menu-muted": "#64748b",
      "--menu-hover": "rgba(255, 255, 255, 0.05)",
      "--menu-active-bg": "rgba(59, 130, 246, 0.18)",
      "--menu-active-text": "#ffffff",
      "--submenu-bg": "rgba(2, 6, 23, 0.6)",
      "--submenu-text": "#94a3b8",
      "--submenu-active": "#60a5fa"
    }
  };

  window.toggleSidebar = function () {
    if (window.innerWidth <= 900) {
      document.body.classList.toggle("sidebar-open");
    } else {
      document.body.classList.toggle("sidebar-hidden");
    }
  };

  function ensureNavContainers() {
    const navRoot = document.getElementById("shared-nav-root");
    if (!navRoot) return;

    if (!document.querySelector("header.app-topbar") && !document.getElementById("sharedTopbarContainer")) {
      const topbarSlot = document.createElement("div");
      topbarSlot.id = "sharedTopbarContainer";
      navRoot.appendChild(topbarSlot);
    }

    if (!document.querySelector(".sidebar-scroll-area")) {
      const aside = document.createElement("aside");
      aside.className = "sidebar";
      const scrollArea = document.createElement("div");
      scrollArea.className = "sidebar-scroll-area";
      aside.appendChild(scrollArea);
      navRoot.appendChild(aside);
    }
  }

  function injectLangSwitcherStyles() {
    if (document.getElementById("sharedLangSwitcherStyles")) return;
    const style = document.createElement("style");
    style.id = "sharedLangSwitcherStyles";
    style.textContent = `
      #sharedTopbar,
      header.app-topbar {
        height: 60px !important;
        padding: 0 18px !important;
        background: var(--navy-topbar, #0e1525) !important;
        color: #f8fafc !important;
        border-bottom: 1px solid rgba(148, 163, 184, 0.14) !important;
        box-shadow: 0 2px 10px rgba(2, 6, 23, 0.25) !important;
        display: flex !important;
        align-items: center !important;
        justify-content: space-between !important;
        gap: 12px !important;
      }
      #sharedTopbar .topbar-left-group,
      header.app-topbar .topbar-left-group {
        display: flex !important;
        align-items: center !important;
        gap: 12px !important;
        min-width: 0;
      }
      #sharedTopbar #sharedHeaderTitle,
      header.app-topbar #sharedHeaderTitle {
        font-size: 14.5px !important;
        font-weight: 800 !important;
        color: #f8fafc !important;
        letter-spacing: -0.15px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      #sharedTopbar .topbar-right-actions,
      header.app-topbar .topbar-right-actions {
        display: flex !important;
        align-items: center !important;
        gap: 8px !important;
      }
      #sharedTopbar .topbar-btn,
      header.app-topbar .topbar-btn {
        width: 36px !important;
        height: 36px !important;
        background: rgba(15, 23, 42, 0.72) !important;
        color: #e2e8f0 !important;
        border: 1px solid rgba(148, 163, 184, 0.22) !important;
        border-radius: 9px !important;
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        cursor: pointer !important;
        transition: all 0.15s ease !important;
      }
      #sharedTopbar .topbar-btn:hover,
      header.app-topbar .topbar-btn:hover {
        background: rgba(37, 99, 235, 0.22) !important;
        color: #ffffff !important;
        border-color: rgba(96, 165, 250, 0.45) !important;
      }
      .lang-switcher-wrapper {
        position: relative;
        display: inline-flex;
        align-items: center;
      }
      .lang-switcher-btn {
        height: 36px;
        padding: 0 12px;
        border-radius: 9px;
        background: rgba(15, 23, 42, 0.72);
        border: 1px solid rgba(148, 163, 184, 0.22);
        color: #f8fafc;
        display: inline-flex;
        align-items: center;
        gap: 7px;
        cursor: pointer;
        font-family: 'Cairo', 'Inter', sans-serif;
        font-size: 12px;
        font-weight: 700;
        transition: all 0.15s ease;
        white-space: nowrap;
      }
      .lang-switcher-btn:hover,
      .lang-switcher-wrapper.open .lang-switcher-btn {
        background: rgba(37, 99, 235, 0.22);
        border-color: rgba(96, 165, 250, 0.45);
        color: #ffffff;
      }
      .lang-switcher-badge {
        background: rgba(59, 130, 246, 0.18);
        color: #93c5fd;
        padding: 1px 6px;
        border-radius: 5px;
        font-size: 10.5px;
        font-weight: 800;
      }
      .lang-switcher-caret {
        font-size: 10px;
        opacity: 0.85;
        transition: transform 0.18s ease;
      }
      .lang-switcher-wrapper.open .lang-switcher-caret {
        transform: rotate(180deg);
      }
      .lang-switcher-menu {
        display: none;
        position: absolute;
        top: calc(100% + 8px);
        inset-inline-end: 0;
        min-width: 185px;
        background: #0f172a;
        color: #f8fafc;
        border: 1px solid rgba(148, 163, 184, 0.25);
        border-radius: 10px;
        padding: 5px;
        box-shadow: 0 14px 28px rgba(2, 6, 23, 0.45);
        z-index: 2000;
        flex-direction: column;
        gap: 2px;
      }
      .lang-switcher-wrapper.open .lang-switcher-menu {
        display: flex;
      }
      .lang-option-btn {
        width: 100%;
        border: none;
        background: transparent;
        color: #e2e8f0;
        padding: 8px 10px;
        border-radius: 7px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        font-family: 'Cairo', 'Inter', sans-serif;
        font-size: 12.5px;
        font-weight: 600;
        text-align: start;
        transition: background 0.15s ease, color 0.15s ease;
      }
      .lang-option-btn:hover {
        background: rgba(255, 255, 255, 0.06);
      }
      .lang-option-btn.active {
        background: rgba(37, 99, 235, 0.28);
        color: #ffffff;
        font-weight: 700;
      }
      .lang-option-meta {
        display: flex;
        flex-direction: column;
        line-height: 1.25;
      }
      .lang-option-native {
        font-size: 12.5px;
        font-weight: 700;
      }
      .lang-option-sub {
        font-size: 10px;
        opacity: 0.72;
      }
      .lang-option-code {
        font-size: 10px;
        font-weight: 800;
        padding: 2px 6px;
        border-radius: 5px;
        background: rgba(148, 163, 184, 0.16);
      }
      .lang-option-btn.active .lang-option-code {
        background: rgba(96, 165, 250, 0.25);
        color: #ffffff;
      }
      aside.sidebar,
      .sidebar {
        background: var(--menu-bg, #090d16) !important;
        color: var(--menu-text, #cbd5e1) !important;
        border-inline-end: 1px solid rgba(148, 163, 184, 0.14) !important;
      }
      aside.sidebar .nav-section-caption,
      .sidebar .nav-section-caption {
        color: var(--menu-muted, #64748b) !important;
        font-size: 11px !important;
        font-weight: 700 !important;
        letter-spacing: 0.2px;
      }
      aside.sidebar .nav-link-btn,
      aside.sidebar .nav-accordion-btn,
      .sidebar .nav-link-btn,
      .sidebar .nav-accordion-btn {
        color: var(--menu-text, #cbd5e1) !important;
        border-radius: 9px !important;
        font-weight: 600 !important;
      }
      aside.sidebar .nav-link-btn:hover,
      aside.sidebar .nav-accordion-btn:hover,
      .sidebar .nav-link-btn:hover,
      .sidebar .nav-accordion-btn:hover {
        background: var(--menu-hover, rgba(255, 255, 255, 0.06)) !important;
        color: #ffffff !important;
      }
      aside.sidebar .nav-link-btn.active,
      .sidebar .nav-link-btn.active {
        background: var(--menu-active-bg, rgba(37, 99, 235, 0.2)) !important;
        color: var(--menu-active-text, #ffffff) !important;
        box-shadow: inset -3px 0 0 #3b82f6 !important;
        font-weight: 700 !important;
      }
      html[dir="ltr"] aside.sidebar .nav-link-btn.active,
      html[dir="ltr"] .sidebar .nav-link-btn.active {
        box-shadow: inset 3px 0 0 #3b82f6 !important;
      }
      aside.sidebar .submenu,
      .sidebar .submenu {
        background: var(--submenu-bg, rgba(2, 6, 23, 0.45)) !important;
        border-inline-start: 1.5px solid rgba(148, 163, 184, 0.2) !important;
        border-radius: 8px !important;
        padding-block: 4px !important;
      }
      aside.sidebar .submenu a,
      .sidebar .submenu a {
        color: var(--submenu-text, #94a3b8) !important;
        border-radius: 6px !important;
        font-weight: 500 !important;
      }
      aside.sidebar .submenu a:hover,
      .sidebar .submenu a:hover {
        background: var(--menu-hover, rgba(255, 255, 255, 0.06)) !important;
        color: #f8fafc !important;
      }
      aside.sidebar .submenu a.sub-active,
      aside.sidebar .submenu a.active,
      .sidebar .submenu a.sub-active,
      .sidebar .submenu a.active {
        color: var(--submenu-active, #60a5fa) !important;
        background: rgba(59, 130, 246, 0.14) !important;
        font-weight: 700 !important;
      }
      aside.sidebar .submenu a i,
      .sidebar .submenu a i {
        font-size: 6px !important;
        opacity: 0.75;
      }      .sidebar-brand-header {
        display: flex;
        align-items: center;
        gap: 11px;
        padding: 14px 14px 12px;
        border-bottom: 1px solid rgba(148, 163, 184, 0.14);
        text-decoration: none;
        flex-shrink: 0;
      }
      .sidebar-brand-icon {
        width: 38px;
        height: 38px;
        border-radius: 10px;
        background: linear-gradient(135deg, #2563eb 0%, #4f46e5 100%);
        color: #ffffff;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-size: 16px;
        box-shadow: 0 6px 14px rgba(37, 99, 235, 0.35);
        flex-shrink: 0;
      }
      .sidebar-brand-text {
        display: flex;
        flex-direction: column;
        min-width: 0;
        line-height: 1.25;
      }
      .sidebar-brand-title {
        font-size: 15.5px;
        font-weight: 800;
        color: #ffffff;
        letter-spacing: -0.2px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .sidebar-brand-subtitle {
        font-size: 11px;
        font-weight: 700;
        color: #60a5fa;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
`;
    document.head.appendChild(style);
  }

  function getCurrentPageName() {
    const path = window.location.pathname.split("/").pop();
    return path || "index.html";
  }

  function getActiveLang() {
    const saved = localStorage.getItem("app_lang");
    return SUPPORTED_LANGS[saved] ? saved : "ar";
  }

  function getActiveTheme() {
    const saved = localStorage.getItem("app_theme");
    if (saved === "dark" || saved === "light") return saved;
    return document.body && document.body.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function pickLocalizedText(val, lang) {
    if (!val) return "";
    if (typeof val === "string") return val;
    return val[lang] || val.en || val.ar || "";
  }

  function applySharedPalette(theme) {
    const vars = SHARED_PALETTE[theme] || SHARED_PALETTE.light;
    const root = document.documentElement;
    Object.entries(vars).forEach(([prop, val]) => {
      root.style.setProperty(prop, val);
    });
  }

  function applyDocumentLanguage(lang) {
    const meta = SUPPORTED_LANGS[lang] || SUPPORTED_LANGS.ar;
    const htmlEl = document.documentElement;
    htmlEl.setAttribute("lang", lang);
    htmlEl.setAttribute("dir", meta.dir);
    if (document.body) {
      document.body.setAttribute("dir", meta.dir);
    }
  }

  function updateThemeButtonIcon(theme) {
    const icon = document.getElementById("themeIcon");
    if (icon) {
      icon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
    }
  }

  function setAppLanguage(newLang) {
    const lang = SUPPORTED_LANGS[newLang] ? newLang : "ar";
    localStorage.setItem("app_lang", lang);
    applyDocumentLanguage(lang);
    renderSharedSidebar();
    renderSharedHeader();
    window.dispatchEvent(new CustomEvent("app:lang-change", { detail: { lang, dir: SUPPORTED_LANGS[lang].dir } }));
  }

  function setAppTheme(newTheme) {
    const theme = newTheme === "dark" ? "dark" : "light";
    localStorage.setItem("app_theme", theme);
    if (document.body) {
      document.body.setAttribute("data-theme", theme);
    }
    applySharedPalette(theme);
    updateThemeButtonIcon(theme);
    window.dispatchEvent(new CustomEvent("app:theme-change", { detail: { theme } }));
  }

  function toggleAppTheme() {
    const nextTheme = getActiveTheme() === "dark" ? "light" : "dark";
    setAppTheme(nextTheme);
  }

  function resolveHeaderTitle(lang) {
    const customConfig = window.SHARED_HEADER_CONFIG || {};
    if (customConfig.title) {
      return pickLocalizedText(customConfig.title, lang);
    }

    const currentPage = getCurrentPageName();
    for (const sec of NAV_CONFIG) {
      for (const item of sec.items) {
        if (item.type === "link" && item.href.replace("./", "") === currentPage) {
          return pickLocalizedText(item.label, lang);
        }
        if (item.type === "group") {
          const foundChild = item.children.find((ch) => ch.href.replace("./", "") === currentPage);
          if (foundChild) {
            return pickLocalizedText(foundChild.label, lang);
          }
        }
      }
    }

    return pickLocalizedText(UI_STRINGS.defaultBrandTitle, lang);
  }

  function buildLanguageSwitcherHtml(lang) {
    const currentMeta = SUPPORTED_LANGS[lang] || SUPPORTED_LANGS.ar;
    const optionsHtml = Object.entries(SUPPORTED_LANGS)
      .map(([code, info]) => {
        const isSelected = code === lang;
        return `
          <button type="button" class="lang-option-btn ${isSelected ? "active" : ""}" data-lang-choice="${code}">
            <span class="lang-option-meta">
              <span class="lang-option-native">${info.native}</span>
              <span class="lang-option-sub">${info.english}</span>
            </span>
            <span class="lang-option-code">${info.code}</span>
          </button>
        `;
      })
      .join("");

    return `
      <div class="lang-switcher-wrapper" id="langSwitcherWrapper">
        <button type="button" class="lang-switcher-btn" id="langSwitcherBtn" title="${pickLocalizedText(UI_STRINGS.langBtnTitle, lang)}" aria-label="${pickLocalizedText(UI_STRINGS.langBtnTitle, lang)}" aria-expanded="false">
          <i class="fa-solid fa-globe"></i>
          <span>${currentMeta.native}</span>
          <span class="lang-switcher-badge">${currentMeta.code}</span>
          <i class="fa-solid fa-chevron-down lang-switcher-caret"></i>
        </button>
        <div class="lang-switcher-menu" id="langSwitcherMenu" role="menu">
          ${optionsHtml}
        </div>
      </div>
    `;
  }

  function renderSharedHeader() {
    injectLangSwitcherStyles();

    const lang = getActiveLang();
    const theme = getActiveTheme();
    const titleText = resolveHeaderTitle(lang);
    const customConfig = window.SHARED_HEADER_CONFIG || {};

    const extraActionsHtml = Array.isArray(customConfig.extraActions)
      ? customConfig.extraActions
          .map(
            (act) => `
          <button type="button" class="topbar-btn" id="${act.id || ""}" title="${pickLocalizedText(act.title, lang)}" style="width:auto; padding:0 10px; gap:6px; font-family:inherit; font-size:12px; font-weight:700;">
            ${act.icon ? `<i class="${act.icon}"></i>` : ""}
            ${act.label ? `<span>${pickLocalizedText(act.label, lang)}</span>` : ""}
          </button>
        `
          )
          .join("")
      : "";

    const headerHtml = `
      <header class="app-topbar" id="sharedTopbar">
        <div class="topbar-left-group">
          <button type="button" class="topbar-btn" id="sidebarToggleBtn" onclick="if (typeof toggleSidebar === 'function') toggleSidebar();" title="${pickLocalizedText(UI_STRINGS.sidebarBtn, lang)}" aria-label="Toggle Sidebar">
            <i class="fa-solid fa-bars"></i>
          </button>
          <div id="sharedHeaderTitle" style="font-size: 16px; font-weight: 800;">${titleText}</div>
        </div>
        <div class="topbar-right-actions">
          ${extraActionsHtml}
          ${buildLanguageSwitcherHtml(lang)}
          <button type="button" class="topbar-btn" id="refreshBtn" title="${pickLocalizedText(UI_STRINGS.refreshBtn, lang)}" aria-label="Refresh">
            <i class="fa-solid fa-rotate"></i>
          </button>
          <button type="button" class="topbar-btn" id="darkModeToggleBtn" onclick="window.toggleAppTheme()" title="${pickLocalizedText(UI_STRINGS.themeBtn, lang)}" aria-label="Toggle Theme">
            <i class="fa-solid ${theme === "dark" ? "fa-sun" : "fa-moon"}" id="themeIcon"></i>
          </button>
          <button type="button" class="topbar-btn" id="fullscreenBtn" title="${pickLocalizedText(UI_STRINGS.fullscreenBtn, lang)}" aria-label="Fullscreen">
            <i class="fa-solid fa-expand"></i>
          </button>
        </div>
      </header>
    `;

    const existingTopbar = document.querySelector("header.app-topbar");
    const placeholder = document.getElementById("sharedTopbarContainer");

    if (existingTopbar) {
      existingTopbar.outerHTML = headerHtml;
    } else if (placeholder) {
      placeholder.outerHTML = headerHtml;
    }

    const wrapper = document.getElementById("langSwitcherWrapper");
    const switcherBtn = document.getElementById("langSwitcherBtn");
    if (switcherBtn && wrapper) {
      switcherBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = wrapper.classList.toggle("open");
        switcherBtn.setAttribute("aria-expanded", String(isOpen));
      });
    }

    document.querySelectorAll(".lang-option-btn[data-lang-choice]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const chosen = btn.getAttribute("data-lang-choice");
        setAppLanguage(chosen);
      });
    });

    const refreshBtn = document.getElementById("refreshBtn");
    if (refreshBtn) {
      refreshBtn.addEventListener("click", () => {
        if (typeof customConfig.onRefresh === "function") {
          customConfig.onRefresh();
        } else if (typeof window.loadGroupSalesData === "function") {
          window.loadGroupSalesData();
        } else {
          window.location.reload();
        }
      });
    }

    const fullscreenBtn = document.getElementById("fullscreenBtn");
    if (fullscreenBtn && !fullscreenBtn.dataset.bound) {
      fullscreenBtn.dataset.bound = "1";
      fullscreenBtn.addEventListener("click", () => {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen().catch(() => {});
        } else {
          document.exitFullscreen().catch(() => {});
        }
      });
    }

    if (Array.isArray(customConfig.extraActions)) {
      customConfig.extraActions.forEach((act) => {
        if (act.id && typeof act.onClick === "function") {
          document.getElementById(act.id)?.addEventListener("click", act.onClick);
        }
      });
    }
  }

  function renderBrandBlock(lang) {
    const sidebarEl = document.querySelector("aside.sidebar") || document.querySelector(".sidebar");
    const scrollArea = document.querySelector(".sidebar-scroll-area");
    if (!sidebarEl) return;

    const customConfig = window.SHARED_HEADER_CONFIG || {};
    const brandTitle = customConfig.brandTitle
      ? pickLocalizedText(customConfig.brandTitle, lang)
      : pickLocalizedText(UI_STRINGS.defaultBrandTitle, lang);
    const brandSubtitle = customConfig.brandSubtitle
      ? pickLocalizedText(customConfig.brandSubtitle, lang)
      : pickLocalizedText(UI_STRINGS.defaultBrandSubtitle, lang);

    let brandEl = sidebarEl.querySelector(".sidebar-brand-header");
    if (!brandEl) {
      brandEl = document.createElement("a");
      brandEl.className = "sidebar-brand-header";
      brandEl.href = "./index.html";
      if (scrollArea && scrollArea.parentNode === sidebarEl) {
        sidebarEl.insertBefore(brandEl, scrollArea);
      } else {
        sidebarEl.prepend(brandEl);
      }
    }

    brandEl.innerHTML = `
      <span class="sidebar-brand-icon"><i class="fa-solid fa-chart-simple"></i></span>
      <span class="sidebar-brand-text">
        <span class="sidebar-brand-title">${brandTitle}</span>
        <span class="sidebar-brand-subtitle">${brandSubtitle}</span>
      </span>
    `;
  }

  function renderSharedSidebar() {
    const lang = getActiveLang();
    renderBrandBlock(lang);

    const scrollArea = document.querySelector(".sidebar-scroll-area");
    if (!scrollArea) {
      console.warn("[shared-nav.js] '.sidebar-scroll-area' not found in DOM.");
      return;
    }

    const currentPage = getCurrentPageName();
    let html = "";

    NAV_CONFIG.forEach((sec) => {
      html += `<div class="nav-section-caption">${pickLocalizedText(sec.section, lang)}</div>`;

      sec.items.forEach((item) => {
        if (item.type === "link") {
          const isCurrent = item.href.replace("./", "") === currentPage;
          html += `
            <div class="nav-item">
              <a href="${item.href}" class="nav-link-btn ${isCurrent ? "active" : ""}">
                <span class="nav-left"><i class="fa-solid ${item.icon}"></i><span>${pickLocalizedText(item.label, lang)}</span></span>
              </a>
            </div>
          `;
        } else if (item.type === "group") {
          const hasActiveChild = item.children.some(
            (ch) => ch.href.replace("./", "") === currentPage
          );

          const childrenHtml = item.children
            .map((ch) => {
              const isSubActive = ch.href.replace("./", "") === currentPage;
              return `
                <a href="${ch.href}" class="${isSubActive ? "sub-active" : ""}">
                  <i class="fa-solid fa-circle"></i><span>${pickLocalizedText(ch.label, lang)}</span>
                </a>
              `;
            })
            .join("");

          html += `
            <div class="nav-item ${hasActiveChild ? "open" : ""}">
              <button type="button" class="nav-accordion-btn">
                <span class="nav-left"><i class="fa-solid ${item.icon}"></i><span>${pickLocalizedText(item.label, lang)}</span></span>
                <i class="fa-solid fa-chevron-left chevron-icon"></i>
              </button>
              <div class="submenu">${childrenHtml}</div>
            </div>
          `;
        }
      });
    });

    scrollArea.innerHTML = html;

    scrollArea.querySelectorAll(".nav-accordion-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        btn.closest(".nav-item").classList.toggle("open");
      });
    });
  }

  document.addEventListener("click", (e) => {
    const wrapper = document.getElementById("langSwitcherWrapper");
    const switcherBtn = document.getElementById("langSwitcherBtn");
    if (wrapper && !wrapper.contains(e.target)) {
      wrapper.classList.remove("open");
      if (switcherBtn) switcherBtn.setAttribute("aria-expanded", "false");
    }
  });

  function initSharedShell() {
    const lang = getActiveLang();
    const theme = getActiveTheme();
    ensureNavContainers();
    applyDocumentLanguage(lang);
    setAppTheme(theme);
    renderSharedHeader();
    renderSharedSidebar();
  }

  window.SUPPORTED_LANGS = SUPPORTED_LANGS;
  window.SHARED_PALETTE = SHARED_PALETTE;
  window.renderSharedSidebar = renderSharedSidebar;
  window.renderSharedHeader = renderSharedHeader;
  window.setAppLanguage = setAppLanguage;
  window.setAppTheme = setAppTheme;
  window.toggleAppTheme = toggleAppTheme;
  window.getAppLang = getActiveLang;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSharedShell);
  } else {
    initSharedShell();
  }
})();