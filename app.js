/* ==========================================================================
   JurisAtlas Front-Door Microsite Application Logic (Zero-Dependency ES6+)
   Works on GitHub Pages, local HTTP servers, AND direct file:// disk opens.
   ========================================================================== */
(function () {
  "use strict";

  const UNIFIED_REPO_GIT = "https://github.com/jurisatlas/jurisatlas-mcp/archive/refs/heads/main.zip";
  const CLI_REPO_GIT = "https://github.com/jurisatlas/cli/archive/refs/heads/main.zip";
  const MCPB_DOWNLOAD_URL = "https://github.com/jurisatlas/jurisatlas-mcp/releases/latest/download/jurisatlas-mcp.mcpb";
  const TR_MCPB_DOWNLOAD_URL = "https://github.com/jurisatlas/tr-legal-mcp/releases/latest/download/tr-legal-mcp.mcpb";
  const TR_ARCHIVE_URL = "https://github.com/jurisatlas/tr-legal-mcp/archive/refs/heads/main.zip";
  const WIN_INSTALLER_DIRECT_URL = "https://github.com/jurisatlas/cli/releases/latest/download/Click_Here_To_Install_Windows.bat";
  const MAC_INSTALLER_DIRECT_URL = "https://github.com/jurisatlas/cli/releases/latest/download/Click_Here_To_Install_Mac.command";
  const CLI_FULL_ZIP_URL = "https://github.com/jurisatlas/cli/archive/refs/heads/main.zip";
  const VISUAL_INSTALLER_RELEASES_URL = "https://github.com/jurisatlas/cli/releases/latest";

  /* ------------------------------------------------------------------------
     Bilingual UI Strings (English / Türkçe)
     ------------------------------------------------------------------------ */
  const I18N = {
    en: {
      page_title: "JurisAtlas — Official Laws & Court Decisions Inside Your AI Assistant",
      skip_to_content: "Skip to main content",
      nav_demo: "Live Preview",
      nav_setup: "Country Setup",
      nav_prompts: "Starter Prompts",
      nav_security: "IT & Security",
      nav_faq: "FAQ",

      hero_eyebrow: "{count} Official Legal Jurisdictions · Open Source · Read-Only",
      hero_title: "Official Laws & Court Decisions Inside Your AI Assistant",
      hero_subtitle: "Connect Claude, Cursor, VS Code, or your desktop AI directly to official government statute portals and court databases across {count} jurisdictions — spanning North America, the European Union, Europe, and Oceania. Verify citations, search three-tier court hierarchies, and inspect authoritative legislation in plain language — with zero coding, zero API keys, and zero access to your private client files.",
      hero_cta_primary: "Choose Your Country & Setup — 2 Min",
      hero_cta_secondary: "For Law Firm IT & Developers",
      hero_footnote: "Unified v2.0 architecture: install one lightweight connector for any combination of countries — no clutter, no technical setup.",
      hero_card_kicker: "Designed for Legal Practice",
      hero_card_badge: "Official Sources Only",
      hero_step1_title: "Pick your jurisdictions",
      hero_step1_desc: "Select one country, a regional bundle like Common Law or EU, or all {count} jurisdictions.",
      hero_step2_title: "Choose your AI assistant",
      hero_step2_desc: "Works with Claude Desktop, Cursor, VS Code, Windsurf, Antigravity, LM Studio & more.",
      hero_step3_title: "Connect in one click",
      hero_step3_desc: "Drop the official extension or click an install link — restart your AI app and ask away.",
      hero_compare_label: "Transparent Citation Verification",
      hero_compare_caption: "Every citation clearly distinguishes confirmed official court & statute records from secondary web fallbacks.",

      trust_mit: "100% Free & Open Source (MIT)",
      trust_readonly: "Read-Only Official Sources",
      trust_nokeys: "Zero API Keys",
      trust_nofiles: "Never Touches Personal Files",
      trust_uninstall: "1-Click Uninstall",

      demo_kicker: "See It Before You Install",
      demo_title: "How Your AI Assistant Verifies Official Legal Sources",
      demo_lead: "Click a real legal question below to preview the structured official verification JurisAtlas returns directly inside your AI chat.",
      demo_window_label: "AI Assistant Conversation Preview · JurisAtlas Connected",
      demo_readonly_tag: "Read-Only Official Lookup",
      demo_avatar_you: "You",
      demo_tool_used: "Official Tool Query",
      demo_official_links_label: "Official Record Links",
      demo_contrast_title: "How JurisAtlas Labels Confidence",
      demo_contrast_lead: "Never guess whether an AI invented a citation. Every verification explicitly discloses its source tier:",
      demo_sem_verified: "Confirmed directly against an official government statute API or authoritative court registry.",
      demo_sem_unconfirmed: "Official portal was unreachable or unindexed; result came only from a public web search fallback. Verify manually before relying on it.",
      demo_sem_notfound: "No matching record found in official databases. Strong warning of a possible AI citation hallucination.",

      setup_kicker: "Guided Setup · 2 Minutes",
      setup_title: "Build Your Personal Legal Setup",
      setup_lead: "Choose the jurisdictions you practice or research in, pick your AI assistant, and get tailored non-technical instructions immediately.",
      step1_badge: "Step 1",
      step1_title: "Choose Your Jurisdictions",
      step1_sub: "Click any country card to include or remove it, or start with a 1-click regional preset.",
      btn_select_all: "Select All",
      btn_clear: "Clear",
      search_placeholder: "Search by country, code (TR, UK, CH, DE), court, or official portal...",
      presets_label: "1-Click Presets:",
      regions_label: "Filter by Region:",
      results_showing: "Showing {shown} of {total}",
      selected_count_zero: "0 selected",
      selected_count_all: "All {total} selected",
      selected_count_some: "{n} selected",
      portal_leg: "Statutes",
      portal_case: "Case Law",
      btn_court_tiers: "3-Tier Courts & Portals",
      empty_search_msg: "No jurisdictions match your search filter.",
      btn_reset_filters: "Reset Filters",

      step2_badge: "Step 2",
      step2_title: "Pick Your AI Application",
      step2_sub: "Select the app where you ask legal questions. We will tailor the simplest possible connection method.",
      step2_github_note: "All JurisAtlas tools install directly from GitHub and run 100% locally on your computer with zero external servers. Browser-only apps (ChatGPT Web / Claude Web) cannot launch local desktop tools, so choose any desktop app above.",

      step3_badge: "Step 3",
      step3_title: "Your Tailored Setup Instructions",
      step3_sub: "Plain-language steps with no coding required. Everything updates automatically as you change your choices above.",
      setup_selected_prefix: "Active jurisdictions:",
      setup_none_selected: "Please select at least one jurisdiction in Step 1 above (or click a 1-click regional preset) to generate your tailored setup.",
      setup_github_source: "Direct from GitHub · 100% Local",
      btn_copy_codes: "Copy Selection",
      copied_toast: "Copied to clipboard!",

      popup_guide_summary: "Windows SmartScreen / macOS Security Popup Guide (Normal & Safe)",
      popup_win_title: "On Windows (\"Windows protected your PC\")",
      popup_win_why: "Free open-source installers do not purchase costly corporate code-signing certificates, so Windows displays a standard caution banner on first launch.",
      popup_win_s1: "Download Click_Here_To_Install_Windows.bat directly — no ZIP extraction is needed (it fetches all required files from GitHub automatically).",
      popup_win_s2: "Double-click Click_Here_To_Install_Windows.bat.",
      popup_win_s3: "If the blue SmartScreen prompt appears, click More info, then click Run anyway.",
      popup_mac_title: "On macOS (\"Developer cannot be verified\")",
      popup_mac_why: "macOS Gatekeeper flags unsigned community scripts downloaded from GitHub. You can open it safely in two clicks.",
      popup_mac_s1: "Download Click_Here_To_Install_Mac.command directly — no ZIP extraction is needed (it fetches all required files from GitHub automatically).",
      popup_mac_s2: "Hold Control and click Click_Here_To_Install_Mac.command, then choose Open.",
      popup_mac_s3: "Confirm Open (or approve under System Settings → Privacy & Security → Open Anyway).",

      mcp_guide_summary: "How MCP Works & Direct MCP Links (Plain-Language Guide)",
      mcp_guide_intro: "MCP (Model Context Protocol) is an open standard that lets your AI assistant look up official statutes and court registries safely in read-only mode. Choose whichever connection style fits you best:",
      mcp_card1_title: "1. Claude Desktop (.mcpb Extension)",
      mcp_card1_desc: "Download the single jurisatlas-mcp.mcpb bundle and double-click or drag it into Claude Desktop → Settings → Extensions. Zero terminal windows and zero manual config edits.",
      mcp_card2_title: "2. Cursor & VS Code (1-Click Deep Links)",
      mcp_card2_desc: "Select Cursor or VS Code above and click the 1-Click Install button. Your browser hands the pre-built GitHub MCP link straight to your app for instant confirmation.",
      mcp_card3_title: "3. Local mcpServers JSON (Any Desktop AI)",
      mcp_card3_desc: "Run our 1-file Visual Setup Wizard (no ZIP extraction needed) or open the Developer drawer below to copy-paste the local mcpServers JSON snippet. Everything runs locally via uvx straight from GitHub.",
      mcp_card4_title: "4. Optional Live https://.../mcp URL (Cloud / Web)",
      mcp_card4_desc: "Need a pasteable https://.../mcp URL for ChatGPT Web, Claude Web Connectors, or a shared firm team? Deploy jurisatlas-mcp in one click via FastMCP Cloud or Render using the included render.yaml / Dockerfile in the jurisatlas-mcp repository.",
      mcp_card4_link: "Read the FastMCP Cloud & Render Deploy Guide ↗",

      dev_drawer_summary: "Show Developer / Manual JSON Configuration",
      dev_drawer_intro: "Optional for engineers, IT administrators, or manual setup. Non-technical users can ignore this section completely.",
      btn_copy_config: "Copy Configuration",
      dev_cli_label: "Equivalent Interactive CLI / uvx Command",
      btn_copy_command: "Copy Command",

      prompts_kicker: "Your First 60 Seconds",
      prompts_title: "Ready-to-Try Legal Prompts",
      prompts_lead: "Once connected, copy and paste any of these prompts straight into your AI assistant to verify how JurisAtlas works on real legal tasks.",
      btn_copy_prompt: "Copy Prompt",

      sec_kicker: "Transparency & Governance",
      sec_title: "For Law Firm IT & Security Teams",
      sec_lead: "Every line of JurisAtlas is open source under the MIT License, runs locally on the lawyer's workstation, and communicates strictly with public official government and court portals.",
      sec_th_touches: "What JurisAtlas Touches",
      sec_th_never: "What JurisAtlas NEVER Touches",
      sec_row1_yes: "Queries public government legislation portals & open court case-law APIs over standard HTTPS (read-only).",
      sec_row1_no: "Never reads your local Word/PDF client files, emails, desktop folders, or document management systems (iManage / NetDocuments).",
      sec_row2_yes: "Adds one clearly named jurisatlas entry to your chosen AI app's MCP configuration file, creating a timestamped .bak backup first.",
      sec_row2_no: "Never sends client briefs, queries, or telemetry to any JurisAtlas backend — JurisAtlas operates zero intermediary cloud servers.",
      sec_row3_yes: "Uses standard user-space package cache (%LOCALAPPDATA%\\JurisAtlas on Windows or ~/.cache/uv on macOS) with zero admin rights.",
      sec_row3_no: "Never requests administrator/root privileges, Windows Registry modifications, kernel drivers, or commercial API keys.",
      sec_row4_yes: "Removes only its own configuration entry cleanly during 1-click uninstall while preserving every other extension.",
      sec_row4_no: "Never modifies, deletes, or inspects your other AI plugins, chat histories, browser cookies, or system settings.",
      sec_flow_title: "Direct Read-Only Data Flow",
      sec_flow_local: "On Your Computer",
      sec_flow_node1_title: "Your AI Assistant",
      sec_flow_node1_sub: "Claude Desktop, Cursor, VS Code, etc.",
      sec_flow_isolated: "Sandboxed Read-Only",
      sec_flow_node2_sub: "7 legal tools · no file access · no telemetry",
      sec_flow_public: "Public Official Web",
      sec_flow_node3_title: "Official Legal Registries",
      sec_flow_node3_sub: "Mevzuat, Yargıtay, EUR-Lex, legislation.gov.uk, Fedlex, RIS...",
      sec_gov_title: "Open Source Audit & Policy Links",
      sec_gov_desc: "Review every script, security guarantee, and MIT license file directly on GitHub before approving firm-wide use.",
      sec_link_security: "Security Policy (SECURITY.md)",
      sec_link_mcp: "Unified MCP Source Code (jurisatlas-mcp)",
      sec_link_cli: "Visual Setup Wizard Source (cli)",
      sec_link_mit: "MIT Open Source License",
      sec_link_mit_sub: "Permissive commercial & law-firm use allowed · zero fees",
      sec_domains_title: "Official Public Domains Allowlist",
      sec_domains_sub: "Inspect all public government & court hostnames accessed across the {count} jurisdictions (for firewall/proxy review).",
      domains_filter_placeholder: "Filter domains (e.g., gov.uk, europa.eu, admin.ch, gov.tr)...",
      domains_count: "{n} official domains",

      faq_kicker: "Plain-Language Answers",
      faq_title: "Frequently Asked Questions",
      faq_q1: "Will this break my computer?",
      faq_a1: "No. JurisAtlas never asks for administrator permissions, never changes Windows or macOS system settings, and never touches your personal folders. It simply adds a small read-only connector entry to your AI assistant's configuration — after automatically saving a timestamped backup copy of that config file.",
      faq_q2: "Why does Windows or macOS show a security warning when running the installer?",
      faq_a2: "JurisAtlas is a free, community-maintained open-source project without a paid commercial code-signing certificate. Both Windows SmartScreen and macOS Gatekeeper display a standard caution popup for any unsigned open-source download. Every line of installer code is public on GitHub for your IT team to inspect, and Claude Desktop users can avoid installers completely by using the .mcpb extension package.",
      faq_q3: "How do I uninstall JurisAtlas completely?",
      faq_a3: "Open the visual installer and click \"Uninstall / Remove JurisAtlas\" (or remove the extension in Claude Desktop → Settings → Extensions). It cleanly removes only JurisAtlas's entry from your AI app's configuration, leaving all of your other settings and extensions untouched.",
      faq_q4: "Does it send my client documents anywhere?",
      faq_a4: "No. JurisAtlas has zero permission to read files on your hard drive, and JurisAtlas operates no cloud servers or analytics trackers. Only the legal search query or citation number you ask your AI assistant to verify is sent directly to the relevant public government statute portal or court registry.",
      faq_q5: "Is this legal advice?",
      faq_a5: "No. JurisAtlas is an open-source legal research connector that retrieves official public statutes and court decisions to help verify citations and reduce AI hallucinations. It does not provide legal advice, does not create a lawyer–client relationship, and should always be checked against authoritative official gazettes and court records before filing or advising clients.",
      faq_q6: "How does MCP work, and can I connect with a direct MCP link or URL?",
      faq_a6: "MCP (Model Context Protocol) acts like a safe, read-only bridge between your AI app and official legal registries. You can connect in four ways: (1) drop the one-click .mcpb extension into Claude Desktop, (2) click our 1-click Cursor or VS Code deep links in Step 3, (3) run the single-file Windows/macOS Visual Setup Wizard or paste the local mcpServers JSON from the Developer drawer (installs straight from GitHub and runs locally), or (4) deploy jurisatlas-mcp on FastMCP Cloud or Render (using the included render.yaml / Dockerfile) to get a live pasteable https://.../mcp URL for ChatGPT Web or Claude Web Connectors.",

      footer_disclaimer: "Free & open-source legal research infrastructure under the MIT License. Connects AI assistants to official public legal registries across {count} jurisdictions. For research support only — not legal advice.",
      footer_installer: "Visual Installer",
      footer_security: "Security Policy",
      footer_license: "MIT License",

      modal_tier3: "Tier 3 — Supreme & Constitutional Courts",
      modal_tier2: "Tier 2 — Appellate, Regional & Cantonal Courts",
      modal_tier1: "Tier 1 — First Instance & Trial Courts",
      modal_portals: "Official Legislation & Case Law Portals",
      modal_citation: "Citation Format Example",
      modal_tr_modules: "Included 24 Turkish Judicial & Regulatory Modules (tr-legal-mcp)",
      modal_repo_link: "Open Standalone GitHub Repository",
      modal_select: "Add to My Setup",
      modal_deselect: "Remove from My Setup",
    },
    tr: {
      page_title: "JurisAtlas — Resmî Mevzuat ve Mahkeme Kararları Yapay Zekâ Asistanınızda",
      skip_to_content: "Ana içeriğe geç",
      nav_demo: "Canlı Önizleme",
      nav_setup: "Ülke Kurulumu",
      nav_prompts: "Hazır İstemi",
      nav_security: "BT ve Güvenlik",
      nav_faq: "SSS",

      hero_eyebrow: "{count} Resmî Hukuk Yargı Çevresi · Açık Kaynak · Salt Okunur",
      hero_title: "Resmî Mevzuat ve Mahkeme Kararları Yapay Zekâ Asistanınızın İçinde",
      hero_subtitle: "Claude, Cursor, VS Code veya masaüstü yapay zekâ asistanınızı Kuzey Amerika, Avrupa Birliği, Avrupa ve Okyanusya genelinde {count} yargı çevresinin resmî mevzuat ve mahkeme veritabanlarına doğrudan bağlayın. Kod yazmadan, API anahtarı olmadan ve özel müvekkil dosyalarınıza hiç erişilmeden atıfları doğrulayın ve üç kademeli mahkeme içtihatlarını arayın.",
      hero_cta_primary: "Ülkenizi Seçin ve Kurun — 2 Dakika",
      hero_cta_secondary: "Hukuk Bürosu BT ve Geliştiriciler İçin",
      hero_footnote: "Birleşik v2.0 mimarisi: seçtiğiniz tüm ülkeler için tek hafif bağlayıcı — karmaşa yok, teknik kurulum yok.",
      hero_card_kicker: "Hukuk Pratiği İçin Tasarlandı",
      hero_card_badge: "Yalnızca Resmî Kaynaklar",
      hero_step1_title: "Yargı çevrelerinizi seçin",
      hero_step1_desc: "Tek bir ülke, Common Law veya AB gibi bölgesel bir paket ya da tüm {count} yargı çevresini seçin.",
      hero_step2_title: "Yapay zekâ uygulamanızı belirleyin",
      hero_step2_desc: "Claude Desktop, Cursor, VS Code, Windsurf, Antigravity, LM Studio ve daha fazlasıyla uyumludur.",
      hero_step3_title: "Tek tıkla bağlayın",
      hero_step3_desc: "Resmî uzantıyı bırakın veya tek tık kurulum bağlantısına tıklayın — uygulamanızı yeniden başlatıp sormaya başlayın.",
      hero_compare_label: "Şeffaf Atıf Doğrulama Etiketleri",
      hero_compare_caption: "Her doğrulama sonucu, resmî mahkeme/mevzuat kayıtlarını ikincil web aramalarından açıkça ayırır.",

      trust_mit: "%100 Ücretsiz ve Açık Kaynak (MIT)",
      trust_readonly: "Salt Okunur Resmî Kaynaklar",
      trust_nokeys: "API Anahtarı Gerekmez",
      trust_nofiles: "Kişisel Dosyalara Dokunmaz",
      trust_uninstall: "Tek Tıkla Kaldırma",

      demo_kicker: "Kurmadan Önce Görün",
      demo_title: "Yapay Zekâ Asistanınız Resmî Hukuk Kaynaklarını Nasıl Doğrular?",
      demo_lead: "JurisAtlas'ın sohbet ekranınıza doğrudan getirdiği yapılandırılmış resmî doğrulama çıktısını görmek için aşağıdan gerçek bir hukuk sorusu seçin.",
      demo_window_label: "Yapay Zekâ Sohbet Önizlemesi · JurisAtlas Bağlı",
      demo_readonly_tag: "Salt Okunur Resmî Sorgu",
      demo_avatar_you: "Siz",
      demo_tool_used: "Resmî Araç Sorgusu",
      demo_official_links_label: "Resmî Kayıt Bağlantıları",
      demo_contrast_title: "JurisAtlas Güven Düzeyini Nasıl Etiketler?",
      demo_contrast_lead: "Yapay zekânın karar uydurup uydurmadığını tahmin etmeyin. Her doğrulama kaynak katmanını açıkça bildirir:",
      demo_sem_verified: "Doğrudan resmî mevzuat API'si veya yetkili mahkeme karar veritabanı üzerinden teyit edilmiştir.",
      demo_sem_unconfirmed: "Resmî portal o an yanıt vermedi veya dizinlemedi; sonuç yalnızca genel web yedek aramasından geldi. Dayanmadan önce elle kontrol edin.",
      demo_sem_notfound: "Resmî veritabanlarında eşleşen kayıt bulunamadı. Olası yapay zekâ atıf halüsinasyonuna karşı güçlü uyarıdır.",

      setup_kicker: "Rehberli Kurulum · 2 Dakika",
      setup_title: "Kişisel Hukuk Kurulumunuzu Oluşturun",
      setup_lead: "Çalıştığınız yargı çevrelerini ve yapay zekâ asistanınızı seçin; kod gerektirmeyen sade kurulum adımlarınız anında hazırlansın.",
      step1_badge: "Adım 1",
      step1_title: "Yargı Çevrelerinizi Seçin",
      step1_sub: "Eklemek veya çıkarmak için ülke kartlarına tıklayın ya da tek tıkla bölgesel bir hazır paket seçin.",
      btn_select_all: "Tümünü Seç",
      btn_clear: "Temizle",
      search_placeholder: "Ülke, kod (TR, UK, CH, DE), mahkeme veya resmî portal arayın...",
      presets_label: "Tek Tık Hazır Paketler:",
      regions_label: "Bölgeye Göre Filtrele:",
      results_showing: "{total} yargı çevresinden {shown} tanesi gösteriliyor",
      selected_count_zero: "0 seçili",
      selected_count_all: "Tümü ({total}) seçili",
      selected_count_some: "{n} seçili",
      portal_leg: "Mevzuat",
      portal_case: "İçtihat",
      btn_court_tiers: "3 Kademeli Mahkemeler",
      empty_search_msg: "Arama filtrenizle eşleşen yargı çevresi bulunamadı.",
      btn_reset_filters: "Filtreleri Sıfırla",

      step2_badge: "Adım 2",
      step2_title: "Yapay Zekâ Uygulamanızı Seçin",
      step2_sub: "Hukuki sorularınızı sorduğunuz uygulamayı seçin; sizin için en kolay bağlantı yöntemini gösterelim.",
      step2_github_note: "Tüm JurisAtlas araçları doğrudan GitHub üzerinden indirilir ve harici sunucu olmadan bilgisayarınızda yerel olarak çalışır. Yalnızca tarayıcıda çalışan ChatGPT Web ve Claude Web yerel masaüstü araçlarını başlatamadığı için yukarıdaki masaüstü uygulamalardan birini seçebilirsiniz.",

      step3_badge: "Adım 3",
      step3_title: "Size Özel Kurulum Adımları",
      step3_sub: "Kodlama gerektirmeyen sade adımlar. Yukarıdaki seçimlerinizi değiştirdikçe bu alan otomatik güncellenir.",
      setup_selected_prefix: "Seçili yargı çevreleri:",
      setup_none_selected: "Size özel kurulum talimatı oluşturmak için lütfen Adım 1'den en az bir yargı çevresi (veya hazır paket) seçin.",
      setup_github_source: "Doğrudan GitHub · %100 Yerel",
      btn_copy_codes: "Seçimi Kopyala",
      copied_toast: "Panoya kopyalandı!",

      popup_guide_summary: "Windows SmartScreen / macOS Güvenlik Uyarısı Rehberi (Normal ve Güvenli)",
      popup_win_title: "Windows'ta (\"Windows kişisel bilgisayarınızı korudu\")",
      popup_win_why: "Ücretsiz açık kaynak kurulum araçları maliyetli kurumsal kod imzalama sertifikası satın almadığı için Windows ilk açılışta standart bir uyarı gösterir.",
      popup_win_s1: "Click_Here_To_Install_Windows.bat dosyasını doğrudan indirin — ZIP ayıklama gerekmez (gerekli dosyaları GitHub'dan arka planda otomatik çeker).",
      popup_win_s2: "Click_Here_To_Install_Windows.bat dosyasına çift tıklayın.",
      popup_win_s3: "Mavi SmartScreen penceresi açılırsa Ek bilgi'ye, ardından Yine de çalıştır'a tıklayın.",
      popup_mac_title: "macOS'ta (\"Geliştirici doğrulanamadığı için açılamıyor\")",
      popup_mac_why: "macOS Gatekeeper, GitHub'dan indirilen imzasız açık kaynak betikleri için iki tıklamalık ek onay ister.",
      popup_mac_s1: "Click_Here_To_Install_Mac.command dosyasını doğrudan indirin — ZIP ayıklama gerekmez (gerekli dosyaları GitHub'dan arka planda otomatik çeker).",
      popup_mac_s2: "Control tuşuna basılı tutarak Click_Here_To_Install_Mac.command dosyasına tıklayın ve Aç'ı seçin.",
      popup_mac_s3: "Aç diyerek onaylayın (veya Sistem Ayarları → Gizlilik ve Güvenlik → Yine de Aç seçeneğini kullanın).",

      mcp_guide_summary: "MCP Nasıl Çalışır ve Doğrudan MCP Bağlantıları (Sade Rehber)",
      mcp_guide_intro: "MCP (Model Context Protocol), yapay zekâ asistanınızın resmî mevzuat ve mahkeme kayıtlarına salt okunur biçimde güvenle erişmesini sağlayan açık standarttır. Size en uygun bağlantı yolunu seçebilirsiniz:",
      mcp_card1_title: "1. Claude Desktop (.mcpb Uzantısı)",
      mcp_card1_desc: "Tek jurisatlas-mcp.mcpb paketini indirin ve çift tıklayarak veya Claude Desktop → Ayarlar → Uzantılar penceresine sürükleyerek kurun. Sıfır terminal, sıfır manuel düzenleme.",
      mcp_card2_title: "2. Cursor ve VS Code (Tek Tık Bağlantı)",
      mcp_card2_desc: "Yukarıdan Cursor veya VS Code'u seçip Tek Tıkla Kur düğmesine basın. Tarayıcınız hazır GitHub MCP bağlantısını doğrudan uygulamanıza aktarır.",
      mcp_card3_title: "3. Yerel mcpServers JSON (Tüm Masaüstü Uygulamalar)",
      mcp_card3_desc: "Tek dosyalı Görsel Kurulum Sihirbazını çalıştırın (ZIP ayıklama gerekmez) veya aşağıdaki Geliştirici çekmecesindeki yerel mcpServers JSON bloğunu yapıştırın. Tamamı GitHub'dan uvx ile yerel olarak çalışır.",
      mcp_card4_title: "4. İsteğe Bağlı Canlı https://.../mcp Bağlantısı (Bulut / Web)",
      mcp_card4_desc: "ChatGPT Web, Claude Web Bağlayıcıları veya ortak büro kullanımı için yapıştırılabilir bir https://.../mcp adresi mi gerekiyor? jurisatlas-mcp deposundaki hazır render.yaml / Dockerfile ile FastMCP Cloud veya Render üzerinden tek tıkla canlıya alabilirsiniz.",
      mcp_card4_link: "FastMCP Cloud ve Render Kurulum Rehberini Aç ↗",

      dev_drawer_summary: "Geliştirici / Manuel JSON Yapılandırmasını Göster",
      dev_drawer_intro: "Yazılımcılar, BT yöneticileri veya manuel kurulum içindir. Teknik olmayan kullanıcılar bu bölümü tamamen atlayabilir.",
      btn_copy_config: "Yapılandırmayı Kopyala",
      dev_cli_label: "Eşdeğer Etkileşimli CLI / uvx Komutu",
      btn_copy_command: "Komutu Kopyala",

      prompts_kicker: "İlk 60 Saniyeniz",
      prompts_title: "Denemeye Hazır Hukuk İstemleri",
      prompts_lead: "Bağlantıyı tamamladıktan sonra aşağıdaki gerçek hukuk sorularından herhangi birini kopyalayıp yapay zekâ asistanınıza yapıştırın.",
      btn_copy_prompt: "İstemi Kopyala",

      sec_kicker: "Şeffaflık ve Yönetişim",
      sec_title: "Hukuk Bürosu BT ve Güvenlik Ekipleri İçin",
      sec_lead: "JurisAtlas'ın her satırı MIT Lisansı altında açık kaynaktır, avukatın bilgisayarında yerel olarak çalışır ve yalnızca kamuya açık resmî mevzuat ve mahkeme portallarıyla iletişim kurar.",
      sec_th_touches: "JurisAtlas Neye Erişir?",
      sec_th_never: "JurisAtlas Neye ASLA Dokunmaz?",
      sec_row1_yes: "Kamuya açık resmî mevzuat portallarına ve açık mahkeme karar API'lerine standart HTTPS üzerinden (salt okunur) sorgu gönderir.",
      sec_row1_no: "Bilgisayarınızdaki Word/PDF müvekkil dosyalarını, e-postaları, masaüstü klasörlerini veya belge yönetim sistemlerini (iManage / NetDocuments) asla okumaz.",
      sec_row2_yes: "Seçtiğiniz yapay zekâ uygulamasının MCP yapılandırma dosyasına (önce tarih damgalı .bak yedeği alarak) yalnızca kendi jurisatlas kaydını ekler.",
      sec_row2_no: "Müvekkil dilekçelerini, sorgularınızı veya kullanım verilerini hiçbir JurisAtlas sunucusuna göndermez — aracı bir bulut sunucusu yoktur.",
      sec_row3_yes: "Yönetici yetkisi istemeden yalnızca standart kullanıcı önbelleğini (Windows'ta %LOCALAPPDATA%\\JurisAtlas, macOS'ta ~/.cache/uv) kullanır.",
      sec_row3_no: "Yönetici/root yetkisi, Windows Kayıt Defteri (Registry) değişikliği, sistem sürücüsü veya ticari API anahtarı asla istemez.",
      sec_row4_yes: "Tek tıkla kaldırma sırasında diğer tüm eklentilerinizi koruyarak yalnızca kendi yapılandırma kaydını temizler.",
      sec_row4_no: "Diğer yapay zekâ eklentilerinizi, sohbet geçmişinizi, tarayıcı çerezlerinizi veya sistem ayarlarınızı asla değiştirmez veya silmez.",
      sec_flow_title: "Doğrudan Salt Okunur Veri Akışı",
      sec_flow_local: "Bilgisayarınızda",
      sec_flow_node1_title: "Yapay Zekâ Asistanınız",
      sec_flow_node1_sub: "Claude Desktop, Cursor, VS Code vb.",
      sec_flow_isolated: "İzole Salt Okunur",
      sec_flow_node2_sub: "7 hukuk aracı · dosya erişimi yok · telemetri yok",
      sec_flow_public: "Kamuya Açık Resmî Web",
      sec_flow_node3_title: "Resmî Hukuk Kayıtları",
      sec_flow_node3_sub: "Mevzuat, Yargıtay, EUR-Lex, legislation.gov.uk, Fedlex, RIS...",
      sec_gov_title: "Açık Kaynak Denetim ve Politika Bağlantıları",
      sec_gov_desc: "Büro genelinde onay vermeden önce tüm kurulum betiklerini, güvenlik politikasını ve MIT lisans dosyasını GitHub üzerinden inceleyebilirsiniz.",
      sec_link_security: "Güvenlik Politikası (SECURITY.md)",
      sec_link_mcp: "Birleşik MCP Kaynak Kodu (jurisatlas-mcp)",
      sec_link_cli: "Görsel Kurulum Sihirbazı Kaynağı (cli)",
      sec_link_mit: "MIT Açık Kaynak Lisansı",
      sec_link_mit_sub: "Ticari kullanım ve hukuk büroları için serbesttir · sıfır ücret",
      sec_domains_title: "Resmî Kamu Alan Adları İzin Listesi",
      sec_domains_sub: "{count} yargı çevresinde erişilen tüm resmî devlet ve mahkeme alan adlarını inceleyin (güvenlik duvarı/proxy denetimi için).",
      domains_filter_placeholder: "Alan adı filtreleyin (örn. gov.tr, gov.uk, europa.eu, admin.ch)...",
      domains_count: "{n} resmî alan adı",

      faq_kicker: "Sade ve Net Yanıtlar",
      faq_title: "Sıkça Sorulan Sorular",
      faq_q1: "Bu kurulum bilgisayarımı bozar mı?",
      faq_a1: "Hayır. JurisAtlas asla yönetici yetkisi istemez, Windows veya macOS sistem ayarlarınızı değiştirmez ve kişisel klasörlerinize dokunmaz. Yalnızca yapay zekâ uygulamanızın yapılandırma dosyasının tarih damgalı bir yedeğini aldıktan sonra küçük bir salt okunur bağlayıcı kaydı ekler.",
      faq_q2: "Kurulum sırasında Windows veya macOS neden güvenlik uyarısı gösteriyor?",
      faq_a2: "JurisAtlas, ücretli kurumsal kod imzalama sertifikası bulunmayan ücretsiz bir açık kaynak projesidir. Hem Windows SmartScreen hem de macOS Gatekeeper, imzasız tüm açık kaynak indirmelerde standart bir hatırlatma uyarısı gösterir. Tüm kodlar GitHub'da BT ekibinizin incelemesine açıktır; ayrıca Claude Desktop kullanıcıları .mcpb uzantısıyla kurulum betiğine hiç gerek kalmadan kurulum yapabilir.",
      faq_q3: "JurisAtlas'ı tamamen nasıl kaldırabilirim?",
      faq_a3: "Görsel kurulum aracını açıp \"Uninstall / Remove JurisAtlas\" (JurisAtlas'ı Kaldır) düğmesine tıklamanız yeterlidir (veya Claude Desktop → Ayarlar → Uzantılar bölümünden kaldırabilirsiniz). Diğer tüm ayar ve eklentilerinize dokunmadan yalnızca JurisAtlas kaydını temizler.",
      faq_q4: "Müvekkil belgelerimi bir yere gönderiyor mu?",
      faq_a4: "Hayır. JurisAtlas'ın bilgisayarınızdaki dosyaları okuma yetkisi yoktur ve JurisAtlas'a ait herhangi bir bulut sunucusu ya da izleme sistemi bulunmaz. Yalnızca asistanınızdan doğrulamasını istediğiniz kanun maddesi veya karar numarası doğrudan ilgili kamuya açık resmî mevzuat ya da mahkeme portalına iletilir.",
      faq_q5: "Bu hukuki danışmanlık yerine geçer mi?",
      faq_a5: "Hayır. JurisAtlas, atıfları doğrulamaya ve yapay zekâ halüsinasyonlarını azaltmaya yardımcı olmak için kamuya açık resmî mevzuat ve mahkeme kararlarına erişen açık kaynaklı bir hukuki araştırma bağlayıcısıdır. Hukuki danışmanlık niteliği taşımaz; kritik atıflar dava dilekçesi veya mütalaa öncesinde daima resmî gazeteler ve mahkeme kayıtlarından teyit edilmelidir.",
      faq_q6: "MCP nasıl çalışır ve doğrudan MCP bağlantısı / URL ile kurabilir miyim?",
      faq_a6: "MCP (Model Context Protocol), yapay zekâ uygulamanız ile resmî hukuk kayıtları arasında güvenli ve salt okunur bir köprü görevi görür. Dört şekilde bağlanabilirsiniz: (1) Claude Desktop içine tek tık .mcpb uzantısını bırakarak, (2) Adım 3'teki tek tık Cursor veya VS Code bağlantılarına tıklayarak, (3) tek dosyalı Windows/macOS Görsel Kurulum Sihirbazını çalıştırarak ya da Geliştirici çekmecesindeki yerel mcpServers JSON yapılandırmasını yapıştırarak (doğrudan GitHub'dan yerel çalışır), veya (4) ChatGPT Web / Claude Web Bağlayıcıları için jurisatlas-mcp deposundaki render.yaml / Dockerfile ile FastMCP Cloud ya da Render üzerinde canlı bir https://.../mcp bağlantısı yayınlayarak.",

      footer_disclaimer: "MIT Lisansı altında ücretsiz ve açık kaynak hukuki araştırma altyapısı. Yapay zekâ asistanlarını {count} yargı çevresinin resmî kamusal hukuk kayıtlarına bağlar. Yalnızca araştırma desteğidir — hukuki danışmanlık değildir.",
      footer_installer: "Görsel Kurulum Aracı",
      footer_security: "Güvenlik Politikası",
      footer_license: "MIT Lisansı",

      modal_tier3: "3. Kademe — Yüksek Mahkemeler ve Anayasa Mahkemesi",
      modal_tier2: "2. Kademe — İstinaf / Bölge / Kanton Mahkemeleri",
      modal_tier1: "1. Kademe — İlk Derece Mahkemeleri",
      modal_portals: "Resmî Mevzuat ve İçtihat Portalları",
      modal_citation: "Atıf Biçimi Örneği",
      modal_tr_modules: "Dahil Edilen 24 Türk Yargı ve Düzenleyici Kurul Modülü (tr-legal-mcp)",
      modal_repo_link: "Bağımsız GitHub Deposunu Aç",
      modal_select: "Kurulumuma Ekle",
      modal_deselect: "Kurulumumdan Çıkar",
    },
  };

  /* ------------------------------------------------------------------------
     Interactive Demo Scenarios (3 Universal Legal Queries: US, EU, NZ)
     ------------------------------------------------------------------------ */
  const DEMO_SCENARIOS = [
    {
      id: "us",
      code: "US",
      tab_title: { en: "US Federal Statute & SCOTUS Check", tr: "ABD Federal Kanun ve SCOTUS Doğrulama" },
      tab_sub: { en: "42 U.S.C. § 1983 · U.S. Code & CourtListener", tr: "42 U.S.C. § 1983 · U.S. Code ve CourtListener" },
      question: {
        en: "Retrieve 42 U.S.C. § 1983 from the official U.S. Code and verify leading Supreme Court (SCOTUS) and Federal Circuit precedents with official links.",
        tr: "ABD Resmî Kanun Külliyatından 42 U.S.C. § 1983 hükmünü getir; ABD Yüksek Mahkemesi (SCOTUS) ve federal temyiz içtihatlarını resmî bağlantılarla doğrula.",
      },
      tool_call: 'search_legislation(jurisdiction="us", query="42 U.S.C. 1983") + verify_citation("us")',
      status: "VERIFIED_OFFICIAL_RECORD",
      source_tier: { en: "Official Registry API · uscode.house.gov & CourtListener", tr: "Resmî Kayıt API · uscode.house.gov ve CourtListener" },
      court_tier: { en: "Tier 3 (SCOTUS) + 13 Circuits & 94 Districts", tr: "3. Kademe (SCOTUS) + 13 Temyiz ve 94 Bölge Mahkemesi" },
      body_html: {
        en: "<p><strong>Citation confirmed in official federal repositories.</strong> Matched directly against the Office of the Law Revision Counsel U.S. Code (<code>uscode.house.gov</code>) and CourtListener federal case-law API.</p><ul><li><strong>Statute Record:</strong> <code>42 U.S.C. § 1983</code> — Civil action for deprivation of rights under color of law.</li><li><strong>Source Tier:</strong> <code>official_registry_api</code> (not a web-search guess)</li><li><strong>Hallucination Guard:</strong> Any unindexed or fabricated citation returns <code>UNCONFIRMED_WEB_MATCH</code> or <code>NOT_FOUND</code> instead of a green verification badge.</li></ul>",
        tr: "<p><strong>Atıf resmî federal arşivlerde doğrulandı.</strong> U.S. Code (<code>uscode.house.gov</code>) ve CourtListener federal içtihat API kayıtlarıyla doğrudan eşleşti.</p><ul><li><strong>Mevzuat Kaydı:</strong> <code>42 U.S.C. § 1983</code> — Kamu gücü kullanılarak hak ihlaline karşı hukuk davası.</li><li><strong>Kaynak Katmanı:</strong> <code>official_registry_api</code> (web tahmini değil)</li><li><strong>Halüsinasyon Koruması:</strong> Resmî dizinde bulunmayan veya uydurma bir atıf yeşil rozet yerine açıkça <code>UNCONFIRMED_WEB_MATCH</code> ya da <code>NOT_FOUND</code> olarak işaretlenir.</li></ul>",
      },
      links: [
        { label: "uscode.house.gov", url: "https://uscode.house.gov" },
        { label: "courtlistener.com", url: "https://www.courtlistener.com" },
        { label: "ecfr.gov", url: "https://www.ecfr.gov" },
      ],
    },
    {
      id: "eu",
      code: "EU",
      tab_title: { en: "EU GDPR (CELEX:32016R0679) & CJEU", tr: "AB GDPR (CELEX:32016R0679) ve ABAD" },
      tab_sub: { en: "EUR-Lex CELLAR · InfoCuria ECLI", tr: "EUR-Lex CELLAR · InfoCuria ECLI" },
      question: {
        en: "Retrieve EU GDPR (CELEX:32016R0679) Article 82 on compensation for non-material damages and verify recent CJEU rulings (ECLI:EU:C:*).",
        tr: "AB GDPR (CELEX:32016R0679) 82. maddesini (manevi tazminat) getir ve güncel ABAD (ECLI:EU:C:*) kararlarını doğrula.",
      },
      tool_call: 'get_legal_document_markdown(jurisdiction="eu", celex="32016R0679") + search_case_law("eu")',
      status: "VERIFIED_OFFICIAL_RECORD",
      source_tier: { en: "Official Registry · EUR-Lex CELLAR & InfoCuria", tr: "Resmî Kayıt · EUR-Lex CELLAR ve InfoCuria" },
      court_tier: { en: "Tier 3 · CJEU (ECLI:EU:C:*) & ECHR HUDOC", tr: "3. Kademe · ABAD (ECLI:EU:C:*) ve AİHM" },
      body_html: {
        en: "<p><strong>Verified directly via Publications Office EUR-Lex CELLAR SPARQL endpoint.</strong></p><ul><li><strong>Official Instrument:</strong> Regulation (EU) 2016/679 (GDPR), <code>CELEX:32016R0679</code>, Article 82 — Right to compensation and liability.</li><li><strong>Court Hierarchy:</strong> Links directly to CJEU Grand Chamber &amp; Chamber rulings (<code>ECLI:EU:C:*</code>), General Court (<code>ECLI:EU:T:*</code>), and ECHR HUDOC.</li><li><strong>Transparent Portal Warnings:</strong> If an official EU endpoint experiences temporary rate limits, JurisAtlas reports a structured warning instead of silently returning empty results.</li></ul>",
        tr: "<p><strong>AB Yayınlar Ofisi EUR-Lex CELLAR SPARQL uç noktası üzerinden doğrudan doğrulandı.</strong></p><ul><li><strong>Resmî Düzenleme:</strong> (AB) 2016/679 Sayılı Tüzük (GDPR), <code>CELEX:32016R0679</code>, Madde 82 — Tazminat hakkı ve sorumluluk.</li><li><strong>Mahkeme Hiyerarşisi:</strong> ABAD kararları (<code>ECLI:EU:C:*</code>), AB Genel Mahkemesi (<code>ECLI:EU:T:*</code>) ve AİHM HUDOC kayıtlarına doğrudan bağlanır.</li><li><strong>Şeffaf Portal Uyarıları:</strong> Resmî bir portal geçici olarak erişilemezse JurisAtlas boş sonuç gizlemek yerine açık bir uyarı mesajı döndürür.</li></ul>",
      },
      links: [
        { label: "eur-lex.europa.eu (32016R0679)", url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj" },
        { label: "curia.europa.eu", url: "https://curia.europa.eu" },
        { label: "hudoc.echr.coe.int", url: "https://hudoc.echr.coe.int" },
      ],
    },
    {
      id: "uk",
      code: "UK",
      tab_title: { en: "UK Supreme Court Citation Check", tr: "BK Yüksek Mahkeme Atıf Doğrulama" },
      tab_sub: { en: "[2024] UKSC 12 · National Archives", tr: "[2024] UKSC 12 · Resmî Arşiv" },
      question: {
        en: "Verify the citation [2024] UKSC 12 against official UK court records and check its court level and official source URL.",
        tr: "[2024] UKSC 12 atfını Birleşik Krallık resmî mahkeme kayıtlarıyla doğrula; mahkeme derecesini ve resmî kaynak bağlantısını göster.",
      },
      tool_call: 'verify_citation(jurisdiction="uk", citation="[2024] UKSC 12")',
      status: "VERIFIED_OFFICIAL_RECORD",
      source_tier: { en: "Official Registry API · The National Archives", tr: "Resmî Kayıt API · The National Archives" },
      court_tier: { en: "Tier 3 · UK Supreme Court (UKSC)", tr: "3. Kademe · UK Supreme Court (UKSC)" },
      body_html: {
        en: "<p><strong>Citation confirmed in official government repository.</strong> Matched directly in The National Archives <em>Find Case Law</em> XML/Atom API (<code>caselaw.nationalarchives.gov.uk</code>).</p><ul><li><strong>Neutral Citation:</strong> <code>[2024] UKSC 12</code> — United Kingdom Supreme Court (Tier 3)</li><li><strong>Source Tier:</strong> <code>official_registry_api</code> (not a web-search guess)</li><li><strong>Hallucination Guard:</strong> Any unindexed or fabricated citation returns <code>UNCONFIRMED_WEB_MATCH</code> or <code>NOT_FOUND</code> instead of a green verification badge.</li></ul>",
        tr: "<p><strong>Atıf resmî devlet arşivinde doğrulandı.</strong> The National Archives <em>Find Case Law</em> XML/Atom API (<code>caselaw.nationalarchives.gov.uk</code>) üzerinden doğrudan eşleşti.</p><ul><li><strong>Karar Atfı:</strong> <code>[2024] UKSC 12</code> — Birleşik Krallık Yüksek Mahkemesi (3. Kademe)</li><li><strong>Kaynak Katmanı:</strong> <code>official_registry_api</code> (web tahmini değil)</li><li><strong>Halüsinasyon Koruması:</strong> Resmî dizinde bulunmayan veya uydurma bir atıf yeşil rozet yerine açıkça <code>UNCONFIRMED_WEB_MATCH</code> ya da <code>NOT_FOUND</code> olarak işaretlenir.</li></ul>",
      },
      links: [
        { label: "caselaw.nationalarchives.gov.uk/uksc", url: "https://caselaw.nationalarchives.gov.uk/uksc" },
        { label: "legislation.gov.uk", url: "https://www.legislation.gov.uk" },
      ],
    },
  ];

  /* ------------------------------------------------------------------------
     Supported AI Applications (Step 2)
     ------------------------------------------------------------------------ */
  const AI_APPS = [
    {
      id: "claude-desktop",
      name: "Claude Desktop",
      badge: { en: "Easiest · .mcpb", tr: "En Kolay · .mcpb" },
      badgeBest: true,
      desc: {
        en: "One-click official extension file — drag & drop, zero terminal commands.",
        tr: "Tek tık resmî uzantı dosyası — sürükle bırak, sıfır komut satırı.",
      },
    },
    {
      id: "cursor",
      name: "Cursor",
      badge: { en: "1-Click Deep Link", tr: "Tek Tık Bağlantı" },
      badgeBest: true,
      desc: {
        en: "Opens Cursor directly with your selected countries pre-configured.",
        tr: "Seçili ülkeleriniz hazır şekilde doğrudan Cursor uygulamasını açar.",
      },
    },
    {
      id: "vscode",
      name: "VS Code",
      badge: { en: "1-Click Deep Link", tr: "Tek Tık Bağlantı" },
      badgeBest: true,
      desc: {
        en: "GitHub Copilot & VS Code native MCP install link (stdio schema).",
        tr: "GitHub Copilot ve VS Code yerleşik MCP kurulum bağlantısı (stdio).",
      },
    },
    {
      id: "windsurf",
      name: "Windsurf",
      badge: { en: "Visual Installer", tr: "Görsel Kurulum" },
      badgeBest: false,
      desc: {
        en: "Auto-detected by the JurisAtlas visual wizard with automatic backup.",
        tr: "JurisAtlas görsel sihirbazı tarafından otomatik algılanır ve yedeklenir.",
      },
    },
    {
      id: "antigravity",
      name: "Google Antigravity",
      badge: { en: "Visual Installer", tr: "Görsel Kurulum" },
      badgeBest: false,
      desc: {
        en: "Configured cleanly by the visual setup wizard with 1-click uninstall.",
        tr: "Görsel kurulum sihirbazıyla temiz yapılandırılır, tek tıkla kaldırılır.",
      },
    },
    {
      id: "lmstudio",
      name: "LM Studio",
      badge: { en: "Visual Installer", tr: "Görsel Kurulum" },
      badgeBest: false,
      desc: {
        en: "Run local AI models alongside official legal registries via ~/.lmstudio/mcp.json.",
        tr: "Yerel yapay zekâ modellerinizi resmî hukuk kaynaklarına doğrudan bağlayın.",
      },
    },
    {
      id: "codex",
      name: "OpenAI Codex CLI",
      badge: { en: "Visual / TOML", tr: "Görsel / TOML" },
      badgeBest: false,
      desc: {
        en: "Safe UTF-8 & Windows-compatible TOML configuration (~/.codex/config.toml).",
        tr: "UTF-8 ve Windows uyumlu güvenli TOML yapılandırması (~/.codex/config.toml).",
      },
    },
  ];

  /* ------------------------------------------------------------------------
     Ready-to-Try Legal Prompts (4 Bilingual Prompts)
     ------------------------------------------------------------------------ */
  const STARTER_PROMPTS = [
    {
      tag: { en: "Citation Verification · UK & EU", tr: "Atıf Doğrulama · BK ve AB" },
      title: { en: "Check Citations Before Filing", tr: "Dilekçe Öncesi Atıf Kontrolü" },
      text: {
        en: "Check every case citation and statutory reference in the paragraph below against official UK and EU court records. Label each authority as VERIFIED_OFFICIAL_RECORD, UNCONFIRMED_WEB_MATCH, or NOT_FOUND, and provide the direct official government or court portal link for every verified source:\n\n[Paste your draft paragraph here]",
        tr: "Aşağıdaki paragrafta geçen tüm yargı kararlarını ve mevzuat atıflarını resmî BK ve AB mahkeme kayıtlarıyla karşılaştırarak doğrula. Her bir kaynağı VERIFIED_OFFICIAL_RECORD, UNCONFIRMED_WEB_MATCH veya NOT_FOUND olarak etiketle ve doğrulanan her kaynak için doğrudan resmî portal bağlantısını ver:\n\n[Taslak paragrafınızı buraya yapıştırın]",
      },
    },
    {
      tag: { en: "Türkiye · 24 Modules (58 Tools)", tr: "Türkiye · 24 Modül (58 Araç)" },
      title: { en: "Yargıtay HGK & 3rd Civil Chamber (TBK Art. 344)", tr: "Yargıtay HGK ve 3. HD — TBK m. 344 Kira Tespiti" },
      text: {
        en: "Using official Turkish legal sources (tr-legal-mcp: Mevzuat, Yargıtay, UYAP Bedesten, and Emsal), find recent Yargıtay General Assembly (HGK) and 3rd Civil Chamber precedents on rent determination lawsuits under Turkish Code of Obligations (6098 s. TBK) Article 344, and summarize them with verified case numbers and official links.",
        tr: "6098 sayılı Türk Borçlar Kanunu madde 344 kapsamındaki kira tespit davalarına ilişkin güncel Yargıtay Hukuk Genel Kurulu ve 3. Hukuk Dairesi emsal kararlarını bul, esas/karar numaraları ve resmî bağlantılarıyla özetle.",
      },
    },
    {
      tag: { en: "Multi-Tier Precedent · Switzerland", tr: "Çok Kademeli İçtihat · İsviçre" },
      title: { en: "Swiss OR Art. 97 Across Federal & Cantonal Courts", tr: "İsviçre OR m. 97 — Federal ve Kanton Kararları" },
      text: {
        en: "Using official Swiss sources (Fedlex SR 220 and Entscheidsuche), look up Swiss Code of Obligations OR Art. 97 and explain how the Swiss Federal Supreme Court (BGer) and cantonal appellate courts evaluate damages for breach of contract. Include direct official URLs for every decision cited.",
        tr: "Resmî İsviçre kaynaklarını (Fedlex SR 220 ve Entscheidsuche) kullanarak İsviçre Borçlar Kanunu OR m. 97 hükmünü getir; Federal Mahkeme (BGer) ile kanton istinaf mahkemelerinin sözleşmeye aykırılıktan doğan zararı nasıl değerlendirdiğini resmî bağlantılarla özetle.",
      },
    },
    {
      tag: { en: "Cross-Border Law · EU GDPR", tr: "Sınır Ötesi Hukuk · AB GDPR" },
      title: { en: "GDPR (CELEX:32016R0679) Art. 82 & CJEU Rulings", tr: "GDPR (CELEX:32016R0679) m. 82 ve ABAD Kararları" },
      text: {
        en: "Retrieve the official text of EU GDPR (CELEX:32016R0679) Article 82 on compensation for non-material damages, then search CJEU rulings (ECLI:EU:C:*) and German Federal Court of Justice (BGH) decisions interpreting the threshold for compensable harm. Provide official EUR-Lex and court URLs.",
        tr: "AB GDPR (CELEX:32016R0679) 82. maddesinin resmî metnini getir; ardından manevi tazminat eşiğine ilişkin ABAD (ECLI:EU:C:*) kararları ile Alman Federal Mahkemesi (BGH) kararlarını resmî EUR-Lex ve mahkeme bağlantılarıyla karşılaştır.",
      },
    },
  ];

  /* ------------------------------------------------------------------------
     Application State
     ------------------------------------------------------------------------ */
  const state = {
    lang: "en",
    theme: "light",
    os: "windows",
    activeDemo: "us",
    activeRegion: "all",
    searchQuery: "",
    selectedCodes: new Set(),
    activeApp: "claude-desktop",
    modalCode: null,
    domainsFilter: "",
    data: null,
  };

  /* ------------------------------------------------------------------------
     Utilities
     ------------------------------------------------------------------------ */
  function el(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function t(key, vars) {
    const dict = I18N[state.lang] || I18N.en;
    let val = dict[key] != null ? dict[key] : (I18N.en[key] || key);
    const total = state.data ? state.data.jurisdictions.length : 43;
    val = val.replace(/\{count\}/g, String(total));
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        val = val.replace(new RegExp("\\{" + k + "\\}", "g"), String(vars[k]));
      });
    }
    return val;
  }

  function safeStorageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_e) {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_e) {
      /* Ignore storage restrictions on file:// or private browsing */
    }
  }

  function encodeBase64Utf8(str) {
    const bytes = new TextEncoder().encode(str);
    let binary = "";
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return window.btoa(binary);
  }

  let toastTimer = null;
  function showToast(msg) {
    const node = el("toast");
    if (!node) return;
    node.textContent = msg;
    node.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      node.classList.remove("show");
    }, 2200);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () { showToast(t("copied_toast")); },
        function () { fallbackCopy(text); }
      );
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(t("copied_toast"));
    } catch (_e) {
      /* no-op */
    }
    document.body.removeChild(ta);
  }

  function getSelectedOrderedCodes() {
    if (!state.data) return [];
    const ordered = [];
    state.data.jurisdictions.forEach(function (j) {
      if (state.selectedCodes.has(j.code)) ordered.push(j.code);
    });
    return ordered;
  }

  function isAllSelected() {
    return Boolean(state.data && state.selectedCodes.size === state.data.jurisdictions.length);
  }

  function getCountriesArgValue() {
    const codes = getSelectedOrderedCodes();
    if (!codes.length) return "";
    if (isAllSelected()) return "all";
    return codes.join(",");
  }

  function countryDisplayName(j) {
    return state.lang === "tr" && j.name_tr ? j.name_tr : j.name;
  }

  /* ------------------------------------------------------------------------
     Config & Deep-Link Generators
     ------------------------------------------------------------------------ */
  function buildUnifiedServerConfig(countriesArg) {
    const args = ["--from", UNIFIED_REPO_GIT, "jurisatlas-mcp"];
    if (countriesArg && countriesArg !== "all") {
      args.push("--countries", countriesArg);
    } else {
      args.push("--countries", "all");
    }
    return {
      command: "uvx",
      args: args,
      env: {
        PYTHONIOENCODING: "utf-8",
      },
    };
  }

  function buildTurkeyCompanionConfig() {
    return {
      command: "uvx",
      args: ["--from", TR_ARCHIVE_URL, "tr-legal-mcp"],
      env: {
        PYTHONIOENCODING: "utf-8",
      },
    };
  }

  function buildCursorDeepLink(serverName, configObj) {
    const b64 = encodeBase64Utf8(JSON.stringify(configObj));
    return (
      "cursor://anysphere.cursor-deeplink/mcp/install?name=" +
      encodeURIComponent(serverName) +
      "&config=" +
      encodeURIComponent(b64)
    );
  }

  function buildVsCodeDeepLink(serverName, configObj) {
    const payload = {
      name: serverName,
      type: "stdio",
      command: configObj.command,
      args: configObj.args,
      env: configObj.env,
    };
    return "vscode:mcp/install?" + encodeURIComponent(JSON.stringify(payload));
  }

  function buildDeveloperSnippets(appId, countriesArg, hasTr) {
    const unified = buildUnifiedServerConfig(countriesArg || "all");
    const trComp = buildTurkeyCompanionConfig();
    const cliCountries = countriesArg || "all";
    const cliCmd = "uvx --from " + CLI_REPO_GIT + " jurisatlas --countries " + cliCountries;

    if (appId === "vscode") {
      const servers = {
        jurisatlas: Object.assign({ type: "stdio" }, unified),
      };
      if (hasTr) {
        servers["tr-legal-mcp"] = Object.assign({ type: "stdio" }, trComp);
      }
      return {
        path: state.os === "windows"
          ? "%APPDATA%\\Code\\User\\mcp.json"
          : "~/Library/Application Support/Code/User/mcp.json",
        config: JSON.stringify({ servers: servers }, null, 2),
        cli: cliCmd + " --clients vscode",
      };
    }

    if (appId === "codex") {
      const tomlArgs = unified.args.map(function (a) { return JSON.stringify(a); }).join(", ");
      let toml =
        "[mcp_servers.jurisatlas]\n" +
        'command = "uvx"\n' +
        "args = [" + tomlArgs + "]\n" +
        'env = { PYTHONIOENCODING = "utf-8" }\n';
      if (hasTr) {
        const trArgs = trComp.args.map(function (a) { return JSON.stringify(a); }).join(", ");
        toml +=
          "\n[mcp_servers.tr_legal_mcp]\n" +
          'command = "uvx"\n' +
          "args = [" + trArgs + "]\n" +
          'env = { PYTHONIOENCODING = "utf-8" }\n';
      }
      return {
        path: "~/.codex/config.toml",
        config: toml.trim(),
        cli: cliCmd + " --clients codex",
      };
    }

    const mcpServers = { jurisatlas: unified };
    if (hasTr) {
      mcpServers["tr-legal-mcp"] = trComp;
    }

    const pathMap = {
      "claude-desktop": state.os === "windows"
        ? "%APPDATA%\\Claude\\claude_desktop_config.json (or MSIX LocalCache)"
        : "~/Library/Application Support/Claude/claude_desktop_config.json",
      cursor: "~/.cursor/mcp.json",
      windsurf: "~/.codeium/windsurf/mcp_config.json",
      antigravity: "~/.gemini/antigravity/mcp_config.json",
      lmstudio: "~/.lmstudio/mcp.json",
    };

    return {
      path: pathMap[appId] || "mcp.json",
      config: JSON.stringify({ mcpServers: mcpServers }, null, 2),
      cli: cliCmd,
    };
  }

  /* ------------------------------------------------------------------------
     Renderers
     ------------------------------------------------------------------------ */
  function applyStaticTranslations() {
    document.documentElement.lang = state.lang;
    document.title = t("page_title");

    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      const key = node.getAttribute("data-i18n");
      if (!key) return;
      node.textContent = t(key);
    });

    const searchInput = el("country-search");
    if (searchInput) searchInput.placeholder = t("search_placeholder");

    const domFilter = el("domains-filter-input");
    if (domFilter) domFilter.placeholder = t("domains_filter_placeholder");

    const btnEn = el("lang-en");
    const btnTr = el("lang-tr");
    if (btnEn && btnTr) {
      btnEn.classList.toggle("active", state.lang === "en");
      btnEn.setAttribute("aria-pressed", String(state.lang === "en"));
      btnTr.classList.toggle("active", state.lang === "tr");
      btnTr.setAttribute("aria-pressed", String(state.lang === "tr"));
    }
  }

  function renderDemo() {
    const tabsContainer = el("demo-tabs");
    if (!tabsContainer) return;

    tabsContainer.innerHTML = DEMO_SCENARIOS.map(function (sc) {
      const isActive = sc.id === state.activeDemo;
      return (
        '<button type="button" role="tab" class="demo-tab-btn' + (isActive ? " active" : "") + '" ' +
        'aria-selected="' + String(isActive) + '" data-demo-id="' + escapeHtml(sc.id) + '">' +
        '<span class="demo-tab-code">' + escapeHtml(sc.code) + "</span>" +
        '<span class="demo-tab-meta"><strong>' + escapeHtml(sc.tab_title[state.lang]) + "</strong>" +
        "<span>" + escapeHtml(sc.tab_sub[state.lang]) + "</span></span>" +
        "</button>"
      );
    }).join("");

    const active = DEMO_SCENARIOS.find(function (s) { return s.id === state.activeDemo; }) || DEMO_SCENARIOS[0];
    el("demo-question-text").textContent = active.question[state.lang];
    el("demo-tool-call").textContent = active.tool_call;
    el("demo-status-badge").textContent = active.status;
    el("demo-source-tier").textContent = active.source_tier[state.lang];
    el("demo-court-tier").textContent = active.court_tier[state.lang];
    el("demo-answer-body").innerHTML = active.body_html[state.lang];
    el("demo-official-links").innerHTML = active.links.map(function (lnk) {
      return (
        '<a class="official-link-pill" href="' + escapeHtml(lnk.url) + '" target="_blank" rel="noopener noreferrer">' +
        escapeHtml(lnk.label) + " &nearr;</a>"
      );
    }).join("");

    el("demo-contrast-box").innerHTML =
      "<h3>" + escapeHtml(t("demo_contrast_title")) + "</h3>" +
      "<p>" + escapeHtml(t("demo_contrast_lead")) + "</p>" +
      '<div class="semantics-list">' +
      '<div class="semantic-item"><span class="status-chip status-verified">VERIFIED_OFFICIAL_RECORD</span><p>' + escapeHtml(t("demo_sem_verified")) + "</p></div>" +
      '<div class="semantic-item"><span class="status-chip status-unconfirmed">UNCONFIRMED_WEB_MATCH</span><p>' + escapeHtml(t("demo_sem_unconfirmed")) + "</p></div>" +
      '<div class="semantic-item"><span class="status-chip status-notfound">NOT_FOUND</span><p>' + escapeHtml(t("demo_sem_notfound")) + "</p></div>" +
      "</div>";
  }

  function renderPresetsAndRegions() {
    if (!state.data) return;

    const presetsEl = el("preset-buttons");
    const currentCodes = getSelectedOrderedCodes();
    const total = state.data.jurisdictions.length;

    presetsEl.innerHTML = state.data.presets.map(function (pr) {
      let label = state.lang === "tr" ? pr.label_tr : pr.label_en;
      if (pr.id === "all") {
        label = state.lang === "tr" ? "Tümü (" + total + ")" : "All " + total;
      }
      const isMatch = pr.codes[0] === "all"
        ? currentCodes.length === total
        : pr.codes.length === currentCodes.length && pr.codes.every(function (c) { return state.selectedCodes.has(c); });

      return (
        '<button type="button" class="preset-chip' + (isMatch ? " active" : "") + '" data-preset-id="' + escapeHtml(pr.id) + '">' +
        escapeHtml(label) +
        "</button>"
      );
    }).join("");

    const regionCounts = { all: total };
    state.data.jurisdictions.forEach(function (j) {
      regionCounts[j.region] = (regionCounts[j.region] || 0) + 1;
    });

    const regionsEl = el("region-filters");
    regionsEl.innerHTML = state.data.regions.map(function (reg) {
      const label = state.lang === "tr" ? reg.label_tr : reg.label_en;
      const count = regionCounts[reg.id] || 0;
      const isActive = state.activeRegion === reg.id;
      return (
        '<button type="button" class="filter-chip' + (isActive ? " active" : "") + '" data-region-id="' + escapeHtml(reg.id) + '" aria-pressed="' + String(isActive) + '">' +
        escapeHtml(label) + " (" + count + ")" +
        "</button>"
      );
    }).join("");
  }

  function renderCountryGrid() {
    if (!state.data) return;

    const grid = el("country-grid");
    const emptyState = el("empty-search-state");
    const q = state.searchQuery.trim().toLocaleLowerCase(state.lang === "tr" ? "tr" : "en");

    const filtered = state.data.jurisdictions.filter(function (j) {
      if (state.activeRegion !== "all" && j.region !== state.activeRegion) return false;
      if (!q) return true;
      const haystack = [
        j.code,
        j.name,
        j.name_tr || "",
        (j.aliases || []).join(" "),
        j.group,
        j.citation_example,
        j.legislation.name,
        j.caselaw.name,
        (j.courts || []).join(" "),
        j.court_hierarchy.tier_1_first_instance,
        j.court_hierarchy.tier_2_appellate_regional,
        j.court_hierarchy.tier_3_supreme_constitutional,
      ].join(" ").toLocaleLowerCase(state.lang === "tr" ? "tr" : "en");
      return haystack.indexOf(q) !== -1;
    });

    const total = state.data.jurisdictions.length;
    el("results-count-label").textContent = t("results_showing", { shown: filtered.length, total: total });

    const selCount = state.selectedCodes.size;
    if (selCount === 0) {
      el("selected-summary-text").textContent = t("selected_count_zero");
    } else if (selCount === total) {
      el("selected-summary-text").textContent = t("selected_count_all", { total: total });
    } else {
      const preview = getSelectedOrderedCodes().slice(0, 4).map(function (c) { return c.toUpperCase(); }).join(", ");
      const suffix = selCount > 4 ? " +" + (selCount - 4) : "";
      el("selected-summary-text").textContent = t("selected_count_some", { n: selCount }) + " (" + preview + suffix + ")";
    }

    if (!filtered.length) {
      grid.innerHTML = "";
      emptyState.classList.remove("hidden");
      return;
    }

    emptyState.classList.add("hidden");
    grid.innerHTML = filtered.map(function (j) {
      const isSelected = state.selectedCodes.has(j.code);
      const dispName = countryDisplayName(j);
      return (
        '<article class="country-card' + (isSelected ? " selected" : "") + '" role="listitem" tabindex="0" ' +
        'data-country-code="' + escapeHtml(j.code) + '" aria-checked="' + String(isSelected) + '">' +
        '<div class="country-card-top">' +
          '<div class="country-identity">' +
            '<span class="iso-badge">' + escapeHtml(j.code.toUpperCase()) + "</span>" +
            '<div style="min-width:0">' +
              '<div class="country-name" title="' + escapeHtml(dispName) + '">' + escapeHtml(dispName) + "</div>" +
              '<div class="country-group">' + escapeHtml(j.group) + "</div>" +
            "</div>" +
          "</div>" +
          '<span class="select-check" aria-hidden="true">&#10003;</span>' +
        "</div>" +
        '<div class="country-portals">' +
          '<div class="portal-line"><span class="portal-label">' + escapeHtml(t("portal_leg")) + ":</span> " + escapeHtml(j.legislation.name) + "</div>" +
          '<div class="portal-line"><span class="portal-label">' + escapeHtml(t("portal_case")) + ":</span> " + escapeHtml(j.caselaw.name) + "</div>" +
        "</div>" +
        '<div class="country-card-footer">' +
          '<button type="button" class="court-tiers-btn" data-inspect-code="' + escapeHtml(j.code) + '">' + escapeHtml(t("btn_court_tiers")) + "</button>" +
          '<span class="citation-mini" title="' + escapeHtml(j.citation_example) + '">' + escapeHtml(j.citation_example) + "</span>" +
        "</div>" +
        "</article>"
      );
    }).join("");
  }

  function renderAppPicker() {
    const container = el("app-picker");
    if (!container) return;

    container.innerHTML = AI_APPS.map(function (app) {
      const isActive = state.activeApp === app.id;
      return (
        '<button type="button" role="radio" aria-checked="' + String(isActive) + '" ' +
        'class="app-card' + (isActive ? " active" : "") + '" data-app-id="' + escapeHtml(app.id) + '">' +
        '<div class="app-card-head">' +
          '<span class="app-name">' + escapeHtml(app.name) + "</span>" +
          '<span class="app-badge' + (app.badgeBest ? " app-badge-best" : "") + '">' + escapeHtml(app.badge[state.lang]) + "</span>" +
        "</div>" +
        '<span class="app-desc">' + escapeHtml(app.desc[state.lang]) + "</span>" +
        "</button>"
      );
    }).join("");
  }

  function renderSetupOutput() {
    const chipsBar = el("setup-selected-chips");
    const bodyEl = el("setup-dynamic-body");
    const popupDrawer = el("security-popup-details");
    const codes = getSelectedOrderedCodes();
    const countriesArg = getCountriesArgValue();
    const hasTr = state.selectedCodes.has("tr");
    const isTrLang = state.lang === "tr";

    // Sync OS toggle buttons
    el("os-windows-btn").classList.toggle("active", state.os === "windows");
    el("os-windows-btn").setAttribute("aria-pressed", String(state.os === "windows"));
    el("os-macos-btn").classList.toggle("active", state.os === "macos");
    el("os-macos-btn").setAttribute("aria-pressed", String(state.os === "macos"));

    if (!codes.length) {
      chipsBar.innerHTML = '<span style="color:var(--amber);font-weight:600">' + escapeHtml(t("setup_none_selected")) + "</span>";
      bodyEl.innerHTML = '<div class="callout-box">' + escapeHtml(t("setup_none_selected")) + "</div>";
      el("dev-config-path").textContent = "—";
      el("dev-config-code").textContent = isTrLang
        ? "// Yapılandırma üretmek için Adım 1'den en az bir yargı çevresi seçin."
        : "// Select at least one jurisdiction in Step 1 above to generate configuration.";
      el("dev-cli-code").textContent = isTrLang
        ? "# Adım 1'den en az bir yargı çevresi seçin (veya Tümünü Seç)."
        : "# Select at least one jurisdiction in Step 1 above (or click Select All).";
      return;
    }

    // Selected chips bar
    const chipHtml = isAllSelected()
      ? '<span class="selected-chip-pill">' + escapeHtml(t("selected_count_all", { total: codes.length })) + " (all)</span>"
      : codes.slice(0, 12).map(function (c) {
          return '<span class="selected-chip-pill">' + escapeHtml(c.toUpperCase()) + "</span>";
        }).join("") +
        (codes.length > 12 ? '<span class="selected-chip-pill">+' + (codes.length - 12) + "</span>" : "");

    chipsBar.innerHTML =
      '<span class="toolbar-label">' + escapeHtml(t("setup_selected_prefix")) + "</span>" +
      chipHtml +
      '<span class="selected-chip-pill" style="margin-left:auto">' + escapeHtml(t("setup_github_source")) + "</span>";

    // Show OS SmartScreen/Gatekeeper drawer
    if (popupDrawer) {
      popupDrawer.classList.remove("hidden");
    }

    const unifiedCfg = buildUnifiedServerConfig(countriesArg);
    const isWin = state.os === "windows";
    const osLauncher = isWin ? "Click_Here_To_Install_Windows.bat" : "Click_Here_To_Install_Mac.command";
    const primaryInstallerUrl = isWin ? WIN_INSTALLER_DIRECT_URL : MAC_INSTALLER_DIRECT_URL;
    const secondaryInstallerUrl = isWin ? MAC_INSTALLER_DIRECT_URL : WIN_INSTALLER_DIRECT_URL;
    const fallbackWizardLabel = isWin
      ? (isTrLang ? "Yedek: Tek Dosya Windows Kurulum (.bat)" : "Fallback: 1-File Windows Installer (.bat)")
      : (isTrLang ? "Yedek: Tek Dosya macOS Kurulum (.command)" : "Fallback: 1-File macOS Installer (.command)");

    // Only mention optional extended tr-legal-mcp package discreetly when user specifically selected TR (not on All 43)
    const showTrAddon = hasTr && countriesArg !== "all";
    const trNoticeHtml = showTrAddon
      ? '<p class="builder-step-sub" style="margin-top:0.85rem">' +
        (isTrLang
          ? 'İsteğe bağlı ek paket: Türkiye için 24 uzman kurum modülünü ayrıca kurmak isterseniz <a href="' + TR_MCPB_DOWNLOAD_URL + '" target="_blank" rel="noopener noreferrer">tr-legal-mcp.mcpb</a> dosyasını kullanabilirsiniz.'
          : 'Optional extended suite: for all 24 specialized Turkish court &amp; regulatory modules, you can also add <a href="' + TR_MCPB_DOWNLOAD_URL + '" target="_blank" rel="noopener noreferrer">tr-legal-mcp.mcpb</a>.') +
        "</p>"
      : "";

    let html = "";

    if (state.activeApp === "claude-desktop") {
      html =
        '<div class="setup-hero-panel">' +
        "<h4>" + (isTrLang ? "Claude Desktop — Tek Tık .mcpb Uzantı Kurulumu" : "Claude Desktop — One-Click .mcpb Extension Install") + "</h4>" +
        "<p>" + (isTrLang
          ? "Kod satırı yok, yapılandırma dosyası düzenleme yok. Resmî uzantı paketini indirip Claude Desktop içine bırakmanız yeterli."
          : "No terminal windows and no JSON files to edit. Download the official extension package and drop it straight into Claude Desktop.") + "</p>" +
        '<div class="setup-cta-row">' +
          '<a class="btn btn-primary btn-lg" href="' + MCPB_DOWNLOAD_URL + '" target="_blank" rel="noopener noreferrer">' +
          (isTrLang ? "jurisatlas-mcp.mcpb İndir (Birleşik Uzantı)" : "Download jurisatlas-mcp.mcpb (One-Click Extension)") + "</a>" +
          '<a class="btn btn-subtle" href="' + primaryInstallerUrl + '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(fallbackWizardLabel) + "</a>" +
        "</div>" +
        '<ol class="visual-steps">' +
          '<li class="visual-step"><span class="visual-step-num">1</span><strong>' +
          (isTrLang ? "Uzantıyı İndirin ve Sürükleyip Bırakın" : "Download &amp; Drag-and-Drop") + "</strong><p>" +
          (isTrLang
            ? "İndirilen <code>jurisatlas-mcp.mcpb</code> dosyasına çift tıklayın veya Claude Desktop → Ayarlar → Uzantılar penceresinin üzerine bırakın."
            : "Double-click the downloaded <code>jurisatlas-mcp.mcpb</code> file, or drag it onto Claude Desktop &rarr; Settings &rarr; Extensions.") + "</p></li>" +
          '<li class="visual-step"><span class="visual-step-num">2</span><strong>' +
          (countriesArg === "all"
            ? (isTrLang ? "Claude Desktop'ı Yeniden Başlatın" : "Restart Claude Desktop")
            : (isTrLang ? "Ülke Seçiminizi Girin ve Yeniden Başlatın" : "Enter Selected Countries &amp; Restart")) + "</strong><p>" +
          (countriesArg === "all"
            ? (isTrLang
                ? "Uzantı tüm 43 yargı çevresi açık olacak şekilde hazırdır; ek bir kod girmeden Claude Desktop'ı yeniden başlatıp hemen kullanabilirsiniz."
                : "The extension defaults to all 43 jurisdictions automatically — no extra codes to paste. Restart Claude Desktop and start asking legal questions.")
            : (isTrLang
                ? "Sadece seçtiğiniz ülkelerle sınırlandırmak isterseniz uzantı ayarlarındaki ülkeler kutusuna şu seçimi yapıştırıp yeniden başlatın:"
                : "To limit the extension strictly to your chosen countries, paste this list into the extension's Countries setting and restart Claude Desktop:") +
              '<br/><span class="codes-copy-box"><span>' + escapeHtml(countriesArg) + '</span><button type="button" class="btn btn-subtle btn-xs" data-copy-value="' + escapeHtml(countriesArg) + '">' + escapeHtml(t("btn_copy_codes")) + "</button></span>") +
          "</p></li>" +
        "</ol>" +
        trNoticeHtml +
        "</div>";
    } else if (state.activeApp === "cursor") {
      const cursorUrl = buildCursorDeepLink("jurisatlas", unifiedCfg);
      html =
        '<div class="setup-hero-panel">' +
        "<h4>" + (isTrLang ? "Cursor — Tek Tık Otomatik Kurulum Bağlantısı" : "Cursor — One-Click Deep-Link Install") + "</h4>" +
        "<p>" + (isTrLang
          ? "Aşağıdaki düğme seçtiğiniz yargı çevreleriyle (<code>--countries " + escapeHtml(countriesArg) + "</code>) doğrudan Cursor MCP ayarını açar."
          : "Clicking the button below opens Cursor directly with your selected jurisdictions (<code>--countries " + escapeHtml(countriesArg) + "</code>) pre-filled.") + "</p>" +
        '<div class="setup-cta-row">' +
          '<a class="btn btn-primary btn-lg" href="' + escapeHtml(cursorUrl) + '">' +
          (isTrLang ? "Cursor'a Tek Tıkla Kur (JurisAtlas)" : "Install JurisAtlas in Cursor (1-Click)") + "</a>" +
          '<a class="btn btn-subtle" href="' + primaryInstallerUrl + '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(fallbackWizardLabel) + "</a>" +
        "</div>" +
        '<ol class="visual-steps">' +
          '<li class="visual-step"><span class="visual-step-num">1</span><strong>' +
          (isTrLang ? "Kurulum Düğmesine Tıklayın" : "Click the Install Button") + "</strong><p>" +
          (isTrLang ? "Tarayıcınız Cursor uygulamasını açmak için onay istediğinde \"Aç\" seçeneğine tıklayın." : "Allow your browser to open Cursor when prompted.") + "</p></li>" +
          '<li class="visual-step"><span class="visual-step-num">2</span><strong>' +
          (isTrLang ? "Cursor İçinde Onaylayın" : "Confirm Inside Cursor") + "</strong><p>" +
          (isTrLang ? "Cursor MCP ekranında Install düğmesine tıklayın — 7 resmî hukuk aracı anında aktif olur." : "Click Install in Cursor's MCP prompt — all 7 unified legal research tools become ready immediately.") + "</p></li>" +
        "</ol>" +
        trNoticeHtml +
        "</div>";
    } else if (state.activeApp === "vscode") {
      const vscodeUrl = buildVsCodeDeepLink("jurisatlas", unifiedCfg);
      html =
        '<div class="setup-hero-panel">' +
        "<h4>" + (isTrLang ? "VS Code — Tek Tık Yerleşik MCP Kurulumu" : "VS Code — One-Click Native MCP Install") + "</h4>" +
        "<p>" + (isTrLang
          ? "VS Code ve GitHub Copilot'un resmî <code>stdio</code> şemasıyla seçili yargı çevrelerinizi tek tıkla ekleyin."
          : "Installs directly into VS Code (and GitHub Copilot Chat) using VS Code's official <code>stdio</code> MCP schema.") + "</p>" +
        '<div class="setup-cta-row">' +
          '<a class="btn btn-primary btn-lg" href="' + escapeHtml(vscodeUrl) + '">' +
          (isTrLang ? "VS Code'a Tek Tıkla Kur (JurisAtlas)" : "Install JurisAtlas in VS Code (1-Click)") + "</a>" +
          '<a class="btn btn-subtle" href="' + primaryInstallerUrl + '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(fallbackWizardLabel) + "</a>" +
        "</div>" +
        '<ol class="visual-steps">' +
          '<li class="visual-step"><span class="visual-step-num">1</span><strong>' +
          (isTrLang ? "VS Code Bağlantısını Açın" : "Open the VS Code Link") + "</strong><p>" +
          (isTrLang ? "Tarayıcı onayında Visual Studio Code'u açın; yapılandırma önizlemesi otomatik açılır." : "Approve opening Visual Studio Code; the pre-filled MCP server prompt opens automatically.") + "</p></li>" +
          '<li class="visual-step"><span class="visual-step-num">2</span><strong>' +
          (isTrLang ? "Install Server'a Tıklayın" : "Click Install Server") + "</strong><p>" +
          (isTrLang ? "VS Code yerel <code>mcp.json</code> dosyanıza <code>\"type\": \"stdio\"</code> kaydını güvenle ekler." : "VS Code writes the clean <code>\"type\": \"stdio\"</code> entry to your user MCP config automatically.") + "</p></li>" +
        "</ol>" +
        trNoticeHtml +
        "</div>";
    } else {
      const appObj = AI_APPS.find(function (a) { return a.id === state.activeApp; });
      const appName = appObj ? appObj.name : "Desktop AI";
      const primaryBtnText = isWin
        ? (isTrLang ? "Windows Kurulumunu İndir (Click_Here_To_Install_Windows.bat)" : "Download Windows Installer (Click_Here_To_Install_Windows.bat)")
        : (isTrLang ? "macOS Kurulumunu İndir (Click_Here_To_Install_Mac.command)" : "Download macOS Installer (Click_Here_To_Install_Mac.command)");
      const secondaryBtnText = isWin
        ? (isTrLang ? "macOS Sürümü (.command)" : "macOS Installer (.command)")
        : (isTrLang ? "Windows Sürümü (.bat)" : "Windows Installer (.bat)");
      html =
        '<div class="setup-hero-panel">' +
        "<h4>" + escapeHtml(appName) + " — " + (isTrLang ? "Tek Dosya Görsel Kurulum Sihirbazı (" + (isWin ? "Windows" : "macOS") + ")" : "1-File Visual Setup Wizard (" + (isWin ? "Windows" : "macOS") + ")") + "</h4>" +
        "<p>" + (isTrLang
          ? "<strong>ZIP ayıklama gerekmez:</strong> tek kurulum dosyasını indirip çift tıklayın; gerekli dosyaları arka planda GitHub'dan otomatik çeker, <strong>" + escapeHtml(appName) + "</strong> uygulamanızı algılar, tarih damgalı yedek alır ve tek tıkla kaldırılabilir biçimde bağlar."
          : "<strong>No ZIP extraction needed:</strong> download and double-click one file — it automatically fetches required files from GitHub in the background, detects <strong>" + escapeHtml(appName) + "</strong>, creates a timestamped config backup, and supports 1-click uninstall.") + "</p>" +
        '<div class="setup-cta-row">' +
          '<a class="btn btn-primary btn-lg" href="' + primaryInstallerUrl + '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(primaryBtnText) + "</a>" +
          '<a class="btn btn-secondary" href="' + secondaryInstallerUrl + '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(secondaryBtnText) + "</a>" +
          '<a class="btn btn-subtle" href="' + CLI_FULL_ZIP_URL + '" target="_blank" rel="noopener noreferrer">' +
          (isTrLang ? "İsteğe Bağlı: Tam ZIP" : "Optional: Full ZIP") + "</a>" +
        "</div>" +
        '<ol class="visual-steps">' +
          '<li class="visual-step"><span class="visual-step-num">1</span><strong>' +
          (isTrLang ? "Tek Dosyayı İndirin ve Çift Tıklayın (ZIP Gerekmez)" : "Download &amp; Double-Click One File (No ZIP Needed)") + "</strong><p>" +
          (isTrLang
            ? "<code>" + escapeHtml(osLauncher) + "</code> dosyasına doğrudan çift tıklayın — tüm gerekli dosyalar arka planda GitHub'dan otomatik indirilir ve görsel kurulum penceresi açılır."
            : "Double-click <code>" + escapeHtml(osLauncher) + "</code> directly — all required files download automatically from GitHub in the background and the visual setup window opens.") + "</p></li>" +
          '<li class="visual-step"><span class="visual-step-num">2</span><strong>' +
          (isTrLang ? "Ülkelerinizi ve " + escapeHtml(appName) + " Seçin" : "Select Countries &amp; " + escapeHtml(appName)) + "</strong><p>" +
          (isTrLang
            ? "Açılan görsel pencerede seçili ülkelerinizi işaretleyin (<code>" + escapeHtml(countriesArg) + "</code>) ve Install'a basın."
            : "Choose your jurisdictions (<code>" + escapeHtml(countriesArg) + "</code>) in the window and click Install.") + "</p></li>" +
          '<li class="visual-step"><span class="visual-step-num">3</span><strong>' +
          (isTrLang ? escapeHtml(appName) + " Uygulamasını Yeniden Başlatın" : "Restart " + escapeHtml(appName)) + "</strong><p>" +
          (isTrLang
            ? "Uygulamayı kapatıp açtıktan sonra aşağıdaki hazır hukuk istemlerinden biriyle hemen test edin."
            : "Close and reopen the app, then paste any starter legal prompt below to verify your connection.") + "</p></li>" +
        "</ol>" +
        trNoticeHtml +
        "</div>";
    }

    bodyEl.innerHTML = html;

    // Update collapsible Developer drawer contents (remains collapsed unless user opens it)
    const dev = buildDeveloperSnippets(state.activeApp, countriesArg, hasTr);
    el("dev-config-path").textContent = dev.path;
    el("dev-config-code").textContent = dev.config;
    el("dev-cli-code").textContent = dev.cli;
  }

  function renderPrompts() {
    const grid = el("prompts-grid");
    if (!grid) return;

    grid.innerHTML = STARTER_PROMPTS.map(function (p, idx) {
      return (
        '<article class="prompt-card">' +
          '<span class="prompt-tag">' + escapeHtml(p.tag[state.lang]) + "</span>" +
          "<h3>" + escapeHtml(p.title[state.lang]) + "</h3>" +
          '<blockquote class="prompt-quote">' + escapeHtml(p.text[state.lang]).replace(/\n/g, "<br/>") + "</blockquote>" +
          '<div><button type="button" class="btn btn-secondary btn-sm" data-copy-prompt-index="' + idx + '">' +
          escapeHtml(t("btn_copy_prompt")) + "</button></div>" +
        "</article>"
      );
    }).join("");
  }

  function renderDomainsAllowlist() {
    if (!state.data) return;

    const uniqueDomains = [];
    const seen = new Set();
    state.data.jurisdictions.forEach(function (j) {
      (j.domains || []).forEach(function (d) {
        const clean = String(d).toLowerCase().trim();
        if (clean && !seen.has(clean)) {
          seen.add(clean);
          uniqueDomains.push(clean);
        }
      });
    });
    uniqueDomains.sort();

    el("domains-count-badge").textContent = t("domains_count", { n: uniqueDomains.length });

    const q = state.domainsFilter.trim().toLowerCase();
    const filtered = q
      ? uniqueDomains.filter(function (d) { return d.indexOf(q) !== -1; })
      : uniqueDomains;

    el("domains-list").innerHTML = filtered.map(function (d) {
      return '<span class="domain-pill">' + escapeHtml(d) + "</span>";
    }).join("");
  }

  function openCourtModal(code) {
    if (!state.data) return;
    const j = state.data.jurisdictions.find(function (item) { return item.code === code; });
    if (!j) return;

    state.modalCode = code;
    const modal = el("court-modal");
    const dispName = countryDisplayName(j);
    el("court-modal-title").textContent = dispName + " (" + j.code.toUpperCase() + ")";

    let extraModulesHtml = "";
    if (j.companion_package && Array.isArray(j.companion_package.modules)) {
      extraModulesHtml =
        '<div class="tier-box">' +
        '<div class="tier-box-label">' + escapeHtml(t("modal_tr_modules")) + "</div>" +
        "<p>" + escapeHtml(j.companion_package.modules.join(" · ")) + "</p>" +
        "</div>";
    }

    el("court-modal-body").innerHTML =
      '<div class="tier-box">' +
        '<div class="tier-box-label">' + escapeHtml(t("modal_tier3")) + "</div>" +
        "<p>" + escapeHtml(j.court_hierarchy.tier_3_supreme_constitutional) + "</p>" +
      "</div>" +
      '<div class="tier-box">' +
        '<div class="tier-box-label">' + escapeHtml(t("modal_tier2")) + "</div>" +
        "<p>" + escapeHtml(j.court_hierarchy.tier_2_appellate_regional) + "</p>" +
      "</div>" +
      '<div class="tier-box">' +
        '<div class="tier-box-label">' + escapeHtml(t("modal_tier1")) + "</div>" +
        "<p>" + escapeHtml(j.court_hierarchy.tier_1_first_instance) + "</p>" +
      "</div>" +
      extraModulesHtml +
      '<div class="tier-box">' +
        '<div class="tier-box-label">' + escapeHtml(t("modal_portals")) + "</div>" +
        '<p><a href="' + escapeHtml(j.legislation.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(j.legislation.name) + " &nearr;</a></p>" +
        '<p style="margin-top:6px"><a href="' + escapeHtml(j.caselaw.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(j.caselaw.name) + " &nearr;</a></p>" +
      "</div>" +
      '<div class="tier-box">' +
        '<div class="tier-box-label">' + escapeHtml(t("modal_citation")) + "</div>" +
        "<p><code>" + escapeHtml(j.citation_example) + "</code></p>" +
        '<p style="margin-top:8px"><a href="' + escapeHtml(j.repo_url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t("modal_repo_link")) + " (" + escapeHtml(j.repo) + ") &nearr;</a></p>" +
      "</div>";

    const toggleBtn = el("court-modal-toggle-select");
    toggleBtn.textContent = state.selectedCodes.has(code) ? t("modal_deselect") : t("modal_select");

    modal.classList.remove("hidden");
    el("court-modal-close").focus();
  }

  function closeCourtModal() {
    state.modalCode = null;
    el("court-modal").classList.add("hidden");
  }

  function renderAll() {
    applyStaticTranslations();
    renderDemo();
    renderPresetsAndRegions();
    renderCountryGrid();
    renderAppPicker();
    renderSetupOutput();
    renderPrompts();
    renderDomainsAllowlist();
  }

  /* ------------------------------------------------------------------------
     Event Wiring
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Language toggle
    el("lang-en").addEventListener("click", function () {
      if (state.lang === "en") return;
      state.lang = "en";
      safeStorageSet("jurisatlas-lang", "en");
      renderAll();
    });

    el("lang-tr").addEventListener("click", function () {
      if (state.lang === "tr") return;
      state.lang = "tr";
      safeStorageSet("jurisatlas-lang", "tr");
      renderAll();
    });

    // Theme toggle
    el("theme-toggle").addEventListener("click", function () {
      state.theme = state.theme === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", state.theme);
      el("theme-toggle").setAttribute("aria-pressed", String(state.theme === "dark"));
      safeStorageSet("jurisatlas-theme", state.theme);
    });

    // Mobile menu
    const menuBtn = el("mobile-menu-btn");
    const navLinks = el("nav-links");
    menuBtn.addEventListener("click", function () {
      const open = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    navLinks.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });

    // Demo scenario tabs
    el("demo-tabs").addEventListener("click", function (e) {
      const btn = e.target.closest("[data-demo-id]");
      if (!btn) return;
      state.activeDemo = btn.getAttribute("data-demo-id");
      renderDemo();
    });

    // Search
    const searchInput = el("country-search");
    const clearSearchBtn = el("search-clear-btn");
    searchInput.addEventListener("input", function () {
      state.searchQuery = searchInput.value;
      clearSearchBtn.classList.toggle("hidden", !state.searchQuery);
      renderCountryGrid();
    });
    clearSearchBtn.addEventListener("click", function () {
      state.searchQuery = "";
      searchInput.value = "";
      clearSearchBtn.classList.add("hidden");
      renderCountryGrid();
      searchInput.focus();
    });

    // Reset filters
    el("btn-reset-filters").addEventListener("click", function () {
      state.searchQuery = "";
      state.activeRegion = "all";
      searchInput.value = "";
      clearSearchBtn.classList.add("hidden");
      renderPresetsAndRegions();
      renderCountryGrid();
    });

    // Select All / Clear
    el("btn-select-all").addEventListener("click", function () {
      if (!state.data) return;
      state.data.jurisdictions.forEach(function (j) { state.selectedCodes.add(j.code); });
      renderPresetsAndRegions();
      renderCountryGrid();
      renderSetupOutput();
    });

    el("btn-clear-selection").addEventListener("click", function () {
      state.selectedCodes.clear();
      renderPresetsAndRegions();
      renderCountryGrid();
      renderSetupOutput();
    });

    // Regional presets
    el("preset-buttons").addEventListener("click", function (e) {
      const btn = e.target.closest("[data-preset-id]");
      if (!btn || !state.data) return;
      const presetId = btn.getAttribute("data-preset-id");
      const preset = state.data.presets.find(function (p) { return p.id === presetId; });
      if (!preset) return;
      state.selectedCodes.clear();
      if (preset.codes[0] === "all") {
        state.data.jurisdictions.forEach(function (j) { state.selectedCodes.add(j.code); });
      } else {
        preset.codes.forEach(function (c) { state.selectedCodes.add(c); });
      }
      renderPresetsAndRegions();
      renderCountryGrid();
      renderSetupOutput();
    });

    // Region filter chips
    el("region-filters").addEventListener("click", function (e) {
      const btn = e.target.closest("[data-region-id]");
      if (!btn) return;
      state.activeRegion = btn.getAttribute("data-region-id");
      renderPresetsAndRegions();
      renderCountryGrid();
    });

    // Country cards click & keyboard selection + inspect modal
    const countryGrid = el("country-grid");
    countryGrid.addEventListener("click", function (e) {
      const inspectBtn = e.target.closest("[data-inspect-code]");
      if (inspectBtn) {
        e.stopPropagation();
        openCourtModal(inspectBtn.getAttribute("data-inspect-code"));
        return;
      }
      const card = e.target.closest("[data-country-code]");
      if (!card) return;
      const code = card.getAttribute("data-country-code");
      if (state.selectedCodes.has(code)) {
        state.selectedCodes.delete(code);
      } else {
        state.selectedCodes.add(code);
      }
      renderPresetsAndRegions();
      renderCountryGrid();
      renderSetupOutput();
    });

    countryGrid.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      if (e.target.closest("[data-inspect-code]")) return;
      const card = e.target.closest("[data-country-code]");
      if (!card) return;
      e.preventDefault();
      card.click();
    });

    // AI Application Picker
    el("app-picker").addEventListener("click", function (e) {
      const btn = e.target.closest("[data-app-id]");
      if (!btn) return;
      state.activeApp = btn.getAttribute("data-app-id");
      renderAppPicker();
      renderSetupOutput();
    });

    // OS Switch
    el("os-windows-btn").addEventListener("click", function () {
      state.os = "windows";
      renderSetupOutput();
    });
    el("os-macos-btn").addEventListener("click", function () {
      state.os = "macos";
      renderSetupOutput();
    });

    // Delegated copy buttons inside Step 3 & Prompts
    document.addEventListener("click", function (e) {
      const copyValBtn = e.target.closest("[data-copy-value]");
      if (copyValBtn) {
        copyText(copyValBtn.getAttribute("data-copy-value"));
        return;
      }
      const copyPromptBtn = e.target.closest("[data-copy-prompt-index]");
      if (copyPromptBtn) {
        const idx = Number(copyPromptBtn.getAttribute("data-copy-prompt-index"));
        if (STARTER_PROMPTS[idx]) {
          copyText(STARTER_PROMPTS[idx].text[state.lang]);
        }
      }
    });

    // Developer Drawer Copy buttons
    el("btn-copy-dev-config").addEventListener("click", function () {
      const txt = el("dev-config-code").textContent;
      if (txt) copyText(txt);
    });
    el("btn-copy-dev-cli").addEventListener("click", function () {
      const txt = el("dev-cli-code").textContent;
      if (txt) copyText(txt);
    });

    // Domains allowlist filter
    el("domains-filter-input").addEventListener("input", function (e) {
      state.domainsFilter = e.target.value;
      renderDomainsAllowlist();
    });

    // Modal close & select toggle
    el("court-modal-close").addEventListener("click", closeCourtModal);
    el("court-modal").addEventListener("click", function (e) {
      if (e.target === el("court-modal")) closeCourtModal();
    });
    el("court-modal-toggle-select").addEventListener("click", function () {
      if (!state.modalCode) return;
      if (state.selectedCodes.has(state.modalCode)) {
        state.selectedCodes.delete(state.modalCode);
      } else {
        state.selectedCodes.add(state.modalCode);
      }
      renderPresetsAndRegions();
      renderCountryGrid();
      renderSetupOutput();
      closeCourtModal();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && state.modalCode) {
        closeCourtModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Data Loading (HTTP fetch with seamless file:// offline fallback)
     ------------------------------------------------------------------------ */
  function loadJurisdictionData() {
    if (window.location.protocol === "file:") {
      return Promise.resolve(OFFLINE_JURISDICTION_DATA);
    }
    return fetch("./data/jurisdictions.json", { cache: "no-cache" })
      .then(function (resp) {
        if (!resp.ok) throw new Error("HTTP " + resp.status);
        return resp.json();
      })
      .catch(function () {
        return OFFLINE_JURISDICTION_DATA;
      });
  }

  function initPreferences() {
    const savedTheme = safeStorageGet("jurisatlas-theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      state.theme = savedTheme;
    }
    document.documentElement.setAttribute("data-theme", state.theme);
    const themeBtn = el("theme-toggle");
    if (themeBtn) themeBtn.setAttribute("aria-pressed", String(state.theme === "dark"));

    const savedLang = safeStorageGet("jurisatlas-lang");
    if (savedLang === "tr" || savedLang === "en") {
      state.lang = savedLang;
    }

    const ua = (navigator.userAgent || "").toLowerCase();
    if (ua.indexOf("mac os") !== -1 || ua.indexOf("macintosh") !== -1) {
      state.os = "macos";
    } else {
      state.os = "windows";
    }
  }

  function bootstrap() {
    initPreferences();
    bindEvents();
    loadJurisdictionData().then(function (dataset) {
      state.data = dataset;
      renderAll();
    });
  }

  /* Synced canonical fallback for direct file:// opening (professor demo) */
  const OFFLINE_JURISDICTION_DATA = {"schema_version":"2.0.0","generated_from":["generate_36_lexatlas_mcps.py","court_hierarchies.py"],"extensibility_note":"Data-driven registry for all 43 JurisAtlas jurisdictions (including Türkiye / tr with 24 judicial & regulatory modules). To add another jurisdiction, append one object to the jurisdictions array.","regions":[{"id":"all","label_en":"All","label_tr":"Tümü"},{"id":"common_law_eu","label_en":"Common Law & EU","label_tr":"Common Law ve AB"},{"id":"eu_member","label_en":"EU Member States","label_tr":"AB Üye Devletleri"},{"id":"efta_alpine","label_en":"EFTA & Alpine","label_tr":"EFTA ve Alp Ülkeleri"},{"id":"western_balkans","label_en":"Western Balkans","label_tr":"Batı Balkanlar"},{"id":"turkiye","label_en":"Türkiye","label_tr":"Türkiye"}],"presets":[{"id":"common_law","label_en":"Common Law","label_tr":"Common Law","codes":["uk","us","au","nz","ie"]},{"id":"eu_uk_ch","label_en":"EU + UK + CH","label_tr":"AB + BK + İsviçre","codes":["eu","uk","ch"]},{"id":"dach","label_en":"DACH","label_tr":"DACH (DE/AT/CH)","codes":["de","at","ch"]},{"id":"nordics","label_en":"Nordics","label_tr":"İskandinavya","codes":["no","se","fi","dk","is"]},{"id":"western_balkans","label_en":"Western Balkans","label_tr":"Batı Balkanlar","codes":["ba","rs","me","mk","xk","al"]},{"id":"tr_eu","label_en":"Türkiye + EU","label_tr":"Türkiye + AB","codes":["tr","eu"]},{"id":"all","label_en":"All 43","label_tr":"Tümü (43)","codes":["all"]}],"jurisdictions":[{"code":"us","repo":"us-legal-mcp","name":"United States","name_tr":"Amerika Birleşik Devletleri","region":"common_law_eu","group":"Common Law","citation_example":"42 U.S.C. § 1983, 17 U.S.C. § 107, 410 U.S. 113, or 21 C.F.R. § 314.50","legislation":{"name":"United States Code (uscode.house.gov/browse.html) & Electronic Code of Federal Regulations (eCFR API)","url":"https://uscode.house.gov/browse.html"},"caselaw":{"name":"CourtListener REST API v4 (Free Law Project - Federal & 50 States)","url":"https://www.courtlistener.com/api/rest/v4/search/"},"courts":["scotus (US Supreme Court)","ca1..ca11, cadc, cafc (Federal Circuit Courts)","State Supreme Courts (50 States)"],"court_hierarchy":{"tier_1_first_instance":"94 U.S. Federal District Courts, U.S. Bankruptcy Courts, U.S. Court of International Trade & State Trial/Superior Courts","tier_2_appellate_regional":"13 U.S. Circuit Courts of Appeals (1st–11th, D.C., Federal Circuit) & 50 State Intermediate Appellate Courts","tier_3_supreme_constitutional":"Supreme Court of the United States (SCOTUS) & 50 State Supreme Courts / Courts of Last Resort","tiered_database_name":"CourtListener / Free Law Project Multi-Tier Federal & State Database (courtlistener.com)","tiered_database_url":"https://www.courtlistener.com/api/rest/v4/search/"},"domains":["uscode.house.gov","www.courtlistener.com"],"repo_url":"https://github.com/jurisatlas/us-legal-mcp"},{"code":"eu","repo":"eu-legal-mcp","name":"European Union & ECHR","name_tr":"Avrupa Birliği ve AİHM","region":"common_law_eu","group":"European Union Supranational","citation_example":"ECLI:EU:C:2023:123 or CELEX:32016R0679 (GDPR)","legislation":{"name":"EUR-Lex CELLAR REST/SPARQL API (EU Regulations, Directives, Decisions)","url":"https://publications.europa.eu/webapi/rdf/sparql"},"caselaw":{"name":"CURIA (CJEU / General Court) & ECHR HUDOC API","url":"https://hudoc.echr.coe.int/app/query/results"},"courts":["CJEU (Court of Justice)","EGC (General Court)","ECHR Grand Chamber & Chambers"],"court_hierarchy":{"tier_1_first_instance":"National First-Instance Referring Courts (Article 267 TFEU Preliminary References) & EU Specialized Chambers","tier_2_appellate_regional":"General Court of the European Union (EGC — ECLI:EU:T:*)","tier_3_supreme_constitutional":"Court of Justice of the European Union (CJEU — ECLI:EU:C:*) & European Court of Human Rights (ECHR)","tiered_database_name":"EUR-Lex CELLAR SPARQL & InfoCuria / ECHR HUDOC","tiered_database_url":"https://curia.europa.eu"},"domains":["publications.europa.eu","hudoc.echr.coe.int","curia.europa.eu"],"repo_url":"https://github.com/jurisatlas/eu-legal-mcp"},{"code":"nz","repo":"nz-legal-mcp","name":"New Zealand","name_tr":"Yeni Zelanda","region":"common_law_eu","group":"Common Law","citation_example":"[2024] NZSC 5 or [2023] NZCA 120","legislation":{"name":"New Zealand Legislation (legislation.govt.nz)","url":"https://www.legislation.govt.nz"},"caselaw":{"name":"Courts of New Zealand (courtsofnz.govt.nz) & NZLII","url":"https://www.courtsofnz.govt.nz"},"courts":["NZSC (Supreme Court)","NZCA (Court of Appeal)","NZHC (High Court)"],"court_hierarchy":{"tier_1_first_instance":"District Court of New Zealand (NZDC), Family Court, Employment Court & Environment Court","tier_2_appellate_regional":"High Court of New Zealand (NZHC) & Court of Appeal of New Zealand (NZCA)","tier_3_supreme_constitutional":"Supreme Court of New Zealand / Te Kōti Mana Nui (NZSC)","tiered_database_name":"Judicial Decisions Online (courtsofnz.govt.nz / districtcourts.govt.nz / nzlii.org)","tiered_database_url":"https://www.courtsofnz.govt.nz"},"domains":["www.legislation.govt.nz","www.courtsofnz.govt.nz","forms.justice.govt.nz","www.districtcourts.govt.nz"],"repo_url":"https://github.com/jurisatlas/nz-legal-mcp"},{"code":"au","repo":"au-legal-mcp","name":"Australia","name_tr":"Avustralya","region":"common_law_eu","group":"Common Law","citation_example":"[2024] HCA 10 or [2023] FCA 105","legislation":{"name":"Federal Register of Legislation (legislation.gov.au) & AustLII","url":"https://www.legislation.gov.au"},"caselaw":{"name":"High Court of Australia, Federal Court & NSW Caselaw (caselaw.nsw.gov.au / AustLII)","url":"https://www.caselaw.nsw.gov.au"},"courts":["HCA (High Court of Australia)","FCA (Federal Court)","NSWCA / NSWSC","VSC / QSC"],"court_hierarchy":{"tier_1_first_instance":"Federal Circuit and Family Court, State District/County & Magistrates/Local Courts (NSW, VIC, QLD, WA, SA, TAS, ACT, NT)","tier_2_appellate_regional":"Federal Court of Australia (FCA / FCAFC) & State/Territory Supreme Courts and Courts of Appeal (NSWCA, VSCA, QCA, WASCA, SASCA)","tier_3_supreme_constitutional":"High Court of Australia (HCA)","tiered_database_name":"AustLII & State/Federal Caselaw Portals (caselaw.nsw.gov.au / fedcourt.gov.au / hcourt.gov.au)","tiered_database_url":"https://www.caselaw.nsw.gov.au"},"domains":["www.legislation.gov.au","www.caselaw.nsw.gov.au","www.hcourt.gov.au","www.fedcourt.gov.au"],"repo_url":"https://github.com/jurisatlas/au-legal-mcp"},{"code":"uk","repo":"uk-legal-mcp","name":"United Kingdom","name_tr":"Birleşik Krallık","region":"common_law_eu","group":"Common Law","citation_example":"[2024] UKSC 12 or UKPGA 2018/12","legislation":{"name":"UK Legislation API (legislation.gov.uk) & i.AI Lex API (lex.lab.i.ai.gov.uk)","url":"https://www.legislation.gov.uk"},"caselaw":{"name":"The National Archives Find Case Law (caselaw.nationalarchives.gov.uk) & Courts and Tribunals Judiciary (judiciary.uk)","url":"https://caselaw.nationalarchives.gov.uk"},"courts":["UKSC (Supreme Court)","EWCA Civ/Crim (Court of Appeal)","EWHC (High Court)","Crown & County Courts (judiciary.uk)","UKUT / UKFTT (Tribunals)"],"court_hierarchy":{"tier_1_first_instance":"County Court, Crown Court, High Court of Justice (EWHC — King's Bench, Chancery, Family, Commercial, Administrative) & First-tier Tribunals (FTT)","tier_2_appellate_regional":"Court of Appeal of England & Wales (EWCA Civil & Criminal Divisions), Inner House of the Court of Session (Scotland), Court of Appeal in Northern Ireland & Upper Tribunals (UKUT / EAT)","tier_3_supreme_constitutional":"United Kingdom Supreme Court (UKSC) & Judicial Committee of the Privy Council (JCPC)","tiered_database_name":"The National Archives Find Case Law (caselaw.nationalarchives.gov.uk) & BAILII","tiered_database_url":"https://caselaw.nationalarchives.gov.uk"},"domains":["www.legislation.gov.uk","caselaw.nationalarchives.gov.uk"],"repo_url":"https://github.com/jurisatlas/uk-legal-mcp"},{"code":"no","repo":"no-legal-mcp","name":"Norway","name_tr":"Norveç","region":"efta_alpine","group":"EEA / EFTA","citation_example":"HR-2024-123-A or LOV-2005-06-17-62","legislation":{"name":"Lovdata API (api.lovdata.no) & Lovdata Open Legal Data (lovdata.no)","url":"https://api.lovdata.no/om-api-tjenesten/"},"caselaw":{"name":"Norges Høyesterett & Lagmannsrettene (lovdata.no / domstol.no)","url":"https://lovdata.no"},"courts":["Norges Høyesterett (Supreme Court)","Lagmannsrettene (6 Courts of Appeal)","Tingrettene (23 District Courts)","EFTA Court"],"court_hierarchy":{"tier_1_first_instance":"23 Tingretter (District Courts), Jordskifteretter (Land Consolidation Courts) & Forliksråd","tier_2_appellate_regional":"6 Lagmannsretter (Borgarting, Eidsivating, Agder, Gulating, Frostating, Hålogaland)","tier_3_supreme_constitutional":"Norges Høyesterett (Supreme Court of Norway) & EFTA Court","tiered_database_name":"Lovdata Rettsavgjørelser (Høyesterett, Lagmannsrettene & Tingrettene — lovdata.no)","tiered_database_url":"https://lovdata.no"},"domains":["api.lovdata.no","lovdata.no","www.domstol.no"],"repo_url":"https://github.com/jurisatlas/no-legal-mcp"},{"code":"is","repo":"is-legal-mcp","name":"Iceland","name_tr":"İzlanda","region":"efta_alpine","group":"EEA / EFTA","citation_example":"Hrd. 12/2024 or Lög nr. 90/2018","legislation":{"name":"Alþingi Lagasafn (althingi.is/lagasafn)","url":"https://www.althingi.is/lagasafn/"},"caselaw":{"name":"Hæstiréttur Íslands (haestirettur.is) & Landsréttur (landsrettur.is)","url":"https://www.haestirettur.is"},"courts":["Hæstiréttur (Supreme Court)","Landsréttur (Court of Appeal)","EFTA Court"],"court_hierarchy":{"tier_1_first_instance":"8 Héraðsdómstólar (District Courts: Reykjavík, Reykjanes, Vesturland, Vestfirðir, Norðurland vestra, Norðurland eystra, Austurland, Suðurland)","tier_2_appellate_regional":"Landsréttur (Court of Appeal of Iceland — landsrettur.is)","tier_3_supreme_constitutional":"Hæstiréttur Íslands (Supreme Court of Iceland — haestirettur.is) & EFTA Court","tiered_database_name":"Dómstólar Íslands Unified Portal (domstolar.is — Héraðsdómstólar, Landsréttur & Hæstiréttur)","tiered_database_url":"https://www.domstolar.is"},"domains":["www.althingi.is","www.haestirettur.is","www.domstolar.is","www.landsrettur.is"],"repo_url":"https://github.com/jurisatlas/is-legal-mcp"},{"code":"li","repo":"li-legal-mcp","name":"Liechtenstein","name_tr":"Lihtenştayn","region":"efta_alpine","group":"EEA / EFTA","citation_example":"LES 2024, 15 or LGBl. 2024 Nr. 10","legislation":{"name":"Lilex - Liechtensteinische Gesetzessammlung (gesetze.li)","url":"https://www.gesetze.li"},"caselaw":{"name":"Liechtensteinische Gerichte (gerichte.li) & Staatsgerichtshof","url":"https://www.gerichte.li"},"courts":["Oberster Gerichtshof (OGH)","Staatsgerichtshof (StGH)","Verwaltungsgerichtshof (VGH)"],"court_hierarchy":{"tier_1_first_instance":"Fürstliches Landgericht (Princely Court of First Instance in Vaduz)","tier_2_appellate_regional":"Fürstliches Obergericht (Court of Appeal) & Beschwerdekommission für Verwaltungsangelegenheiten","tier_3_supreme_constitutional":"Fürstlicher Oberster Gerichtshof (OGH), Staatsgerichtshof (StGH) & Verwaltungsgerichtshof (VGH)","tiered_database_name":"Entscheidungen der liechtensteinischen Gerichte (gerichtsentscheide.li)","tiered_database_url":"https://www.gerichtsentscheide.li"},"domains":["www.gesetze.li","www.gerichte.li","www.gerichtsentscheide.li"],"repo_url":"https://github.com/jurisatlas/li-legal-mcp"},{"code":"ch","repo":"ch-legal-mcp","name":"Switzerland","name_tr":"İsviçre","region":"efta_alpine","group":"EFTA","citation_example":"BGE 149 III 12 or SR 220 (OR/CO)","legislation":{"name":"Fedlex - Swiss Federal Legislation API (fedlex.admin.ch)","url":"https://fedlex.data.admin.ch/sparqlendpoint"},"caselaw":{"name":"Entscheidsuche.ch Official MCP & Search Engine (mcp.entscheidsuche.ch / entscheidsuche.ch) & Bundesgericht (bger.ch)","url":"https://entscheidsuche.ch"},"courts":["BGer / TF (Federal Supreme Court)","BVGer (Federal Administrative Court)","BStGer","Cantonal Courts (26 Cantons)"],"court_hierarchy":{"tier_1_first_instance":"Bezirksgerichte / Tribunaux de district / Preture & First-Instance Administrative Authorities across 26 Cantons","tier_2_appellate_regional":"26 Cantonal Supreme & Appellate Courts (Obergerichte / Kantonsgerichte / Tribunaux cantonaux) & Federal Courts (BVGer, BStGer, BPatGer)","tier_3_supreme_constitutional":"Schweizerisches Bundesgericht / Tribunal fédéral / Tribunale federale (BGer / TF — bger.ch)","tiered_database_name":"Entscheidsuche.ch Unified Federal & 26-Canton Case Law Aggregator + BGer Eurospider","tiered_database_url":"https://entscheidsuche.ch"},"domains":["fedlex.data.admin.ch","entscheidsuche.ch","www.bger.ch","www.bvger.ch"],"repo_url":"https://github.com/jurisatlas/ch-legal-mcp"},{"code":"ba","repo":"ba-legal-mcp","name":"Bosnia and Herzegovina","name_tr":"Bosna-Hersek","region":"western_balkans","group":"Western Balkans","citation_example":"AP-123/23, 65 0 P 123456 23 Pž or Službeni glasnik BiH br. 10/24","legislation":{"name":"Official Gazette of BiH (sluzbenilist.ba), Službene novine FBiH & Službeni glasnik RS","url":"http://www.sluzbenilist.ba"},"caselaw":{"name":"VSTV BiH Central Case Law Database (sudskapraksa.pravosudje.ba), 10 Cantonal Courts in FBiH (katsud-*.pravosudje.ba), 6 District Courts in RS (okruznisud-*.pravosudje.ba), Vrhovni sud FBiH/RS, Sud BiH & Ustavni sud BiH","url":"https://sudskapraksa.pravosudje.ba"},"courts":["Ustavni sud BiH & Sud Bosne i Hercegovine","Vrhovni sud FBiH & Vrhovni sud RS","10 Kantonalnih sudova u FBiH (Sarajevo, Tuzla, Mostar, Zenica, Bihać, Novi Travnik, Odžak, Goražde, Široki Brijeg, Livno)","6 Okružnih sudova u RS (Banja Luka, Bijeljina, Doboj, Istočno Sarajevo, Prijedor, Trebinje) & Apelacioni sud Brčko","Općinski sudovi u FBiH & Osnovni sudovi u RS"],"court_hierarchy":{"tier_1_first_instance":"Općinski sudovi u FBiH (28 Municipal Courts), Osnovni sudovi u RS (19 Basic Courts), Okružni privredni sudovi u RS & Osnovni sud Brčko distrikta BiH","tier_2_appellate_regional":"10 Kantonalnih sudova u FBiH (1. Unsko-sanski kanton — Kantonalni sud u Bihaću, 2. Posavski kanton — Kantonalni sud u Odžaku, 3. Tuzlanski kanton — Kantonalni sud u Tuzli, 4. Zeničko-dobojski kanton — Kantonalni sud u Zenici, 5. Bosansko-podrinjski kanton — Kantonalni sud u Goraždu, 6. Srednjobosanski kanton — Kantonalni sud u Novom Travniku, 7. Hercegovačko-neretvanski kanton — Kantonalni sud u Mostaru, 8. Zapadnohercegovački kanton — Kantonalni sud u Širokom Brijegu, 9. Kanton Sarajevo — Kantonalni sud u Sarajevu, 10. Kanton 10 — Kantonalni sud u Livnu), 6 Okružnih sudova u RS (Banja Luka, Bijeljina, Doboj, Istočno Sarajevo, Prijedor, Trebinje), Viši privredni sud u Banjoj Luci & Apelacioni sud Brčko distrikta BiH","tier_3_supreme_constitutional":"Ustavni sud BiH, Sud Bosne i Hercegovine (State Court Appellate & Trial Divisions), Vrhovni sud Federacije BiH & Vrhovni sud Republike Srpske","tiered_database_name":"VSTV BiH Centralna Baza Sudskih Odluka (sudskapraksa.pravosudje.ba / pravosudje.ba/csd) & Kantonalni/Okružni Sudski Portali","tiered_database_url":"https://sudskapraksa.pravosudje.ba"},"domains":["www.sluzbenilist.ba","sudskapraksa.pravosudje.ba","katsud-sarajevo.pravosudje.ba","katsud-tuzla.pravosudje.ba","katsud-mostar.pravosudje.ba","katsud-zenica.pravosudje.ba","katsud-bihac.pravosudje.ba","katsud-novitravnik.pravosudje.ba","katsud-odzak.pravosudje.ba","katsud-gorazde.pravosudje.ba","katsud-sirokibrijeg.pravosudje.ba","katsud-livno.pravosudje.ba","okruznisud-banjaluka.pravosudje.ba","okruznisud-bijeljina.pravosudje.ba","okruznisud-doboj.pravosudje.ba","okruznisud-istocnosarajevo.pravosudje.ba","okruznisud-prijedor.pravosudje.ba","okruznisud-trebinje.pravosudje.ba","apsud-brcko.pravosudje.ba","vsud-fbih.pravosudje.ba","vsud-rs.pravosudje.ba","www.sudbih.gov.ba","www.ustavnisud.ba"],"repo_url":"https://github.com/jurisatlas/ba-legal-mcp"},{"code":"rs","repo":"rs-legal-mcp","name":"Serbia","name_tr":"Sırbistan","region":"western_balkans","group":"Western Balkans","citation_example":"Rev 1234/2023 or Službeni glasnik RS br. 12/2024","legislation":{"name":"Pravno-informacioni sistem Republike Srbije (pravno-informacioni-sistem.rs)","url":"https://www.pravno-informacioni-sistem.rs"},"caselaw":{"name":"Vrhovni sud Srbije (vrhovni.sud.rs), Ustavni sud (ustavni.sud.rs), PIS Sudska praksa & ECHR","url":"https://www.vrhovni.sud.rs"},"courts":["Vrhovni sud Republike Srbije (Supreme Court)","Ustavni sud Srbije (Constitutional Court)","Apelacioni sudovi","Upravni sud"],"court_hierarchy":{"tier_1_first_instance":"Osnovni sudovi (66 Basic Courts), Viši sudovi (25 Higher Courts in first-instance jurisdiction), Privredni sudovi (16 Commercial Courts) & Prekršajni sudovi","tier_2_appellate_regional":"4 Apelaciona suda (Beograd, Novi Sad, Niš, Kragujevac), Viši sudovi (appellate jurisdiction), Privredni apelacioni sud & Upravni sud Republike Srbije","tier_3_supreme_constitutional":"Vrhovni sud Republike Srbije (vrhovni.sud.rs) & Ustavni sud Republike Srbije (ustavni.sud.rs)","tiered_database_name":"Pravno-informacioni sistem RS - Baza sudske prakse (pravno-informacioni-sistem.rs) & Portali Apelacionih Sudova","tiered_database_url":"https://www.pravno-informacioni-sistem.rs/SlGlasnikPortal/sudska-praksa"},"domains":["www.pravno-informacioni-sistem.rs","www.vrhovni.sud.rs","www.bg.ap.sud.rs","www.ns.ap.sud.rs","www.ni.ap.sud.rs","www.kg.ap.sud.rs","www.pa.sud.rs","www.up.sud.rs"],"repo_url":"https://github.com/jurisatlas/rs-legal-mcp"},{"code":"me","repo":"me-legal-mcp","name":"Montenegro","name_tr":"Karadağ","region":"western_balkans","group":"Western Balkans","citation_example":"Rev.br. 123/24 or Službeni list CG br. 15/2024","legislation":{"name":"Službeni list Crne Gore (sluzbenilist.me) & Gov.me Legislation","url":"https://www.sluzbenilist.me"},"caselaw":{"name":"Sudovi Crne Gore - Sudska praksa (sudovi.me), Vrhovni sud CG & Ustavni sud (ustavnisud.me)","url":"https://sudovi.me"},"courts":["Vrhovni sud Crne Gore (Supreme Court)","Ustavni sud Crne Gore (Constitutional Court)","Apelacioni sud CG","Upravni sud CG"],"court_hierarchy":{"tier_1_first_instance":"Osnovni sudovi (15 Basic Courts across Montenegro), Privredni sud Crne Gore & Sudovi za prekršaje","tier_2_appellate_regional":"Viši sud u Podgorici, Viši sud u Bijelom Polju, Apelacioni sud Crne Gore & Upravni sud Crne Gore","tier_3_supreme_constitutional":"Vrhovni sud Crne Gore & Ustavni sud Crne Gore","tiered_database_name":"Centralni portal Sudovi Crne Gore - Odluke svih sudova (sudovi.me)","tiered_database_url":"https://sudovi.me/odluke-sudova"},"domains":["www.sluzbenilist.me","sudovi.me"],"repo_url":"https://github.com/jurisatlas/me-legal-mcp"},{"code":"mk","repo":"mk-legal-mcp","name":"North Macedonia","name_tr":"Kuzey Makedonya","region":"western_balkans","group":"Western Balkans","citation_example":"Рев1.бр.123/2023 or Службен весник на РСМ бр. 20/24","legislation":{"name":"Služben vesnik na RSM (slvesnik.com.mk) & Akademika / Pravda Legislation","url":"https://www.slvesnik.com.mk"},"caselaw":{"name":"Sud.mk National Court Decisions Portal (sud.mk), Vrhoven sud (vsrm.mk) & Ustaven sud (ustavensud.mk)","url":"http://www.sud.mk"},"courts":["Врховен суд на РСМ (Supreme Court)","Уставен суд на РСМ (Constitutional Court)","Апелациони судови","Управен суд"],"court_hierarchy":{"tier_1_first_instance":"Osnovni sudovi (27 Basic Courts including Osnoven građanski sud Skopje & Osnoven krivičen sud Skopje)","tier_2_appellate_regional":"4 Apelacioni sudovi (Skopje, Bitola, Gostivar, Štip), Upravni sud & Viš upraven sud","tier_3_supreme_constitutional":"Vrhoven sud na Republika Severna Makedonija (vsrm.mk) & Ustaven sud na RSM (ustavensud.mk)","tiered_database_name":"Nacionalen portal na sudski odluki - Sud.mk (All Basic, Appellate, Administrative & Supreme Courts)","tiered_database_url":"http://www.sud.mk"},"domains":["www.slvesnik.com.mk","www.sud.mk","www.vsrm.mk","www.asskopje.mk","www.asbitola.mk","www.asstip.mk","www.asgostivar.mk"],"repo_url":"https://github.com/jurisatlas/mk-legal-mcp"},{"code":"xk","repo":"xk-legal-mcp","name":"Kosovo","name_tr":"Kosova","region":"western_balkans","group":"Western Balkans","citation_example":"AGJ 123/2024 or Ligji Nr. 08/L-123","legislation":{"name":"Gazeta Zyrtare e Republikës së Kosovës (gzk.rks-gov.net Official Gazette)","url":"https://gzk.rks-gov.net"},"caselaw":{"name":"Gjykata Supreme e Kosovës (supreme.gjyqesori-rks.org) & Gjykata Kushtetuese (gjk-ks.org)","url":"https://supreme.gjyqesori-rks.org"},"courts":["Gjykata Supreme e Kosovës (Supreme Court)","Gjykata Kushtetuese (Constitutional Court)","Gjykata e Apelit","Gjykata Komerciale"],"court_hierarchy":{"tier_1_first_instance":"7 Gjykatat Themelore (Basic Courts: Prishtinë, Prizren, Pejë, Gjilan, Gjakovë, Mitrovicë, Ferizaj) & Gjykata Komerciale (First Instance Chambers)","tier_2_appellate_regional":"Gjykata e Apelit e Kosovës (Court of Appeals in Prishtinë) & Gjykata Komerciale (Second Instance Chambers)","tier_3_supreme_constitutional":"Gjykata Supreme e Kosovës (supreme.gjyqesori-rks.org) & Gjykata Kushtetuese (gjk-ks.org)","tiered_database_name":"Këshilli Gjyqësor i Kosovës - Regjistri i Vendimeve Gjyqësore (gjyqesori-rks.org)","tiered_database_url":"https://www.gjyqesori-rks.org/aktgjykimet/"},"domains":["gzk.rks-gov.net","supreme.gjyqesori-rks.org","www.gjyqesori-rks.org","apeli.gjyqesori-rks.org","komerciale.gjyqesori-rks.org","prishtine.gjyqesori-rks.org"],"repo_url":"https://github.com/jurisatlas/xk-legal-mcp"},{"code":"al","repo":"al-legal-mcp","name":"Albania","name_tr":"Arnavutluk","region":"western_balkans","group":"Western Balkans","citation_example":"Vendimi Nr. 123/2024 or Fletorja Zyrtare Nr. 15/2024","legislation":{"name":"Qendra e Botimeve Zyrtare - QBZ (qbz.gov.al Official Publications Center)","url":"https://qbz.gov.al"},"caselaw":{"name":"Gjykata e Lartë e Republikës së Shqipërisë (gjykataelarte.gov.al) & Gjykata Kushtetuese (gjk.gov.al)","url":"https://www.gjykataelarte.gov.al"},"courts":["Gjykata e Lartë (High / Supreme Court)","Gjykata Kushtetuese (Constitutional Court)","Gjykata e Apelit të Juridiksionit të Përgjithshëm"],"court_hierarchy":{"tier_1_first_instance":"Gjykatat e Shkallës së Parë të Juridiksionit të Përgjithshëm (13 District First Instance Courts), Gjykatat Administrative të Shkallës së Parë & GJKKO","tier_2_appellate_regional":"Gjykata e Apelit të Juridiksionit të Përgjithshëm (Tiranë), Gjykata Administrative e Apelit & Gjykata e Posaçme e Apelit","tier_3_supreme_constitutional":"Gjykata e Lartë e Republikës së Shqipërisë (gjykataelarte.gov.al) & Gjykata Kushtetuese (gjk.gov.al)","tiered_database_name":"Portali Gjyqësor Kombëtar Gjykatat.gov.al & Gjykata e Lartë Unifying Decisions","tiered_database_url":"https://gjykatat.gov.al"},"domains":["qbz.gov.al","www.gjykataelarte.gov.al","gjykatat.gov.al","www.gjk.gov.al"],"repo_url":"https://github.com/jurisatlas/al-legal-mcp"},{"code":"at","repo":"at-legal-mcp","name":"Austria","name_tr":"Avusturya","region":"eu_member","group":"EU Member State","citation_example":"ECLI:AT:OGH0002:2024:0010OB00012.24A or BGBl. I Nr. 100/2023","legislation":{"name":"RIS Open Government Data API (data.bka.gv.at - Bundesrecht & Landesrecht)","url":"https://data.bka.gv.at/ris/api/v2.6/Bundesrecht"},"caselaw":{"name":"RIS Justiz / VfGH / VwGH / BVwG API (data.bka.gv.at/ris/api/v2.6/Justiz)","url":"https://data.bka.gv.at/ris/api/v2.6/Justiz"},"courts":["OGH (Oberster Gerichtshof)","VfGH (Verfassungsgerichtshof)","VwGH (Verwaltungsgerichtshof)","BVwG"],"court_hierarchy":{"tier_1_first_instance":"Bezirksgerichte (BG), Landesgerichte (LG), Handelsgericht Wien & Arbeits- und Sozialgericht Wien","tier_2_appellate_regional":"4 Oberlandesgerichte (OLG Wien, Graz, Linz, Innsbruck), 9 Landesverwaltungsgerichte (LVwG), Bundesverwaltungsgericht (BVwG) & Bundesfinanzgericht (BFG)","tier_3_supreme_constitutional":"Oberster Gerichtshof (OGH), Verfassungsgerichtshof (VfGH) & Verwaltungsgerichtshof (VwGH)","tiered_database_name":"RIS BKA Judikatur API v2.6 (Justiz, VfGH, VwGH, BVwG, LVwG, BFG — data.bka.gv.at)","tiered_database_url":"https://data.bka.gv.at/ris/api/v2.6/Judikatur"},"domains":["data.bka.gv.at"],"repo_url":"https://github.com/jurisatlas/at-legal-mcp"},{"code":"de","repo":"de-legal-mcp","name":"Germany","name_tr":"Almanya","region":"eu_member","group":"EU Member State","citation_example":"ECLI:DE:BGH:2024:100124UVIII_ZR_12.23.0 or BGB § 433","legislation":{"name":"Gesetze im Internet (gesetze-im-internet.de) & Rechtsinformationen des Bundes","url":"https://www.gesetze-im-internet.de"},"caselaw":{"name":"Rechtsprechung im Internet & OpenLegalData API (de.openlegaldata.io)","url":"https://de.openlegaldata.io/api/cases/"},"courts":["BVerfG","BGH (Federal Court of Justice)","BVerwG","BFH","BAG","BSG","OLG / LG"],"court_hierarchy":{"tier_1_first_instance":"Amtsgerichte (AG), Landgerichte (LG), Verwaltungsgerichte (VG), Arbeitsgerichte (ArbG), Sozialgerichte (SG) & Finanzgerichte (FG)","tier_2_appellate_regional":"24 Oberlandesgerichte (OLG / KG Berlin), Oberverwaltungsgerichte (OVG / VGH), Landesarbeitsgerichte (LAG) & Landessozialgerichte (LSG) across 16 Bundesländer","tier_3_supreme_constitutional":"Bundesverfassungsgericht (BVerfG), Bundesgerichtshof (BGH), Bundesverwaltungsgericht (BVerwG), Bundesfinanzhof (BFH), Bundesarbeitsgericht (BAG) & Bundessozialgericht (BSG)","tiered_database_name":"OpenLegalData.io (AG/LG/OLG/Federal) & Rechtsprechung im Internet + 16 Landesrechtsprechungsdatenbanken","tiered_database_url":"https://de.openlegaldata.io/api/cases/"},"domains":["www.gesetze-im-internet.de","de.openlegaldata.io","www.rechtsprechung-im-internet.de"],"repo_url":"https://github.com/jurisatlas/de-legal-mcp"},{"code":"fr","repo":"fr-legal-mcp","name":"France","name_tr":"Fransa","region":"eu_member","group":"EU Member State","citation_example":"ECLI:FR:CCASS:2024:C100123 or Code civil art. 1240","legislation":{"name":"Légifrance (legifrance.gouv.fr) & Data.gouv.fr LEGI","url":"https://www.legifrance.gouv.fr"},"caselaw":{"name":"Judilibre (Cour de cassation) & ArianeWeb (Conseil d'État)","url":"https://www.courdecassation.fr"},"courts":["Cour de cassation","Conseil d'État","Conseil constitutionnel","Cours d'appel"],"court_hierarchy":{"tier_1_first_instance":"Tribunaux judiciaires (TJ), Tribunaux de commerce, Conseils de prud'hommes & Tribunaux administratifs (TA)","tier_2_appellate_regional":"36 Cours d'appel (CA — Open Data Judilibre CA) & 9 Cours administratives d'appel (CAA)","tier_3_supreme_constitutional":"Cour de cassation, Conseil d'État & Conseil constitutionnel","tiered_database_name":"Judilibre API (Cour de cassation, 36 Cours d'appel & Tribunaux judiciaires) + ArianeWeb (TA/CAA/CE)","tiered_database_url":"https://www.courdecassation.fr/recherche-judilibre"},"domains":["www.legifrance.gouv.fr","www.courdecassation.fr","www.conseil-etat.fr","www.conseil-constitutionnel.fr"],"repo_url":"https://github.com/jurisatlas/fr-legal-mcp"},{"code":"nl","repo":"nl-legal-mcp","name":"Netherlands","name_tr":"Hollanda","region":"eu_member","group":"EU Member State","citation_example":"ECLI:NL:HR:2024:100 or BW Boek 6 Art. 162","legislation":{"name":"Wetten.overheid.nl (KOOP Open Data SRU API)","url":"https://zoekservice.overheid.nl/sru/Search"},"caselaw":{"name":"Rechtspraak.nl Open Data API (data.rechtspraak.nl)","url":"https://data.rechtspraak.nl/uitspraken/zoeken"},"courts":["Hoge Raad (Supreme Court)","Raad van State","Gerechtshoven","Rechtbanken"],"court_hierarchy":{"tier_1_first_instance":"11 Rechtbanken (Amsterdam, Rotterdam, Den Haag, Midden-Nederland, Oost-Brabant, Gelderland, Noord-Holland, Noord-Nederland, Overijssel, Limburg, Zeeland-West-Brabant)","tier_2_appellate_regional":"4 Gerechtshoven (Amsterdam, Arnhem-Leeuwarden, Den Haag, 's-Hertogenbosch), Centrale Raad van Beroep (CRvB) & College van Beroep voor het bedrijfsleven (CBb)","tier_3_supreme_constitutional":"Hoge Raad der Nederlanden (HR) & Afdeling bestuursrechtspraak van de Raad van State (RVS)","tiered_database_name":"Rechtspraak.nl Open Data API (All 11 Rechtbanken, 4 Gerechtshoven & Hoge Raad)","tiered_database_url":"https://data.rechtspraak.nl/uitspraken/zoeken"},"domains":["zoekservice.overheid.nl","data.rechtspraak.nl"],"repo_url":"https://github.com/jurisatlas/nl-legal-mcp"},{"code":"pl","repo":"pl-legal-mcp","name":"Poland","name_tr":"Polonya","region":"eu_member","group":"EU Member State","citation_example":"I CSK 123/23 or Dz.U. 2024 poz. 100","legislation":{"name":"Sejm ELI Official REST API (api.sejm.gov.pl/eli)","url":"https://api.sejm.gov.pl/eli/acts/search"},"caselaw":{"name":"SAOS Open Case Law REST API (saos.org.pl/api/search/judgments)","url":"https://www.saos.org.pl/api/search/judgments"},"courts":["Sąd Najwyższy (Supreme Court)","Trybunał Konstytucyjny","NSA (Supreme Administrative Court)","Common Courts"],"court_hierarchy":{"tier_1_first_instance":"Sądy Rejonowe (318 District Courts), Sądy Okręgowe (47 Regional Courts in 1st instance) & Wojewódzkie Sądy Administracyjne (16 WSA)","tier_2_appellate_regional":"11 Sądów Apelacyjnych (Warszawa, Kraków, Wrocław, Poznań, Gdańsk, Katowice, Łódź, Lublin, Białystok, Rzeszów, Szczecin) & Sądy Okręgowe (Appellate divisions)","tier_3_supreme_constitutional":"Sąd Najwyższy (SN), Naczelny Sąd Administracyjny (NSA) & Trybunał Konstytucyjny (TK)","tiered_database_name":"SAOS Open API & Portal Orzeczeń Sądów Powszechnych (orzeczenia.ms.gov.pl — Rejonowe, Okręgowe & Apelacyjne)","tiered_database_url":"https://www.saos.org.pl/api/search/judgments"},"domains":["api.sejm.gov.pl","www.saos.org.pl","orzeczenia.ms.gov.pl","orzeczenia.nsa.gov.pl"],"repo_url":"https://github.com/jurisatlas/pl-legal-mcp"},{"code":"es","repo":"es-legal-mcp","name":"Spain","name_tr":"İspanya","region":"eu_member","group":"EU Member State","citation_example":"ECLI:ES:TS:2024:150 or BOE-A-2024-1234","legislation":{"name":"BOE Datos Abiertos REST API (boe.es/datosabiertos)","url":"https://www.boe.es/datosabiertos/api/legislacion-consolidada"},"caselaw":{"name":"CENDOJ (Poder Judicial) & Tribunal Constitucional / ECLI Spain","url":"https://www.poderjudicial.es/search/indexAN.jsp"},"courts":["Tribunal Supremo","Tribunal Constitucional","Audiencia Nacional","TSJ"],"court_hierarchy":{"tier_1_first_instance":"Juzgados de Primera Instancia e Instrucción, Juzgados de lo Mercantil, de lo Penal, de lo Social & de lo Contencioso-Administrativo","tier_2_appellate_regional":"50 Audiencias Provinciales, 17 Tribunales Superiores de Justicia (TSJ of Autonomous Communities) & Audiencia Nacional (AN)","tier_3_supreme_constitutional":"Tribunal Supremo (TS) & Tribunal Constitucional de España (TC)","tiered_database_name":"CENDOJ (Centro de Documentación Judicial — TS, AN, 17 TSJ, 50 Audiencias Provinciales & Juzgados)","tiered_database_url":"https://www.poderjudicial.es/search/indexAN.jsp"},"domains":["www.boe.es","www.poderjudicial.es","hj.tribunalconstitucional.es"],"repo_url":"https://github.com/jurisatlas/es-legal-mcp"},{"code":"se","repo":"se-legal-mcp","name":"Sweden","name_tr":"İsveç","region":"eu_member","group":"EU Member State","citation_example":"NJA 2024 s. 10 or SFS 2024:12","legislation":{"name":"Riksdagen Open Data JSON API (data.riksdagen.se - Svensk författningssamling SFS)","url":"https://data.riksdagen.se/dokumentlista/"},"caselaw":{"name":"Domstolsverket (domstol.se / Lagrummet Rättsfallsdatabas)","url":"https://rattsinfosok.domstol.se"},"courts":["Högsta domstolen (HD)","Högsta förvaltningsdomstolen (HFD)","Hovrätterna"],"court_hierarchy":{"tier_1_first_instance":"48 Tingsrätter (District Courts), 12 Förvaltningsrätter (Administrative Courts) & Mark- och miljödomstolar","tier_2_appellate_regional":"6 Hovrätter (Svea, Göta, Skåne och Blekinge, Västra Sverige, Nedre Norrland, Övre Norrland) & 4 Kammarrätter (Stockholm, Göteborg, Sundsvall, Jönköping)","tier_3_supreme_constitutional":"Högsta domstolen (HD), Högsta förvaltningsdomstolen (HFD), Arbetsdomstolen & Mark- och miljööverdomstolen","tiered_database_name":"Domstolsverket Vägledande avgöranden (rattspraxis.etjanst.domstol.se — HD, HFD, Hovrätter & Kammarrätter)","tiered_database_url":"https://rattspraxis.etjanst.domstol.se"},"domains":["data.riksdagen.se","rattsinfosok.domstol.se","rattspraxis.etjanst.domstol.se"],"repo_url":"https://github.com/jurisatlas/se-legal-mcp"},{"code":"fi","repo":"fi-legal-mcp","name":"Finland","name_tr":"Finlandiya","region":"eu_member","group":"EU Member State","citation_example":"KKO:2024:15 or 731/1999","legislation":{"name":"Finlex Open Data API (finlex.fi / data.finlex.fi)","url":"https://www.finlex.fi"},"caselaw":{"name":"Finlex Oikeuskäytäntö (KKO Supreme Court & KHO Supreme Administrative Court)","url":"https://www.finlex.fi/fi/oikeus/"},"courts":["Korkein oikeus (KKO)","Korkein hallinto-oikeus (KHO)","Hovioikeudet"],"court_hierarchy":{"tier_1_first_instance":"20 Käräjäoikeudet (District Courts), 6 Hallinto-oikeudet (Regional Administrative Courts) & Markkinaoikeus (Market Court)","tier_2_appellate_regional":"5 Hovioikeudet (Courts of Appeal: Helsinki, Turku, Vaasa, Itä-Suomi, Rovaniemi) & Vakuutusoikeus","tier_3_supreme_constitutional":"Korkein oikeus (KKO — Supreme Court) & Korkein hallinto-oikeus (KHO — Supreme Administrative Court)","tiered_database_name":"Finlex Oikeuskäytäntö (finlex.fi/fi/oikeus — KKO, KHO, Hovioikeudet & Hallinto-oikeudet)","tiered_database_url":"https://www.finlex.fi/fi/oikeus/"},"domains":["www.finlex.fi"],"repo_url":"https://github.com/jurisatlas/fi-legal-mcp"},{"code":"dk","repo":"dk-legal-mcp","name":"Denmark","name_tr":"Danimarka","region":"eu_member","group":"EU Member State","citation_example":"UfR 2024.123 H or LBK nr 100","legislation":{"name":"Retsinformation Open Data API (retsinformation.dk)","url":"https://www.retsinformation.dk"},"caselaw":{"name":"Domsdatabasen (domsdatabasen.dk) & Højesteret (domstol.dk)","url":"https://domsdatabasen.dk"},"courts":["Højesteret (Supreme Court)","Landsretterne (Østre & Vestre)","Sø- og Handelsretten"],"court_hierarchy":{"tier_1_first_instance":"24 Byretter (District Courts) & Sø- og Handelsretten (Maritime and Commercial High Court)","tier_2_appellate_regional":"Østre Landsret (High Court of Eastern Denmark) & Vestre Landsret (High Court of Western Denmark)","tier_3_supreme_constitutional":"Højesteret (Supreme Court of Denmark)","tiered_database_name":"Domsdatabasen (domsdatabasen.dk — Byretter, Østre/Vestre Landsret, Sø- og Handelsretten & Højesteret)","tiered_database_url":"https://domsdatabasen.dk"},"domains":["www.retsinformation.dk","domsdatabasen.dk"],"repo_url":"https://github.com/jurisatlas/dk-legal-mcp"},{"code":"ie","repo":"ie-legal-mcp","name":"Ireland","name_tr":"İrlanda","region":"eu_member","group":"EU Member State","citation_example":"[2024] IESC 10 or [2024] IECA 45","legislation":{"name":"electronic Irish Statute Book (irishstatutebook.ie) & Oireachtas Open Data API","url":"https://api.oireachtas.ie/v1/legislation"},"caselaw":{"name":"Courts Service of Ireland Judgments (courts.ie)","url":"https://www.courts.ie/judgments"},"courts":["IESC (Supreme Court)","IECA (Court of Appeal)","IEHC (High Court)"],"court_hierarchy":{"tier_1_first_instance":"District Court of Ireland, Circuit Court of Ireland & High Court of Ireland (IEHC)","tier_2_appellate_regional":"Court of Appeal of Ireland (IECA — Civil & Criminal)","tier_3_supreme_constitutional":"Supreme Court of Ireland / Cúirt Uachtarach na hÉireann (IESC)","tiered_database_name":"Courts Service of Ireland Judgments Registry (courts.ie/judgments — IEHC, IECA, IESC)","tiered_database_url":"https://www.courts.ie/judgments"},"domains":["api.oireachtas.ie","www.courts.ie"],"repo_url":"https://github.com/jurisatlas/ie-legal-mcp"},{"code":"be","repo":"be-legal-mcp","name":"Belgium","name_tr":"Belçika","region":"eu_member","group":"EU Member State","citation_example":"ECLI:BE:CASS:2024:ARR.20240115 or Moniteur Belge","legislation":{"name":"Justel / Belgian Official Gazette (ejustice.just.fgov.be)","url":"https://www.ejustice.just.fgov.be"},"caselaw":{"name":"Juportal (juportal.be - Cour de cassation / Hof van Cassatie & Constitutional Court)","url":"https://juportal.be"},"courts":["Cour de cassation / Hof van Cassatie","Cour constitutionnelle / Grondwettelijk Hof","Conseil d'État / Raad van State"],"court_hierarchy":{"tier_1_first_instance":"Tribunaux de première instance / Rechtbanken van eerste aanleg, Tribunaux de l'entreprise / Ondernemingsrechtbanken & Tribunaux du travail / Arbeidsrechtbanken","tier_2_appellate_regional":"5 Cours d'appel / Hoven van beroep (Bruxelles/Brussel, Liège, Mons, Gent, Antwerpen) & 5 Cours du travail / Arbeidshoven","tier_3_supreme_constitutional":"Cour de cassation / Hof van Cassatie, Cour constitutionnelle / Grondwettelijk Hof & Conseil d'État / Raad van State","tiered_database_name":"Juportal (juportal.be — First Instance, 5 Courts of Appeal & Court of Cassation)","tiered_database_url":"https://juportal.be"},"domains":["www.ejustice.just.fgov.be","juportal.be","www.raadvst-consetat.be"],"repo_url":"https://github.com/jurisatlas/be-legal-mcp"},{"code":"lu","repo":"lu-legal-mcp","name":"Luxembourg","name_tr":"Lüksemburg","region":"eu_member","group":"EU Member State","citation_example":"ECLI:LU:CASS:2024:10 or Legilux Mémorial A","legislation":{"name":"Legilux Official Legislation Portal (legilux.public.lu - ELI)","url":"https://legilux.public.lu"},"caselaw":{"name":"Justice.public.lu Jurisprudence (Cour supérieure de justice & Cour administrative)","url":"https://justice.public.lu/fr/jurisprudence.html"},"courts":["Cour de cassation","Cour constitutionnelle","Cour administrative","Cour d'appel"],"court_hierarchy":{"tier_1_first_instance":"3 Justices de paix (Luxembourg, Esch-sur-Alzette, Diekirch), 2 Tribunaux d'arrondissement & Tribunal administratif","tier_2_appellate_regional":"Cour d'appel (Chambres civiles, commerciales, criminelles et sociales) & Cour administrative","tier_3_supreme_constitutional":"Cour de cassation (Cour supérieure de justice) & Cour constitutionnelle du Grand-Duché de Luxembourg","tiered_database_name":"JuCha / Justice.public.lu Base de Jurisprudence (Judiciaire, Administratif & Constitutionnel)","tiered_database_url":"https://justice.public.lu/fr/jurisprudence.html"},"domains":["legilux.public.lu","justice.public.lu"],"repo_url":"https://github.com/jurisatlas/lu-legal-mcp"},{"code":"it","repo":"it-legal-mcp","name":"Italy","name_tr":"İtalya","region":"eu_member","group":"EU Member State","citation_example":"ECLI:IT:CASS:2024:1234CIV or Legge 241/1990","legislation":{"name":"Normattiva - Portale della Legge Vigente (normattiva.it)","url":"https://www.normattiva.it"},"caselaw":{"name":"Corte di Cassazione (Italgiure), Corte Costituzionale & Giustizia Amministrativa","url":"https://www.cortecostituzionale.it"},"courts":["Corte Suprema di Cassazione","Corte Costituzionale","Consiglio di Stato"],"court_hierarchy":{"tier_1_first_instance":"Tribunali Ordinari, Giudici di Pace & Tribunali Amministrativi Regionali (TAR across 20 Regions)","tier_2_appellate_regional":"26 Corti d'Appello, Corti di Giustizia Tributaria di secondo grado & Consiglio di Giustizia Amministrativa","tier_3_supreme_constitutional":"Corte Suprema di Cassazione, Consiglio di Stato & Corte Costituzionale","tiered_database_name":"ItalgiureWeb / Banca Dati di Merito (Tribunali & Corti d'Appello), Giustizia Amministrativa (TAR/CdS) & Corte Costituzionale","tiered_database_url":"https://www.giustizia-amministrativa.it"},"domains":["www.normattiva.it","www.cortecostituzionale.it","www.giustizia-amministrativa.it","www.italgiure.giustizia.it"],"repo_url":"https://github.com/jurisatlas/it-legal-mcp"},{"code":"pt","repo":"pt-legal-mcp","name":"Portugal","name_tr":"Portekiz","region":"eu_member","group":"EU Member State","citation_example":"ECLI:PT:STJ:2024:123.22.0T8LSB.L1.S1 or Diário da República","legislation":{"name":"Diário da República Eletrónico (diariodarepublica.pt)","url":"https://diariodarepublica.pt"},"caselaw":{"name":"DGSI Bases Jurídico-Documentais (dgsi.pt) & Jurisprudência CSTJ/TC","url":"http://www.dgsi.pt"},"courts":["Supremo Tribunal de Justiça (STJ)","Tribunal Constitucional","Supremo Tribunal Administrativo (STA)","Tribunais da Relação"],"court_hierarchy":{"tier_1_first_instance":"23 Tribunais Judiciais de Comarca & Tribunais Administrativos e Fiscais de Círculo (TAF)","tier_2_appellate_regional":"5 Tribunais da Relação (Lisboa, Porto, Coimbra, Évora, Guimarães) & 2 Tribunais Centrais Administrativos (TCA Sul & TCA Norte)","tier_3_supreme_constitutional":"Supremo Tribunal de Justiça (STJ), Supremo Tribunal Administrativo (STA) & Tribunal Constitucional (TC)","tiered_database_name":"DGSI Bases Jurídico-Documentais (dgsi.pt — STJ, STA, 5 Tribunais da Relação & 2 TCA)","tiered_database_url":"http://www.dgsi.pt"},"domains":["diariodarepublica.pt","www.dgsi.pt","www.tribunalconstitucional.pt"],"repo_url":"https://github.com/jurisatlas/pt-legal-mcp"},{"code":"ee","repo":"ee-legal-mcp","name":"Estonia","name_tr":"Estonya","region":"eu_member","group":"EU Member State","citation_example":"ECLI:EE:RK:2024:1.23.4567 or RT I, 01.01.2024, 1","legislation":{"name":"Riigi Teataja Open API (riigiteataja.ee)","url":"https://www.riigiteataja.ee/api"},"caselaw":{"name":"Riigikohus (Supreme Court of Estonia - riigikohus.ee) & Riigi Teataja Kohtulahendid","url":"https://www.riigikohus.ee"},"courts":["Riigikohus (Supreme Court)","Ringkonnakohtud (Circuit Courts)","Halduskohtud"],"court_hierarchy":{"tier_1_first_instance":"4 Maakohtud (Harju, Tartu, Viru, Pärnu County Courts) & 2 Halduskohtud (Tallinn & Tartu Administrative Courts)","tier_2_appellate_regional":"2 Ringkonnakohtud (Tallinna Ringkonnakohus & Tartu Ringkonnakohus — Circuit Courts of Appeal)","tier_3_supreme_constitutional":"Riigikohus (Supreme Court of Estonia — Civil, Criminal, Administrative & Constitutional Review Chambers)","tiered_database_name":"Riigi Teataja Kohtulahendid (riigiteataja.ee — All County, Administrative, Circuit & Supreme Court Judgments)","tiered_database_url":"https://www.riigiteataja.ee/kohtulahendid/"},"domains":["www.riigiteataja.ee","www.riigikohus.ee"],"repo_url":"https://github.com/jurisatlas/ee-legal-mcp"},{"code":"lv","repo":"lv-legal-mcp","name":"Latvia","name_tr":"Letonya","region":"eu_member","group":"EU Member State","citation_example":"ECLI:LV:AT:2024:0101.SKC000124 or Likumi.lv","legislation":{"name":"Likumi.lv Official Legislation Portal (Latvijas Vēstnesis)","url":"https://likumi.lv"},"caselaw":{"name":"Latvijas Tiesu Portāls (eli.tiesas.lv / at.gov.lv) & Satversmes tiesa","url":"https://www.at.gov.lv"},"courts":["Augstākā tiesa (Senāts)","Satversmes tiesa (Constitutional Court)","Apgabaltiesas"],"court_hierarchy":{"tier_1_first_instance":"9 Rajona (pilsētas) tiesas (District/City Courts) & Administratīvā rajona tiesa","tier_2_appellate_regional":"5 Apgabaltiesas (Rīgas, Kurzemes, Latgales, Vidzemes, Zemgales Regional Courts) & Administratīvā apgabaltiesa","tier_3_supreme_constitutional":"Augstākā tiesa / Senāts (Supreme Court of Latvia) & Satversmes tiesa (Constitutional Court)","tiered_database_name":"Latvijas Tiesu Portāls (eli.tiesas.lv — Anonymized Judgments of District, Regional & Supreme Courts)","tiered_database_url":"https://eli.tiesas.lv"},"domains":["likumi.lv","www.at.gov.lv","eli.tiesas.lv"],"repo_url":"https://github.com/jurisatlas/lv-legal-mcp"},{"code":"lt","repo":"lt-legal-mcp","name":"Lithuania","name_tr":"Litvanya","region":"eu_member","group":"EU Member State","citation_example":"ECLI:LT:LAT:2024:e3K300124 or TAR","legislation":{"name":"Teisės aktų registras (e-tar.lt Open API)","url":"https://www.e-tar.lt"},"caselaw":{"name":"LITEko Court Judgments Search (liteko.teismai.lt) & LAT / LVAT","url":"https://liteko.teismai.lt/viesasprendimupaieska/"},"courts":["Lietuvos Aukščiausiasis Teismas (LAT)","Konstitucinis Teismas","Lietuvos vyriausiasis administracinis teismas (LVAT)"],"court_hierarchy":{"tier_1_first_instance":"12 Apylinkės teismai (District Courts) & 2 Regionų administraciniai teismai","tier_2_appellate_regional":"5 Apygardos teismai (Regional Courts: Vilnius, Kaunas, Klaipėda, Šiauliai, Panevėžys) & Lietuvos apeliacinis teismas (Court of Appeal of Lithuania)","tier_3_supreme_constitutional":"Lietuvos Aukščiausiasis Teismas (LAT), Lietuvos vyriausiasis administracinis teismas (LVAT) & Konstitucinis Teismas","tiered_database_name":"LITEKO Vieša teismų sprendimų paieška (liteko.teismai.lt — All District, Regional, Appellate & Supreme Courts)","tiered_database_url":"https://liteko.teismai.lt/viesasprendimupaieska/"},"domains":["www.e-tar.lt","liteko.teismai.lt"],"repo_url":"https://github.com/jurisatlas/lt-legal-mcp"},{"code":"cz","repo":"cz-legal-mcp","name":"Czechia","name_tr":"Çekya","region":"eu_member","group":"EU Member State","citation_example":"ECLI:CZ:NS:2024:21.CDO.123.2023.1 or 89/2012 Sb.","legislation":{"name":"e-Sbírka Official Electronic Collection of Laws (e-sbirka.cz)","url":"https://www.e-sbirka.cz"},"caselaw":{"name":"Nejvyšší soud (nsoud.cz), Ústavní soud (nalus.usoud.cz) & NSS (nssoud.cz)","url":"https://www.nsoud.cz"},"courts":["Nejvyšší soud (Supreme Court)","Ústavní soud (Constitutional Court)","Nejvyšší správní soud (NSS)"],"court_hierarchy":{"tier_1_first_instance":"86 Okresní soudy (District Courts, plus Obvodní soudy in Prague & Městský soud in Brno)","tier_2_appellate_regional":"8 Krajských soudů (Regional Courts) & 2 Vrchní soudy (High Courts in Prague and Olomouc)","tier_3_supreme_constitutional":"Nejvyšší soud (NS), Nejvyšší správní soud (NSS) & Ústavní soud ČR (NALUS)","tiered_database_name":"Databáze rozhodnutí okresních, krajských a vrchních soudů (rozhodnuti.justice.cz) + NS / NSS / NALUS","tiered_database_url":"https://rozhodnuti.justice.cz"},"domains":["www.e-sbirka.cz","www.nsoud.cz","rozhodnuti.justice.cz","www.nssoud.cz","nalus.usoud.cz"],"repo_url":"https://github.com/jurisatlas/cz-legal-mcp"},{"code":"sk","repo":"sk-legal-mcp","name":"Slovakia","name_tr":"Slovakya","region":"eu_member","group":"EU Member State","citation_example":"ECLI:SK:NSSR:2024:1023200123.1 or 40/1964 Z. z.","legislation":{"name":"Slov-Lex Legal and Information Portal (slov-lex.sk)","url":"https://www.slov-lex.sk"},"caselaw":{"name":"Ministerstvo spravodlivosti SR - Rozhodnutia súdov (obcan.justice.sk) & Ústavný súd","url":"https://obcan.justice.sk/infosud/-/infosud/zoznam/rozhodnutie"},"courts":["Najvyšší súd SR","Ústavný súd SR","Najvyšší správny súd SR"],"court_hierarchy":{"tier_1_first_instance":"Okresné súdy (District Courts), Mestské súdy (Bratislava & Košice) & Správne súdy (Bratislava, Banská Bystrica, Košice)","tier_2_appellate_regional":"8 Krajských súdov (Regional Courts: Bratislava, Trnava, Trenčín, Nitra, Žilina, Banská Bystrica, Prešov, Košice) & Špecializovaný trestný súd","tier_3_supreme_constitutional":"Najvyšší súd SR (NSSR), Najvyšší správny súd SR (NSS SR) & Ústavný súd SR","tiered_database_name":"Otvorené súdy / Ministerstvo spravodlivosti SR - Rozhodnutia všetkých súdov (obcan.justice.sk)","tiered_database_url":"https://obcan.justice.sk/infosud/-/infosud/zoznam/rozhodnutie"},"domains":["www.slov-lex.sk","obcan.justice.sk"],"repo_url":"https://github.com/jurisatlas/sk-legal-mcp"},{"code":"hu","repo":"hu-legal-mcp","name":"Hungary","name_tr":"Macaristan","region":"eu_member","group":"EU Member State","citation_example":"ECLI:HU:KURI:2024:100 or 2013. évi V. törvény","legislation":{"name":"Nemzeti Jogszabálytár (njt.hu)","url":"https://njt.hu"},"caselaw":{"name":"Bírósági Határozatok Gyűjteménye (birosag.hu / eakta.birosag.hu) & Kúria","url":"https://eakta.birosag.hu/anonimizalt-hatarozatok"},"courts":["Kúria (Supreme Court of Hungary)","Alkotmánybíróság (Constitutional Court)","Ítélőtáblák"],"court_hierarchy":{"tier_1_first_instance":"113 Járásbíróságok (District Courts across Hungary)","tier_2_appellate_regional":"20 Törvényszékek (Regional Courts) & 5 Ítélőtáblák (Regional Courts of Appeal: Budapest, Debrecen, Győr, Pécs, Szeged)","tier_3_supreme_constitutional":"Kúria (Supreme Court of Hungary) & Alkotmánybíróság (Constitutional Court)","tiered_database_name":"Bírósági Határozatok Gyűjteménye BHGY (eakta.birosag.hu — Járásbíróságok, Törvényszékek, Ítélőtáblák & Kúria)","tiered_database_url":"https://eakta.birosag.hu/anonimizalt-hatarozatok"},"domains":["njt.hu","eakta.birosag.hu"],"repo_url":"https://github.com/jurisatlas/hu-legal-mcp"},{"code":"si","repo":"si-legal-mcp","name":"Slovenia","name_tr":"Slovenya","region":"eu_member","group":"EU Member State","citation_example":"ECLI:SI:VSRS:2024:II.IPS.10.2024 or PISRS","legislation":{"name":"PISRS - Pravno-informacijski sistem Republike Slovenije (pisrs.si)","url":"https://pisrs.si"},"caselaw":{"name":"Sodna praksa - Vrhovno sodišče RS (sodnapraksa.si) & Ustavno sodišče","url":"https://www.sodnapraksa.si"},"courts":["Vrhovno sodišče RS (Supreme Court)","Ustavno sodišče RS (Constitutional Court)","Višja sodišča"],"court_hierarchy":{"tier_1_first_instance":"Okrajna sodišča (44 Local Courts), Okrožna sodišča (11 District Courts), Delovna sodišča & Upravno sodišče RS","tier_2_appellate_regional":"4 Višja sodišča (Ljubljana, Maribor, Celje, Koper) & Višje delovno in socialno sodišče","tier_3_supreme_constitutional":"Vrhovno sodišče Republike Slovenije (VSRS) & Ustavno sodišče Republike Slovenije (USRS)","tiered_database_name":"Sodna praksa RS (sodnapraksa.si — Višja sodišča, Upravno sodišče & Vrhovno sodišče)","tiered_database_url":"https://www.sodnapraksa.si"},"domains":["pisrs.si","www.sodnapraksa.si","www.us-rs.si"],"repo_url":"https://github.com/jurisatlas/si-legal-mcp"},{"code":"hr","repo":"hr-legal-mcp","name":"Croatia","name_tr":"Hırvatistan","region":"eu_member","group":"EU Member State","citation_example":"ECLI:HR:VSRH:2024:100 or NN 35/05","legislation":{"name":"Narodne novine ELI Official Gazette Portal (narodne-novine.nn.hr)","url":"https://narodne-novine.nn.hr"},"caselaw":{"name":"SupraNova - Vrhovni sud Republike Hrvatske (sudskapraksa.csp.vsrh.hr) & Ustavni sud","url":"https://sudskapraksa.csp.vsrh.hr"},"courts":["Vrhovni sud RH (Supreme Court)","Ustavni sud RH (Constitutional Court)","Visoki trgovački / upravni sud"],"court_hierarchy":{"tier_1_first_instance":"Općinski sudovi (Municipal Courts), Trgovački sudovi (Commercial Courts) & Upravni sudovi (Zagreb, Split, Rijeka, Osijek)","tier_2_appellate_regional":"15 Županijskih sudova (County Courts: Zagreb, Split, Rijeka, Osijek, Varaždin, Velika Gorica, Zadar, Pula, Karlovac, Sisak, Slavonski Brod, Bjelovar, Dubrovnik, Šibenik, Vukovar), Visoki trgovački sud, Visoki upravni sud & Visoki kazneni sud RH","tier_3_supreme_constitutional":"Vrhovni sud Republike Hrvatske (VSRH) & Ustavni sud Republike Hrvatske (USRH)","tiered_database_name":"SupraNova Centralna Baza Sudske Prakse (odluke.sudovi.hr — Općinski, Županijski, Visoki & Vrhovni sud)","tiered_database_url":"https://odluke.sudovi.hr"},"domains":["narodne-novine.nn.hr","sudskapraksa.csp.vsrh.hr","odluke.sudovi.hr","www.usud.hr"],"repo_url":"https://github.com/jurisatlas/hr-legal-mcp"},{"code":"ro","repo":"ro-legal-mcp","name":"Romania","name_tr":"Romanya","region":"eu_member","group":"EU Member State","citation_example":"ECLI:RO:ICCJ:2024:001 or Legea nr. 287/2009","legislation":{"name":"Portalul Legislativ (legislatie.just.ro)","url":"https://legislatie.just.ro"},"caselaw":{"name":"Înalta Curte de Casație și Justiție (scj.ro), CCR (ccr.ro) & ReJust (rejust.ro)","url":"https://www.scj.ro"},"courts":["ÎCCJ (High Court of Cassation and Justice)","Curtea Constituțională (CCR)","Curțile de Apel"],"court_hierarchy":{"tier_1_first_instance":"176 Judecătorii (Local District Courts) & 42 Tribunale (County Courts in first instance)","tier_2_appellate_regional":"15 Curți de Apel (București, Cluj, Iași, Timișoara, Constanța, Brașov, Craiova, Galați, Ploiești, Pitești, Suceava, Bacău, Oradea, Alba Iulia, Târgu Mureș) & Curtea Militară de Apel","tier_3_supreme_constitutional":"Înalta Curte de Casație și Justiție (ÎCCJ — scj.ro) & Curtea Constituțională a României (CCR)","tiered_database_name":"ReJustCSM (rejust.ro — Over 35 Million Judgments from all Judecătorii, Tribunale & Curți de Apel) + ÎCCJ","tiered_database_url":"https://www.rejust.ro"},"domains":["legislatie.just.ro","www.scj.ro","www.rejust.ro"],"repo_url":"https://github.com/jurisatlas/ro-legal-mcp"},{"code":"bg","repo":"bg-legal-mcp","name":"Bulgaria","name_tr":"Bulgaristan","region":"eu_member","group":"EU Member State","citation_example":"ECLI:BG:SC001:2024:001 or ДВ бр. 10","legislation":{"name":"State Gazette of Bulgaria (dv.parliament.bg) & Lex.bg","url":"https://dv.parliament.bg"},"caselaw":{"name":"Central Web Interface for Court Cases (dela.bg), VKS (vks.bg) & VAS (sac.government.bg)","url":"https://legalacts.justice.bg"},"courts":["ВКС (Supreme Court of Cassation)","ВАС (Supreme Administrative Court)","Конституционен съд"],"court_hierarchy":{"tier_1_first_instance":"113 Районни съдилища (District Courts), 28 Окръжни съдилища (Regional Courts in 1st instance) & 28 Административни съдилища","tier_2_appellate_regional":"5 Апелативни съдилища (Sofia, Plovdiv, Varna, Burgas, Veliko Tarnovo)","tier_3_supreme_constitutional":"Върховен касационен съд (ВКС), Върховен административен съд (ВАС) & Конституционен съд","tiered_database_name":"Централен уеб интерфейс за публикуване на съдебните актове (legalacts.justice.bg — All District, Regional, Appellate & Supreme Courts)","tiered_database_url":"https://legalacts.justice.bg"},"domains":["dv.parliament.bg","legalacts.justice.bg","www.vks.bg"],"repo_url":"https://github.com/jurisatlas/bg-legal-mcp"},{"code":"gr","repo":"gr-legal-mcp","name":"Greece","name_tr":"Yunanistan","region":"eu_member","group":"EU Member State","citation_example":"ECLI:EL:AREIOSPAGOS:2024:100 or ΦΕΚ A 10/2024","legislation":{"name":"National Printing House (et.gr) & Kodiko / Gov.gr Legislation","url":"https://www.et.gr"},"caselaw":{"name":"Areios Pagos Supreme Civil & Criminal Court (areiospagos.gr) & Council of State (adjustice.gr)","url":"https://www.areiospagos.gr"},"courts":["Άρειος Πάγος (Areios Pagos)","Συμβούλιο της Επικρατείας (Council of State)","Ελεγκτικό Συνέδριο"],"court_hierarchy":{"tier_1_first_instance":"Ειρηνοδικεία, Πρωτοδικεία (Courts of First Instance) & Διοικητικά Πρωτοδικεία","tier_2_appellate_regional":"19 Εφετεία (Courts of Appeal: Athens, Thessaloniki, Piraeus, Patras, Larissa, Crete, Aegean, etc.) & Διοικητικά Εφετεία","tier_3_supreme_constitutional":"Άρειος Πάγος (Supreme Civil & Criminal Court), Συμβούλιο της Επικρατείας (Council of State) & Ελεγκτικό Συνέδριο","tiered_database_name":"OSDDY-PP / Adjustice.gr & AreiosPagos.gr National Judicial Portals","tiered_database_url":"https://www.areiospagos.gr"},"domains":["www.et.gr","www.areiospagos.gr","www.adjustice.gr","www.solon.gov.gr"],"repo_url":"https://github.com/jurisatlas/gr-legal-mcp"},{"code":"cy","repo":"cy-legal-mcp","name":"Cyprus","name_tr":"Kıbrıs","region":"eu_member","group":"EU Member State","citation_example":"ECLI:CY:AD:2024:10 or Cap. 149","legislation":{"name":"CyLaw - Cyprus Bar Association Official Legal Portal (cylaw.org)","url":"https://www.cylaw.org"},"caselaw":{"name":"CyLaw Judgments Database (Supreme Constitutional Court & Supreme Court of Cyprus)","url":"https://www.cylaw.org"},"courts":["Ανώτατο Συνταγματικό Δικαστήριο","Ανώτατο Δικαστήριο Κύπρου","Εφετείο (Court of Appeal)"],"court_hierarchy":{"tier_1_first_instance":"Επαρχιακά Δικαστήρια (6 District Courts: Nicosia, Limassol, Larnaca, Paphos, Famagusta, Kyrenia), Διοικητικό Δικαστήριο, Εμπορικό Δικαστήριο & Δικαστήριο Εργατικών Διαφορών","tier_2_appellate_regional":"Εφετείο Κύπρου (Court of Appeal of Cyprus — Civil, Criminal & Administrative Appeals)","tier_3_supreme_constitutional":"Ανώτατο Συνταγματικό Δικαστήριο (Supreme Constitutional Court) & Ανώτατο Δικαστήριο Κύπρου (Supreme Court of Cyprus)","tiered_database_name":"CyLaw Open Legal Database (cylaw.org — District Courts, Administrative Court, Court of Appeal & Supreme Courts)","tiered_database_url":"https://www.cylaw.org"},"domains":["www.cylaw.org"],"repo_url":"https://github.com/jurisatlas/cy-legal-mcp"},{"code":"mt","repo":"mt-legal-mcp","name":"Malta","name_tr":"Malta","region":"eu_member","group":"EU Member State","citation_example":"ECLI:MT:CA:2024:100 or Cap. 16","legislation":{"name":"Legislation Malta Official Portal (legislation.mt)","url":"https://legislation.mt"},"caselaw":{"name":"eCourts Malta Judgments Online (ecourts.gov.mt/onlineservices/Judgements)","url":"https://ecourts.gov.mt/onlineservices/Judgements"},"courts":["Constitutional Court of Malta","Court of Appeal (Qorti tal-Appell)","Civil Court / Commercial Section"],"court_hierarchy":{"tier_1_first_instance":"Court of Magistrates (Malta & Gozo), Civil Court (First Hall, Commercial Section, Family Section) & Administrative Review Tribunal","tier_2_appellate_regional":"Court of Appeal (Qorti tal-Appell — Superior & Inferior Jurisdiction) & Court of Criminal Appeal","tier_3_supreme_constitutional":"Constitutional Court of Malta (Qorti Kostituzzjonali)","tiered_database_name":"eCourts Malta Judgments Online (ecourts.gov.mt — Magistrates, Civil, Commercial, Appellate & Constitutional Courts)","tiered_database_url":"https://ecourts.gov.mt/onlineservices/Judgements"},"domains":["legislation.mt","ecourts.gov.mt"],"repo_url":"https://github.com/jurisatlas/mt-legal-mcp"},{"code":"tr","repo":"tr-legal-mcp","name":"Türkiye","name_tr":"Türkiye","aliases":["tr","tur","turkey","türkiye","turkiye","türk","turk","yargi","yargı","uyap","bedesten"],"region":"turkiye","group":"Türkiye · 24 Modules (58 Tools)","citation_example":"Yargıtay HGK, E. 2023/123, K. 2024/456; 6098 sayılı TBK m. 344; AYM B. No: 2020/12345","legislation":{"name":"UYAP Mevzuat Bilgi Sistemi (mevzuat.gov.tr / bedesten.adalet.gov.tr/mevzuat) & Resmî Gazete (resmigazete.gov.tr)","url":"https://www.mevzuat.gov.tr"},"caselaw":{"name":"UYAP Bedesten Birleşik İçtihat, Yargıtay, Danıştay, Anayasa Mahkemesi, UYAP Emsal, Sayıştay, Uyuşmazlık, AİHM & 13 Düzenleyici Kurul (KİK, Rekabet, KVKK, BDDK, BTK, EPDK, GİB, HSK, KDK, Reklam, Sigorta Tahkim, SPK, TBB)","url":"https://karararama.yargitay.gov.tr"},"courts":["Anayasa Mahkemesi (AYM — Norm Denetimi & Bireysel Başvuru)","Yargıtay (Hukuk/Ceza Daireleri & HGK/CGK)","Danıştay (Daireler & İDDK/VDDK)","Uyuşmazlık Mahkemesi & Sayıştay & AİHM (HUDOC)","Bölge Adliye (BAM) & Bölge İdare (BİM) Mahkemeleri","İlk Derece Mahkemeleri (UYAP Emsal & Bedesten)","13 Düzenleyici Kurul (KİK, Rekabet, KVKK, BDDK, BTK, EPDK, GİB, HSK, KDK, Reklam, Sigorta Tahkim, SPK, TBB)"],"court_hierarchy":{"tier_1_first_instance":"Asliye Hukuk, Sulh Hukuk, Asliye Ticaret, İş, Aile, Tüketici, İcra, Asliye Ceza, Ağır Ceza, İdare ve Vergi Mahkemeleri (UYAP Emsal & Bedesten)","tier_2_appellate_regional":"Bölge Adliye Mahkemeleri (BAM — Hukuk & Ceza Daireleri) ve Bölge İdare Mahkemeleri (BİM)","tier_3_supreme_constitutional":"Anayasa Mahkemesi (AYM — Norm Denetimi & Bireysel Başvuru), Yargıtay (Hukuk/Ceza Daireleri & HGK/CGK), Danıştay (Daireler & İDDK/VDDK), Uyuşmazlık Mahkemesi, Sayıştay & AİHM (HUDOC)","tiered_database_name":"UYAP Bedesten Birleşik İçtihat & Emsal Karar Sistemi (24 Modül · 58 Araç)","tiered_database_url":"https://emsal.uyap.gov.tr"},"domains":["mevzuat.gov.tr","resmigazete.gov.tr","bedesten.adalet.gov.tr","karararama.yargitay.gov.tr","karararama.danistay.gov.tr","emsal.uyap.gov.tr","kararlarbilgibankasi.anayasa.gov.tr","kararlar.uyusmazlik.gov.tr","www.sayistay.gov.tr","hudoc.echr.coe.int","www.kvkk.gov.tr","www.rekabet.gov.tr","www.ihale.gov.tr","www.bddk.org.tr","www.btk.gov.tr","www.epdk.gov.tr","www.gib.gov.tr","www.hsk.gov.tr","www.ombudsman.gov.tr","www.spk.gov.tr","www.barobirlik.org.tr"],"companion_package":{"name":"tr-legal-mcp","archive_url":"https://github.com/jurisatlas/tr-legal-mcp/archive/refs/heads/main.zip","mcpb_url":"https://github.com/jurisatlas/tr-legal-mcp/releases/latest/download/tr-legal-mcp.mcpb","module_count":24,"tool_count":58,"modules":["Yargıtay","Danıştay","Anayasa Mahkemesi","UYAP Emsal","UYAP Bedesten","Uyuşmazlık Mahkemesi","Sayıştay","AİHM HUDOC","UYAP Mevzuat","Resmî Gazete","KİK / EKAP","Rekabet Kurumu","KVKK","BDDK","BTK","EPDK","GİB Özelge","HSK","KDK / Ombudsman","Reklam Kurulu","Sigorta Tahkim","SPK","TBB Disiplin","Semantic Search"]},"repo_url":"https://github.com/jurisatlas/tr-legal-mcp"}]};

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap);
  } else {
    bootstrap();
  }
})();
