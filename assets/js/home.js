/* WAR ROOM — Mahmoud Mardini portfolio behaviour. No dependencies. */

const I18N = {
  en: {
    page_title: "Mahmoud Mardini — Embedded, Edge, Cloud & AI Systems",
    page_desc: "Mahmoud Mardini — systems engineer in Essen, NRW. 5+ years from bare-metal firmware and automotive electronics to edge clouds and production AI agents.",
    skip_link: "Skip to content",
    brand_name: "MAHMOUD MARDINI",
    brand_sub: "FIELD ENGINEER · ESSEN, NRW",
    nav_skills: "Skills",
    nav_career: "Career",
    nav_projects: "Projects",
    nav_experience: "Experience",
    nav_contact: "Contact",
    file_stamp: "FILE 05",
    file_text: "OPERATION: MARDINI",
    file_role: "SYSTEMS ENGINEER",
    first_name: "Mahmoud",
    last_name: "Mardini",
    role_embedded: "Embedded",
    role_edge: "Edge",
    role_cloud: "Cloud",
    role_ai: "AI",
    lede: "I build systems that survive the field — from bare-metal firmware to cloud platforms that scale.",
    status: "OPEN TO WORK — ESSEN, NRW",
    cta_kicker: "DEPLOY",
    cta_cv: "DOWNLOAD CV",
    cta_brief: "OPEN BRIEFING",
    action_note: "PDF · 2 PAGES · UPDATED NOV 2026",
    field_unit: "FIELD UNIT 05",
    field_reason: "REASON TO BUILD",
    res_time: "FIELD TIME",
    res_yrs: "YRS",
    res_roles: "ROLES",
    res_domains: "DOMAINS",
    res_langs: "LANGUAGES",
    res_training: "TRAINING",
    tech_eyebrow: "CAREER MAP / 2019 → 2026",
    tech_title: "The tech tree",
    tech_desc: "Five ages, one direction: closer to the system. Every age unlocked the next layer of the stack.",
    tech_link: "VIEW FULL SERVICE RECORD →",
    age1_name: "Foundation",
    age1_desc: "Software and hardware foundations — from the first line of C to the first board.",
    age2_name: "Embedded",
    age2_desc: "Board bring-up and firmware — systems that run close to the metal, with no cloud to catch them.",
    age3_name: "Edge",
    age3_desc: "Linux-based edge systems — containerized services and telemetry that keep working at the edge.",
    age4_name: "Cloud",
    age4_desc: "Cloud-native platforms — AWS, Docker and Kubernetes, deployment that survives real traffic.",
    age5_name: "Applied AI",
    age5_desc: "Python and RAG pipelines — retrieval wired into real products, not demos.",
    current: "CURRENT",
    panel_label: "SELECTED AGE",
    panel_unlocked: "UNLOCKED",
    proj_eyebrow: "FIELD DEPLOYMENTS / SELECTED WORK",
    proj_title: "Three builds, one thread",
    proj_desc: "Board-level hardware, industrial Linux and a self-hosted edge cloud — the same discipline at every layer.",
    proj1_title: "Volvo XC90 overhead module",
    proj1_desc: "Full system development: schematics, hardware design and integration of CO₂, rain-light, RH-T, mmWave radar and UWB sensors.",
    proj2_title: "Embedded Linux on industrial hardware",
    proj2_desc: "Yocto kernel configuration, image builds, driver setup and firmware flashing — with LTSpice simulation and Altium PCB design.",
    proj3_title: "Self-hosted edge cloud & agent lab",
    proj3_desc: "Banana Pi BPI-R3 on OpenWrt and Docker: Vaultwarden, AdGuard Home and a Hermes AI agent wired to Telegram.",
    proj_link: "OPEN THE SERVICE RECORD →",
    exp_eyebrow: "SERVICE RECORD / 2019 — 2026",
    exp_title: "Flight log",
    exp_desc: "Three most recent postings, newest first. The complete record is in the CV.",
    exp_active: "ACTIVE",
    exp_logged: "LOGGED",
    exp_cv: "DOWNLOAD THE FULL CV",
    exp1_date: "Feb 2026 – Present",
    exp1_title: "Independent edge cloud & agent lab",
    exp1_company: "Independent · Essen",
    exp1_desc: "Self-hosted edge cloud on Banana Pi BPI-R3 with OpenWrt and Docker: Vaultwarden, Hermes AI agent with Telegram API, AdGuard Home and WPA3 network hardening.",
    exp2_date: "Jan 2025 – Present",
    exp2_title: "AWS Cloud Engineer — certification track",
    exp2_company: "IBB Ludwigsburg",
    exp2_desc: "AWS certification path (Developer Associate, ML Associate in preparation) with hands-on EC2, S3, RDS, VPC, IAM, Lambda, Terraform, Kubernetes, EKS/ECS and SageMaker.",
    exp3_date: "Jun 2024 – Jan 2025",
    exp3_title: "Senior Embedded Developer",
    exp3_company: "Davinci Engineering @ Hoerbiger Elektronik · Stuttgart",
    exp3_desc: "Embedded Linux with Yocto: kernel configuration, image builds, driver setup and firmware flashing on industrial hardware. LTSpice simulation and Altium PCB design.",
    contact_eyebrow: "COMMS / OPEN CHANNEL",
    contact_title: "Open a comms channel.",
    contact_desc: "Tell me about the objective, the constraints and the outcome you need. We'll map the fastest path to a working system.",
    contact_kicker: "CALENDLY",
    contact_cta: "SCHEDULE A BRIEFING",
    contact_email_cta: "EMAIL ME",
    contact_status: "CHANNEL OPEN · ACCEPTING MISSIONS",
    contact_base_label: "BASE",
    contact_note: "Essen, NRW · Remote-friendly",
    contact_email_label: "EMAIL",
    contact_cv_label: "CV",
    contact_cv_link: "PDF · 2 PAGES",
    footer_left: "ESSEN, NRW · OPEN TO WORK"
  },
  ar: {
    page_title: "محمود مرديني — أنظمة مدمجة، طرفية، سحابة وذكاء اصطناعي",
    page_desc: "محمود مرديني — مهندس أنظمة في إيسن، NRW. أكثر من 5 سنوات من البرمجيات المدمجة وإلكترونيات السيارات إلى السحابة الطرفية ووكلاء الذكاء الاصطناعي.",
    skip_link: "تخطَّ إلى المحتوى",
    brand_name: "محمود مرديني",
    brand_sub: "مهندس أنظمة · إيسن، NRW",
    nav_skills: "المهارات",
    nav_career: "المسار",
    nav_projects: "المشاريع",
    nav_experience: "الخبرة",
    nav_contact: "تواصل",
    file_stamp: "ملف 05",
    file_text: "عملية: مرديني",
    file_role: "مهندس أنظمة",
    first_name: "محمود",
    last_name: "مرديني",
    role_embedded: "مدمج",
    role_edge: "طرفي",
    role_cloud: "سحابة",
    role_ai: "ذكاء اصطناعي",
    lede: "أبني أنظمة بتصمد بالواقع — من البرمجيات المدمجة على العتاد، لحد منصات السحابة اللي بتكبر.",
    status: "متاح للعمل — إيسن، NRW",
    cta_kicker: "انتشار",
    cta_cv: "حمّل السيرة الذاتية",
    cta_brief: "افتح الملف",
    action_note: "PDF · صفحتان · تحديث تشرين الثاني 2026",
    field_unit: "الوحدة الميدانية 05",
    field_reason: "سبب البناء",
    res_time: "سنوات الميدان",
    res_yrs: "سنة",
    res_roles: "الأدوار",
    res_domains: "المجالات",
    res_langs: "اللغات",
    res_training: "التدريب",
    tech_eyebrow: "خريطة المسار / 2019 → 2026",
    tech_title: "شجرة المسار",
    tech_desc: "خمس مراحل، باتجاه واحد: أعمق بالنظام. كل مرحلة فتحت الطبقة اللي بعدها.",
    tech_link: "شوف السجل الكامل ←",
    age1_name: "الأساس",
    age1_desc: "أسس البرمجيات والعتاد — من أول سطر C لأول لوحة.",
    age2_name: "المدمج",
    age2_desc: "من البورد للـfirmware — أنظمة بتشتغل قريب من العتاد، بدون سحابة تلحقها.",
    age3_name: "الطرفي",
    age3_desc: "أنظمة Linux على الحدود — خدمات وحوسبة بتضل شغالة على طرف الشبكة.",
    age4_name: "السحابة",
    age4_desc: "منصات سحابية — AWS وDocker وKubernetes، نشر بيصمد تحت الضغط.",
    age5_name: "الذكاء الاصطناعي",
    age5_desc: "Python وRAG — استرجاع معلومات مربوط بمنتجات حقيقية، مش ديمو.",
    current: "الحالي",
    panel_label: "المرحلة المختارة",
    panel_unlocked: "المكتسبات",
    proj_eyebrow: "مهام ميدانية / أعمال مختارة",
    proj_title: "ثلاثة أبنية، خيط واحد",
    proj_desc: "عتاد على مستوى اللوحة، Linux صناعي، وسحابة طرفية مستضافة ذاتياً — نفس الانضباط بكل طبقة.",
    proj1_title: "وحدة السقف في Volvo XC90",
    proj1_desc: "تطوير النظام كامل: المخططات، تصميم العتاد، ودمج حسّاسات CO₂ والمطر والضوء والرطوبة وmmWave وUWB.",
    proj2_title: "Embedded Linux على عتاد صناعي",
    proj2_desc: "إعداد نواة Yocto، بناء الصور، تعريفات الأجهزة وتفليش الـfirmware — مع محاكاة LTSpice وتصميم Altium.",
    proj3_title: "سحابة طرفية ومختبر وكلاء",
    proj3_desc: "Banana Pi BPI-R3 على OpenWrt وDocker: Vaultwarden، AdGuard Home، ووكيل Hermes AI مربوط بـTelegram.",
    proj_link: "افتح سجل الخدمة ←",
    exp_eyebrow: "سجل الخدمة / 2019 — 2026",
    exp_title: "سجل المهام",
    exp_desc: "آخر ثلاث محطات، الأحدث أولاً. السجل الكامل موجود بالسيرة الذاتية.",
    exp_active: "نشط",
    exp_logged: "مسجّل",
    exp_cv: "حمّل السيرة الكاملة",
    exp1_date: "فبراير 2026 – الآن",
    exp1_title: "مختبر مستقل للسحابة الطرفية والوكلاء",
    exp1_company: "مبادرة شخصية · إيسن",
    exp1_desc: "سحابة طرفية مستضافة ذاتياً على Banana Pi BPI-R3 باستخدام OpenWrt وDocker: Vaultwarden، Hermes AI Agent عبر Telegram API، AdGuard Home وتحصين الشبكة بـ WPA3.",
    exp2_date: "يناير 2025 – الآن",
    exp2_title: "مهندس سحابة AWS — تدريب وشهادات",
    exp2_company: "IBB لودفيغسبورغ",
    exp2_desc: "مسار شهادات AWS (Developer Associate، وML Associate قيد التحضير) مع تطبيق عملي على EC2 وS3 وRDS وVPC وIAM وLambda وTerraform وKubernetes وEKS/ECS وSageMaker.",
    exp3_date: "يونيو 2024 – يناير 2025",
    exp3_title: "مطوّر أنظمة مدمجة أول",
    exp3_company: "Davinci Engineering @ Hoerbiger Elektronik · شتوتغارت",
    exp3_desc: "أنظمة Embedded Linux عبر Yocto: إعداد النواة، بناء الصور، إعداد التعريفات وتفليش البرمجيات الثابتة على عتاد صناعي. محاكاة LTSpice وتصميم لوحات Altium.",
    contact_eyebrow: "الاتصالات / قناة مفتوحة",
    contact_title: "افتح قناة اتصال.",
    contact_desc: "احكيلي عن الهدف والقيود والنتيجة المطلوبة. منرسم معاً أسرع طريق لنظام يعمل.",
    contact_kicker: "Calendly",
    contact_cta: "احجز إحاطة",
    contact_email_cta: "راسلني",
    contact_status: "القناة مفتوحة · جاهز للمهام",
    contact_base_label: "القاعدة",
    contact_note: "إيسن، NRW · عمل عن بُعد",
    contact_email_label: "البريد",
    contact_cv_label: "السيرة",
    contact_cv_link: "PDF · صفحتان",
    footer_left: "إيسن، NRW · متاح للعمل"
  },
  de: {
    page_title: "Mahmoud Mardini — Embedded, Edge, Cloud & KI-Systeme",
    page_desc: "Mahmoud Mardini — Systemingenieur in Essen, NRW. 5+ Jahre von Bare-Metal-Firmware und Automotive-Elektronik bis Edge Clouds und produktiven KI-Agenten.",
    skip_link: "Zum Inhalt springen",
    brand_name: "MAHMOUD MARDINI",
    brand_sub: "SYSTEMINGENIEUR · ESSEN, NRW",
    nav_skills: "Skills",
    nav_career: "Werdegang",
    nav_projects: "Projekte",
    nav_experience: "Erfahrung",
    nav_contact: "Kontakt",
    file_stamp: "DATEI 05",
    file_text: "OPERATION: MARDINI",
    file_role: "SYSTEMINGENIEUR",
    first_name: "Mahmoud",
    last_name: "Mardini",
    role_embedded: "Embedded",
    role_edge: "Edge",
    role_cloud: "Cloud",
    role_ai: "KI",
    lede: "Ich baue Systeme, die im Feld bestehen — von Bare-Metal-Firmware bis zu Cloud-Plattformen, die skalieren.",
    status: "OFFEN FÜR NEUE AUFGABEN — ESSEN, NRW",
    cta_kicker: "DEPLOY",
    cta_cv: "CV HERUNTERLADEN",
    cta_brief: "BRIEFING ÖFFNEN",
    action_note: "PDF · 2 SEITEN · STAND NOV 2026",
    field_unit: "FELDEINHEIT 05",
    field_reason: "SINN DES BAUENS",
    res_time: "FELDZEIT",
    res_yrs: "JAHRE",
    res_roles: "ROLLEN",
    res_domains: "DOMÄNEN",
    res_langs: "SPRACHEN",
    res_training: "WEITERBILDUNG",
    tech_eyebrow: "KARRIEREKARTE / 2019 → 2026",
    tech_title: "Der Tech-Tree",
    tech_desc: "Fünf Zeitalter, eine Richtung: näher am System. Jedes Zeitalter hat die nächste Schicht des Stacks freigeschaltet.",
    tech_link: "VOLLSTÄNDIGE DIENSTAKTE ANSEHEN →",
    age1_name: "Fundament",
    age1_desc: "Software- und Hardware-Grundlagen — von der ersten Zeile C bis zum ersten Board.",
    age2_name: "Embedded",
    age2_desc: "Board-Bring-up und Firmware — Systeme nah am Metall, ohne Cloud als Sicherheitsnetz.",
    age3_name: "Edge",
    age3_desc: "Linux-basierte Edge-Systeme — containerisierte Dienste und Telemetrie, die am Netzrand weiterlaufen.",
    age4_name: "Cloud",
    age4_desc: "Cloud-native Plattformen — AWS, Docker und Kubernetes, Deployment das echten Traffic übersteht.",
    age5_name: "Applied AI",
    age5_desc: "Python und RAG-Pipelines — Retrieval fest in echten Produkten verbaut, nicht als Demo.",
    current: "AKTUELL",
    panel_label: "GEWÄHLTES ZEITALTER",
    panel_unlocked: "FREIGESCHALTET",
    proj_eyebrow: "FELDEINSÄTZE / AUSGEWÄHLTE ARBEIT",
    proj_title: "Drei Bauten, ein Faden",
    proj_desc: "Hardware auf Board-Ebene, industrielles Linux und eine selbst gehostete Edge Cloud — dieselbe Disziplin auf jeder Schicht.",
    proj1_title: "Volvo XC90 Dachmodul",
    proj1_desc: "Vollständige Systementwicklung: Schaltpläne, Hardware-Design und Integration von CO₂-, Regenlicht-, RH-T-, mmWave-Radar- und UWB-Sensoren.",
    proj2_title: "Embedded Linux auf industrieller Hardware",
    proj2_desc: "Yocto-Kernel-Konfiguration, Image-Builds, Treiber-Setup und Firmware-Flashing — mit LTSpice-Simulation und Altium-PCB-Design.",
    proj3_title: "Selbst gehostete Edge Cloud & Agenten-Labor",
    proj3_desc: "Banana Pi BPI-R3 mit OpenWrt und Docker: Vaultwarden, AdGuard Home und ein Hermes-KI-Agent an Telegram.",
    proj_link: "DIENSTAKTE ÖFFNEN →",
    exp_eyebrow: "DIENSTAKTE / 2019 — 2026",
    exp_title: "Fluglog",
    exp_desc: "Die drei letzten Stationen, neueste zuerst. Die vollständige Akte liegt im CV.",
    exp_active: "AKTIV",
    exp_logged: "GELOGGT",
    exp_cv: "VOLLSTÄNDIGEN CV LADEN",
    exp1_date: "Feb. 2026 – Heute",
    exp1_title: "Unabhängiges Edge-Cloud- & Agenten-Labor",
    exp1_company: "Selbstinitiiert · Essen",
    exp1_desc: "Selbst gehostete Edge Cloud auf Banana Pi BPI-R3 mit OpenWrt und Docker: Vaultwarden, Hermes KI-Agent mit Telegram API, AdGuard Home und WPA3-Netzwerkhärtung.",
    exp2_date: "Jan. 2025 – Heute",
    exp2_title: "AWS Cloud Engineer — Weiterbildung & Zertifizierung",
    exp2_company: "IBB Ludwigsburg",
    exp2_desc: "AWS-Zertifizierungspfad (Developer Associate, ML Associate in Vorbereitung) mit praktischer Arbeit an EC2, S3, RDS, VPC, IAM, Lambda, Terraform, Kubernetes, EKS/ECS und SageMaker.",
    exp3_date: "Juni 2024 – Jan. 2025",
    exp3_title: "Senior Embedded-Entwickler",
    exp3_company: "Davinci Engineering @ Hoerbiger Elektronik · Stuttgart",
    exp3_desc: "Embedded Linux mit Yocto: Kernel-Konfiguration, Image-Erstellung, Treiber-Einrichtung und Firmware-Flashing auf industrieller Hardware. LTSpice-Simulation und Altium-PCB-Design.",
    contact_eyebrow: "COMMS / OFFENER KANAL",
    contact_title: "Öffne einen Komm-Kanal.",
    contact_desc: "Erzähl mir von Ziel, Grenzen und dem gewünschten Ergebnis. Wir finden den schnellsten Weg zu einem funktionierenden System.",
    contact_kicker: "CALENDLY",
    contact_cta: "BRIEFING BUCHEN",
    contact_email_cta: "E-MAIL SCHREIBEN",
    contact_status: "KANAL OFFEN · BEREIT FÜR MISSIONEN",
    contact_base_label: "BASIS",
    contact_note: "Essen, NRW · Remote-freundlich",
    contact_email_label: "E-MAIL",
    contact_cv_label: "CV",
    contact_cv_link: "PDF · 2 SEITEN",
    footer_left: "ESSEN, NRW · OFFEN FÜR NEUES"
  }
};

const AGES = [
  {
    num: "01",
    en: { name: "Foundation", copy: "The base layer: C/C++, Linux and the discipline of understanding what happens under the abstraction." },
    de: { name: "Fundament", copy: "Die Basisschicht: C/C++, Linux und die Disziplin zu verstehen, was unter der Abstraktion passiert." },
    ar: { name: "الأساس", copy: "الطبقة الأساسية: C/C++ وLinux وفهم شو بيصير تحت التجريد — قبل ما تلمس أي framework." }
  },
  {
    num: "02",
    en: { name: "Embedded", copy: "From board bring-up to firmware: systems that run close to the metal, with no cloud to catch them." },
    de: { name: "Embedded", copy: "Vom Board-Bring-up zur Firmware: Systeme nah am Metall, ohne Cloud, die sie auffängt." },
    ar: { name: "المدمج", copy: "من تشغيل البورد للـfirmware: أنظمة بتشتغل قريب من العتاد، وما في سحابة تلحقها إذا وقعت." }
  },
  {
    num: "03",
    en: { name: "Edge", copy: "Linux-based edge systems: containerized services and telemetry that keep working at the edge of the network." },
    de: { name: "Edge", copy: "Linux-basierte Edge-Systeme: containerisierte Dienste und Telemetrie, die am Netzrand weiterlaufen." },
    ar: { name: "الطرفي", copy: "أنظمة Linux على الحدود: خدمات containerized وقياسات بتضل شغالة على طرف الشبكة." }
  },
  {
    num: "04",
    en: { name: "Cloud", copy: "Cloud-native platforms: AWS, Docker and Kubernetes — deployment that survives real traffic, not just a demo." },
    de: { name: "Cloud", copy: "Cloud-native Plattformen: AWS, Docker und Kubernetes — Deployment, das echten Traffic übersteht, nicht nur eine Demo." },
    ar: { name: "السحابة", copy: "منصات سحابية: AWS وDocker وKubernetes — نشر بيصمد تحت الضغط الحقيقي، مش بس بالديمو." }
  },
  {
    num: "05",
    en: { name: "Applied AI", copy: "Applied AI: Python and RAG pipelines that turn retrieval into a working product, not a demo." },
    de: { name: "Applied AI", copy: "Applied AI: Python- und RAG-Pipelines, die Retrieval in ein funktionierendes Produkt verwandeln, nicht in eine Demo." },
    ar: { name: "الذكاء الاصطناعي", copy: "ذكاء اصطناعي تطبيقي: Python وRAG — استرجاع معلومات بيتحول لمنتج شغّال، مش تجربة." }
  }
];

const THEME_COLORS = { day: "#E9DFC9", night: "#17140F" };

const root = document.documentElement;
let lang = "en";
let currentAge = 4;

function updateThemeColor() {
  const meta = document.getElementById("meta-theme");
  if (meta) meta.setAttribute("content", THEME_COLORS[root.dataset.theme] || THEME_COLORS.day);
}

function applyLang(next) {
  lang = next === "ar" ? "ar" : next === "de" ? "de" : "en";
  root.lang = lang;
  root.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const value = I18N[lang][key];
    if (value != null) el.textContent = value;
  });

  document.querySelectorAll("[data-i18n-content]").forEach((el) => {
    const key = el.getAttribute("data-i18n-content");
    const value = I18N[lang][key];
    if (value != null) el.setAttribute("content", value);
  });

  document.querySelectorAll("[data-set-lang]").forEach((btn) => {
    const active = btn.getAttribute("data-set-lang") === lang;
    btn.classList.toggle("is-on", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });

  try { localStorage.setItem("mm-lang", lang); } catch (err) {}
  renderAge(currentAge);
}

function renderAge(index) {
  currentAge = index;
  const age = AGES[index];
  const panelNum = document.getElementById("panel-num");
  const panelTitle = document.getElementById("panel-title");
  const panelCopy = document.getElementById("panel-copy");
  if (!panelNum || !panelTitle || !panelCopy) return;

  panelNum.textContent = age.num;
  panelTitle.textContent = age[lang].name;
  panelCopy.textContent = age[lang].copy;

  const host = document.getElementById("panel-skills");
  const source = document.querySelectorAll(".age")[index];
  if (host && source) {
    host.innerHTML = "";
    source.querySelectorAll(".chip").forEach((chip) => {
      const clone = document.createElement("span");
      clone.className = "chip";
      clone.textContent = chip.textContent;
      host.appendChild(clone);
    });
  }

  document.querySelectorAll(".age").forEach((card, i) => {
    const selected = i === index;
    card.classList.toggle("is-selected", selected);
    card.setAttribute("aria-pressed", selected ? "true" : "false");
  });
}

document.querySelectorAll(".age").forEach((card) => {
  card.addEventListener("click", () => renderAge(Number(card.dataset.age)));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      renderAge(Number(card.dataset.age));
    }
  });
});

document.querySelectorAll("[data-set-lang]").forEach((btn) => {
  btn.addEventListener("click", () => applyLang(btn.getAttribute("data-set-lang")));
});

const themeButton = document.getElementById("theme-toggle");
if (themeButton) {
  themeButton.addEventListener("click", () => {
    const next = root.dataset.theme === "night" ? "day" : "night";
    root.dataset.theme = next;
    updateThemeColor();
    try { localStorage.setItem("mm-theme", next); } catch (err) {}
  });
}

/* Scroll spy for the top navigation */
const navLinks = Array.from(document.querySelectorAll(".nav a"));
const spyTargets = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window && spyTargets.length) {
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === "#" + entry.target.id);
      });
    });
  }, { rootMargin: "-40% 0px -55% 0px", threshold: 0 });
  spyTargets.forEach((section) => spy.observe(section));
}

/* Boot: the inline head script already restored theme and language. */
updateThemeColor();
applyLang(root.lang);
