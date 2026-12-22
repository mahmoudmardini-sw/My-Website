/* SIGNAL PATH — mockup behaviour (no dependencies, no build step) */
(function () {
  "use strict";

  var I18N = {
    en: {
      page_title: "Mahmoud Mardini — Systems Engineer | Embedded → Edge → Cloud → AI",
      page_desc: "Mahmoud Mardini is a systems engineer in Essen, NRW — from bare-metal firmware and embedded Linux to edge clouds and applied AI agents.",
      skip_link: "Skip to content",
      brand_name: "Mahmoud Mardini",
      brand_sub: "Systems Engineer · Essen, NRW",
      brand_aria: "Mahmoud Mardini — home",
      nav_primary: "Primary",
      nav_mobile: "Mobile",
      lang_label: "Language",
      menu: "Menu",
      menu_close: "Close menu",
      nav_path: "Path",
      nav_work: "Work",
      nav_experience: "Experience",
      nav_contact: "Contact",
      cta_cv: "Download CV",
      cta_call: "Book a call",
      cta_email: "Email me",
      theme_to_night: "Switch to night theme",
      theme_to_day: "Switch to day theme",
      hero_status: "Open to work",
      hero_eyebrow: "Systems engineer · Essen, NRW",
      first_name: "Mahmoud",
      last_name: "Mardini",
      hero_lede: "I build systems that survive the field — from bare-metal firmware and embedded Linux to edge clouds and production AI agents.",
      cv_note: "PDF · 2 pages · German · Updated Dec 2026",
      console_title: "Strength console",
      console_span: "05 channels",
      console_live: "Live",
      console_aria: "Strength snapshot — five channels with proof. Jump to the matching strength.",
      ch1_name: "Hardware",
      ch1_can: "Schematic → PCB → EMC → production",
      ch1_tools: "Altium · LTspice · A-SPICE",
      ch1_proof: "Volvo · Odelo · MB VAN",
      ch2_name: "Firmware",
      ch2_can: "C on STM32, close to the silicon",
      ch2_tools: "STM32 HAL · SPI · I²C · USB",
      ch2_proof: "JDM Innovation",
      ch3_name: "Embedded Linux",
      ch3_can: "Production Yocto images, kernel & drivers",
      ch3_tools: "Yocto · Kernel · Drivers",
      ch3_proof: "Hoerbiger",
      ch4_name: "Cloud",
      ch4_can: "AWS-certified, IaC & containers",
      ch4_tools: "AWS · Terraform · K8s · Docker",
      ch4_proof: "IBB Ludwigsburg",
      ch5_name: "Edge & applied AI",
      ch5_can: "Self-hosted edge lab and RAG agents",
      ch5_tools: "BPI-R3 · OpenWrt · Hermes · RAG",
      ch5_proof: "Own lab",
      stat_years: "Years",
      stat_roles: "Roles",
      stat_langs: "Languages",
      scroll_cue: "See the proof",

      path_eyebrow: "Strengths / what I bring",
      path_title: "What I can take off your plate.",
      path_desc: "Three strengths first, then the full toolkit and the four chapters that prove them — in the same order as my CV.",
      str1_kicker: "Hardware + Firmware",
      str1_title: "From schematic to firmware.",
      str1_body: "I design automotive boards to EMC and A-SPICE standards, and write the C firmware that brings them to life.",
      str1_can1: "Schematics, PCB design, EMC & A-SPICE",
      str1_can2: "STM32 C firmware: SPI, I²C, USB",
      str1_can3: "Supplier, testing & production interface",
      str1_proof: "4 roles · Volvo XC90, Odelo, Mercedes-Benz VAN, JDM Innovation",
      str1_link1: "Volvo XC90 case study",
      str1_link2: "JDM firmware role",
      str2_kicker: "Embedded Linux",
      str2_title: "Embedded Linux, ready to flash.",
      str2_body: "I turn board bring-up into a reproducible Yocto image — kernel, drivers, rootfs and flashing, with the hardware still in view.",
      str2_can1: "Yocto kernel configuration & image builds",
      str2_can2: "Driver setup & firmware flashing",
      str2_can3: "LTspice simulation & Altium PCB design",
      str2_proof: "Hoerbiger Elektronik · Senior Embedded Developer · 2024–25",
      str2_link1: "Embedded Linux case study",
      str2_link2: "Role in Experience",
      str3_kicker: "Cloud + Edge AI",
      str3_title: "From AWS to a self-hosted AI stack.",
      str3_body: "I build on AWS, run my own edge cloud on a Banana Pi, and wire RAG-backed AI agents to Telegram.",
      str3_can1: "AWS: EC2, S3, RDS, Lambda, Terraform, Kubernetes",
      str3_can2: "Edge cloud: OpenWrt, Docker, Vaultwarden, AdGuard, WPA3",
      str3_can3: "AI agents with RAG, tool orchestration & Telegram",
      str3_proof: "IBB Ludwigsburg · self-hosted BPI-R3 lab · 2025–now",
      str3_link1: "Edge cloud & agent lab",
      str3_link2: "AWS certification track",
      proof_label: "Proof",
      toolkit_title: "Full toolkit",
      toolkit_desc: "Grouped by where it sits in the stack.",
      tool_hw: "Hardware",
      tool_fw: "Firmware",
      tool_linux: "Embedded Linux",
      tool_cloud: "Cloud & DevOps",
      tool_ai: "Edge & AI",
      tool_qa: "Interface & QA",
      timeline_eyebrow: "The path / 2021 — 2026",
      timeline_title: "Four chapters behind it.",
      timeline_desc: "Same order as my CV — jump back to any chapter from Experience.",
      allroles_link: "All seven roles in detail",
      tl1_line: "1 role · JDM Innovation — STM32L firmware in C, SPI/I²C/USB",
      tl2_line: "3 roles · Volvo XC90, Odelo, Mercedes-Benz VAN — schematics, EMC, QA",
      tl3_line: "1 role · Hoerbiger Elektronik — Yocto, kernel, drivers, flashing",
      tl4_line: "2 roles · IBB Ludwigsburg & own BPI-R3 lab — AWS, Docker, AI agents",
      tl1_link: "JDM role",
      tl2_link: "Volvo XC90 case",
      tl3_link: "Linux case study",
      tl4_link: "Edge lab case",
      chapter_word: "Chapter",
      act1_title: "Embedded firmware",
      act2_title: "Automotive hardware",
      act3_title: "Embedded Linux",
      act4_title: "Cloud & applied AI",

      work_eyebrow: "Selected work / 03 builds",
      work_title: "Three builds, one thread.",
      work_desc: "Board-level hardware, industrial Linux and a self-hosted edge cloud — the same discipline at every layer.",
      fact_scope: "Scope",
      fact_stack: "Stack",
      case1_meta: "Mar 2022 – Sep 2022 · Flex Automotive",
      case1_title: "Volvo XC90 overhead module",
      case1_desc: "Full system development to A-SPICE: schematics and hardware design to Volvo specifications, plus integration of CO₂, rain-light, RH-T, mmWave radar and UWB sensors.",
      case1_figcap: "Overhead module with five sensor inputs on a LIN bus.",
      case1_scope: "Schematics → hardware design → sensor integration",
      case2_meta: "Jun 2024 – Jan 2025 · Hoerbiger",
      case2_title: "Embedded Linux on industrial hardware",
      case2_desc: "Yocto kernel configuration, image builds, driver setup and firmware flashing — with LTspice simulation and Altium PCB design.",
      case2_figcap: "Yocto build pipeline from meta layers to the flashed target board.",
      case2_scope: "Kernel config → image builds → drivers → flashing",
      case3_meta: "Feb 2026 – Present · Independent",
      case3_title: "Self-hosted edge cloud & agent lab",
      case3_desc: "Banana Pi BPI-R3 on OpenWrt and Docker: Vaultwarden, AdGuard Home and a Hermes AI agent wired to Telegram.",
      case3_figcap: "One Banana Pi running OpenWrt, Docker services and a Telegram-wired agent.",
      case3_scope: "Self-hosted router → Docker services → Telegram agent",
      work_cta: "Download the full CV",
      work_note: "Complete record, education and references in the PDF · 2 pages.",
      exp_eyebrow: "Experience / 2021 — 2026",
      exp_title: "Seven roles, one direction.",
      exp_desc: "All seven postings, newest first. Education and languages below; the complete record is in the CV.",
      exp_active: "Active",
      exp_logged: "Completed",
      exp1_date: "Feb 2026 – Present",
      exp1_title: "Independent edge cloud & agent lab",
      exp1_company: "Independent · Essen",
      exp1_desc: "Self-hosted edge cloud on Banana Pi BPI-R3 with OpenWrt and Docker: Vaultwarden, AdGuard Home and WPA3 hardening. Deployed Hermes AI agents via the Telegram Bot API with RAG and tool-orchestration workflows.",
      exp2_date: "Jan 2025 – Present",
      exp2_title: "AWS Cloud Engineer — certification track",
      exp2_company: "IBB Ludwigsburg",
      exp2_desc: "AWS certification path: Certified Developer – Associate; ML Associate in preparation. Hands-on EC2, S3, RDS, VPC, IAM, Lambda, CloudFront, Terraform, CloudFormation, Kubernetes/EKS/ECS, SageMaker and CI/CD.",
      exp3_date: "Jun 2024 – Jan 2025",
      exp3_title: "Senior Embedded Developer",
      exp3_company: "Davinci Engineering @ Hoerbiger Elektronik · Stuttgart",
      exp3_desc: "Embedded Linux with Yocto: kernel configuration, image builds, driver setup and firmware flashing on industrial hardware. LTspice simulation and Altium PCB design.",
      exp4_date: "Jun 2023 – Jun 2024",
      exp4_title: "Hardware Development Engineer",
      exp4_company: "Davinci Engineering @ Mercedes-Benz VAN · Stuttgart",
      exp4_desc: "Interface management across testing, requirements, suppliers and production; project documentation, progress tracking and reporting with Jira and Confluence; quality assurance across the project lifecycle.",
      exp5_date: "Sep 2022 – Jun 2023",
      exp5_title: "Hardware Development Engineer",
      exp5_company: "Odelo Automotive GmbH · Stuttgart",
      exp5_desc: "Automotive lighting systems developed to A-SPICE standards; customer requirements capture and integration; LTSpice simulation, Altium PCB design and EMC report evaluation.",
      exp6_date: "Mar 2022 – Sep 2022",
      exp6_title: "Hardware Development Engineer",
      exp6_company: "Flex Automotive GmbH @ Volvo XC90 · Stuttgart",
      exp6_desc: "Project: Volvo XC90 overhead module — full system development to A-SPICE: schematics and hardware design to Volvo specifications; integration of CO₂, rain-light, RH-T, mmWave radar and UWB sensors.",
      exp7_date: "Mar 2021 – Feb 2022",
      exp7_title: "Junior Embedded Developer",
      exp7_company: "JDM Innovation GmbH · Stuttgart",
      exp7_desc: "ARM Cortex-M4 (STM32L) firmware with the STM32 HAL; SPI, I2C and USB interfaces; signal decoding and debugging with oscilloscopes.",
      edu_label: "Education",
      edu_value: "BSc Renewable Energies — University of Stuttgart · 2017 – Jan 2021 · Focus on electronics and new technologies",
      langs_label: "Languages",
      langs_value: "Arabic (native) · German (C1) · English (B2+)",
      contact_eyebrow: "Contact / open to work",
      contact_title: "Let's build something that survives the field.",
      contact_desc: "Tell me about the role, the constraints and the outcome you need. I'll map the fastest path to a working system.",
      contact_status: "Open to work · Essen, NRW",
      contact_base_label: "Base",
      contact_note: "Essen, NRW · Remote-friendly",
      contact_email_label: "Email",
      contact_cv_label: "CV",
      contact_cv_link: "PDF · 2 pages",
      contact_links_label: "Elsewhere",
      footer_left: "Essen, NRW · Open to work"
    },

    de: {
      page_title: "Mahmoud Mardini — Systemingenieur | Embedded → Edge → Cloud → KI",
      page_desc: "Mahmoud Mardini ist Systemingenieur in Essen (NRW) — von Bare-Metal-Firmware und Embedded Linux bis zu Edge-Clouds und angewandter KI.",
      skip_link: "Zum Inhalt springen",
      brand_name: "Mahmoud Mardini",
      brand_sub: "Systemingenieur · Essen, NRW",
      brand_aria: "Mahmoud Mardini — Startseite",
      nav_primary: "Hauptnavigation",
      nav_mobile: "Mobile Navigation",
      lang_label: "Sprache",
      menu: "Menü",
      menu_close: "Menü schließen",
      nav_path: "Weg",
      nav_work: "Arbeiten",
      nav_experience: "Werdegang",
      nav_contact: "Kontakt",
      cta_cv: "CV herunterladen",
      cta_call: "Gespräch buchen",
      cta_email: "E-Mail schreiben",
      theme_to_night: "Zum Nachtmodus wechseln",
      theme_to_day: "Zum Tagmodus wechseln",
      hero_status: "Offen für neue Aufgaben",
      hero_eyebrow: "Systemingenieur · Essen, NRW",
      first_name: "Mahmoud",
      last_name: "Mardini",
      hero_lede: "Ich baue Systeme, die im Feld bestehen — von Bare-Metal-Firmware und Embedded Linux bis zu Edge-Clouds und produktiven KI-Agenten.",
      cv_note: "PDF · 2 Seiten · Deutsch · Stand Dez. 2026",
      console_title: "Stärken-Konsole",
      console_span: "05 Kanäle",
      console_live: "Live",
      console_aria: "Stärken-Überblick — fünf Kanäle mit Beleg. Springe direkt zur passenden Stärke.",
      ch1_name: "Hardware",
      ch1_can: "Schaltplan → PCB → EMV → Serie",
      ch1_tools: "Altium · LTspice · A-SPICE",
      ch1_proof: "Volvo · Odelo · MB VAN",
      ch2_name: "Firmware",
      ch2_can: "C auf STM32, nah am Silizium",
      ch2_tools: "STM32 HAL · SPI · I²C · USB",
      ch2_proof: "JDM Innovation",
      ch3_name: "Embedded Linux",
      ch3_can: "Yocto-Images für die Serie, Kernel & Treiber",
      ch3_tools: "Yocto · Kernel · Treiber",
      ch3_proof: "Hoerbiger",
      ch4_name: "Cloud",
      ch4_can: "AWS-zertifiziert, IaC & Container",
      ch4_tools: "AWS · Terraform · K8s · Docker",
      ch4_proof: "IBB Ludwigsburg",
      ch5_name: "Edge & angewandte KI",
      ch5_can: "Eigenes Edge-Labor und RAG-Agenten",
      ch5_tools: "BPI-R3 · OpenWrt · Hermes · RAG",
      ch5_proof: "Eigenes Labor",
      stat_years: "Jahre",
      stat_roles: "Stationen",
      stat_langs: "Sprachen",
      scroll_cue: "Belege ansehen",

      path_eyebrow: "Stärken / was ich mitbringe",
      path_title: "Was ich Ihnen abnehmen kann.",
      path_desc: "Zuerst drei Stärken, dann der komplette Werkzeugkasten und die vier Kapitel, die sie belegen — in derselben Reihenfolge wie im CV.",
      str1_kicker: "Hardware + Firmware",
      str1_title: "Vom Schaltplan zur Firmware.",
      str1_body: "Ich entwickle Automotive-Boards nach EMV- und A-SPICE-Standards und schreibe die C-Firmware, die sie zum Leben erweckt.",
      str1_can1: "Schaltpläne, PCB-Design, EMV & A-SPICE",
      str1_can2: "STM32-C-Firmware: SPI, I²C, USB",
      str1_can3: "Schnittstelle zu Lieferanten, Testing & Produktion",
      str1_proof: "4 Stationen · Volvo XC90, Odelo, Mercedes-Benz VAN, JDM Innovation",
      str1_link1: "Projekt Volvo XC90",
      str1_link2: "JDM-Firmware-Station",
      str2_kicker: "Embedded Linux",
      str2_title: "Embedded Linux, bereit zum Flashen.",
      str2_body: "Ich mache aus dem Board-Bring-up ein reproduzierbares Yocto-Image — Kernel, Treiber, Rootfs und Flashing, mit dem Blick für die Hardware.",
      str2_can1: "Yocto-Kernel-Konfiguration & Image-Builds",
      str2_can2: "Treiber-Setup & Firmware-Flashing",
      str2_can3: "LTspice-Simulation & Altium-PCB-Design",
      str2_proof: "Hoerbiger Elektronik · Senior Embedded-Entwickler · 2024–25",
      str2_link1: "Embedded-Linux-Projekt",
      str2_link2: "Station im Werdegang",
      str3_kicker: "Cloud + Edge-KI",
      str3_title: "Von AWS bis zum selbst gehosteten KI-Stack.",
      str3_body: "Ich baue auf AWS, betreibe meine eigene Edge-Cloud auf einem Banana Pi und verbinde RAG-gestützte KI-Agenten mit Telegram.",
      str3_can1: "AWS: EC2, S3, RDS, Lambda, Terraform, Kubernetes",
      str3_can2: "Edge-Cloud: OpenWrt, Docker, Vaultwarden, AdGuard, WPA3",
      str3_can3: "KI-Agenten mit RAG, Tool-Orchestrierung & Telegram",
      str3_proof: "IBB Ludwigsburg · eigenes BPI-R3-Labor · 2025–heute",
      str3_link1: "Edge-Cloud- & Agenten-Labor",
      str3_link2: "AWS-Zertifizierungsweg",
      proof_label: "Beleg",
      toolkit_title: "Kompletter Werkzeugkasten",
      toolkit_desc: "Gruppiert nach Ebene im Stack.",
      tool_hw: "Hardware",
      tool_fw: "Firmware",
      tool_linux: "Embedded Linux",
      tool_cloud: "Cloud & DevOps",
      tool_ai: "Edge & KI",
      tool_qa: "Schnittstelle & QS",
      timeline_eyebrow: "Der Weg / 2021 — 2026",
      timeline_title: "Vier Kapitel dahinter.",
      timeline_desc: "Dieselbe Reihenfolge wie im CV — aus dem Werdegang springen Sie in jedes Kapitel zurück.",
      allroles_link: "Alle sieben Stationen im Detail",
      tl1_line: "1 Station · JDM Innovation — STM32L-Firmware in C, SPI/I²C/USB",
      tl2_line: "3 Stationen · Volvo XC90, Odelo, Mercedes-Benz VAN — Schaltpläne, EMV, Qualitätssicherung",
      tl3_line: "1 Station · Hoerbiger Elektronik — Yocto, Kernel, Treiber, Flashing",
      tl4_line: "2 Stationen · IBB Ludwigsburg & eigenes BPI-R3-Labor — AWS, Docker, KI-Agenten",
      tl1_link: "JDM-Station",
      tl2_link: "Projekt Volvo XC90",
      tl3_link: "Embedded-Linux-Projekt",
      tl4_link: "Edge-Labor-Projekt",
      chapter_word: "Kapitel",
      act1_title: "Embedded-Firmware",
      act2_title: "Automotive-Hardware",
      act3_title: "Embedded Linux",
      act4_title: "Cloud & angewandte KI",

      work_eyebrow: "Ausgewählte Arbeiten / 03 Projekte",
      work_title: "Drei Projekte, ein roter Faden.",
      work_desc: "Hardware bis auf Board-Ebene, industrielles Linux und eine selbst gehostete Edge-Cloud — dieselbe Disziplin auf jeder Ebene.",
      fact_scope: "Umfang",
      fact_stack: "Stack",
      case1_meta: "März 2022 – Sep. 2022 · Flex Automotive",
      case1_title: "Volvo XC90 Dachbedieneinheit",
      case1_desc: "Vollständige Systementwicklung nach A-SPICE: Schaltpläne und Hardware-Design gemäß Volvo-Spezifikationen sowie Integration von CO₂-, Regenlicht-, RH-T-, mmWave-Radar- und UWB-Sensoren.",
      case1_figcap: "Dachbedieneinheit mit fünf Sensoreingängen an einem LIN-Bus.",
      case1_scope: "Schaltpläne → Hardware-Design → Sensorintegration",
      case2_meta: "Juni 2024 – Jan. 2025 · Hoerbiger",
      case2_title: "Embedded Linux auf industrieller Hardware",
      case2_desc: "Yocto-Kernel-Konfiguration, Image-Builds, Treiber-Setup und Firmware-Flashing — mit LTspice-Simulation und Altium-PCB-Design.",
      case2_figcap: "Yocto-Build-Pipeline von den Meta-Layern bis zum geflashten Zielboard.",
      case2_scope: "Kernel-Konfiguration → Image-Builds → Treiber → Flashen",
      case3_meta: "Feb. 2026 – Heute · Selbstinitiiert",
      case3_title: "Selbst gehostete Edge-Cloud & Agenten-Labor",
      case3_desc: "Banana Pi BPI-R3 mit OpenWrt und Docker: Vaultwarden, AdGuard Home und ein Hermes-KI-Agent an Telegram.",
      case3_figcap: "Ein Banana Pi mit OpenWrt, Docker-Diensten und einem per Telegram angebundenen Agenten.",
      case3_scope: "Selbst gehosteter Router → Docker-Dienste → Telegram-Agent",
      work_cta: "Vollständigen CV herunterladen",
      work_note: "Vollständiger Werdegang, Ausbildung und Referenzen im PDF · 2 Seiten.",
      exp_eyebrow: "Werdegang / 2021 — 2026",
      exp_title: "Sieben Stationen, eine Richtung.",
      exp_desc: "Alle sieben Stationen, neueste zuerst. Ausbildung und Sprachen unten; der vollständige Werdegang steht im CV.",
      exp_active: "Aktiv",
      exp_logged: "Abgeschlossen",
      exp1_date: "Feb. 2026 – Heute",
      exp1_title: "Unabhängiges Edge-Cloud- & Agenten-Labor",
      exp1_company: "Selbstinitiiert · Essen",
      exp1_desc: "Selbst gehostete Edge-Cloud auf Banana Pi BPI-R3 mit OpenWrt und Docker: Vaultwarden, AdGuard Home und WPA3-Netzwerkhärtung. Hermes-KI-Agenten über die Telegram-Bot-API mit RAG- und Tool-Orchestrierungs-Workflows deployed.",
      exp2_date: "Jan. 2025 – Heute",
      exp2_title: "AWS Cloud Engineer — Weiterbildung & Zertifizierung",
      exp2_company: "IBB Ludwigsburg",
      exp2_desc: "AWS-Zertifizierungspfad: Certified Developer – Associate; ML Associate in Vorbereitung. Praxis in EC2, S3, RDS, VPC, IAM, Lambda, CloudFront, Terraform, CloudFormation, Kubernetes/EKS/ECS, SageMaker und CI/CD.",
      exp3_date: "Juni 2024 – Jan. 2025",
      exp3_title: "Senior Embedded-Entwickler",
      exp3_company: "Davinci Engineering @ Hoerbiger Elektronik · Stuttgart",
      exp3_desc: "Embedded Linux mit Yocto: Kernel-Konfiguration, Image-Erstellung, Treiber-Einrichtung und Firmware-Flashing auf industrieller Hardware. LTspice-Simulation und Altium-PCB-Design.",
      exp4_date: "Juni 2023 – Juni 2024",
      exp4_title: "Hardware-Entwicklungsingenieur",
      exp4_company: "Davinci Engineering @ Mercedes-Benz VAN · Stuttgart",
      exp4_desc: "Schnittstellenmanagement in den Bereichen Testing, Requirements, Lieferanten und Produktion; Projektdokumentation, Fortschrittsüberwachung und Reporting mit Jira und Confluence; Qualitätssicherung über den gesamten Projektverlauf.",
      exp5_date: "Sept. 2022 – Juni 2023",
      exp5_title: "Hardware-Entwicklungsingenieur",
      exp5_company: "Odelo Automotive GmbH · Stuttgart",
      exp5_desc: "Systementwicklung für automotive Beleuchtungssysteme gemäß A-SPICE; Aufnahme, Anpassung und Integration neuer Kundenanforderungen; LTSpice-Simulation, Altium-PCB-Design und Auswertung von EMV-Berichten.",
      exp6_date: "März 2022 – Sept. 2022",
      exp6_title: "Hardware-Entwicklungsingenieur",
      exp6_company: "Flex Automotive GmbH @ Volvo XC90 · Stuttgart",
      exp6_desc: "Projekt: Volvo XC90 Dachbedieneinheit — vollständige Systementwicklung nach A-SPICE: Schaltpläne und Hardware-Design gemäß Volvo-Spezifikationen; Evaluierung und Integration von CO₂-, Regenlicht-, RH-T-, mmWave-Radar- und UWB-Sensoren.",
      exp7_date: "März 2021 – Feb. 2022",
      exp7_title: "Junior Embedded-Entwickler",
      exp7_company: "JDM Innovation GmbH · Stuttgart",
      exp7_desc: "ARM Cortex-M4 (STM32L) Firmware mit STM32 HAL; Implementierung von SPI-, I2C- und USB-Schnittstellen; Signal-Dekodierung und Debugging mit Oszilloskopen.",
      edu_label: "Ausbildung",
      edu_value: "BSc Erneuerbare Energien — Universität Stuttgart · 2017 – Jan. 2021 · Schwerpunkt Elektronik und Entwicklung neuer Technologien",
      langs_label: "Sprachen",
      langs_value: "Arabisch (Muttersprache) · Deutsch (C1) · Englisch (B2+)",
      contact_eyebrow: "Kontakt / offen für neue Aufgaben",
      contact_title: "Bauen wir etwas, das im Feld besteht.",
      contact_desc: "Nennen Sie mir die Rolle, die Randbedingungen und das gewünschte Ergebnis. Ich zeige Ihnen den schnellsten Weg zu einem funktionierenden System.",
      contact_status: "Offen für neue Aufgaben · Essen, NRW",
      contact_base_label: "Standort",
      contact_note: "Essen, NRW · Remote-freundlich",
      contact_email_label: "E-Mail",
      contact_cv_label: "Lebenslauf",
      contact_cv_link: "PDF · 2 Seiten",
      contact_links_label: "Anderswo",
      footer_left: "Essen, NRW · Offen für neue Aufgaben"
    },

    ar: {
      page_title: "محمود مارديني — مهندس أنظمة | من الأنظمة المدمجة إلى الذكاء الاصطناعي",
      page_desc: "محمود مارديني مهندس أنظمة في إيسن، شمال الراين-وستفاليا — من البرمجيات الثابتة على الحديد العاري ولينكس المدمج إلى السحابة الطرفية ووكلاء الذكاء الاصطناعي التطبيقي.",
      skip_link: "تخطَّ إلى المحتوى",
      brand_name: "محمود مارديني",
      brand_sub: "مهندس أنظمة · إيسن، NRW",
      brand_aria: "محمود مارديني — الصفحة الرئيسية",
      nav_primary: "التنقل الرئيسي",
      nav_mobile: "تنقل الجوال",
      lang_label: "اللغة",
      menu: "القائمة",
      menu_close: "إغلاق القائمة",
      nav_path: "المسار",
      nav_work: "الأعمال",
      nav_experience: "الخبرة",
      nav_contact: "تواصل",
      cta_cv: "حمّل السيرة الذاتية",
      cta_call: "احجز مكالمة",
      cta_email: "راسلني",
      theme_to_night: "التبديل إلى الوضع الليلي",
      theme_to_day: "التبديل إلى الوضع النهاري",
      hero_status: "متاح للعمل",
      hero_eyebrow: "مهندس أنظمة · إيسن، ألمانيا",
      first_name: "محمود",
      last_name: "مارديني",
      hero_lede: "أبني أنظمة تصمد في الميدان — من البرمجيات الثابتة على الحديد العاري ولينكس المدمج إلى السحابة الطرفية ووكلاء الذكاء الاصطناعي في الإنتاج.",
      cv_note: "PDF · صفحتان · بالألمانية · آخر تحديث: ديسمبر 2026",
      console_title: "لوحة نقاط القوة",
      console_span: "5 قنوات",
      console_live: "مباشر",
      console_aria: "لمحة عن نقاط القوة — خمس قنوات مع الدليل. انتقل إلى نقطة القوة المطابقة.",
      ch1_name: "العتاد",
      ch1_can: "من المخطط إلى PCB وEMC وصولًا إلى الإنتاج",
      ch1_tools: "Altium · LTspice · A-SPICE",
      ch1_proof: "Volvo · Odelo · MB VAN",
      ch2_name: "البرمجيات المدمجة",
      ch2_can: "بلغة C على STM32، قريبًا من العتاد",
      ch2_tools: "STM32 HAL · SPI · I²C · USB",
      ch2_proof: "JDM Innovation",
      ch3_name: "لينكس المدمج",
      ch3_can: "صور Yocto للإنتاج مع النواة والتعريفات",
      ch3_tools: "Yocto · Kernel · Drivers",
      ch3_proof: "Hoerbiger",
      ch4_name: "السحابة",
      ch4_can: "معتمد من AWS: بنية كودية وحاويات",
      ch4_tools: "AWS · Terraform · K8s · Docker",
      ch4_proof: "IBB Ludwigsburg",
      ch5_name: "الطرف والذكاء الاصطناعي",
      ch5_can: "مختبر طرفي خاص ووكلاء RAG",
      ch5_tools: "BPI-R3 · OpenWrt · Hermes · RAG",
      ch5_proof: "مختبر خاص",
      stat_years: "سنوات",
      stat_roles: "وظائف",
      stat_langs: "لغات",
      scroll_cue: "اطّلع على الأدلة",

      path_eyebrow: "نقاط القوة / ما أقدّمه",
      path_title: "ما الذي أستطيع أن أحمله عن فريقك.",
      path_desc: "ثلاث نقاط قوة أولًا، ثم صندوق الأدوات كاملًا والفصول الأربعة التي تثبتها — بالترتيب نفسه كما في السيرة الذاتية.",
      str1_kicker: "العتاد + البرمجيات المدمجة",
      str1_title: "من المخطط إلى البرمجيات المدمجة.",
      str1_body: "أصمّم لوحات للسيارات وفق معايير EMC وA-SPICE، وأكتب برمجيات C الثابتة التي تشغّلها.",
      str1_can1: "المخططات وتصميم PCB وEMC وA-SPICE",
      str1_can2: "برمجيات STM32 بلغة C: SPI وI²C وUSB",
      str1_can3: "واجهة مع الموردين والاختبار والإنتاج",
      str1_proof: "أربع وظائف: \u2066Volvo\u00A0XC90\u2069 و\u2066Odelo\u2069 و\u2066Mercedes-\u2060Benz\u00A0VAN\u2069 و\u2066JDM\u00A0Innovation\u2069",
      str1_link1: "مشروع Volvo XC90",
      str1_link2: "وظيفة JDM للبرمجيات المدمجة",
      str2_kicker: "لينكس المدمج",
      str2_title: "لينكس مدمج جاهز للإنتاج.",
      str2_body: "أحوّل تجهيز اللوحة إلى صورة Yocto قابلة للتكرار — نواة وتعريفات ونظام ملفات rootfs وتثبيت البرمجيات الثابتة، مع إبقاء العتاد في الصورة.",
      str2_can1: "إعداد نواة Yocto وبناء الصور",
      str2_can2: "إعداد التعريفات وتثبيت البرمجيات الثابتة",
      str2_can3: "محاكاة LTspice وتصميم لوحات Altium",
      str2_proof: "Hoerbiger Elektronik · مطوّر أنظمة مدمجة\u00A0أول\u00A0·\u00A0\u20662024–25\u2069",
      str2_link1: "مشروع لينكس المدمج",
      str2_link2: "الوظيفة في الخبرة",
      str3_kicker: "السحابة + الذكاء الاصطناعي الطرفي",
      str3_title: "من AWS إلى منظومة ذكاء اصطناعي مستضافة ذاتيًا.",
      str3_body: "أبني على AWS، وأشغّل سحابتي الطرفية الخاصة على Banana Pi، وأربط وكلاء ذكاء اصطناعي مدعومين بـRAG عبر Telegram.",
      str3_can1: "AWS: EC2 وS3 وRDS وLambda وTerraform وKubernetes",
      str3_can2: "السحابة الطرفية: OpenWrt وDocker وVaultwarden وAdGuard وWPA3",
      str3_can3: "وكلاء ذكاء اصطناعي مع RAG وتنسيق أدوات وTelegram",
      str3_proof: "IBB Ludwigsburg · مختبر BPI-R3 الخاص · منذ\u00A02025",
      str3_link1: "مختبر السحابة الطرفية والوكلاء",
      str3_link2: "مسار شهادة AWS",
      proof_label: "الدليل",
      toolkit_title: "صندوق الأدوات الكامل",
      toolkit_desc: "مرتّبة حسب موقعها في الطبقات.",
      tool_hw: "العتاد",
      tool_fw: "البرمجيات المدمجة",
      tool_linux: "لينكس المدمج",
      tool_cloud: "السحابة وDevOps",
      tool_ai: "الطرف والذكاء الاصطناعي",
      tool_qa: "الواجهات وضمان الجودة",
      timeline_eyebrow: "المسار / \u20662021 — 2026\u2069",
      timeline_title: "أربعة فصول وراء ذلك.",
      timeline_desc: "بالترتيب نفسه كما في السيرة الذاتية — ومن قسم الخبرة يمكنك العودة إلى أي فصل.",
      allroles_link: "المحطات السبع بالتفصيل",
      tl1_line: "وظيفة واحدة · JDM\u00A0Innovation — برمجيات STM32L بلغة C وواجهات SPI/I²C/USB",
      tl2_line: "3 وظائف · Volvo\u00A0XC90 وOdelo وMercedes-\u2060Benz\u00A0VAN — مخططات وEMC وضمان جودة",
      tl3_line: "وظيفة واحدة · Hoerbiger\u00A0Elektronik — Yocto والنواة والتعريفات والبرمجة",
      tl4_line: "وظيفتان · IBB\u00A0Ludwigsburg ومختبر BPI-R3 الخاص — AWS وDocker ووكلاء ذكاء اصطناعي",
      tl1_link: "وظيفة JDM",
      tl2_link: "مشروع Volvo XC90",
      tl3_link: "مشروع لينكس المدمج",
      tl4_link: "مشروع المختبر الطرفي",
      chapter_word: "الفصل",
      act1_title: "البرمجيات المدمجة",
      act2_title: "عتاد السيارات",
      act3_title: "لينكس المدمج",
      act4_title: "السحابة والذكاء الاصطناعي",

      work_eyebrow: "أعمال مختارة / 03 مشاريع",
      work_title: "ثلاثة مشاريع، خيط واحد.",
      work_desc: "عتاد على مستوى اللوحة، ولينكس صناعي، وسحابة طرفية مستضافة ذاتيًا — الانضباط نفسه في كل طبقة.",
      fact_scope: "النطاق",
      fact_stack: "التقنيات",
      case1_meta: "مارس 2022 – سبتمبر 2022 · Flex Automotive",
      case1_title: "وحدة السقف في Volvo XC90",
      case1_desc: "تطوير كامل للنظام وفق A-SPICE: المخططات وتصميم العتاد وفق مواصفات Volvo، ودمج مستشعرات CO₂ والمطر والضوء والرطوبة RH-T ورادار mmWave وUWB.",
      case1_figcap: "وحدة السقف بخمسة مداخل مستشعرات على ناقل LIN.",
      case1_scope: "مخططات ← تصميم عتاد ← دمج مستشعرات",
      case2_meta: "يونيو 2024 – يناير 2025 · Hoerbiger",
      case2_title: "لينكس مدمج على عتاد صناعي",
      case2_desc: "إعداد نواة Yocto وبناء الصور وإعداد التعريفات وبرمجة البرمجيات الثابتة — مع محاكاة LTspice وتصميم لوحات Altium.",
      case2_figcap: "خط بناء Yocto من طبقات meta إلى اللوحة الهدف بعد برمجتها.",
      case2_scope: "إعداد النواة ← بناء الصور ← التعريفات ← البرمجة",
      case3_meta: "فبراير 2026 – حتى الآن · مستقل",
      case3_title: "سحابة طرفية مستضافة ذاتيًا ومختبر وكلاء",
      case3_desc: "Banana Pi BPI-R3 على OpenWrt وDocker: Vaultwarden وAdGuard Home ووكيل Hermes AI موصول بـTelegram.",
      case3_figcap: "لوحة Banana Pi واحدة تشغّل OpenWrt وخدمات Docker ووكيلًا موصولًا بـTelegram.",
      case3_scope: "موجّه مستضاف ذاتيًا ← خدمات Docker ← وكيل Telegram",
      work_cta: "حمّل السيرة الذاتية كاملة",
      work_note: "السجل الكامل والتعليم والمراجع في ملف PDF · صفحتان.",
      exp_eyebrow: "الخبرة / \u20662021 — 2026\u2069",
      exp_title: "سبع محطات واتجاه واحد.",
      exp_desc: "المحطات السبع كاملة، الأحدث أولًا. التعليم واللغات أدناه، والسجل الكامل في السيرة الذاتية.",
      exp_active: "نشط",
      exp_logged: "مكتمل",
      exp1_date: "فبراير 2026 – حتى الآن",
      exp1_title: "مختبر مستقل للسحابة الطرفية والوكلاء",
      exp1_company: "مبادرة شخصية · إيسن",
      exp1_desc: "سحابة طرفية مستضافة ذاتيًا على Banana Pi BPI-R3 باستخدام OpenWrt وDocker: Vaultwarden وAdGuard Home وتحصين الشبكة بـ WPA3. ونشر وكلاء Hermes عبر Telegram Bot API مع مسارات RAG وتنسيق الأدوات.",
      exp2_date: "يناير 2025 – حتى الآن",
      exp2_title: "مهندس سحابة AWS — مسار الشهادات",
      exp2_company: "IBB Ludwigsburg",
      exp2_desc: "مسار شهادات AWS: Certified Developer – Associate؛ وML Associate قيد التحضير. تطبيق عملي على EC2 وS3 وRDS وVPC وIAM وLambda وCloudFront وTerraform وCloudFormation وKubernetes/EKS/ECS وSageMaker وCI/CD.",
      exp3_date: "يونيو 2024 – يناير 2025",
      exp3_title: "مطوّر أنظمة مدمجة أول",
      exp3_company: "Davinci Engineering @ Hoerbiger Elektronik · شتوتغارت",
      exp3_desc: "لينكس مدمج عبر Yocto: إعداد النواة وبناء الصور وإعداد التعريفات وبرمجة البرمجيات الثابتة على عتاد صناعي. محاكاة LTspice وتصميم لوحات Altium.",
      exp4_date: "يونيو 2023 – يونيو 2024",
      exp4_title: "مهندس تطوير عتاد",
      exp4_company: "Davinci Engineering @ Mercedes-Benz VAN · شتوتغارت",
      exp4_desc: "إدارة الواجهات بين فرق الاختبار والمتطلبات والموردين والإنتاج؛ توثيق المشروع ومتابعة التقدم والتقارير عبر Jira وConfluence؛ وضمان الجودة عبر دورة حياة المشروع.",
      exp5_date: "سبتمبر 2022 – يونيو 2023",
      exp5_title: "مهندس تطوير عتاد",
      exp5_company: "Odelo Automotive GmbH · شتوتغارت",
      exp5_desc: "تطوير أنظمة إضاءة للسيارات وفق معايير A-SPICE؛ استقبال متطلبات العملاء وتكييفها ودمجها؛ محاكاة LTSpice وتصميم لوحات Altium وتقييم تقارير التوافق الكهرومغناطيسي (EMC).",
      exp6_date: "مارس 2022 – سبتمبر 2022",
      exp6_title: "مهندس تطوير عتاد",
      exp6_company: "Flex Automotive GmbH @ Volvo XC90 · شتوتغارت",
      exp6_desc: "المشروع: وحدة السقف في Volvo XC90 — تطوير كامل للنظام وفق A-SPICE: المخططات وتصميم العتاد وفق مواصفات Volvo؛ وتقييم ودمج مستشعرات CO₂ والمطر والضوء والرطوبة RH-T ورادار mmWave وUWB.",
      exp7_date: "مارس 2021 – فبراير 2022",
      exp7_title: "مطوّر أنظمة مدمجة مبتدئ",
      exp7_company: "JDM Innovation GmbH · شتوتغارت",
      exp7_desc: "برمجيات ARM Cortex-M4 (STM32L) الثابتة باستخدام STM32 HAL؛ تنفيذ واجهات SPI وI2C وUSB؛ فك الإشارات وتصحيحها باستخدام راسم الإشارة.",
      edu_label: "التعليم",
      edu_value: "بكالوريوس الطاقات المتجددة — جامعة شتوتغارت · من 2017 إلى يناير 2021 · تخصص الإلكترونيات وتطوير التقنيات الجديدة",
      langs_label: "اللغات",
      langs_value: "العربية (اللغة الأم) · الألمانية (C1) · الإنجليزية (B2+)",
      contact_eyebrow: "تواصل / متاح للعمل",
      contact_title: "لنبنِ شيئًا يصمد في الميدان.",
      contact_desc: "أخبرني عن الدور والقيود والنتيجة التي تحتاجها، وسأرسم أسرع طريق إلى نظام يعمل.",
      contact_status: "متاح للعمل · إيسن، NRW",
      contact_base_label: "المقر",
      contact_note: "إيسن، NRW · مناسب للعمل عن بُعد",
      contact_email_label: "البريد",
      contact_cv_label: "السيرة الذاتية",
      contact_cv_link: "PDF · صفحتان",
      contact_links_label: "روابط أخرى",
      footer_left: "إيسن، NRW · متاح للعمل"
    }
  };

  var root = document.documentElement;
  var doc = document;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  var LANGS = ["en", "de", "ar"];
  var currentLang = LANGS.indexOf(root.lang) >= 0 ? root.lang : "en";

  function dict(lang) { return I18N[lang] || I18N.en; }
  function store(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }
  function query(name) { try { return new URLSearchParams(location.search).get(name); } catch (e) { return null; } }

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
    if (themeMeta) themeMeta.setAttribute("content", root.dataset.theme === "night" ? "#11100E" : "#DECBAA");
    updateToggleLabel();
    if (opts.persist !== false) store("mm-theme", root.dataset.theme);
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
    $$("[data-i18n-aria]").forEach(function (el) {
      var v = d[el.getAttribute("data-i18n-aria")];
      if (typeof v === "string") el.setAttribute("aria-label", v);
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

  /* Follow OS scheme while the visitor has not saved a preference. */
  if (window.matchMedia) {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    var onScheme = function (e) {
      var saved = null;
      try { saved = localStorage.getItem("mm-theme"); } catch (err) {}
      if (saved || query("theme")) return;
      applyTheme(e.matches ? "night" : "day", { persist: false });
    };
    if (typeof mq.addEventListener === "function") mq.addEventListener("change", onScheme);
    else if (typeof mq.addListener === "function") mq.addListener(onScheme);
  }

  /* ---------- Mobile menu (native <dialog>) ---------- */
  var menu = $("#mobile-menu");
  var menuOpen = $("#menu-open");
  var menuClose = $("#menu-close");
  var menuMouseDownOnBackdrop = false;

  function openMenu() {
    if (!menu || menu.open) return;
    if (typeof menu.showModal === "function") menu.showModal();
    else menu.setAttribute("open", "");
    if (menuOpen) menuOpen.setAttribute("aria-expanded", "true");
    var first = menu.querySelector(".menu-nav a");
    if (first) first.focus();
  }
  function closeMenu() {
    if (!menu || !menu.open) return;
    if (typeof menu.close === "function") menu.close();
    else { menu.removeAttribute("open"); syncMenuClosed(); }
  }
  function syncMenuClosed() {
    if (menuOpen) menuOpen.setAttribute("aria-expanded", "false");
  }

  if (menu && menuOpen) {
    menuOpen.addEventListener("click", openMenu);
    if (menuClose) menuClose.addEventListener("click", closeMenu);
    menu.addEventListener("close", syncMenuClosed);
    menu.addEventListener("cancel", function () { syncMenuClosed(); });
    menu.addEventListener("mousedown", function (e) {
      menuMouseDownOnBackdrop = e.target === menu;
    });
    menu.addEventListener("click", function (e) {
      var rect = menu.getBoundingClientRect();
      var outside = e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom;
      if (e.target === menu && (menuMouseDownOnBackdrop || outside)) closeMenu();
    });
    $$("a", menu).forEach(function (a) {
      a.addEventListener("click", function () { closeMenu(); });
    });
  }

  /* ---------- Top navigation current section ---------- */
  var sections = ["path", "work", "experience", "contact"].map(function (id) { return doc.getElementById(id); }).filter(Boolean);
  var navLinks = $$(".nav a[href^='#']");

  if (sections.length && navLinks.length && "IntersectionObserver" in window) {
    var inBand = {};
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) inBand[entry.target.id] = true;
        else delete inBand[entry.target.id];
      });
      var currentId = null;
      sections.forEach(function (s) { if (!currentId && inBand[s.id]) currentId = s.id; });
      navLinks.forEach(function (a) {
        if (currentId && a.getAttribute("href") === "#" + currentId) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
    }, { rootMargin: "-40% 0px -55% 0px", threshold: 0 });
    sections.forEach(function (s) { navObserver.observe(s); });
  }

  /* ---------- Init ---------- */
  applyLang(currentLang, { persist: false });
  updateToggleLabel();
})();
