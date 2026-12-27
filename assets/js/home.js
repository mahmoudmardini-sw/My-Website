/* BLUEPRINT — portfolio runtime (no dependencies, no build step) */
(function () {
  "use strict";

  var I18N = {
    en: {
      page_title: "Mahmoud Mardini — Systems Engineer | Embedded → Edge → Cloud → AI",
      page_desc: "Mahmoud Mardini is a systems engineer in Essen, NRW — from bare-metal firmware and embedded Linux to edge clouds and applied AI agents.",
      skip_link: "Skip to content",
      brand_aria: "Mahmoud Mardini — back to top",
      brand_name: "Mahmoud Mardini",
      nav_main: "Main",
      nav_work: "Work",
      nav_experience: "Experience",
      nav_about: "About",
      nav_contact: "Contact",
      clock_aria: "Local time in Essen",
      clock_place: "Essen",
      lang_label: "Language",
      theme_to_night: "Switch to night theme",
      theme_to_day: "Switch to day theme",

      hero_meta_1: "Portfolio / 2026",
      hero_meta_2: "Systems engineer — Essen, NRW",
      hero_meta_3: "Doc. MM-01 · Rev. 01",
      hero_status: "Open to work · Essen, NRW",
      first_name: "Mahmoud",
      last_name: "Mardini",
      hero_lede: "I build systems end to end — bare-metal firmware, embedded Linux, edge clouds and applied AI. Five years of making software and hardware behave in the real world.",
      cta_cv: "Download CV",
      cta_call: "Book a call",
      cta_email: "Email me",
      cta_book_20: "Book a 20-min call",
      hero_fineprint: "PDF · 2 pages · German · Dec 2026",
      spec_aria: "Profile specification",
      spec_cap: "Specification",
      spec_base: "Base",
      spec_base_val: "Essen, NRW · Germany",
      spec_status: "Status",
      spec_status_val: "Open to work",
      spec_langs: "Languages",
      spec_langs_val: "Arabic · German · English",
      spec_focus: "Focus",
      spec_remote: "Remote-friendly",
      spec_rev: "Rev. 01 — Dec 2026",

      path_head: "One continuous path",
      path_embedded: "Embedded",
      path_embedded_sub: "Firmware · boards · sensors",
      path_edge: "Edge",
      path_edge_sub: "Linux · Yocto · Docker",
      path_cloud: "Cloud",
      path_cloud_sub: "AWS · Kubernetes · Terraform",
      path_ai: "AI",
      path_ai_sub: "RAG · agents · automation",

      work_eyebrow: "Selected work / 2022 — 2026",
      work_title: "Built to hold.",
      work_note: "Three projects across the stack. Different layers, same standard: make it work when nobody is watching.",
      work1_meta: "2022 · Automotive",
      work1_title: "Volvo XC90 overhead module",
      work1_desc: "Complete system development for the overhead console: schematics, board design and integration of CO₂, rain-light, humidity-temperature, mmWave radar and UWB sensors.",
      work1_stack: "Hardware · Sensors · UWB · Altium",
      work2_meta: "2024 — 2025 · Industrial",
      work2_title: "Embedded Linux on industrial hardware",
      work2_desc: "Yocto kernel configuration, image builds, driver setup and firmware flashing on production hardware — plus LTSpice simulation and Altium PCB design.",
      work2_stack: "Yocto · Kernel · Drivers · Altium",
      work3_meta: "2026 · Edge cloud",
      work3_title: "Self-hosted edge cloud & agent lab",
      work3_desc: "A Banana Pi BPI-R3 running OpenWrt and Docker: Vaultwarden, AdGuard Home, WPA3 hardening and a Hermes agent wired to Telegram.",
      work3_stack: "OpenWrt · Docker · WPA3 · AI agent",

      exp_eyebrow: "Experience / 2021 — 2026",
      exp_title: "The record.",
      exp_note: "Five years, three layers. The full history and education are in the CV.",
      exp_caption: "Selected experience, newest first",
      exp_period: "Period",
      exp_role: "Role",
      exp_org: "Organisation",
      exp_domain: "Domain",
      exp1_period: "Feb 2026 — Present",
      exp1_role: "Independent edge cloud & agent lab",
      exp1_org: "Independent · Essen",
      exp1_domain: "Edge / AI",
      exp2_period: "Jan 2025 — Present",
      exp2_role: "AWS Cloud Engineer, certification track",
      exp2_org: "IBB Ludwigsburg",
      exp2_domain: "Cloud",
      exp3_period: "Jun 2024 — Jan 2025",
      exp3_role: "Senior Embedded Developer",
      exp3_org: "Davinci Engineering @ Hoerbiger Elektronik · Stuttgart",
      exp3_domain: "Embedded / Linux",
      exp_earlier_dates: "2021 — 2024",
      exp_earlier_text: "Earlier hardware and embedded roles at Mercedes-Benz VAN, Odelo, Volvo XC90 and JDM Innovation.",
      full_cv: "Full CV",

      about_eyebrow: "Profile / 5+ years in systems",
      about_title: "How I work.",
      about_note_label: "Ikigai / reason to build",
      about_note_copy: "Systems that make complexity feel simple — and keep working when nobody is watching.",
      about_p1: "I build systems end to end — the board, the firmware, the Linux image, the cloud around it, and the intelligence on top. Five years of that work has taken me through automotive electronics, industrial hardware and self-hosted infrastructure.",
      about_p2: "Good systems are quiet. They hold up under load, fail in ways you can explain, and still make sense a year after the demo. That is the standard I design to.",
      spec_core: "Core stack",
      spec_core_val: "C/C++ · Linux/Yocto · AWS/K8s · Python/RAG",
      about_base_val: "Essen, NRW · Remote-friendly",

      contact_eyebrow: "Contact / Open channel",
      contact_title: "Let’s build something that holds.",
      contact_copy: "Open to full-time roles in embedded, edge and cloud systems. Based in Essen, NRW — remote-friendly.",
      contact_avail: "Availability",
      contact_time: "Local time",

      footer_copy: "© 2026 Mahmoud Mardini",
      footer_credit: 'Designed &amp; built in Essen, NRW · Hero visual: mikemacmarketing (<a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener license">CC BY 2.0</a>)',
      footer_email: "Email"
    },

    de: {
      page_title: "Mahmoud Mardini — Systemingenieur | Embedded → Edge → Cloud → KI",
      page_desc: "Mahmoud Mardini ist Systemingenieur in Essen (NRW) — von Bare-Metal-Firmware und Embedded Linux bis zu Edge-Clouds und angewandter KI.",
      skip_link: "Zum Inhalt springen",
      brand_aria: "Mahmoud Mardini — zur Startseite",
      brand_name: "Mahmoud Mardini",
      nav_main: "Hauptnavigation",
      nav_work: "Arbeiten",
      nav_experience: "Werdegang",
      nav_about: "Profil",
      nav_contact: "Kontakt",
      clock_aria: "Ortszeit in Essen",
      clock_place: "Essen",
      lang_label: "Sprache",
      theme_to_night: "Zum Nachtmodus wechseln",
      theme_to_day: "Zum Tagmodus wechseln",

      hero_meta_1: "Portfolio / 2026",
      hero_meta_2: "Systemingenieur — Essen, NRW",
      hero_meta_3: "Dok. MM-01 · Rev. 01",
      hero_status: "Offen für neue Aufgaben · Essen, NRW",
      first_name: "Mahmoud",
      last_name: "Mardini",
      hero_lede: "Ich baue Systeme von Grund auf — Bare-Metal-Firmware, Embedded Linux, Edge-Clouds und angewandte KI. Fünf Jahre Erfahrung damit, Software und Hardware in der realen Welt zum Funktionieren zu bringen.",
      cta_cv: "CV herunterladen",
      cta_call: "Gespräch buchen",
      cta_email: "E-Mail schreiben",
      cta_book_20: "20-Min.-Gespräch buchen",
      hero_fineprint: "PDF · 2 Seiten · Deutsch · Stand Dez. 2026",
      spec_aria: "Profil-Spezifikation",
      spec_cap: "Spezifikation",
      spec_base: "Standort",
      spec_base_val: "Essen, NRW · Deutschland",
      spec_status: "Status",
      spec_status_val: "Offen für neue Aufgaben",
      spec_langs: "Sprachen",
      spec_langs_val: "Arabisch · Deutsch · Englisch",
      spec_focus: "Fokus",
      spec_remote: "Remote-freundlich",
      spec_rev: "Rev. 01 — Dez. 2026",

      path_head: "Ein durchgehender Pfad",
      path_embedded: "Embedded",
      path_embedded_sub: "Firmware · Boards · Sensoren",
      path_edge: "Edge",
      path_edge_sub: "Linux · Yocto · Docker",
      path_cloud: "Cloud",
      path_cloud_sub: "AWS · Kubernetes · Terraform",
      path_ai: "KI",
      path_ai_sub: "RAG · Agenten · Automatisierung",

      work_eyebrow: "Ausgewählte Arbeiten / 2022 — 2026",
      work_title: "Gebaut, um zu halten.",
      work_note: "Drei Projekte über den Stack. Unterschiedliche Ebenen, derselbe Anspruch: Es muss funktionieren, wenn niemand hinsieht.",
      work1_meta: "2022 · Automotive",
      work1_title: "Volvo XC90 Dachbedieneinheit",
      work1_desc: "Vollständige Systementwicklung für die Dachkonsole: Schaltpläne, Board-Design und Integration von CO₂-, Regenlicht-, Feuchte-Temperatur-, mmWave-Radar- und UWB-Sensoren.",
      work1_stack: "Hardware · Sensorik · UWB · Altium",
      work2_meta: "2024 — 2025 · Industrie",
      work2_title: "Embedded Linux auf industrieller Hardware",
      work2_desc: "Yocto-Kernel-Konfiguration, Image-Builds, Treiber-Setup und Firmware-Flashing auf Produktionshardware — plus LTspice-Simulation und Altium-PCB-Design.",
      work2_stack: "Yocto · Kernel · Treiber · Altium",
      work3_meta: "2026 · Edge-Cloud",
      work3_title: "Selbst gehostete Edge-Cloud & Agenten-Labor",
      work3_desc: "Ein Banana Pi BPI-R3 mit OpenWrt und Docker: Vaultwarden, AdGuard Home, WPA3-Härtung und ein Hermes-Agent, angebunden an Telegram.",
      work3_stack: "OpenWrt · Docker · WPA3 · KI-Agent",

      exp_eyebrow: "Werdegang / 2021 — 2026",
      exp_title: "Die Bilanz.",
      exp_note: "Fünf Jahre, drei Ebenen. Die vollständige Historie und Ausbildung stehen im CV.",
      exp_caption: "Ausgewählte Stationen, neueste zuerst",
      exp_period: "Zeitraum",
      exp_role: "Rolle",
      exp_org: "Organisation",
      exp_domain: "Bereich",
      exp1_period: "Feb. 2026 — Heute",
      exp1_role: "Unabhängiges Edge-Cloud- & Agenten-Labor",
      exp1_org: "Selbstinitiiert · Essen",
      exp1_domain: "Edge / KI",
      exp2_period: "Jan. 2025 — Heute",
      exp2_role: "AWS Cloud Engineer, Zertifizierungspfad",
      exp2_org: "IBB Ludwigsburg",
      exp2_domain: "Cloud",
      exp3_period: "Juni 2024 — Jan. 2025",
      exp3_role: "Senior Embedded-Entwickler",
      exp3_org: "Davinci Engineering @ Hoerbiger Elektronik · Stuttgart",
      exp3_domain: "Embedded / Linux",
      exp_earlier_dates: "2021 — 2024",
      exp_earlier_text: "Frühere Stationen in Hardware und Embedded bei Mercedes-Benz VAN, Odelo, Volvo XC90 und JDM Innovation.",
      full_cv: "Vollständiger CV",

      about_eyebrow: "Profil / 5+ Jahre in Systemen",
      about_title: "Wie ich arbeite.",
      about_note_label: "Ikigai / Grund zu bauen",
      about_note_copy: "Systeme, die Komplexität einfach erscheinen lassen — und weiterlaufen, wenn niemand hinsieht.",
      about_p1: "Ich baue Systeme von Grund auf — die Platine, die Firmware, das Linux-Image, die Cloud darum herum und die Intelligenz obendrauf. Fünf Jahre dieser Arbeit haben mich durch Automotive-Elektronik, industrielle Hardware und selbst gehostete Infrastruktur geführt.",
      about_p2: "Gute Systeme sind leise. Sie halten unter Last, versagen auf erklärbare Weise und ergeben auch ein Jahr nach der Demo noch Sinn. Das ist der Maßstab, nach dem ich entwerfe.",
      spec_core: "Kern-Stack",
      spec_core_val: "C/C++ · Linux/Yocto · AWS/K8s · Python/RAG",
      about_base_val: "Essen, NRW · Remote-freundlich",

      contact_eyebrow: "Kontakt / Offener Kanal",
      contact_title: "Bauen wir etwas, das hält.",
      contact_copy: "Offen für Vollzeitstellen in Embedded-, Edge- und Cloud-Systemen. Standort Essen, NRW — remote-freundlich.",
      contact_avail: "Verfügbarkeit",
      contact_time: "Ortszeit",

      footer_copy: "© 2026 Mahmoud Mardini",
      footer_credit: 'Entworfen &amp; gebaut in Essen, NRW · Hero-Visual: mikemacmarketing (<a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener license">CC BY 2.0</a>)',
      footer_email: "E-Mail"
    },

    ar: {
      page_title: "محمود مارديني — مهندس أنظمة | من الأنظمة المدمجة إلى الذكاء الاصطناعي",
      page_desc: "محمود مارديني مهندس أنظمة في إيسن، شمال الراين-وستفاليا — من البرمجيات الثابتة على الحديد العاري ولينكس المدمج إلى السحابة الطرفية ووكلاء الذكاء الاصطناعي التطبيقي.",
      skip_link: "تخطَّ إلى المحتوى",
      brand_aria: "محمود مارديني — العودة إلى الأعلى",
      brand_name: "محمود مارديني",
      nav_main: "التنقل الرئيسي",
      nav_work: "الأعمال",
      nav_experience: "الخبرة",
      nav_about: "نبذة",
      nav_contact: "تواصل",
      clock_aria: "الوقت المحلي في إيسن",
      clock_place: "إيسن",
      lang_label: "اللغة",
      theme_to_night: "التبديل إلى الوضع الليلي",
      theme_to_day: "التبديل إلى الوضع النهاري",

      hero_meta_1: "ملف الأعمال / 2026",
      hero_meta_2: "مهندس أنظمة — إيسن، \u2066NRW\u2069",
      hero_meta_3: "وثيقة \u2066MM-01\u2069 · مراجعة 01",
      hero_status: "متاح للعمل · إيسن، \u2066NRW\u2069",
      first_name: "محمود",
      last_name: "مارديني",
      hero_lede: "أبني الأنظمة من الطرف إلى الطرف — برمجيات ثابتة على الحديد العاري، ولينكس مدمج، وسحابات طرفية، وذكاء اصطناعي تطبيقي. خمس سنوات من جعل البرمجيات والعتاد يعملان في العالم الحقيقي.",
      cta_cv: "حمّل السيرة الذاتية",
      cta_call: "احجز مكالمة",
      cta_email: "راسلني",
      cta_book_20: "احجز مكالمة 20 دقيقة",
      hero_fineprint: "PDF · صفحتان · بالألمانية · ديسمبر 2026",
      spec_aria: "مواصفات الملف الشخصي",
      spec_cap: "المواصفات",
      spec_base: "المقر",
      spec_base_val: "إيسن، \u2066NRW\u2069 · ألمانيا",
      spec_status: "الحالة",
      spec_status_val: "متاح للعمل",
      spec_langs: "اللغات",
      spec_langs_val: "العربية · الألمانية · الإنجليزية",
      spec_focus: "التركيز",
      spec_remote: "مناسب للعمل عن بُعد",
      spec_rev: "مراجعة 01 — ديسمبر 2026",

      path_head: "مسار واحد متصل",
      path_embedded: "المدمج",
      path_embedded_sub: "برمجيات ثابتة · لوحات · مستشعرات",
      path_edge: "الطرفي",
      path_edge_sub: "لينكس · \u2066Yocto\u2069 · \u2066Docker\u2069",
      path_cloud: "السحابة",
      path_cloud_sub: "\u2066AWS\u2069 · \u2066Kubernetes\u2069 · \u2066Terraform\u2069",
      path_ai: "الذكاء الاصطناعي",
      path_ai_sub: "\u2066RAG\u2069 · وكلاء · أتمتة",

      work_eyebrow: "أعمال مختارة / 2022 — 2026",
      work_title: "مبنيّة لتصمد.",
      work_note: "ثلاثة مشاريع عبر الطبقات. مستويات مختلفة، والمعيار نفسه: أن يعمل حين لا يراقبه أحد.",
      work1_meta: "2022 · قطاع السيارات",
      work1_title: "وحدة السقف في \u2066Volvo\u00A0XC90\u2069",
      work1_desc: "تطوير كامل لنظام وحدة السقف: المخططات وتصميم اللوحة ودمج مستشعرات \u2066CO₂\u2069 والمطر والضوء والرطوبة والحرارة ورادار \u2066mmWave\u2069 و\u2066UWB\u2069.",
      work1_stack: "العتاد · المستشعرات · \u2066UWB\u2069 · \u2066Altium\u2069",
      work2_meta: "2024 — 2025 · صناعي",
      work2_title: "لينكس مدمج على عتاد صناعي",
      work2_desc: "إعداد نواة \u2066Yocto\u2069 وبناء الصور وإعداد التعريفات وبرمجة البرمجيات الثابتة على عتاد الإنتاج — مع محاكاة \u2066LTspice\u2069 وتصميم لوحات \u2066Altium\u2069.",
      work2_stack: "\u2066Yocto\u2069 · النواة · التعريفات · \u2066Altium\u2069",
      work3_meta: "2026 · السحابة الطرفية",
      work3_title: "سحابة طرفية مستضافة ذاتيًا ومختبر وكلاء",
      work3_desc: "لوحة \u2066Banana\u00A0Pi\u00A0BPI-R3\u2069 تشغّل \u2066OpenWrt\u2069 و\u2066Docker\u2069: \u2066Vaultwarden\u2069 و\u2066AdGuard\u00A0Home\u2069 وتحصين \u2066WPA3\u2069 ووكيل \u2066Hermes\u2069 موصول بـ\u2066Telegram\u2069.",
      work3_stack: "\u2066OpenWrt\u2069 · \u2066Docker\u2069 · \u2066WPA3\u2069 · وكيل ذكاء اصطناعي",

      exp_eyebrow: "الخبرة / 2021 — 2026",
      exp_title: "السجل.",
      exp_note: "خمس سنوات وثلاث طبقات. السجل الكامل والتعليم في السيرة الذاتية.",
      exp_caption: "خبرات مختارة، الأحدث أولًا",
      exp_period: "الفترة",
      exp_role: "الدور",
      exp_org: "المؤسسة",
      exp_domain: "المجال",
      exp1_period: "فبراير 2026 — حتى الآن",
      exp1_role: "مختبر مستقل للسحابة الطرفية والوكلاء",
      exp1_org: "مستقل · إيسن",
      exp1_domain: "الطرفي / الذكاء الاصطناعي",
      exp2_period: "يناير 2025 — حتى الآن",
      exp2_role: "مهندس سحابة \u2066AWS\u2069 — مسار الشهادات",
      exp2_org: "\u2066IBB\u00A0Ludwigsburg\u2069",
      exp2_domain: "السحابة",
      exp3_period: "يونيو 2024 — يناير 2025",
      exp3_role: "مطوّر أنظمة مدمجة أول",
      exp3_org: "\u2066Davinci Engineering @ Hoerbiger Elektronik\u2069 · شتوتغارت",
      exp3_domain: "المدمج / لينكس",
      exp_earlier_dates: "2021 — 2024",
      exp_earlier_text: "وظائف سابقة في العتاد والأنظمة المدمجة لدى \u2066Mercedes-Benz\u00A0VAN\u2069 و\u2066Odelo\u2069 و\u2066Volvo\u00A0XC90\u2069 و\u2066JDM\u00A0Innovation\u2069.",
      full_cv: "السيرة الذاتية كاملة",

      about_eyebrow: "نبذة / أكثر من 5 سنوات في الأنظمة",
      about_title: "كيف أعمل.",
      about_note_label: "إيكيغاي / سبب البناء",
      about_note_copy: "أنظمة تجعل التعقيد يبدو بسيطًا — وتستمر في العمل حين لا يراقبها أحد.",
      about_p1: "أبني الأنظمة من الطرف إلى الطرف — اللوحة، والبرمجيات الثابتة، وصورة لينكس، والسحابة المحيطة بها، والذكاء الاصطناعي فوقها. خمس سنوات من هذا العمل أخذتني عبر إلكترونيات السيارات والعتاد الصناعي والبنية التحتية المستضافة ذاتيًا.",
      about_p2: "الأنظمة الجيدة هادئة. تصمد تحت الضغط، وتفشل بطرق يمكن تفسيرها، وتظل منطقية بعد عام من العرض التجريبي. هذا هو المعيار الذي أصمّم وفقًا له.",
      spec_core: "التقنيات الأساسية",
      spec_core_val: "C/C++ · Linux/Yocto · AWS/K8s · Python/RAG",
      about_base_val: "إيسن، \u2066NRW\u2069 · مناسب للعمل عن بُعد",

      contact_eyebrow: "تواصل / قناة مفتوحة",
      contact_title: "لنبنِ شيئًا يصمد.",
      contact_copy: "متاح لوظائف بدوام كامل في الأنظمة المدمجة والطرفية والسحابية. مقرّي في إيسن، \u2066NRW\u2069 — ومناسب للعمل عن بُعد.",
      contact_avail: "التوفر",
      contact_time: "الوقت المحلي",

      footer_copy: "© 2026 محمود مارديني",
      footer_credit: 'صُمّم وبُني في إيسن، NRW · الصورة الرئيسية: mikemacmarketing (<a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener license">CC BY 2.0</a>)',
      footer_email: "البريد"
    }
  };

  var root = document.documentElement;
  var doc = document;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  var LANGS = ["en", "de", "ar"];
  var currentLang = LANGS.indexOf(root.lang) >= 0 ? root.lang : "en";
  var THEME_COLORS = { day: "#E1CEB4", night: "#0E1116" };

  function dict(lang) { return I18N[lang] || I18N.en; }
  function store(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }

  /* ---------- Theme ---------- */
  var themeMeta = $("#meta-theme");
  var themeBtn = $("#theme-toggle");

  function updateToggleLabel() {
    if (!themeBtn) return;
    var next = root.dataset.theme === "night" ? "day" : "night";
    var label = dict(currentLang)[next === "night" ? "theme_to_night" : "theme_to_day"];
    themeBtn.setAttribute("aria-label", label);
    themeBtn.setAttribute("title", label);
  }

  function applyTheme(theme, opts) {
    opts = opts || {};
    root.dataset.theme = theme === "night" ? "night" : "day";
    if (themeMeta) themeMeta.setAttribute("content", THEME_COLORS[root.dataset.theme]);
    updateToggleLabel();
    if (opts.persist !== false) store("mm-theme", root.dataset.theme);
  }

  /* ---------- Clock (Essen, Europe/Berlin) ---------- */
  function updateClock() {
    var now = new Date();
    var text;
    try {
      text = new Intl.DateTimeFormat(currentLang === "de" ? "de-DE" : "en-GB", {
        timeZone: "Europe/Berlin",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).format(now);
    } catch (e) {
      text = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
    }
    $$("#clock, #clock-contact").forEach(function (el) {
      el.textContent = text;
      el.setAttribute("datetime", now.toISOString());
    });
  }

  /* ---------- Language ---------- */
  function applyLang(lang, opts) {
    opts = opts || {};
    if (LANGS.indexOf(lang) < 0) lang = "en";
    currentLang = lang;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    var d = dict(lang);

    $$("[data-i18n]").forEach(function (el) {
      var v = d[el.getAttribute("data-i18n")];
      if (typeof v === "string") el.textContent = v;
    });
    $$("[data-i18n-html]").forEach(function (el) {
      var v = d[el.getAttribute("data-i18n-html")];
      if (typeof v === "string") el.innerHTML = v;
    });
    $$("[data-i18n-aria]").forEach(function (el) {
      var v = d[el.getAttribute("data-i18n-aria")];
      if (typeof v === "string") el.setAttribute("aria-label", v);
    });
    $$("[data-i18n-title]").forEach(function (el) {
      var v = d[el.getAttribute("data-i18n-title")];
      if (typeof v === "string") el.setAttribute("title", v);
    });
    $$("[data-i18n-content]").forEach(function (el) {
      var v = d[el.getAttribute("data-i18n-content")];
      if (typeof v === "string") el.setAttribute("content", v);
    });
    if (d.page_title) doc.title = d.page_title;

    $$("[data-set-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-set-lang") === lang));
    });

    updateToggleLabel();
    updateClock();
    if (opts.persist !== false) store("mm-lang", lang);
  }

  function withTransition(fn) {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!doc.startViewTransition || reduce) { fn(); return; }
    try { doc.startViewTransition(fn); } catch (e) { fn(); }
  }

  $$("[data-set-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var lang = btn.getAttribute("data-set-lang");
      if (lang === currentLang) return;
      withTransition(function () { applyLang(lang); });
    });
  });

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.dataset.theme === "night" ? "day" : "night";
      withTransition(function () { applyTheme(next); });
    });
  }

  /* ---------- Scroll reveals ---------- */
  var revealItems = $$(".reveal");
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    revealItems.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- Init ---------- */
  applyTheme(root.dataset.theme === "night" ? "night" : "day", { persist: false });
  applyLang(currentLang, { persist: false });
  updateClock();
  setInterval(updateClock, 20000);
})();
