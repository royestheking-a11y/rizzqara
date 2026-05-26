import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, Mic, Camera, Settings, Image, Newspaper, Play, Map as MapIcon,
  X, Upload, ChevronDown, ChevronUp, Globe, Link2, Share2, Info, ArrowRight,
  Clock, PlayCircle, Sparkles, Send, Volume2, VolumeX, Copy, Check,
  Bookmark, BookmarkCheck, Moon, Sun
} from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import AppsMenu from '../components/AppsMenu';
import { motion, AnimatePresence } from 'framer-motion';
import ProfileMenu from '../components/ProfileMenu';
import { updateSEO } from '../utils/seo';
import { 
  searchItems, 
  imageResults, 
  videoResults, 
  newsResults, 
  peopleAlsoAsk, 
  relatedSearches, 
  knowledgeGraphs
} from '../data/searchData';
import type { 
  SearchResult,
  ImageResult,
  VideoResult,
  KnowledgeGraph
} from '../data/searchData';

const logo = '/rizqara.png';

const supportedLanguages = [
  { code: 'en', name: 'English' },
  { code: 'bn', name: 'বাংলা' },
  { code: 'hi', name: 'हिन्दी' },
  { code: 'ar', name: 'العربية' },
  { code: 'zh', name: '中文' },
  { code: 'ja', name: '日本語' },
  { code: 'fr', name: 'Français' },
  { code: 'es', name: 'Español' },
  { code: 'ru', name: 'Русский' },
  { code: 'de', name: 'Deutsch' },
  { code: 'pt', name: 'Português' }
];

const uiTranslations: Record<string, Record<string, string>> = {
  en: {
    searchPlaceholder: "Search Rizqara or type a URL",
    searchButton: "Rizqara Search",
    feelingLucky: "I'm Feeling Lucky",
    offeredIn: "Rizqara offered in:",
    about: "About",
    advertising: "Advertising",
    business: "Business",
    howSearchWorks: "How Search works",
    privacy: "Privacy",
    terms: "Terms",
    settings: "Settings",
    peopleAlsoAsk: "People also ask",
    relatedSearches: "Related searches",
    aiOverview: "AI Overview",
    askFollowUp: "Ask a follow-up...",
    listen: "Listen",
    stop: "Stop",
    copied: "Copied!",
    bangladesh: "Bangladesh",
    voiceSpeak: "Speak now...",
    voiceError: "Speech recognition is not supported in this browser."
  },
  ar: {
    searchPlaceholder: "ابحث في Rizqara أو اكتب عنوان URL",
    searchButton: "بحث Rizqara",
    feelingLucky: "ضربة حظ",
    offeredIn: "Rizqara متوفرة باللغة:",
    about: "حول",
    advertising: "الإعلانات",
    business: "الأعمال",
    howSearchWorks: "كيف يعمل البحث",
    privacy: "الخصوصية",
    terms: "الشروط",
    settings: "الإعدادات",
    peopleAlsoAsk: "يسأل الناس أيضًا",
    relatedSearches: "عمليات البحث ذات الصلة",
    aiOverview: "نظرة عامة بالذكاء الاصطناعي",
    askFollowUp: "اسأل عن متابعة...",
    listen: "استمع",
    stop: "إيقاف",
    copied: "تم النسخ!",
    bangladesh: "بنجلاديش",
    voiceSpeak: "تحدث الآن...",
    voiceError: "التعرف على الكلام غير مدعوم في هذا المتصفح."
  },
  zh: {
    searchPlaceholder: "在 Rizqara 搜索或输入网址",
    searchButton: "Rizqara 搜索",
    feelingLucky: "手气不错",
    offeredIn: "Rizqara 提供的语言：",
    about: "关于",
    advertising: "广告",
    business: "商务",
    howSearchWorks: "搜索如何工作",
    privacy: "隐私",
    terms: "条款",
    settings: "设置",
    peopleAlsoAsk: "大家还在问",
    relatedSearches: "相关搜索",
    aiOverview: "AI 概览",
    askFollowUp: "追问...",
    listen: "收听",
    stop: "停止",
    copied: "已复制！",
    bangladesh: "孟加拉国",
    voiceSpeak: "请说话...",
    voiceError: "此浏览器不支持语音识别。"
  },
  ja: {
    searchPlaceholder: "Rizqara で検索するか URL を入力",
    searchButton: "Rizqara 検索",
    feelingLucky: "手がかりを得る",
    offeredIn: "Rizqara は次の言語で利用できます：",
    about: "情報",
    advertising: "広告",
    business: "ビジネス",
    howSearchWorks: "検索の仕組み",
    privacy: "プライバシー",
    terms: "規約",
    settings: "設定",
    peopleAlsoAsk: "他の人はこちらも質問しています",
    relatedSearches: "関連する検索キーワード",
    aiOverview: "AI 概要",
    askFollowUp: "質問を追加...",
    listen: "聴く",
    stop: "停止",
    copied: "コピーしました！",
    bangladesh: "バングラデシュ",
    voiceSpeak: "お話しください...",
    voiceError: "このブラウザは音声認識をサポートしていません。"
  },
  hi: {
    searchPlaceholder: "Rizqara खोजें या URL टाइप करें",
    searchButton: "Rizqara खोज",
    feelingLucky: "मेरी किस्मत अच्छी है",
    offeredIn: "Rizqara इसमें उपलब्ध है:",
    about: "परिचय",
    advertising: "विज्ञापन",
    business: "व्यवसाय",
    howSearchWorks: "खोज कैसे काम करती है",
    privacy: "गोपनीयता",
    terms: "शर्तें",
    settings: "सेटिंग्स",
    peopleAlsoAsk: "लोग यह भी पूछते हैं",
    relatedSearches: "संबंधित खोजें",
    aiOverview: "एआई अवलोकन",
    askFollowUp: "एक अनुवर्ती प्रश्न पूछें...",
    listen: "सुनें",
    stop: "रोकें",
    copied: "कॉपी किया गया!",
    bangladesh: "बांग्लादेश",
    voiceSpeak: "अब बोलें...",
    voiceError: "इस ब्राउज़र में स्पीच रिकग्निशन समर्थित नहीं है।"
  },
  fr: {
    searchPlaceholder: "Rechercher sur Rizqara ou saisir une URL",
    searchButton: "Recherche Rizqara",
    feelingLucky: "J'ai de la chance",
    offeredIn: "Rizqara disponible en :",
    about: "À propos",
    advertising: "Publicité",
    business: "Entreprise",
    howSearchWorks: "Comment fonctionne la recherche",
    privacy: "Confidentialité",
    terms: "Conditions",
    settings: "Paramètres",
    peopleAlsoAsk: "Autres questions posées",
    relatedSearches: "Recherches associées",
    aiOverview: "Aperçu IA",
    askFollowUp: "Poser une question de suivi...",
    listen: "Écouter",
    stop: "Arrêter",
    copied: "Copié !",
    bangladesh: "Bangladesh",
    voiceSpeak: "Parlez maintenant...",
    voiceError: "La reconnaissance vocale n'est pas supportée par ce navigateur."
  },
  es: {
    searchPlaceholder: "Busca en Rizqara o escribe una URL",
    searchButton: "Buscar con Rizqara",
    feelingLucky: "Voy a tener suerte",
    offeredIn: "Rizqara ofrecido en:",
    about: "Acerca de",
    advertising: "Publicidad",
    business: "Negocios",
    howSearchWorks: "Cómo funciona la Búsqueda",
    privacy: "Privacidad",
    terms: "Condiciones",
    settings: "Configuración",
    peopleAlsoAsk: "Otras preguntas de los usuarios",
    relatedSearches: "Búsquedas relacionadas",
    aiOverview: "Resumen de IA",
    askFollowUp: "Hacer una pregunta de seguimiento...",
    listen: "Escuchar",
    stop: "Detener",
    copied: "¡Copiado!",
    bangladesh: "Bangladés",
    voiceSpeak: "Hable ahora...",
    voiceError: "La detección de voz no está soportada en este navegador."
  },
  ru: {
    searchPlaceholder: "Поиск в Rizqara или ввод URL",
    searchButton: "Поиск Rizqara",
    feelingLucky: "Мне повезет",
    offeredIn: "Rizqara доступна на следующих языках:",
    about: "О проекте",
    advertising: "Реклама",
    business: "Бизнес",
    howSearchWorks: "Как работает поиск",
    privacy: "Конфиденциальность",
    terms: "Условия",
    settings: "Настройки",
    peopleAlsoAsk: "Похожие вопросы",
    relatedSearches: "Связанные запросы",
    aiOverview: "Обзор ИИ",
    askFollowUp: "Задать уточняющий вопрос...",
    listen: "Слушать",
    stop: "Остановить",
    copied: "Скопировано!",
    bangladesh: "Бангладеш",
    voiceSpeak: "Говорите...",
    voiceError: "Распознавание речи не поддерживается в этом браузере."
  },
  de: {
    searchPlaceholder: "Rizqara durchsuchen oder URL eingeben",
    searchButton: "Rizqara-Suche",
    feelingLucky: "Auf gut Glück",
    offeredIn: "Rizqara angeboten in:",
    about: "Über uns",
    advertising: "Werbung",
    business: "Unternehmen",
    howSearchWorks: "Wie die Suche funktioniert",
    privacy: "Datenschutz",
    terms: "Nutzungsbedingungen",
    settings: "Einstellungen",
    peopleAlsoAsk: "Nutzer fragen auch",
    relatedSearches: "Ähnliche Suchanfragen",
    aiOverview: "KI-Übersicht",
    askFollowUp: "Folgefrage stellen...",
    listen: "Anhören",
    stop: "Stoppen",
    copied: "Kopiert!",
    bangladesh: "Bangladesch",
    voiceSpeak: "Jetzt sprechen...",
    voiceError: "Spracherkennung wird von diesem Browser nicht unterstützt."
  },
  pt: {
    searchPlaceholder: "Pesquise no Rizqara ou digite um URL",
    searchButton: "Pesquisa Rizqara",
    feelingLucky: "Estou com sorte",
    offeredIn: "Rizqara oferecido em:",
    about: "Sobre",
    advertising: "Publicidade",
    business: "Negócios",
    howSearchWorks: "Como funciona a Pesquisa",
    privacy: "Privacidade",
    terms: "Termos",
    settings: "Definições",
    peopleAlsoAsk: "As pessoas também perguntam",
    relatedSearches: "Pesquisas relacionadas",
    aiOverview: "Visão Geral da IA",
    askFollowUp: "Fazer uma pergunta de acompanhamento...",
    listen: "Ouvir",
    stop: "Parar",
    copied: "Copiado!",
    bangladesh: "Bangladesh",
    voiceSpeak: "Fale agora...",
    voiceError: "O reconhecimento de voz não é suportado neste navegador."
  },
  bn: {
    searchPlaceholder: "Rizqara-তে অনুসন্ধান করুন বা একটি URL লিখুন",
    searchButton: "Rizqara অনুসন্ধান",
    feelingLucky: "আমি ভাগ্যবান বোধ করছি",
    offeredIn: "Rizqara উপলব্ধ রয়েছে:",
    about: "সম্পর্কে",
    advertising: "বিজ্ঞাপন",
    business: "ব্যবসা",
    howSearchWorks: "অনুসন্ধান কীভাবে কাজ করে",
    privacy: "গোপনীয়তা",
    terms: "শর্তাবলী",
    settings: "সেটিংস",
    peopleAlsoAsk: "অন্যান্য প্রশ্ন",
    relatedSearches: "সম্পর্কিত অনুসন্ধানসমূহ",
    aiOverview: "AI ওভারভিউ",
    askFollowUp: "একটি ফলো-আপ প্রশ্ন করুন...",
    listen: "শুনুন",
    stop: "বন্ধ করুন",
    copied: "কপি করা হয়েছে!",
    bangladesh: "বাংলাদেশ",
    voiceSpeak: "এখনই বলুন...",
    voiceError: "এই ব্রাউজারে ভয়েস অনুসন্ধান সমর্থিত নয়।"
  }
};

const localizedCompanyOverviews: Record<string, Record<string, string>> = {
  en: {
    group: "Rizqara Group is a premium, privacy-first digital technology conglomerate managing an integrated ecosystem of 12 core divisions and projects—including Rizqara Tech, Healthcare, Shop, Global Education, Restaurant, Science Club, Foundation, Times, POS & Solution, Extraction, Pengu AI, and Velvii Dating. Under founder Aurangzeb Sunny, all operations and registers remain sealed locally on your device to eliminate telemetry tracking while achieving ultra-fast performance.",
    tech: "Rizqara Tech is a premier custom software engineering division creating high-performance consumer software, automation scripts, and digital solutions with total user privacy.",
    healthcare: "Rizqara Healthcare provides dynamic client-side clinical directories, telehealth consultation platforms, and wellness indexes that operate offline without tracking.",
    shop: "Rizqara Shop is a luxury e-commerce experience offering premium tech products and customized brand merchandise with secure, sandboxed client-side processing.",
    education: "Rizqara Global Education delivers a seamless university admission consultancy and global academic advising indices to help students study worldwide.",
    restaurant: "Rizqara Restaurant offers fine dining curation, gourmet catering indexes, and premium interactive culinary portfolios with real-time offline booking.",
    science: "Rizqara Science & Innovation Club organizes advanced STEM programs, robotics workshops, and scientific research initiatives for students.",
    foundation: "Rizqara Foundation is a non-profit organization dedicated to expanding education accessibility, technology literacy, and community welfare globally.",
    times: "Rizqara Times is an independent news curation outlet delivering clean, objective journalism, tech insights, and conglomerate updates with zero trackers.",
    pos: "Rizqara POS & Solution offers high-performance point-of-sale systems and digital retail automation tools for modern merchant services.",
    extraction: "Rizqara Extraction is a high-speed lead intelligence and client-side web scraping platform that retrieves clean dataset arrays instantly.",
    pengu: "Pengu AI is a secure, offline-first artificial intelligence assistant that processes queries locally to protect user data from third-party telemetry.",
    velvii: "Velvii Dating is an elegant, privacy-focused social matching platform designed to connect people through secure, sandboxed client-side matches."
  },
  ar: {
    group: "مجموعة Rizqara هي تكتل تكنولوجي رقمي متميز وخصوصي يدير نظامًا بيئيًا متكاملًا يضم 12 قسمًا ومشروعًا أساسيًا. تحت إشراف المؤسس أورنجزيب سني، تظل جميع العمليات والسجلات مشفرة محليًا على جهازك لضمان أعلى مستويات الأمان والأداء فائق السرعة.",
    tech: "Rizqara Tech هي قسم هندسة البرمجيات المخصص لإنشاء برامج استهلاكية عالية الأداء وسيناريوهات أتمتة وحلول رقمية مع خصوصية كاملة للمستخدم.",
    healthcare: "توفر Rizqara Healthcare أدلة سريرية ديناميكية للعملاء ومنصات استشارات طبية عن بعد ومؤشرات عافية تعمل دون اتصال بالإنترنت ودون تتبع.",
    shop: "Rizqara Shop هي تجربة تسوق إلكتروني فاخرة تقدم منتجات تقنية متميزة وسلعًا مخصصة مع معالجة آمنة ومحلية بالكامل.",
    education: "تقدم Rizqara Global Education استشارات قبول جامعي سلسة ومؤشرات توجيه أكاديمي عالمية لمساعدة الطلاب على الدراسة في جميع أنحاء العالم.",
    restaurant: "يقدم Rizqara Restaurant خدمات تنظيم الوجبات الفاخرة ومؤشرات تقديم الطعام الفاخر وحلول حجز تفاعلية فورية تعمل دون اتصال.",
    science: "ينظم نادي Rizqara للعلوم والابتكار برامج متقدمة في العلوم والتكنولوجيا والتعليم وورش عمل الروبوتات ومبادرات البحث العلمي للطلاب.",
    foundation: "مؤسسة Rizqara هي منظمة غير ربحية مكرسة لتوسيع نطاق الوصول إلى التعليم ومحو الأمية التكنولوجية والرفاهية المجتمعية على مستوى العالم.",
    times: "Rizqara Times هي وسيلة إعلامية مستقلة تقدم صحافة موضوعية ورؤى تقنية وتحديثات تكتل بدون أي ملفات تتبع.",
    pos: "تقدم Rizqara POS & Solution أنظمة نقاط بيع عالية الأداء وأدوات أتمتة البيع بالتجزئة الرقمية للخدمات التجارية الحديثة.",
    extraction: "Rizqara Extraction هي منصة سريعة لذكاء العملاء المحتملين واستخراج بيانات الويب تعمل محليًا لاسترجاع مجموعات البيانات النظيفة فورًا.",
    pengu: "Pengu AI هو مساعد ذكاء اصطناعي آمن يعمل دون اتصال بالإنترنت أولًا ويقوم بمعالجة الاستعلامات محليًا لحماية خصوصية بيانات المستخدم.",
    velvii: "Velvii Dating هي منصة مواعدة اجتماعية أنيقة تركز على الخصوصية ومصممة لربط الأشخاص من خلال مطابقات آمنة ومحلية بالكامل."
  },
  zh: {
    group: "Rizqara 集团是一家高端、隐私至上的数字科技集团，管理着包含 12 个核心部门和项目的完整生态系统。在创始人 Aurangzeb Sunny 的带领下，所有操作和数据均保存在本地，消除任何数据追踪，实现极速运行体验。",
    tech: "Rizqara Tech 是首屈一指的定制软件工程部门，致力于在完全保护用户隐私的前提下开发高性能消费级软件、自动化脚本和数字解决方案。",
    healthcare: "Rizqara Healthcare 提供动态的客户端临床指南、远程医疗咨询平台和健康索引系统，无需任何在线追踪即可离线运行。",
    shop: "Rizqara Shop 是一家高端奢华电子商务平台，提供精品科技产品和定制品牌周边，采用绝对安全的本地客户端处理技术。",
    education: "Rizqara Global Education 提供无缝的高校入学申请咨询和全球学术顾问索引，全力支持学生在全球范围内求学。",
    restaurant: "Rizqara Restaurant 提供精品餐饮策划、美食餐饮指引和高档互动烹饪作品展示，支持实时离线预订。",
    science: "Rizqara 科学与创新俱乐部为学生提供先进的 STEM 发展计划、机器人工作坊和科学研究倡议。",
    foundation: "Rizqara 基金会是一家非营利慈善机构，致力于在全球范围内推广教育普及、提升技术素养和促进社区福利。",
    times: "Rizqara Times 是一家独立的新闻媒体，提供纯净、客观的新闻报道、科技洞察以及集团动态，完全不含任何追踪器。",
    pos: "Rizqara POS & Solution 提供高性能的收银系统和数字化零售自动化工具，全面赋能现代商户服务。",
    extraction: "Rizqara Extraction 是一款高速的线索情报和客户端网页数据抓取平台，可瞬间提取干净的数据集。",
    pengu: "Pengu AI 是一款安全、离线优先的本地人工智能助手，所有查询均在本地设备运行，全面阻断第三方遥测和数据追踪。",
    velvii: "Velvii Dating 是一款高雅、注重隐私的社交匹配平台，通过安全的本地客户端匹配技术促进人们之间的真诚连接。"
  },
  ja: {
    group: "Rizqara グループは、12の主要部門とプロジェクトで構成される、プライバシー最優先のプレミアム・デジタル・テクノロジー・コングロマリットです。創設者 Aurangzeb Sunny の指揮の下、すべての処理がデバイス上でローカルに完結し、超高速かつ追跡ゼロのパフォーマンスを実現します。",
    tech: "Rizqara Tech は、ユーザーのプライバシーを完全に保護しながら、高性能なコンシューマ向けソフトウェア、自動化スクリプト、デジタルソリューションを開発する最高峰のシステム開発部門です。",
    healthcare: "Rizqara Healthcare は、オンライン追跡を行わずに、ローカルで安全に動作する診療予約ディレクトリやオンライン診療相談プラットフォームを提供します。",
    shop: "Rizqara Shop は、厳選されたハイエンドなテック製品やブランドグッズを、安全なローカル決済システムで提供する高級Eコマースプラットフォームです。",
    education: "Rizqara Global Education は、学生が世界各地で学べるよう、スムーズな大学進学コンサルタントやグローバルなアカデミックアドバイジングをお届けします。",
    restaurant: "Rizqara Restaurant は、ファインダイニングのプロデュースや高級ケータリングの紹介、およびリアルタイムなオフライン対応予約に対応したグルメポートフォリオを展開します。",
    science: "Rizqara Science & Innovation Club は、先進的な STEM 教育プログラムやロボティクスワークショップ、および科学研究の取り組みを学生向けに開催します。",
    foundation: "Rizqara Foundation は、教育アクセスの向上、ITリテラシー의 普及、およびグローバル社会の福祉増進に努める非営利慈善活動組織です。",
    times: "Rizqara Times は、追跡コードを一切排除し、客観的でクリーンなニュース、最先端テクノロジーの考察、およびグループ動向を発信する独立系メディアです。",
    pos: "Rizqara POS & Solution は、現代の店舗運営に向けた高性能なPOSレジシステムおよび店舗デジタルトランスフォーメーション自動化ツールを提供します。",
    extraction: "Rizqara Extraction は、リアルタイムかつ高速なクライアントサイドデータ抽出およびウェブスクレイピングプラットフォームです。",
    pengu: "Pengu AI は、外部へのデータ送信なしで全ての質問回答をローカルで処理する、プライバシー重視の安全なオフラインファーストAIアシスタントです。",
    velvii: "Velvii Dating は、ローカル環境のセキュアなマッチングシステムを活用し、人々がプライバシーを守りながら繋gれる上品なマッチングアプリです。"
  },
  hi: {
    group: "Rizqara Group एक प्रीमियम, गोपनीयता-प्रथम डिजिटल तकनीक समूह है जो 12 मुख्य डिवीजनों और परियोजनाओं के एक एकीकृत पारिस्थितिकी तंत्र का प्रबंधन करता है। संस्थापक औरंगज़ेब सनी के नेतृत्व में, आपकी डेटा सुरक्षा और सुपर-फास्ट प्रदर्शन सुनिश्चित करने के लिए सभी प्रक्रियाएं आपके डिवाइस पर स्थानीय रूप से सुरक्षित रहती हैं।",
    tech: "Rizqara Tech एक प्रमुख कस्टम सॉफ़्टवेयर इंजीनियरिंग डिवीजन है जो पूर्ण उपयोगकर्ता गोपनीयता के साथ उच्च-प्रदर्शन उपभोक्ता सॉफ़्टवेयर और स्वचालन उपकरण बनाता है।",
    healthcare: "Rizqara Healthcare बिना किसी ऑनलाइन ट्रैकिंग के स्थानीय रूप से कार्य करने वाले क्लिनिकल निर्देशिका, टेलीहेल्थ परामर्श और स्वास्थ्य सूचकांक प्रदान करता है।",
    shop: "Rizqara Shop एक लक्जरी ई-कॉमर्स प्लेटफॉर्म है जो सुरक्षित ग्राहक-साइड प्रोसेसिंग के साथ प्रीमियम तकनीकी उत्पाद और अनुकूलित मर्चेंडाइज पेश करता.है।",
    education: "Rizqara Global Education छात्रों को दुनिया भर में अध्ययन करने में मदद करने के लिए निर्बाध विश्वविद्यालय प्रवेश परामर्श और अकादमिक सलाह प्रदान करता है।",
    restaurant: "Rizqara Restaurant रियल-टाइम ऑफलाइन बुकिंग के साथ प्रीमियम डाइनिंग, लजीज खानपान विकल्पों और संवादात्मक गैस्ट्रोनोमिक अनुभव प्रदान करता है।",
    science: "Rizqara Science & Innovation Club छात्रों के लिए उन्नत एसटीईएम कार्यक्रमों, रोबोटिक्स कार्यशालाओं और वैज्ञानिक अनुसंधान पहलों का आयोजन करता है।",
    foundation: "Rizqara Foundation एक गैर-लाभकारी संगठन है जो वैश्विक स्तर पर शिक्षा की पहुंच, तकनीकी साक्षरता और सामाजिक कल्याण में सुधार के लिए समर्पित है।",
    times: "Rizqara Times एक स्वतंत्र मीडिया आउटलेट है जो शून्य ट्रैकर्स के साथ वैश्विक समाचार, तकनीकी अंतर्दृष्टि और समूह अपडेट प्रदान करता है।",
    pos: "Rizqara POS & Solution आधुनिक व्यापारी सेवाओं के लिए उच्च-प्रदर्शन बिक्री प्रणाली (POS) और डिजिटल खुदरा स्वचालन उपकरण प्रदान करता है।",
    extraction: "Rizqara Extraction एक उच्च-गति लीड इंटेलिजेंस और क्लाइंट-साइड वेब स्क्रैपिंग प्लेटफॉर्म है जो तुरंत स्वच्छ डेटासेट पुनर्प्राप्त करता है।",
    pengu: "Pengu AI एक सुरक्षित, ऑफलाइन-प्रथम एआई सहायक है जो बाहरी टेलीमेट्री के बिना आपकी गोपनीयता की रक्षा के लिए सभी प्रश्नों को आपके डिवाइस पर संसाधित करता है।",
    velvii: "Velvii Dating एक सुरुचिपूर्ण, गोपनीयता-केंद्रित सामाजिक मिलान मंच है जिसे सुरक्षित स्थानीय मिलान तकनीकों के माध्यम से लोगों को जोड़ने के लिए डिज़ाइन किया गया है।"
  },
  fr: {
    group: "Le Groupe Rizqara est un conglomérat technologique haut de gamme et axé sur la confidentialité, gérant un écosystème intégré de 12 divisions et projets clés. Sous la direction du fondateur Aurangzeb Sunny, toutes les opérations et registres restent chiffrés localement sur votre appareil pour garantir une vitesse maximale et une confidentialité absolue.",
    tech: "Rizqara Tech est une division d'ingénierie logicielle sur mesure créant des applications grand public haute performance et des scripts d'automatisation dans le respect total de la vie privée.",
    healthcare: "Rizqara Healthcare fournit des annuaires cliniques dynamiques, des consultations de télémédecine et des indices de bien-être fonctionnant hors ligne et sans traçage.",
    shop: "Rizqara Shop est une plateforme e-commerce de luxe proposant des produits technologiques haut de gamme et des goodies personnalisés via un traitement client sécurisé.",
    education: "Rizqara Global Education propose un accompagnement complet aux admissions universitaires internationales et des services d'orientation académique globale.",
    restaurant: "Rizqara Restaurant propose des expériences culinaires raffinées, des index de traiteurs gastronomiques et des services de réservation hors ligne en temps réel.",
    science: "Le Club d'Innovation Scientifique de Rizqara propose aux étudiants des programmes STEM avancés, des ateliers de robotique et des projets de recherche scientifique.",
    foundation: "La Fondation Rizqara est une association à but non lucratif dédiée à l'accès universel à l'éducation, à l'alphabétisation numérique et au bien-être des communautés.",
    times: "Rizqara Times est un média d'information indépendant délivrant un journalisme objectif, des analyses technologiques et les actualités du conglomérat sans aucun traceur.",
    pos: "Rizqara POS & Solution fournit des systèmes de point de vente performants et des solutions d'automatisation de vente au détail pour les commerces modernes.",
    extraction: "Rizqara Extraction est un outil ultra-rapide d'extraction de données web fonctionnant en local pour collecter proprement et instantanément vos bases de données.",
    pengu: "Pengu AI est un assistant virtuel sécurisé fonctionnant exclusivement en local pour traiter vos requêtes sans envoyer de données à des serveurs tiers.",
    velvii: "Velvii Dating est une application de rencontres élégante et privée, connectant les utilisateurs via un algorithme de correspondance local hautement sécurisé."
  },
  es: {
    group: "Rizqara Group es un conglomerado tecnológico digital premium y enfocado en la privacidad que gestiona un ecosistema integrado de 12 divisiones y proyectos. Bajo el liderazgo del fundador Aurangzeb Sunny, todos los datos y operaciones se almacenan localmente en su dispositivo para garantizar máxima velocidad sin rastreo externo.",
    tech: "Rizqara Tech es la división de ingeniería de software personalizado que crea soluciones avanzadas, automatizaciones y aplicaciones de alta velocidad sin rastrear al usuario.",
    healthcare: "Rizqara Healthcare ofrece directorios médicos dinámicos y consultas de telemedicina seguras que operan de forma offline y libre de cookies de rastreo.",
    shop: "Rizqara Shop es una tienda de comercio electrónico exclusiva que ofrece productos de tecnología premium y mercancía oficial procesada localmente.",
    education: "Rizqara Global Education brinda consultoría de admisiones universitarias internacionales y asesoría académica para ayudar a estudiantes a estudiar en el extranjero.",
    restaurant: "Rizqara Restaurant ofrece curaduría de alta cocina, catering premium y portafolios interactivos con reservas locales en tiempo real.",
    science: "Rizqara Science & Innovation Club impulsa el aprendizaje de robótica avanzada, programas STEM de primer nivel y proyectos científicos estudiantiles.",
    foundation: "Rizqara Foundation es una organización benéfica sin fines de lucro dedicada a ampliar el acceso a la educación, la alfabetización digital y el bienestar social.",
    times: "Rizqara Times es un portal periodístico libre de anuncios e intrusiones, enfocado en dar a conocer avances de la tecnología y noticias del sector.",
    pos: "Rizqara POS & Solution ofrece terminales de punto de venta ágiles y sistemas de automatización minorista digital para optimizar comercios modernos.",
    extraction: "Rizqara Extraction es una plataforma veloz de extracción de datos web que extrae conjuntos de datos de forma limpia y directa al navegador.",
    pengu: "Pengu AI es un asistente inteligente offline que procesa solicitudes localmente en el dispositivo para mantener segura toda su información privada.",
    velvii: "Velvii Dating es una sofisticada red social de conexiones personales que une a las personas respetando al máximo la confidencialidad mediante emparejamiento local."
  },
  ru: {
    group: "Rizqara Group — это премиальный технологический конгломерат, ориентированный на полную конфиденциальность и управляющий 12 ключевыми подразделениями. Под руководством основателя Аурангзеба Санни все данные шифруются локально на вашем устройстве, обеспечивая высочайшую скорость работы.",
    tech: "Rizqara Tech разрабатывает высокопроизводительное ПО, скрипты автоматизации и цифровые системы в условиях бескомпромиссной защиты пользовательских данных.",
    healthcare: "Rizqara Healthcare предоставляет клинические справочники и платформы для телемедицинских консультаций, работающие в автономном режиме без трекеров.",
    shop: "Rizqara Shop предлагает премиальные гаджеты и фирменную продукцию в рамках безопасной системы с локальной обработкой транзакций.",
    education: "Rizqara Global Education помогает абитуриентам при поступлении в международные вузы и предлагает глобальные академические услуги.",
    restaurant: "Rizqara Restaurant — это изысканная гастрономия, организация банкетов премиум-класса и локальное онлайн-бронирование столиков.",
    science: "Rizqara Science & Innovation Club организует передовые программы STEM, курсы по робототехнике и научные инициативы для молодежи.",
    foundation: "Благотворительный фонд Rizqara Foundation занимается расширением доступа к образованию, повышением цифровой грамотности и поддержкой нуждающихся.",
    times: "Rizqara Times — это независимое издание, публикующее объективные новости, статьи об ИТ и событиях конгломерата без отслеживания действий читателей.",
    pos: "Rizqara POS & Solution предлагает современные облачные кассовые аппараты и решения для торговой автоматизации торговых сетей.",
    extraction: "Rizqara Extraction — это высокоскоростной инструмент парсинга данных, позволяющий получать чистые массивы данных в реальном времени.",
    pengu: "Pengu AI — персональный ИИ-ассистент, обрабатывающий текстовые запросы локально, что полностью предотвращает утечку личных данных в сеть.",
    velvii: "Velvii Dating — элегантный сервис знакомств, соединяющий сердца при помощи уникальных и безопасных алгоритмов локального сопоставления."
  },
  de: {
    group: "Die Rizqara-Gruppe ist ein führendes, auf Privatsphäre ausgerichtetes Technologie-Konglomerat mit 12 Kernbereichen. Unter Gründer Aurangzeb Sunny verbleiben alle Betriebsabläufe und Register ausschließlich lokal auf Ihrem Gerät, um Datenspionage zu verhindern und Höchstgeschwindigkeit zu garantieren.",
    tech: "Rizqara Tech entwickelt maßgeschneiderte High-End-Anwendungen, Automatisierungsskripte und digitale Systemarchitekturen bei absoluter Datenanonymität.",
    healthcare: "Rizqara Healthcare bietet datenschutzkonforme Online-Sprechstunden und medizinische Leitfäden, die offline und ohne Cookie-Tracking betrieben werden.",
    shop: "Rizqara Shop ist ein Premium-E-Commerce-Erlebnis für Luxus-Tech-Produkte und exklusives Conglomerate-Merchandising mit sicherer lokaler Abrechnung.",
    education: "Rizqara Global Education bietet erstklassige Beratung bei Auslandsstudien sowie universitäre Zulassungsverfahren für ambitionierte Studierende weltweit.",
    restaurant: "Rizqara Restaurant kuratiert erlesene Gastronomie, stellt Buffets und bietet ein interaktives Buchungstool für Tischreservierungen in Echtzeit.",
    science: "Der Rizqara Science & Innovation Club bietet fortschrittliche MINT-Förderprogramme, Robotik-Projekte und Forschungsinitiativen für junge Talente.",
    foundation: "Die gemeinnützige Rizqara Foundation fördert weltweit Bildungsgerechtigkeit, technologische Kompetenz sowie gemeindebasierte Hilfsprojekte.",
    times: "Rizqara Times ist ein werbefreier Nachrichtensender für objektiven IT-Journalismus und conglomerate Nachrichten, völlig frei von Webanalysetools.",
    pos: "Rizqara POS & Solution liefert hochgradig optimierte Kassensysteme und digitale Einzelhandelsautomatisierungen für moderne Verkaufsstellen.",
    extraction: "Rizqara Extraction ist eine extrem schnelle Plattform zur Webdatenextraktion, die Datensätze direkt und sauber im Browser strukturiert.",
    pengu: "Pengu AI ist eine sichere, offline-fähige künstliche Intelligenz, die alle Konversationen lokal verarbeitet und keinerlei Serverübertragungen tätigt.",
    velvii: "Velvii Dating ist ein exklusives und geschütztes soziales Matching-Netzwerk, das ehrliche Beziehungen durch lokale Verschlüsselungsalgorithmen ermöglicht."
  },
  pt: {
    group: "O Grupo Rizqara é um conglomerado tecnológico focado em privacidade que gerencia um ecossistema de 12 divisões e marcas. Sob a liderança do fundador Aurangzeb Sunny, todo o processamento de dados é mantido localmente para velocidade instantânea e confidencialidade.",
    tech: "Rizqara Tech é a divisão de engenharia especializada que desenvolve ferramentas de automação, softwares corporativos e soluções digitais seguras.",
    healthcare: "Rizqara Healthcare disponibiliza prontuários digitais e consultas de telemedicina rápidos que operam localmente e de forma offline.",
    shop: "Rizqara Shop é uma loja de luxo que oferece produtos inovadores e brindes de alta qualidade com transações encriptadas no navegador.",
    education: "Rizqara Global Education oferece suporte especializado no ingresso em universidades do exterior e assessoria acadêmica global para estudantes.",
    restaurant: "Rizqara Restaurant é focado no melhor da gastronomia, organizando menus exclusivos e reservas presenciais rápidas.",
    science: "Rizqara Science & Innovation Club desenvolve programas avançados de robótica, aprendizado STEM e pesquisas acadêmicas para o meio escolar.",
    foundation: "Rizqara Foundation é a iniciativa social focada na erradicação do analfabetismo digital e na democratização da educação no planeta.",
    times: "Rizqara Times é o canal corporativo oficial livre de rastreamento para ler matérias de tecnologia, novidades e anúncios das divisões.",
    pos: "Rizqara POS & Solution oferece PDVs integrados e ferramentas completas para modernizar e agilizar o comércio varejista tradicional.",
    extraction: "Rizqara Extraction é uma ferramenta ágil de análise web e coleta de dados capaz de estruturar dados limpos com rapidez.",
    pengu: "Pengu AI é o assistente virtual privativo que executa todas as análises no próprio dispositivo sem vazar suas informações ou pesquisas.",
    velvii: "Velvii Dating é uma comunidade elegante de conexões afetivas que conecta casais sob as mais rigorosas camadas locais de confidencialidade."
  },
  bn: {
    group: "Rizqara গ্রুপ হল একটি প্রিমিয়াম, প্রাইভেসি-ফার্স্ট ডিজিটাল প্রযুক্তি সমষ্টি যা ১২টি মূল বিভাগ এবং প্রকল্প পরিচালনা করে—যার মধ্যে রয়েছে Rizqara Tech, Healthcare, Shop, Global Education, Restaurant, Science Club, Foundation, Times, POS & Solution, Extraction, Pengu AI, এবং Velvii Dating। প্রতিষ্ঠাতা আওরঙ্গজেব সানীর অধীনে, অতি-দ্রুত কর্মক্ষমতা অর্জনের সময় টেলিমেট্রি ট্র্যাকিং দূর করতে সমস্ত ক্রিয়াকলাপ এবং রেজিস্টার আপনার ডিভাইসে স্থানীয়ভাবে সুরক্ষিত থাকে।",
    tech: "Rizqara Tech হল একটি শীর্ষস্থানীয় কাস্টম সফ্টওয়্যার ইঞ্জিনিয়ারিং বিভাগ যা সম্পূর্ণ ব্যবহারকারীর গোপনীয়তার সাথে উচ্চ-কার্যক্ষমতাসম্পন্ন সফ্টওয়্যার, অটোমেশন স্ক্রিপ্ট এবং ডিজিটাল সমাধান তৈরি করে।",
    healthcare: "Rizqara Healthcare একটি সম্পূর্ণ গতিশীল ক্লিনিকাল ডিরেক্টরি এবং টেলিহেলথ পরামর্শ প্ল্যাটফর্ম প্রদান করে যা ব্যবহারকারী ট্র্যাকিং ছাড়াই অফলাইনে কাজ করে।",
    shop: "Rizqara Shop হল একটি লাক্সারি ই-কমার্স প্ল্যাটফর্ম যা সুরক্ষিত, ব্রাউজার-ভিত্তিক স্যান্ডবক্সিংয়ের মাধ্যমে প্রিমিয়াম পণ্য সরবরাহ করে।",
    education: "Rizqara Global Education শিক্ষার্থীদের বিশ্বব্যাপী অধ্যয়নে সহায়তা করার জন্য একটি নিরবচ্ছিন্ন বিশ্ববিদ্যালয় ভর্তি পরামর্শ এবং বিশ্বব্যাপী একাডেমিক পরামর্শ সূচক প্রদান করে।",
    restaurant: "Rizqara Restaurant চমৎকার ডাইনিং কিউরেশন এবং রিয়েল-টাইম অফলাইন বুকিং সহ প্রিমিয়াম ইন্টারেক্টিভ রন্ধনসম্পর্কীয় পোর্টফোলিও সরবরাহ করে।",
    science: "Rizqara Science & Innovation Club শিক্ষার্থীদের জন্য উন্নত STEM প্রোগ্রাম, রোবোটিক্স ওয়ার্কশপ এবং বৈজ্ঞানিক গবেষণা উদ্যোগের আয়োজন করে।",
    foundation: "Rizqara Foundation হল একটি সামাজিক উদ্যোগ যা ডিজিটাল নিরক্ষরতা দূরীকরণ এবং বিশ্বব্যাপী শিক্ষাকে গণতান্ত্রিক করার উপর দৃষ্টি নিবদ্ধ করে।",
    times: "Rizqara Times হল প্রযুক্তিগত খবর, নতুন রিলিজ এবং অফিসিয়াল কর্পোরেট আপডেট পড়ার জন্য একটি ট্র্যাকার-মুক্ত অফিসিয়াল প্রকাশনা চ্যানেল।",
    pos: "Rizqara POS & Solution ঐতিহ্যবাহী খুচরা ব্যবসাকে আধুনিক ও সচল করতে সম্পূর্ণ সমন্বিত পিওএস সিস্টেম এবং ইনভেন্টরি ম্যানেজমেন্ট টুল সরবরাহ করে।",
    extraction: "Rizqara Extraction হল একটি অত্যন্ত দ্রুত ওয়েব স্ক্র্যাপিং এবং ডেটা নিষ্কাশন টুল যা সুরক্ষিত স্থানীয় স্যান্ডবক্সে কাজ করে।",
    pengu: "Pengu AI হল একটি সুরক্ষিত, অফলাইন-সক্ষম কৃত্রিম বুদ্ধিমত্তা যা কোনো বাহ্যিক সার্ভার কল ছাড়াই স্থানীয়ভাবে সমস্ত চ্যাট কথোপকথন প্রক্রিয়া করে।",
    velvii: "Velvii Dating হল একটি প্রিমিয়াম এবং সুরক্ষিত সামাজিক ম্যাচিং নেটওয়ার্ক যা স্থানীয় এনক্রিপশন অ্যালগরিদমের মাধ্যমে খাঁটি সম্পর্ক গড়ে তোলে।"
  }
};

const SearchPage: React.FC = () => {
  // Multilingual states
  const [currentLanguage, setCurrentLanguage] = useState(() => localStorage.getItem('rizqara_language') || 'en');
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const [isHomeLangMenuOpen, setIsHomeLangMenuOpen] = useState(false);

  // Translation helpers
  const t = (key: string): string => {
    return uiTranslations[currentLanguage]?.[key] || uiTranslations['en']?.[key] || key;
  };

  const translateOverview = (id: string): string => {
    if (id === 'search') {
      if (currentLanguage === 'bn') return "Rizqara Search হল প্রিমিয়াম, গোপনীয়তা-প্রথম সার্চ হাব যা পরম স্থানীয় স্যান্ডবক্সিংয়ের অধীনে সমস্ত রিজকারা বিভাগ, বাহ্যিক নোড এবং এআই ডেটাবেসগুলিকে সূচক করে।";
      if (currentLanguage === 'hi') return "Rizqara Search एक परम, गोपनीयता-प्रथम खोज हब है जो पूर्ण स्थानीय सैंडबॉक्सिंग के तहत सभी रिज़कारा डिवीजनों, बाहरी नोड्स और एआई डेटाबेस को अनुक्रमित करता है।";
      if (currentLanguage === 'ar') return "Rizqara Search هو محرك البحث النهائي والأول للخصوصية الذي يفهرس جميع أقسام ريزقارا والعقد الخارجية وقواعد بيانات الذكاء الاصطناعي تحت حماية كاملة ومحلية.";
      if (currentLanguage === 'zh') return "Rizqara Search 是终极、隐私至上的搜索引擎枢纽，在绝对的本地沙箱保护下对所有 Rizqara 部门、外部节点和 AI 数据库进行索引。";
      if (currentLanguage === 'ja') return "Rizqara Search は、プライバシー最優先の究極 of 検索ハブであり、完全に保護されたローカル環境下で、Rizqara の全部門、外部ノード、および AI データベースをインデックス化します。";
      if (currentLanguage === 'fr') return "Rizqara Search est le moteur de recherche ultime respectueux de la vie privée qui indexe toutes les divisions de Rizqara, les nœuds externes et les bases de données d'IA dans un bac à sable local absolu.";
      if (currentLanguage === 'es') return "Rizqara Search es el motor de búsqueda definitivo y centrado en la privacidad que indexa todas las divisiones de Rizqara, nodos externos y bases de datos de IA bajo un aislamiento local absoluto.";
      if (currentLanguage === 'ru') return "Rizqara Search — это совершенная поисковая система, ориентированная на конфиденциальность, которая индексирует все подразделения Rizqara, внешние узлы и базы данных ИИ в абсолютной локальной песочнице.";
      if (currentLanguage === 'de') return "Rizqara Search ist die ultimative, privatsphäre-orientierte Suchmaschine, die alle Rizqara-Bereiche, externen Knoten und KI-Datenbanken unter absoluter lokaler Sandbox-Verschlüsselung indiziert.";
      if (currentLanguage === 'pt') return "Rizqara Search é o motor de busca definitivo focado em privacidade que indexa todas as divisões Rizqara, nós externos e bancos de dados de IA sob isolamento local absoluto.";
      return "Rizqara Search is the ultimate, privacy-first search hub that indexes all Rizqara divisions, external nodes, and AI databases under absolute local sandboxing.";
    }
    return localizedCompanyOverviews[currentLanguage]?.[id] || localizedCompanyOverviews['en']?.[id] || '';
  };

  const getLocalizedOverview = (kg: KnowledgeGraph): string => {
    const title = kg.title.toLowerCase();
    if (title.includes('search')) return translateOverview('search');
    if (title.includes('group') || title === 'rizqara') return translateOverview('group');
    if (title.includes('tech')) return translateOverview('tech');
    if (title.includes('healthcare')) return translateOverview('healthcare');
    if (title.includes('shop') || title.includes('store')) return translateOverview('shop');
    if (title.includes('education') || title.includes('global')) return translateOverview('education');
    if (title.includes('restaurant')) return translateOverview('restaurant');
    if (title.includes('science') || title.includes('club') || title.includes('rsic')) return translateOverview('science');
    if (title.includes('foundation')) return translateOverview('foundation');
    if (title.includes('times')) return translateOverview('times');
    if (title.includes('pos') || title.includes('solution')) return translateOverview('pos');
    if (title.includes('extraction')) return translateOverview('extraction');
    if (title.includes('pengu')) return translateOverview('pengu');
    if (title.includes('velvii')) return translateOverview('velvii');
    return kg.desc;
  };

  // Conversational AI States
  interface ChatMessage {
    sender: 'user' | 'ai';
    text: string;
  }
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [speakingIndex, setSpeakingIndex] = useState<number | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [showAiOverview, setShowAiOverview] = useState(true);

  // AI Response Generator
  const getAIResponse = (input: string): string => {
    const q = input.toLowerCase().trim();
    if (q.includes('privac') || q.includes('secur') || q.includes('offline') || q.includes('local') || q.includes('كيف يحمي') || q.includes('隐私') || q.includes('個人情報') || q.includes('गोपनीयता') || q.includes('données')) {
      return uiTranslations[currentLanguage]?.['privacyDesc'] || 
        (currentLanguage === 'ar' ? "يعمل Rizqara على بنية أساسية محلية غير متصلة بالإنترنت بالكامل. يتم تخزين جميع عمليات البحث والإعدادات والسجلات بأمان على جهازك دون أي تتبع." :
         currentLanguage === 'zh' ? "Rizqara 基于离线优先的本地客户端沙箱架构。所有搜索、设置和历史记录均安全存储在您的本地设备上，不进行任何遥测数据追踪。" :
         currentLanguage === 'ja' ? "Rizqaraは、完全にローカルで動作するオフラインファースト設計を採用しています。検索履歴や設定はデバイス内に安全に保存され、追跡の心配はありません。" :
         currentLanguage === 'hi' ? "Rizqara पूरी तरह से ऑफ़लाइन-प्रथम और डिवाइस-आधारित सैंडबॉक्स आर्किटेक्चर पर काम करता है। आपका डेटा बिना किसी ट्रैकिंग के सुरक्षित रहता है।" :
         "Rizqara operates on an offline-first, client-side sandbox architecture. All searches, settings, and histories are stored safely on your local device with zero telemetry tracking.");
    }
    if (q.includes('founder') || q.includes('ceo') || q.includes('sunny') || q.includes('aurangzeb') || q.includes('المؤسس') || q.includes('创始人') || q.includes('創設者') || q.includes('संस्थापक') || q.includes('fondateur')) {
      return currentLanguage === 'ar' ? "تأسست Rizqara بواسطة أورنجزيب سني، المهندس الرقمي الملتزم بتطوير برامج استهلاكية ممتازة وتصميمات فائقة الجودة تحترم الخصوصية." :
             currentLanguage === 'zh' ? "Rizqara 由 Aurangzeb Sunny 创立，他是一位致力于开发高性能、精美且尊重隐私的消费级软件的数字架构师。" :
             currentLanguage === 'ja' ? "Rizqaraは、高性能で美しく、プライバシーを尊重したソフトウェア開発に尽力するデジタルアーキテクト、Aurangzeb Sunny によって設立されました。" :
             currentLanguage === 'hi' ? "Rizqara की स्थापना औरंगज़ेब सनी द्वारा की गई थी, जो एक दूरदर्शी डिजिटल आर्किटेक्ट हैं और उपयोगकर्ता के अनुकूल सॉफ्टवेयर विकसित करने के लिए समर्पित हैं।" :
             "Rizqara was founded by Aurangzeb Sunny, a visionary digital architect dedicated to developing high-performance, beautiful, and privacy-respecting consumer software.";
    }
    if (q.includes('search') || q.includes('engine')) return translateOverview('search');
    if (q.includes('velvii') || q.includes('velvi')) return translateOverview('velvii');
    if (q.includes('healthcare') || q.includes('health') || q.includes('medical') || q.includes('صحة') || q.includes('医疗') || q.includes('医療') || q.includes('स्वास्थ्य') || q.includes('santé') || q.includes('médic')) return translateOverview('healthcare');
    if (q.includes('tech') || q.includes('software')) return translateOverview('tech');
    if (q.includes('shop') || q.includes('store') || q.includes('ecommerce') || q.includes('تسوق') || q.includes('商店') || q.includes('ショップ') || q.includes('दुकान') || q.includes('boutique') || q.includes('tienda')) return translateOverview('shop');
    if (q.includes('education') || q.includes('global education') || q.includes('study') || q.includes('تعليم') || q.includes('教育') || q.includes('पढ़ाई') || q.includes('étud') || q.includes('estud')) return translateOverview('education');
    if (q.includes('restaurant') || q.includes('food') || q.includes('cafe') || q.includes('مطعم') || q.includes('餐厅') || q.includes('レストラン') || q.includes('भोजन') || q.includes('comida')) return translateOverview('restaurant');
    if (q.includes('science') || q.includes('club') || q.includes('rsic') || q.includes('robot') || q.includes('علوم') || q.includes('科学') || q.includes('विज्ञान') || q.includes('robotique')) return translateOverview('science');
    if (q.includes('foundation') || q.includes('charity') || q.includes('خير') || q.includes('基金会') || q.includes('財団') || q.includes('संस्था') || q.includes('fondation') || q.includes('fundac')) return translateOverview('foundation');
    if (q.includes('times') || q.includes('news') || q.includes('صحافة') || q.includes('新闻') || q.includes('ニュース') || q.includes('समाचार') || q.includes('journ') || q.includes('notíc')) return translateOverview('times');
    if (q.includes('pos') || q.includes('solution') || q.includes('retail')) return translateOverview('pos');
    if (q.includes('extraction') || q.includes('scrap') || q.includes('lead')) return translateOverview('extraction');
    if (q.includes('pengu')) return translateOverview('pengu');
    return translateOverview('group');
  };

  // TTS helper
  const speakText = (text: string, index: number) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      if (speakingIndex === index) {
        setSpeakingIndex(null);
        return;
      }
      const utterance = new SpeechSynthesisUtterance(text);
      const voices = window.speechSynthesis.getVoices();
      
      let selectedVoice = voices.find(v => 
        (v.name.toLowerCase().includes('female') || 
         v.name.toLowerCase().includes('zira') || 
         v.name.toLowerCase().includes('samantha') || 
         v.name.toLowerCase().includes('tessa') ||
         v.name.toLowerCase().includes('karen') ||
         v.name.toLowerCase().includes('google us english') ||
         v.name.toLowerCase().includes('moira')) && 
        v.lang.toLowerCase().startsWith(currentLanguage === 'ar' ? 'ar' : currentLanguage)
      );

      if (!selectedVoice) {
        selectedVoice = voices.find(v => v.lang.toLowerCase().startsWith(currentLanguage));
      }
      
      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }
      
      utterance.pitch = 1.15;
      utterance.rate = 0.95;
      
      utterance.onend = () => setSpeakingIndex(null);
      utterance.onerror = () => setSpeakingIndex(null);

      setSpeakingIndex(index);
      window.speechSynthesis.speak(utterance);
    } else {
      alert(t('voiceError'));
    }
  };

  // Clipboard copy helper
  const handleCopyText = (text: string, index: number) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    });
  };

  const handleAiFollowUp = (text: string) => {
    if (isAiTyping) return;
    setChatHistory(prev => [...prev, { sender: 'user', text }]);
    setChatInput('');
    setIsAiTyping(true);
    setTimeout(() => {
      const reply = getAIResponse(text);
      setChatHistory(prev => [...prev, { sender: 'ai', text: reply }]);
      setIsAiTyping(false);
    }, 700);
  };

  // Language side effect
  useEffect(() => {
    localStorage.setItem('rizqara_language', currentLanguage);
    document.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
  }, [currentLanguage]);

  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [query, setQuery] = useState(initialQuery);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [isSearched, setIsSearched] = useState(!!initialQuery);
  const [activeTab, setActiveTab] = useState('All');
  const [isListening, setIsListening] = useState(false);
  const [isLensOpen, setIsLensOpen] = useState(false);
  
  // Custom states for premium interactivity
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [expandedPAA, setExpandedPAA] = useState<number | null>(null);
  const [selectedImage, setSelectedImage] = useState<ImageResult | null>(null);
  const [playingVideo, setPlayingVideo] = useState<VideoResult | null>(null);
  const [searchTime, setSearchTime] = useState(0.34);
  const [searchCount, setSearchCount] = useState(17);

  // ── FEATURE 1: Dark Mode ──
  const getInitialTheme = () => {
    const stored = localStorage.getItem('rizqara_theme');
    if (stored) return stored;
    const hour = new Date().getHours();
    return (hour >= 19 || hour < 6) ? 'dark' : 'light';
  };
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme as () => 'light' | 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('rizqara_theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');

  // ── FEATURE 2: Bookmarks ──
  interface BookmarkItem { title: string; url: string; desc: string; favicon?: string; }
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>(() => {
    try { return JSON.parse(localStorage.getItem('rizqara_bookmarks') || '[]'); } catch { return []; }
  });
  const [showBookmarks, setShowBookmarks] = useState(false);

  useEffect(() => {
    localStorage.setItem('rizqara_bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  const toggleBookmark = (item: BookmarkItem) => {
    setBookmarks(prev => {
      const exists = prev.some(b => b.url === item.url);
      return exists ? prev.filter(b => b.url !== item.url) : [item, ...prev];
    });
  };

  const isBookmarked = (url: string) => bookmarks.some(b => b.url === url);

  // ── FEATURE 3: Did You Mean (Levenshtein typo correction) ──
  const levenshtein = (a: string, b: string): number => {
    const m = a.length, n = b.length;
    const dp: number[][] = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
      dp[i][j] = a[i-1] === b[j-1] ? dp[i-1][j-1] : 1 + Math.min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]);
    }
    return dp[m][n];
  };

  const allKnownTerms = [
    'rizqara', 'rizqara tech', 'rizqara shop', 'rizqara global education',
    'rizqara restaurant', 'rizqara times', 'rizqara foundation', 'rizqara healthcare',
    'rizqara extraction', 'voca messenger', 'pengu ai', 'elevatecv', 'velvii dating',
    'zero code academy', 'jeevita', 'getprojects', 'rizqara pos', 'quakeshield'
  ];

  const getDidYouMean = (q: string): string | null => {
    if (!q || q.length < 4) return null;
    const norm = q.toLowerCase().trim();
    if (allKnownTerms.includes(norm)) return null;
    let best: string | null = null;
    let bestDist = Infinity;
    for (const term of allKnownTerms) {
      const dist = levenshtein(norm, term);
      const threshold = Math.max(2, Math.floor(term.length * 0.3));
      if (dist < bestDist && dist <= threshold) { bestDist = dist; best = term; }
    }
    return best;
  };

  // ── FEATURE 4: Instant Search (live results while typing) ──
  const [isLiveSearching, setIsLiveSearching] = useState(false);
  const liveSearchTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleQueryChange = (value: string) => {
    setQuery(value);
    if (isSearched && value.trim()) {
      setIsLiveSearching(true);
      if (liveSearchTimeout.current) clearTimeout(liveSearchTimeout.current);
      liveSearchTimeout.current = setTimeout(() => {
        setSearchQuery(value.trim());
        setIsLiveSearching(false);
      }, 280);
    }
  };

  // ── FEATURE 5: Keyboard Ninja Mode ──
  const [showKbdToast, setShowKbdToast] = useState(false);
  const kbdToastTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      const isInput = tag === 'INPUT' || tag === 'TEXTAREA';
      // '/' or 'Ctrl+K' — focus search
      if ((e.key === '/' || (e.ctrlKey && e.key === 'k')) && !isInput) {
        e.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
      }
      // 'Escape' — clear/blur
      if (e.key === 'Escape') {
        inputRef.current?.blur();
        setShowSuggestions(false);
        setShowBookmarks(false);
      }
      // 'b' — toggle bookmarks (when not typing)
      if (e.key === 'b' && !isInput) {
        setShowBookmarks(s => !s);
      }
      // '?' — show keyboard shortcut toast
      if (e.key === '?' && !isInput) {
        setShowKbdToast(true);
        if (kbdToastTimeout.current) clearTimeout(kbdToastTimeout.current);
        kbdToastTimeout.current = setTimeout(() => setShowKbdToast(false), 3500);
      }
      // 'd' — toggle dark mode (when not typing)
      if (e.key === 'd' && !isInput) {
        toggleTheme();
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [theme]);

  // ── FEATURE 6: Real YouTube Embed ──
  const getYouTubeId = (url: string): string | null => {
    const match = url.match(/(?:v=|youtu\.be\/)([\w-]{11})/);
    return match ? match[1] : null;
  };

  const inputRef = useRef<HTMLInputElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  // Synchronize state when URL query parameters change (e.g. reload, back/forward buttons, new search)
  useEffect(() => {
    const q = searchParams.get('q') || '';
    setQuery(q);
    setSearchQuery(q);
    setIsSearched(!!q);
    if (q) {
      // Simulate query metrics
      setSearchTime(parseFloat((0.15 + Math.random() * 0.25).toFixed(2)));
      const filteredResults = getFilteredResults(q);
      setSearchCount(filteredResults.length);
      
      // Auto-scroll to top so the stats header (About X results) is immediately visible without manual scrolling
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [searchParams]);

  // Auto-scroll to top when switching search tabs (All, Images, Videos, News)
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeTab]);

  // AI chat initialization effect
  useEffect(() => {
    if (isSearched && searchQuery) {
      setChatHistory([
        { sender: 'ai', text: getAIResponse(searchQuery) }
      ]);
    }
  }, [searchQuery, isSearched, currentLanguage]);

  // Premium SEO updates
  useEffect(() => {
    if (isSearched && searchQuery) {
      // Get filtered search results based on user query
      const matchedResults = getFilteredResults(searchQuery);
      
      // Look for a highly relevant match (e.g. title or keywords contain the query)
      const queryNorm = searchQuery.toLowerCase().trim();
      const productMatch = matchedResults.find(item => 
        item.title.toLowerCase().includes(queryNorm) ||
        item.keywords.some(k => k.toLowerCase().includes(queryNorm)) ||
        item.id.toLowerCase().includes(queryNorm)
      );

      if (productMatch) {
        // If a specific Rizqara product/service was searched, represent it dynamically!
        const imageUrl = productMatch.url.startsWith('http') && !productMatch.url.includes('facebook') && !productMatch.url.includes('linkedin') && !productMatch.url.includes('github')
          ? `https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop`
          : window.location.origin + getItemLogo(productMatch);

        const absoluteUrl = `${window.location.origin}/?q=${encodeURIComponent(searchQuery)}`;

        // Construct high-fidelity Product or SoftwareApplication Schema
        const isApp = productMatch.category.toLowerCase() === 'tech';
        const productSchema = {
          "@context": "https://schema.org",
          "@type": isApp ? "SoftwareApplication" : "Product",
          "name": productMatch.title.split('|')[0].trim(),
          "description": productMatch.desc,
          "applicationCategory": isApp ? "BusinessApplication" : undefined,
          "operatingSystem": isApp ? "All" : undefined,
          "url": productMatch.url,
          "brand": {
            "@type": "Brand",
            "name": "Rizqara Group"
          },
          "offers": {
            "@type": "Offer",
            "price": "0.00",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock"
          }
        };

        updateSEO({
          title: `${productMatch.title.split('|')[0].trim()} - Rizqara Search`,
          desc: productMatch.desc,
          keywords: [
            ...productMatch.keywords,
            "rizqara", "rizqara search", "privacy search engine",
            searchQuery, `${searchQuery} on rizqara`
          ],
          image: imageUrl,
          url: absoluteUrl,
          type: "product",
          schema: productSchema
        });
      } else {
        // General search query (dynamic, representing search action)
        const absoluteUrl = `${window.location.origin}/?q=${encodeURIComponent(searchQuery)}`;
        
        // Find best images from imageResults that match the query
        const matchedImages = getFilteredImages(searchQuery);
        const imageUrl = matchedImages.length > 0 
          ? (matchedImages[0].url.startsWith('http') ? matchedImages[0].url : window.location.origin + matchedImages[0].url)
          : `${window.location.origin}/logo.png`;

        const searchResultsSchema = {
          "@context": "https://schema.org",
          "@type": "SearchResultsPage",
          "name": `Search results for "${searchQuery}" - Rizqara Search`,
          "url": absoluteUrl,
          "description": `Browse secure, tracker-free search results for "${searchQuery}" in the Rizqara ecosystem.`,
          "mainEntity": {
            "@type": "ItemList",
            "itemListElement": matchedResults.slice(0, 5).map((res, index) => ({
              "@type": "ListItem",
              "position": index + 1,
              "url": res.url,
              "name": res.title,
              "description": res.desc
            }))
          }
        };

        updateSEO({
          title: `${searchQuery} - Rizqara Search`,
          desc: `Secure, lightning-fast, and tracker-free query results for "${searchQuery}" on the Rizqara search engine.`,
          keywords: [
            searchQuery, "rizqara search", "secure search", "privacy search",
            "search results", `${searchQuery} search`, "tracker-free search"
          ],
          image: imageUrl,
          url: absoluteUrl,
          type: "website",
          schema: searchResultsSchema
        });
      }
    } else {
      // Home page: optimize with best-ranking terms and represent ALL major Rizqara products
      const homepageTitle = "Rizqara | Privacy-First Ecosystem & Search Engine";
      const homepageDesc = "Welcome to Rizqara Search — the premium, tracker-free digital hub & privacy-first search engine. Discover Rizqara Tech, Rizqara Shop, Global Education, Voca Messenger, Velvii Dating, Pengu AI, and our dynamic conglomerate ecosystem.";
      
      // Best-ranking high-traffic keywords representing ALL Rizqara products
      const allProductKeywords = [
        "rizqara", "rizqara search", "rizqara group", "rizqara tech", "rizqara shop", 
        "voca messenger", "velvii dating", "pengu ai", "elevatecv", "quakeshield", 
        "jeevita healthcare", "admission bondu", "zero code academy", "getprojects crm", 
        "rizqara global education", "rizqara restaurant", "rizqara times", "rizqara foundation", 
        "privacy search engine", "tracker free search", "secure web browser", "aurangzeb sunny",
        "royestheking", "bangladesh tech startup", "software automation bots", "ai client manager"
      ];

      const absoluteUrl = window.location.origin + "/";
      const homepageImageUrl = absoluteUrl + "logo.png";

      // Comprehensive organization, web site, and product list schema
      const homepageSchema = {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebSite",
            "@id": `${absoluteUrl}#website`,
            "url": absoluteUrl,
            "name": "Rizqara Search",
            "description": homepageDesc,
            "potentialAction": {
              "@type": "SearchAction",
              "target": {
                "@type": "EntryPoint",
                "urlTemplate": `${absoluteUrl}?q={search_term_string}`
              },
              "query-input": "required name=search_term_string"
            }
          },
          {
            "@type": "Organization",
            "@id": `${absoluteUrl}#organization`,
            "name": "Rizqara Group",
            "url": "https://www.facebook.com/rizqaragroup",
            "logo": homepageImageUrl,
            "sameAs": [
              "https://www.facebook.com/rizqaratechology/",
              "https://www.linkedin.com/company/rizqara-tech",
              "https://www.youtube.com/@rizqaratech",
              "https://www.instagram.com/rizqaratech/",
              "https://github.com/royestheking-a11y"
            ],
            "description": "Rizqara Group is a leading multinational conglomerate managing diverse portfolios across technology, e-commerce, education, hospitality, healthcare, media, and social welfare."
          },
          {
            "@type": "ItemList",
            "@id": `${absoluteUrl}#product-list`,
            "name": "Rizqara Ecosystem Products",
            "numberOfItems": searchItems.length,
            "itemListElement": searchItems.slice(0, 10).map((prod, index) => ({
              "@type": "ListItem",
              "position": index + 1,
              "url": prod.url,
              "name": prod.title.split('|')[0].trim(),
              "description": prod.desc
            }))
          }
        ]
      };

      updateSEO({
        title: homepageTitle,
        desc: homepageDesc,
        keywords: allProductKeywords,
        image: homepageImageUrl,
        url: absoluteUrl,
        type: "website",
        schema: homepageSchema
      });
    }
  }, [isSearched, searchQuery, currentLanguage]);

  // Suggestions vocabulary
  const allSuggestions = [
    "rizqara",
    "rizqara tech",
    "rizqara shop",
    "rizqara global education",
    "rizqara restaurant",
    "rizqara science and innovation club",
    "rizqara times",
    "rizqara foundation",
    "rizqara pos system",
    "rizqara solution",
    "getprojects",
    "pengu tech",
    "elevatecv",
    "admission bondu",
    "zero code academy",
    "jeevita",
    "voca messenger",
    "velvii dating",
    "rizqara healthcare",
    "rizqara extraction",
    "the higher academy of symbols",
    "symbols academy",
    "pengu inc",
    "pengu ai",
    "humanity public library",
    "quakeshield",
    "aurangzeb sunny portfolio",
    "quickhire",
    "techno care academy",
    "lovedetox",
    "auraz ecommerce",
    "sunflix",
    "aura movies",
    "dr khairul islam",
    "habiba khairy"
  ];

  // Auto-complete suggestion filter
  useEffect(() => {
    if (!query.trim()) {
      setSuggestions([]);
      return;
    }
    const filtered = allSuggestions.filter(item => 
      item.toLowerCase().includes(query.toLowerCase()) && 
      item.toLowerCase() !== query.toLowerCase()
    );
    setSuggestions(filtered.slice(0, 6));
  }, [query]);

  // Click outside suggestions logic
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        suggestionsRef.current && 
        !suggestionsRef.current.contains(e.target as Node) &&
        inputRef.current && 
        !inputRef.current.contains(e.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Main search action
  const handleSearch = (e?: React.FormEvent, customQuery?: string) => {
    e?.preventDefault();
    const finalQuery = (customQuery !== undefined ? customQuery : query).trim();
    if (!finalQuery) return;

    setSearchParams({ q: finalQuery });
    setShowSuggestions(false);
  };

  // Keyboard navigation for suggestions
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  // Speech Recognition hook
  useEffect(() => {
    let recognition: any;
    if (isListening) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        recognition = new SpeechRecognition();
        recognition.lang = 'en-US';
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setQuery(transcript);
          setIsListening(false);
          handleSearch(undefined, transcript);
        };

        recognition.onerror = () => {
          setIsListening(false);
        };

        recognition.onend = () => {
          setIsListening(false);
        };

        recognition.start();
      } else {
        alert("Speech recognition is not supported in this browser.");
        setIsListening(false);
      }
    }
    return () => {
      if (recognition) recognition.stop();
    };
  }, [isListening]);

  const preprocessUrlQuery = (q: string): string => {
    let norm = q.toLowerCase().trim();
    // Remove protocol and www.
    norm = norm.replace(/^(https?:\/\/)?(www\.)?/, '');
    // Remove trailing slashes and paths
    norm = norm.split('/')[0];
    
    if (norm === 'rizqara.tech') return 'rizqara tech';
    if (norm === 'search.rizqara.tech') return 'rizqara search';
    if (norm === 'rizqarashop.me') return 'rizqara shop';
    if (norm === 'rizqaraglobaleducation.vercel.app' || norm === 'rizqaraglobaledu') return 'rizqara global education';
    if (norm === 'restaurant.rizqara.tech' || norm === 'rizqararestaurant.vercel.app') return 'rizqara restaurant';
    if (norm === 'rsiclub.vercel.app') return 'rizqara science club';
    if (norm === 'voca.im' || norm === 'vocamessenger.com') return 'voca messenger';
    if (norm === 'velvii.com') return 'velvii dating';
    if (norm === 'jeevita.com') return 'jeevita';
    if (norm === 'rizqara.com') return 'rizqara group';
    if (norm === 'solution.rizqara.tech' || norm === 'rizqarasolution.vercel.app') return 'rizqara solution';
    
    return q;
  };

  const getDirectNavigationUrl = (q: string): { url: string; label: string } | null => {
    const raw = q.trim();
    if (!raw) return null;
    
    // Check if it's already a URL or a domain name pattern (e.g. google.com, www.rizqara.tech)
    const hasProtocol = /^(https?:\/\/)/i.test(raw);
    const cleanDomain = raw.replace(/^(https?:\/\/)?(www\.)?/i, '');
    const hasDomainPattern = /^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}/i.test(cleanDomain);
    
    if (hasProtocol || hasDomainPattern || raw.toLowerCase().startsWith('www.')) {
      let finalUrl = raw;
      if (!hasProtocol) {
        finalUrl = 'https://' + raw;
      }
      
      // Clean label for presentation
      let label = raw.replace(/^(https?:\/\/)?(www\.)?/i, '');
      if (label.endsWith('/')) label = label.slice(0, -1);
      
      return { url: finalUrl, label: label };
    }
    
    return null;
  };

  // Filtering systems
  const getFilteredResults = (q: string) => {
    const preprocessed = preprocessUrlQuery(q);
    const norm = preprocessed.toLowerCase().trim();
    if (!norm) return searchItems;
    
    // If query matches group keyword, let's show group first, followed by others
    if (norm === 'rizqara') {
      return [...searchItems].sort((a, b) => {
        const aGroup = a.title.toLowerCase().includes('group');
        const bGroup = b.title.toLowerCase().includes('group');
        if (aGroup && !bGroup) return -1;
        if (!aGroup && bGroup) return 1;
        return 0;
      });
    }

    // Otherwise, filter items matching the query
    let filtered = searchItems.filter(item => 
      item.title.toLowerCase().includes(norm) ||
      item.desc.toLowerCase().includes(norm) ||
      item.category.toLowerCase().includes(norm) ||
      item.keywords.some(k => k.toLowerCase().includes(norm))
    );

    // Intelligent term fallback: if strict phrase match is empty, check query terms
    if (filtered.length === 0) {
      const stopWords = ['app', 'the', 'and', 'for', 'web', 'link', 'click', 'show', 'of', 'in', 'on', 'with', 'a', 'to'];
      const queryTerms = norm.split(/\s+/).filter(word => word.length > 1 && !stopWords.includes(word));
      if (queryTerms.length > 0) {
        filtered = searchItems.filter(item => {
          const titleLower = item.title.toLowerCase();
          const descLower = item.desc.toLowerCase();
          const catLower = item.category.toLowerCase();
          const keywordsLower = item.keywords.map(k => k.toLowerCase());
          
          return queryTerms.some(word => 
            titleLower.includes(word) ||
            descLower.includes(word) ||
            catLower.includes(word) ||
            keywordsLower.some(k => k.includes(word))
          );
        });
      }
    }

    // Compute relevance scores for each matching item
    const scored = filtered.map(item => {
      const titleLower = item.title.toLowerCase();
      const descLower = item.desc.toLowerCase();
      let score = 0;

      // Exact or prefix title match
      if (titleLower === norm) score += 200;
      else if (titleLower.startsWith(norm)) score += 100;
      else if (titleLower.includes(norm)) score += 50;

      // Substring word match
      const queryWords = norm.split(/\s+/).filter(w => w.length > 1);
      queryWords.forEach(word => {
        if (titleLower.includes(word)) score += 20;
        if (item.category.toLowerCase().includes(word)) score += 15;
        if (item.keywords.some(k => k.toLowerCase().includes(word))) score += 10;
        if (descLower.includes(word)) score += 5;
      });

      // Special handling: if query contains specific sub-brand keywords, boost them significantly over general "group" results
      const isGroup = titleLower.includes('group') || item.category.toLowerCase().includes('group');
      
      const hasSpecificBrandKeywords = 
        norm.includes('tech') || 
        norm.includes('pos') || 
        norm.includes('velvii') || 
        norm.includes('jeevita') || 
        norm.includes('foundation') || 
        norm.includes('times') || 
        norm.includes('club') || 
        norm.includes('science') || 
        norm.includes('innovation') || 
        norm.includes('bondu') || 
        norm.includes('voca') || 
        norm.includes('zerocode') || 
        norm.includes('pengu');

      if (hasSpecificBrandKeywords) {
        // Boost non-group specific items if they match the query word
        if (!isGroup) {
          const matchSpecific = 
            (norm.includes('tech') && (titleLower.includes('tech') || titleLower.includes('pos') || titleLower.includes('velvii') || titleLower.includes('jeevita'))) ||
            (norm.includes('foundation') && titleLower.includes('foundation')) ||
            (norm.includes('times') && titleLower.includes('times')) ||
            ((norm.includes('club') || norm.includes('science') || norm.includes('innovation')) && (titleLower.includes('club') || titleLower.includes('science') || titleLower.includes('innovation'))) ||
            (norm.includes('bondu') && titleLower.includes('bondu')) ||
            (norm.includes('voca') && titleLower.includes('voca')) ||
            (norm.includes('zerocode') && titleLower.includes('zero')) ||
            (norm.includes('pengu') && titleLower.includes('pengu'));

          if (matchSpecific) {
            score += 150; // Give a massive boost to the specific sub-brand result!
          }
        } else {
          // If it is the general group page, penalize slightly to let the specific item float to the top
          score -= 30;
        }
      }

      return { item, score };
    });

    // Sort by descending score
    return scored.sort((a, b) => b.score - a.score).map(s => s.item);
  };

  const getFilteredImages = (q: string) => {
    const norm = q.toLowerCase().trim();
    if (!norm || norm.includes('rizqara')) return imageResults;
    let filtered = imageResults.filter(img => 
      img.title.toLowerCase().includes(norm) ||
      img.source.toLowerCase().includes(norm) ||
      img.keywords.some(k => k.toLowerCase().includes(norm))
    );
    if (filtered.length === 0) {
      const stopWords = ['app', 'the', 'and', 'for', 'web', 'link', 'click', 'show', 'of', 'in', 'on', 'with', 'a', 'to'];
      const queryTerms = norm.split(/\s+/).filter(word => word.length > 1 && !stopWords.includes(word));
      if (queryTerms.length > 0) {
        filtered = imageResults.filter(img => 
          queryTerms.some(word => 
            img.title.toLowerCase().includes(word) ||
            img.source.toLowerCase().includes(word) ||
            img.keywords.some(k => k.toLowerCase().includes(word))
          )
        );
      }
    }
    return filtered;
  };

  const getFilteredVideos = (q: string) => {
    const norm = q.toLowerCase().trim();
    if (!norm || norm.includes('rizqara')) return videoResults;
    let filtered = videoResults.filter(vid => 
      vid.title.toLowerCase().includes(norm) ||
      vid.channel.toLowerCase().includes(norm) ||
      vid.keywords.some(k => k.toLowerCase().includes(norm))
    );
    if (filtered.length === 0) {
      const stopWords = ['app', 'the', 'and', 'for', 'web', 'link', 'click', 'show', 'of', 'in', 'on', 'with', 'a', 'to'];
      const queryTerms = norm.split(/\s+/).filter(word => word.length > 1 && !stopWords.includes(word));
      if (queryTerms.length > 0) {
        filtered = videoResults.filter(vid => 
          queryTerms.some(word => 
            vid.title.toLowerCase().includes(word) ||
            vid.channel.toLowerCase().includes(word) ||
            vid.keywords.some(k => k.toLowerCase().includes(word))
          )
        );
      }
    }
    return filtered;
  };

  const getFilteredNews = (q: string) => {
    const norm = q.toLowerCase().trim();
    if (!norm || norm.includes('rizqara')) return newsResults;
    let filtered = newsResults.filter(n => 
      n.title.toLowerCase().includes(norm) ||
      n.desc.toLowerCase().includes(norm) ||
      n.keywords.some(k => k.toLowerCase().includes(norm))
    );
    if (filtered.length === 0) {
      const stopWords = ['app', 'the', 'and', 'for', 'web', 'link', 'click', 'show', 'of', 'in', 'on', 'with', 'a', 'to'];
      const queryTerms = norm.split(/\s+/).filter(word => word.length > 1 && !stopWords.includes(word));
      if (queryTerms.length > 0) {
        filtered = newsResults.filter(n => 
          queryTerms.some(word => 
            n.title.toLowerCase().includes(word) ||
            n.desc.toLowerCase().includes(word) ||
            n.keywords.some(k => k.toLowerCase().includes(word))
          )
        );
      }
    }
    return filtered;
  };

  const getItemLogo = (res: SearchResult): string => {
    const url = res.url.toLowerCase();
    const cat = res.category.toLowerCase();
    const title = res.title.toLowerCase();

    // Specific official corporate page mappings that are hosted on social networks
    if (res.id === 'rizqara-group' || title.includes('rizqara group')) {
      return '/rizqara group.jpg';
    }
    if (res.id === 'rizqara-healthcare' || url.includes('rizqarahealthcare') || title.includes('rizqara healthcare')) {
      return '/rizqarahealthcare.png';
    }
    if (res.id === 'rizqara-foundation' || url.includes('rizqarafoundation') || title.includes('rizqara foundation')) {
      return '/rizqarafoundation.png';
    }
    if (res.id === 'rizqara-times' || url.includes('rizqaratimes') || title.includes('rizqara times')) {
      // Rizqara Times uses dedicated 'rizqaratimes.jpg' logo
      return '/rizqaratimes.jpg';
    }

    // First priority: Social media platforms should ALWAYS show their own brand logos (like Google search)
    if (url.includes('facebook.com')) {
      return 'https://cdn-icons-png.flaticon.com/512/124/124010.png';
    }
    if (url.includes('linkedin.com')) {
      return 'https://cdn-icons-png.flaticon.com/512/174/174857.png';
    }
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      return 'https://cdn-icons-png.flaticon.com/512/1384/1384060.png';
    }
    if (url.includes('instagram.com')) {
      return 'https://cdn-icons-png.flaticon.com/512/2111/2111463.png';
    }
    if (url.includes('twitter.com') || url.includes('x.com')) {
      return 'https://cdn-icons-png.flaticon.com/512/733/733579.png';
    }
    if (url.includes('medium.com')) {
      return 'https://cdn-icons-png.flaticon.com/512/5968/5968854.png';
    }
    if (url.includes('pinterest.com')) {
      return 'https://cdn-icons-png.flaticon.com/512/145/145808.png';
    }
    if (url.includes('github.com')) {
      return 'https://cdn-icons-png.flaticon.com/512/25/25231.png';
    }
    if (url.includes('tiktok.com')) {
      return 'https://cdn-icons-png.flaticon.com/512/3046/3046124.png';
    }

    // Specific product/portfolio mappings
    if (url.includes('rsic') || url.includes('rsiclub') || title.includes('science and innovation') || title.includes('innovation club')) {
      return '/rizqaraclub.png';
    }
    if (url.includes('rizqaraextraction') || title.includes('extraction')) {
      return '/rizqara extraction.png';
    }
    if (url.includes('symbolsacademy') || title.includes('symbols academy')) {
      return '/symbolacademy.png';
    }
    if (url.includes('penguinc') || title.includes('pengu inc')) {
      return '/mainpengu.png';
    }
    if (url.includes('penguaii') || title.includes('pengu ai')) {
      return '/pengu.png';
    }
    if (url.includes('humanitypubliclibrary') || title.includes('humanity public')) {
      return '/Humanity Public Library.png';
    }
    if (url.includes('quekshield') || title.includes('quakeshield')) {
      return '/Quekshield.png';
    }
    if (url.includes('aurangzebsunnyy') || url.includes('aurangzebsunny.vercel.app')) {
      return url.includes('aurangzebsunnyy') ? '/aurangzeb.png' : '/aurangzebsunny.png';
    }
    if (url.includes('quickhire') || title.includes('quickhire')) {
      return '/QH.svg';
    }
    if (url.includes('technocareacademy') || title.includes('techno care')) {
      return '/technocareacademy.svg';
    }
    if (url.includes('lovedetox') || title.includes('lovedetox')) {
      return '/lovedetox.png';
    }
    if (url.includes('aurazecommerce') || title.includes('auraz')) {
      return '/aurazecommerce.svg';
    }
    if (url.includes('sunflix') || title.includes('sunflix')) {
      return '/sunflix.png';
    }
    if (url.includes('auramovies') || title.includes('aura movies')) {
      return '/auramovies.svg';
    }
    if (url.includes('drkhairulislam') || title.includes('dr khairul')) {
      return '/dhk.png';
    }
    if (url.includes('habibakhiry') || title.includes('habiba')) {
      return '/Hk.png';
    }
    if (url.includes('admissionbondu') || title.includes('bondu')) {
      return '/admission bondu.png';
    }
    if (url.includes('getprojects') || title.includes('getproject')) {
      return '/getproject.png';
    }
    if (url.includes('vocamessenger') || title.includes('voca')) {
      return '/voca messenger.png';
    }
    if (url.includes('zerocode') || title.includes('zero code')) {
      return '/zerocode.svg';
    }
    if (url.includes('jeevita') || title.includes('jeevita')) {
      return '/jeevita.jpeg';
    }
    if (url.includes('solution.rizqara.tech') || url.includes('rizqarasolution') || title.includes('rizqara solution')) {
      return '/rizqarasolution.png';
    }
    if (url.includes('elevatecv') || title.includes('elevatecv')) {
      return '/elevatecv.png';
    }
    if (url.includes('velvii') || title.includes('velvii') || title.includes('velvi')) {
      return '/velvii.png';
    }

    if (url.includes('search.rizqara.tech') || title.includes('Rizqara Search')) {
      return '/rizqara.png';
    }

    if (url.includes('rizqara.tech') || cat.includes('tech')) {
      return '/rizqaratech.png';
    }
    if (url.includes('rizqarashop') || cat.includes('shop')) {
      return '/rizqarashop.png';
    }
    if (url.includes('rizqaraglobaleducation') || cat.includes('education') || cat.includes('global education')) {
      return '/rizqaraglobaledu.png';
    }
    if (url.includes('restaurant.rizqara.tech') || url.includes('rizqararestaurant') || cat.includes('restaurant')) {
      return '/rizqararestaurant.png';
    }
    if (cat.includes('club') || cat.includes('science')) {
      return '/rizqaraclub.png';
    }
    if (url.includes('rizqarafoundation') || cat.includes('foundation')) {
      return '/rizqarafoundation.png';
    }
    if (url.includes('pengu') || cat.includes('pengu')) {
      return '/pengu.png';
    }
    
    // Default fallback to the main rizqara group logo
    return '/rizqara group.jpg';
  };

  const getSocialLogo = (name: string): string => {
    const norm = name.toLowerCase();
    if (norm.includes('facebook')) {
      return 'https://cdn-icons-png.flaticon.com/512/124/124010.png';
    }
    if (norm.includes('linkedin')) {
      return 'https://cdn-icons-png.flaticon.com/512/174/174857.png';
    }
    if (norm.includes('youtube')) {
      return 'https://cdn-icons-png.flaticon.com/512/1384/1384060.png';
    }
    if (norm.includes('instagram')) {
      return 'https://cdn-icons-png.flaticon.com/512/2111/2111463.png';
    }
    if (norm.includes('twitter') || norm === 'x') {
      return 'https://cdn-icons-png.flaticon.com/512/733/733579.png';
    }
    if (norm.includes('medium')) {
      return 'https://cdn-icons-png.flaticon.com/512/5968/5968854.png';
    }
    if (norm.includes('pinterest')) {
      return 'https://cdn-icons-png.flaticon.com/512/145/145808.png';
    }
    if (norm.includes('github')) {
      return 'https://cdn-icons-png.flaticon.com/512/25/25231.png';
    }
    return '';
  };

  const getKnowledgeGraph = (q: string): KnowledgeGraph | null => {
    const preprocessed = preprocessUrlQuery(q);
    const norm = preprocessed.toLowerCase().trim();
    if (!norm) return null;

    if (norm.includes('jeevita') || norm.includes('prescription reader') || norm.includes('prescription reading')) {
      return knowledgeGraphs['jeevita'];
    }
    if (norm.includes('solution') || norm.includes('rizqara solution')) {
      return knowledgeGraphs['solution'];
    }
    if (norm.includes('elevatecv') || norm.includes('elevate cv') || norm.includes('ats optimizer') || (norm.includes('cv') && !norm.includes('pengu'))) {
      return knowledgeGraphs['elevatecv'];
    }
    if (norm.includes('velvii') || norm.includes('velvi') || norm.includes('dating app') || norm.includes('social matching')) {
      return knowledgeGraphs['velvii'];
    }
    if (norm.includes('search') || norm.includes('engine') || norm.includes('search.rizqara.tech')) {
      return knowledgeGraphs['search'];
    }
    
    if (norm === 'rizqara' || norm.includes('group') || norm === 'conglomerate') {
      return knowledgeGraphs['rizqara'];
    }
    if (norm.includes('healthcare') || norm.includes('medical') || norm.includes('health') || norm === 'doctor' || norm === 'clinic') {
      return knowledgeGraphs['healthcare'];
    }
    if (norm.includes('extraction') || norm.includes('scraper') || norm.includes('lead intelligence')) {
      return knowledgeGraphs['extraction'];
    }
    if (norm.includes('symbol') || norm.includes('semiotic') || norm.includes('cryptography')) {
      return knowledgeGraphs['symbols'];
    }
    if (norm.includes('penguinc') || norm === 'pengu inc' || norm === 'pengu software') {
      return knowledgeGraphs['penguinc'];
    }
    if (norm.includes('aurangzeb') || norm.includes('sunny') || norm === 'portfolio') {
      return knowledgeGraphs['sunny'];
    }
    if (norm.includes('techno care') || norm.includes('technocare')) {
      return knowledgeGraphs['technocare'];
    }
    if (norm.includes('restaurant') || norm.includes('food') || norm.includes('cafe')) {
      return knowledgeGraphs['restaurant'];
    }
    if (norm.includes('club') || norm.includes('rsic') || norm.includes('science') || norm.includes('innovation club')) {
      return knowledgeGraphs['club'];
    }
    if (norm.includes('foundation')) {
      return knowledgeGraphs['foundation'];
    }
    if (norm.includes('times') || norm.includes('news') || norm.includes('newspaper') || norm.includes('media')) {
      return knowledgeGraphs['times'];
    }
    if (norm.includes('messenger') || norm.includes('voca')) {
      return knowledgeGraphs['voca'];
    }
    if (norm.includes('getproject') || norm.includes('crm') || norm.includes('get projects')) {
      return knowledgeGraphs['getproject'];
    }
    if (norm.includes('bondu') || norm.includes('admission bondu')) {
      return knowledgeGraphs['bondu'];
    }
    if (norm.includes('zero code') || norm.includes('academy') || norm.includes('zerocode')) {
      return knowledgeGraphs['zerocode'];
    }
    if (norm.includes('tech') || norm.includes('pos')) {
      return knowledgeGraphs['tech'];
    }
    if (norm.includes('edu') || norm.includes('global')) {
      return knowledgeGraphs['global'];
    }
    if (norm.includes('shop') || norm.includes('store') || norm.includes('merch') || norm.includes('pinterest')) {
      return knowledgeGraphs['shop'];
    }
    if (norm.includes('pengu')) {
      return knowledgeGraphs['pengu'];
    }
    
    // Default fallback to group info if "rizqara" keyword matches
    if (norm.includes('rizqara')) {
      return knowledgeGraphs['rizqara'];
    }
    return null;
  };

  const activeResults = getFilteredResults(searchQuery);
  const activeImages = getFilteredImages(searchQuery);
  const activeVideos = getFilteredVideos(searchQuery);
  const activeNews = getFilteredNews(searchQuery);
  const currentKG = getKnowledgeGraph(searchQuery);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: 'var(--bg-primary)' }}>
      
      {/* ----------------------------------------------------
          RESULTS VIEW
          ---------------------------------------------------- */}
      {isSearched ? (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <header className="search-header-main-wrapper">
            <div className="search-results-header-container">
              {/* Mobile Left Settings Icon */}
              <div className="mobile-only-settings">
                <Link to="/settings" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'inherit' }}>
                  <Settings size={20} color="#5f6368" style={{ cursor: 'pointer' }} />
                </Link>
              </div>

              {/* Logo Wrapper */}
              <div className="search-logo-wrapper">
                <img 
                  src={logo} 
                  alt="Rizqara" 
                  onClick={() => {
                    setSearchParams({});
                  }}
                  style={{ width: '120px', cursor: 'pointer', objectFit: 'contain', display: 'block' }} 
                  fetchPriority="high"
                  decoding="async"
                />
              </div>

              {/* Active Search Pill */}
              <div className="search-input-wrapper" style={{ position: 'relative' }}>
                <form onSubmit={(e) => handleSearch(e)} style={{ display: 'flex', width: '100%' }}>
                  <div className="search-pill" style={{ 
                    height: '44px', 
                    boxShadow: '0 2px 5px 1px rgba(64,60,67,0.16)', 
                    borderColor: 'transparent',
                    width: '100%'
                  }}>
                    <input 
                      type="text" 
                      ref={inputRef}
                      value={query} 
                      onChange={(e) => {
                        handleQueryChange(e.target.value);
                        setShowSuggestions(true);
                      }}
                      onFocus={() => setShowSuggestions(true)}
                      onKeyDown={handleKeyDown}
                      placeholder={t('searchPlaceholder')}
                      style={{ flex: 1, border: 'none', fontSize: '16px', backgroundColor: 'transparent', color: 'var(--text-primary)' }}
                    />
                    <div style={{ display: 'flex', gap: '15px', marginLeft: '10px', alignItems: 'center' }}>
                      {query && (
                        <X 
                          size={18} 
                          color="#70757a" 
                          style={{ cursor: 'pointer' }} 
                          onClick={() => {
                            setQuery('');
                            inputRef.current?.focus();
                          }} 
                        />
                      )}
                      <span style={{ width: '1px', height: '20px', backgroundColor: '#dfe1e5' }}></span>
                      <Mic size={18} color="var(--primary)" style={{ cursor: 'pointer' }} onClick={() => setIsListening(true)} />
                      <Camera size={18} color="var(--primary)" style={{ cursor: 'pointer' }} onClick={() => setIsLensOpen(true)} />
                      <Search size={18} color="var(--primary)" onClick={() => handleSearch()} style={{ cursor: 'pointer' }} />
                    </div>
                  </div>
                </form>

                {/* Suggestions dropdown in results header */}
                <AnimatePresence>
                  {showSuggestions && suggestions.length > 0 && (
                    <motion.div 
                      ref={suggestionsRef}
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      style={{
                        position: 'absolute',
                        top: '48px',
                        left: 0,
                        right: 0,
                        backgroundColor: 'var(--bg-primary)',
                        borderRadius: '0 0 24px 24px',
                        boxShadow: '0 4px 6px rgba(32,33,36,0.15)',
                        border: '1px solid var(--border)',
                        borderTop: 'none',
                        zIndex: 999,
                        overflow: 'hidden',
                        paddingBottom: '10px'
                      }}
                    >
                      {suggestions.map((suggestion, idx) => (
                        <div 
                          key={idx}
                          onClick={() => {
                            setQuery(suggestion);
                            handleSearch(undefined, suggestion);
                          }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '10px 16px',
                            cursor: 'pointer',
                            fontSize: '15px',
                            color: 'var(--text-primary)'
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#f1f3f4')}
                          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                        >
                          <Search size={16} color="#9aa0a6" />
                          <span>{suggestion}</span>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Action Buttons */}
              <div className="search-actions-wrapper">
                {/* Language Globe Dropdown */}
                <div className="desktop-only" style={{ position: 'relative', zIndex: 1000 }}>
                  <button
                    onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      background: 'transparent',
                      border: 'none',
                      borderRadius: '20px',
                      padding: '6px 12px',
                      fontSize: '13px',
                      cursor: 'pointer',
                      color: 'rgba(0,0,0,0.87)',
                      transition: 'all 0.2s',
                      outline: 'none',
                      fontWeight: '500'
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.04)')}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                  >
                    <Globe size={18} color="var(--primary)" />
                    <span>{supportedLanguages.find(l => l.code === currentLanguage)?.name}</span>
                    <ChevronDown size={14} color="rgba(0,0,0,0.54)" />
                  </button>
                  
                  {isLangDropdownOpen && (
                    <>
                      <div 
                        onClick={() => setIsLangDropdownOpen(false)}
                        style={{ position: 'fixed', inset: 0, zIndex: 999 }}
                      />
                      <div style={{
                        position: 'absolute',
                        top: 'calc(100% + 6px)',
                        right: 0,
                        backgroundColor: 'var(--bg-primary)',
                        border: '1px solid var(--border-card)',
                        borderRadius: '8px',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                        padding: '6px 0',
                        minWidth: '130px',
                        zIndex: 1000,
                        display: 'flex',
                        flexDirection: 'column'
                      }}>
                        {supportedLanguages.map(lang => (
                          <button
                            key={lang.code}
                            onClick={() => {
                              setCurrentLanguage(lang.code);
                              setIsLangDropdownOpen(false);
                            }}
                            style={{
                              padding: '8px 16px',
                              textAlign: 'left',
                              background: lang.code === currentLanguage ? 'var(--bg-secondary)' : 'transparent',
                              border: 'none',
                              fontSize: '13px',
                              color: lang.code === currentLanguage ? 'var(--primary)' : 'var(--text-primary)',
                              fontWeight: lang.code === currentLanguage ? '600' : '400',
                              cursor: 'pointer',
                              width: '100%',
                              transition: 'all 0.15s'
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--bg-hover)')}
                            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = lang.code === currentLanguage ? 'var(--bg-secondary)' : 'transparent')}
                          >
                            {lang.name}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>

                <div className="desktop-only-settings">
                  <Link to="/settings" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'inherit' }}>
                    <Settings size={20} color="#5f6368" style={{ cursor: 'pointer' }} />
                  </Link>
                </div>

                {/* Dark Mode Toggle */}
                <button
                  className="dark-mode-toggle"
                  onClick={toggleTheme}
                  title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode (D)`}
                >
                  {theme === 'dark' ? <Sun size={19} color="#fbbf24" /> : <Moon size={19} color="#5f6368" />}
                </button>

                {/* Bookmark Panel Toggle */}
                <button
                  className="dark-mode-toggle desktop-only"
                  onClick={() => setShowBookmarks(s => !s)}
                  title="Bookmarks (B)"
                  style={{ position: 'relative' }}
                >
                  <Bookmark size={19} color={showBookmarks ? 'var(--primary)' : '#5f6368'} fill={showBookmarks ? 'var(--primary)' : 'none'} />
                  {bookmarks.length > 0 && (
                    <span style={{
                      position: 'absolute', top: '2px', right: '2px',
                      width: '8px', height: '8px', borderRadius: '50%',
                      background: 'var(--primary)', border: '1px solid white'
                    }} />
                  )}
                </button>

                <div className="desktop-only">
                  <AppsMenu />
                </div>
                <ProfileMenu />
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="search-results-tabs-container">
              <div 
                onClick={() => setActiveTab('All')}
                style={{ 
                  color: activeTab === 'All' ? 'var(--primary)' : '#5f6368', 
                  borderBottom: activeTab === 'All' ? '3px solid var(--primary)' : '3px solid transparent', 
                  paddingBottom: '10px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '6px', 
                  fontWeight: activeTab === 'All' ? '600' : '400',
                  cursor: 'pointer'
                }}
              >
                <Search size={16} /> All
              </div>
              <div 
                onClick={() => setActiveTab('Images')}
                style={{ 
                  color: activeTab === 'Images' ? 'var(--primary)' : '#5f6368', 
                  borderBottom: activeTab === 'Images' ? '3px solid var(--primary)' : '3px solid transparent', 
                  paddingBottom: '10px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '6px', 
                  fontWeight: activeTab === 'Images' ? '600' : '400',
                  cursor: 'pointer'
                }}
              >
                <Image size={16} /> Images
              </div>
              <div 
                onClick={() => setActiveTab('Videos')}
                style={{ 
                  color: activeTab === 'Videos' ? 'var(--primary)' : '#5f6368', 
                  borderBottom: activeTab === 'Videos' ? '3px solid var(--primary)' : '3px solid transparent', 
                  paddingBottom: '10px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '6px', 
                  fontWeight: activeTab === 'Videos' ? '600' : '400',
                  cursor: 'pointer'
                }}
              >
                <Play size={16} /> Videos
              </div>
              <div 
                onClick={() => setActiveTab('News')}
                style={{ 
                  color: activeTab === 'News' ? 'var(--primary)' : '#5f6368', 
                  borderBottom: activeTab === 'News' ? '3px solid var(--primary)' : '3px solid transparent', 
                  paddingBottom: '10px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '6px', 
                  fontWeight: activeTab === 'News' ? '600' : '400',
                  cursor: 'pointer'
                }}
              >
                <Newspaper size={16} /> News
              </div>
              <Link to="/maps" style={{ paddingBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', textDecoration: 'none' }}>
                <MapIcon size={16} /> Maps
              </Link>
            </div>
          </header>

          {/* Results Area */}
          <main className="search-results-main-area">
            
            {/* ------------------ TAB: ALL (WEB RESULTS) ------------------ */}
            {activeTab === 'All' && (
              <div style={{ flex: 1, maxWidth: '652px', minWidth: '0', width: '100%' }}>
                {/* Results count + live indicator */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '14px', marginBottom: '12px' }}>
                  <span>About {searchCount} results ({searchTime} seconds)</span>
                  {isLiveSearching && <span className="live-pulse">Live</span>}
                </div>

                {/* Direct URL Navigation Box */}
                {(() => {
                  const directNav = getDirectNavigationUrl(searchQuery);
                  return directNav ? (
                    <div style={{
                      background: 'rgba(26, 115, 232, 0.05)',
                      border: '1px solid rgba(26, 115, 232, 0.2)',
                      borderRadius: '12px',
                      padding: '16px 20px',
                      marginBottom: '20px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '12px',
                      backdropFilter: 'blur(8px)'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{
                          background: 'var(--primary)',
                          color: 'white',
                          borderRadius: '50%',
                          width: '36px',
                          height: '36px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0
                        }}>
                          <Globe size={18} />
                        </div>
                        <div>
                          <span style={{ fontSize: '12px', color: '#70757a', display: 'block', fontWeight: '500', marginBottom: '1px' }}>Direct Navigation</span>
                          <span style={{ fontSize: '15px', fontWeight: '600', color: 'var(--primary)', wordBreak: 'break-all' }}>{directNav.label}</span>
                        </div>
                      </div>
                      <a 
                        href={directNav.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        style={{
                          background: 'var(--primary)',
                          color: 'white',
                          padding: '8px 16px',
                          borderRadius: '20px',
                          fontSize: '13px',
                          fontWeight: '600',
                          textDecoration: 'none',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          boxShadow: '0 2px 6px rgba(26, 115, 232, 0.25)',
                          cursor: 'pointer'
                        }}
                      >
                        Go to Website <ArrowRight size={14} />
                      </a>
                    </div>
                  ) : null;
                })()}

                {/* Did You Mean */}
                {(() => {
                  const suggestion = getDidYouMean(searchQuery);
                  return suggestion ? (
                    <div className="did-you-mean-bar">
                      <span>Did you mean:</span>
                      <span
                        className="did-you-mean-link"
                        onClick={() => setSearchParams({ q: suggestion })}
                      >
                        {suggestion}
                      </span>
                    </div>
                  ) : null;
                })()}

                {/* AI Overview Conversational Chat (Google / Perplexity Style) */}
                {showAiOverview && (
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="ai-overview-card"
                  >
                    {/* Header */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Sparkles size={20} color="#6D0000" className="ai-sparkle-icon" />
                        <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#6D0000', margin: 0, letterSpacing: '-0.3px' }}>
                          {t('aiOverview')}
                        </h3>
                      </div>
                      <button
                        onClick={() => setShowAiOverview(false)}
                        style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: '4px' }}
                      >
                        <X size={16} />
                      </button>
                    </div>

                    {/* Chat Messages */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '20px' }}>
                      {chatHistory.map((msg, idx) => (
                        <div 
                          key={idx} 
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                            alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                            maxWidth: '85%'
                          }}
                        >
                          <div style={{
                            padding: msg.sender === 'user' ? '10px 16px' : '14px 18px',
                            borderRadius: msg.sender === 'user' ? '18px 18px 2px 18px' : '18px 18px 18px 2px',
                            backgroundColor: msg.sender === 'user' ? 'rgba(109,0,0,0.08)' : 'var(--bg-card)',
                            border: msg.sender === 'user' ? '1px solid rgba(109,0,0,0.15)' : '1px solid var(--border-card)',
                            fontSize: '14.5px',
                            lineHeight: '1.58',
                            color: 'var(--text-primary)',
                            boxShadow: msg.sender === 'user' ? 'none' : '0 2px 8px rgba(0,0,0,0.04)',
                            whiteSpace: 'pre-wrap',
                            textAlign: currentLanguage === 'ar' ? 'right' : 'left'
                          }}>
                            {msg.text}
                          </div>
                          
                          {/* Assistant voice and copy action row */}
                          {msg.sender === 'ai' && (
                            <div style={{ display: 'flex', gap: '12px', marginTop: '6px', paddingLeft: '4px' }}>
                              <button
                                onClick={() => speakText(msg.text, idx)}
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '4px',
                                  background: 'transparent',
                                  border: 'none',
                                  fontSize: '12px',
                                  color: speakingIndex === idx ? '#6D0000' : '#70757a',
                                  cursor: 'pointer',
                                  fontWeight: '500'
                                }}
                              >
                                {speakingIndex === idx ? (
                                  <>
                                    <VolumeX size={13} color="#6D0000" />
                                    <span>{t('stop')}</span>
                                  </>
                                ) : (
                                  <>
                                    <Volume2 size={13} />
                                    <span>{t('listen')}</span>
                                  </>
                                )}
                              </button>
                              
                              <button
                                onClick={() => handleCopyText(msg.text, idx)}
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '4px',
                                  background: 'transparent',
                                  border: 'none',
                                  fontSize: '12px',
                                  color: copiedIndex === idx ? 'green' : '#70757a',
                                  cursor: 'pointer',
                                  fontWeight: '500'
                                }}
                              >
                                {copiedIndex === idx ? (
                                  <>
                                    <Check size={13} color="green" />
                                    <span>{t('copied')}</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy size={13} />
                                    <span>Copy</span>
                                  </>
                                )}
                              </button>
                            </div>
                          )}
                        </div>
                      ))}

                      {/* Thinking Loader */}
                      {isAiTyping && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', alignSelf: 'flex-start', paddingLeft: '4px' }}>
                          <span style={{ fontSize: '13px', color: 'var(--text-muted)', fontStyle: 'italic' }}>Thinking</span>
                          <div className="typing-dots">
                            <span></span>
                            <span></span>
                            <span></span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Predefined suggested follow-up chips */}
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
                      <button
                        className="ai-suggested-chip"
                        onClick={() => handleAiFollowUp(currentLanguage === 'ar' ? "كيف يحمي Rizqara الخصوصية؟" : "How does Rizqara protect privacy?")}
                      >
                        {currentLanguage === 'ar' ? "درع الخصوصية" : "Privacy Shield"}
                      </button>
                      <button
                        className="ai-suggested-chip"
                        onClick={() => handleAiFollowUp(currentLanguage === 'ar' ? "من أسس مجموعة Rizqara؟" : "Who founded Rizqara Group?")}
                      >
                        {currentLanguage === 'ar' ? "حقائق عن المؤسس" : "Founder Fact"}
                      </button>
                      <button
                        className="ai-suggested-chip"
                        onClick={() => handleAiFollowUp(currentLanguage === 'ar' ? "أخبرني عن تطبيق Velvii Dating" : "Tell me about Velvii Dating App")}
                      >
                        Velvii Dating
                      </button>
                      <button
                        className="ai-suggested-chip"
                        onClick={() => handleAiFollowUp(currentLanguage === 'ar' ? "عرض جميع الأقسام الـ 12" : "Show all 12 core divisions")}
                      >
                        {currentLanguage === 'ar' ? "جميع الأقسام الـ 12" : "All 12 Divisions"}
                      </button>
                    </div>

                    {/* Follow-up question bar */}
                    <form 
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (chatInput.trim()) {
                          handleAiFollowUp(chatInput);
                        }
                      }}
                      style={{
                        display: 'flex',
                        gap: '8px',
                        background: 'var(--bg-secondary)',
                        border: '1px solid var(--border-card)',
                        borderRadius: '24px',
                        padding: '4px 6px 4px 16px',
                        alignItems: 'center'
                      }}
                    >
                      <input
                        type="text"
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        placeholder={t('askFollowUp')}
                        style={{
                          flex: 1,
                          border: 'none',
                          background: 'transparent',
                          fontSize: '14.5px',
                          color: 'var(--text-primary)',
                          outline: 'none',
                          padding: '6px 0'
                        }}
                      />
                      <button
                        type="submit"
                        disabled={!chatInput.trim() || isAiTyping}
                        style={{
                          background: chatInput.trim() ? '#6D0000' : '#f1f3f4',
                          color: chatInput.trim() ? '#fff' : '#9aa0a6',
                          border: 'none',
                          borderRadius: '50%',
                          width: '32px',
                          height: '32px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: chatInput.trim() ? 'pointer' : 'default',
                          transition: 'all 0.2s'
                        }}
                      >
                        <Send size={14} />
                      </button>
                    </form>
                  </motion.div>
                )}

                {activeResults.length > 0 ? (
                  activeResults.map((res, i) => (
                    <motion.div 
                      key={res.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: Math.min(i * 0.08, 0.4) }}
                      style={{ marginBottom: '36px' }}
                    >
                      {/* Breadcrumb */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'var(--text-primary)', marginBottom: '4px' }}>
                        {/* Brand Logo Favicon */}
                        <div style={{ 
                          width: '26px', 
                          height: '26px', 
                          borderRadius: '50%', 
                          backgroundColor: 'var(--bg-secondary)', 
                          border: '1px solid var(--border-card)', 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center',
                          overflow: 'hidden',
                          boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                          flexShrink: 0
                        }}>
                          <img 
                            src={getItemLogo(res)} 
                            alt="" 
                            style={{ width: '18px', height: '18px', objectFit: 'contain' }} 
                            onError={(e) => { e.currentTarget.src = '/rizqara.png'; }}
                            loading="lazy"
                            decoding="async"
                          />
                        </div>

                        <span style={{ backgroundColor: 'var(--bg-hover)', padding: '4px 8px', borderRadius: '12px', fontSize: '11px', color: 'var(--primary)', fontWeight: 'bold' }}>
                          {res.category}
                        </span>
                        <span style={{ color: 'var(--text-result-desc)' }}>{res.breadcrumb}</span>
                      </div>

                      {/* Main Title Link */}
                      <a 
                        href={res.url} 
                        target="_blank" 
                        rel="noreferrer" 
                        style={{ 
                          fontSize: '20px', 
                          color: 'var(--primary)',
                          textDecoration: 'none', 
                          display: 'inline-block', 
                          marginBottom: '4px',
                          fontWeight: '500'
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.textDecoration = 'underline')}
                        onMouseLeave={(e) => (e.currentTarget.style.textDecoration = 'none')}
                      >
                        {res.title}
                      </a>

                      {/* Bookmark button */}
                      <button
                        className={`bookmark-btn ${isBookmarked(res.url) ? 'bookmarked' : ''}`}
                        onClick={() => toggleBookmark({ title: res.title, url: res.url, desc: res.desc })}
                        title={isBookmarked(res.url) ? 'Remove bookmark' : 'Save result'}
                        style={{ marginLeft: '8px', verticalAlign: 'middle' }}
                      >
                        {isBookmarked(res.url)
                          ? <BookmarkCheck size={16} color="var(--primary)" />
                          : <Bookmark size={16} color="#70757a" />}
                      </button>

                      {/* Description */}
                      <div style={{ fontSize: '14px', color: 'var(--text-result-desc)', lineHeight: '1.58', marginBottom: res.sitelinks ? '12px' : '0' }}>
                        {res.desc}
                      </div>

                      {/* Sitelinks (Google Style) */}
                      {res.sitelinks && (
                        <div style={{ 
                          display: 'grid', 
                          gridTemplateColumns: 'repeat(2, 1fr)', 
                          gap: '16px 24px', 
                          paddingLeft: '16px',
                          borderLeft: '2px solid var(--border-divider)',
                          marginTop: '12px'
                        }}>
                          {res.sitelinks.map((site, sIdx) => (
                            <div key={sIdx}>
                              <a 
                                href={site.url}
                                target="_blank"
                                rel="noreferrer"
                                style={{ fontSize: '14px', color: 'var(--primary)', textDecoration: 'none', fontWeight: '500' }}
                                onMouseEnter={(e) => (e.currentTarget.style.textDecoration = 'underline')}
                                onMouseLeave={(e) => (e.currentTarget.style.textDecoration = 'none')}
                              >
                                {site.title}
                              </a>
                              <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px', lineHeight: '1.4' }}>
                                {site.desc}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  ))
                ) : (
                  <div style={{ padding: '40px 0', color: 'var(--text-muted)' }}>
                    <div style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '8px' }}>No matches found for "{searchQuery}"</div>
                    <p>Suggestions:</p>
                    <ul style={{ paddingLeft: '20px', marginTop: '8px', lineHeight: '1.6' }}>
                      <li>Make sure all words are spelled correctly.</li>
                      <li>Try different keywords.</li>
                      <li>Try more general keywords like "Rizqara" or "Tech".</li>
                    </ul>
                  </div>
                )}

                {/* ------------------ PEOPLE ALSO ASK SECTION ------------------ */}
                <div style={{ 
                  marginTop: '40px', 
                  marginBottom: '40px',
                  border: '1px solid var(--border)', 
                  borderRadius: '8px', 
                  overflow: 'hidden' 
                }}>
                  <div style={{ 
                    padding: '16px 20px', 
                    fontSize: '18px', 
                    fontWeight: '400', 
                    borderBottom: '1px solid var(--border)',
                    backgroundColor: 'var(--bg-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}>
                    <Info size={18} color="var(--primary)" />
                    People also ask
                  </div>
                  {peopleAlsoAsk.map((item, idx) => {
                    const isExpanded = expandedPAA === idx;
                    return (
                      <div key={idx} style={{ borderBottom: idx === peopleAlsoAsk.length - 1 ? 'none' : '1px solid var(--border)' }}>
                        <div 
                          onClick={() => setExpandedPAA(isExpanded ? null : idx)}
                          style={{ 
                            padding: '16px 20px', 
                            display: 'flex', 
                            justifyContent: 'space-between', 
                            alignItems: 'center',
                            cursor: 'pointer',
                            backgroundColor: 'var(--bg-primary)'
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--bg-hover)')}
                          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'var(--bg-primary)')}
                        >
                          <span style={{ fontSize: '15px', color: 'var(--text-primary)' }}>{item.question}</span>
                          {isExpanded ? <ChevronUp size={18} color="var(--text-secondary)" /> : <ChevronDown size={18} color="var(--text-secondary)" />}
                        </div>
                        
                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              style={{ overflow: 'hidden', backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border-divider)' }}
                            >
                              <div style={{ padding: '20px', fontSize: '14.5px', color: 'var(--text-primary)', lineHeight: '1.6' }}>
                                <p style={{ marginBottom: '12px' }}>{item.answer}</p>
                                <a 
                                  href={item.linkUrl} 
                                  target="_blank" 
                                  rel="noreferrer"
                                  style={{ 
                                    color: 'var(--primary)', 
                                    fontWeight: '500', 
                                    textDecoration: 'none',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '4px'
                                  }}
                                  onMouseEnter={(e) => (e.currentTarget.style.textDecoration = 'underline')}
                                  onMouseLeave={(e) => (e.currentTarget.style.textDecoration = 'none')}
                                >
                                  {item.linkTitle} <ArrowRight size={14} />
                                </a>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>

                {/* ------------------ RELATED SEARCHES ------------------ */}
                <div style={{ marginTop: '50px', marginBottom: '30px' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: '400', marginBottom: '20px', color: 'var(--text-primary)' }}>Related searches</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '12px' }}>
                    {relatedSearches.map((term, idx) => (
                      <div 
                        key={idx}
                        onClick={() => handleSearch(undefined, term)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          padding: '12px 16px',
                          backgroundColor: 'var(--bg-secondary)',
                          borderRadius: '24px',
                          cursor: 'pointer',
                          fontSize: '14px',
                          color: 'var(--text-primary)',
                          transition: 'background 0.2s'
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--bg-hover)')}
                        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'var(--bg-secondary)')}
                      >
                        <Search size={16} color="#5f6368" />
                        <span style={{ fontWeight: '500' }}>{term}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* ------------------ TAB: IMAGES ------------------ */}
            {activeTab === 'Images' && (
              <div style={{ width: '100%' }}>
                <div style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '20px' }}>
                  Showing {activeImages.length} premium images for "{searchQuery}"
                </div>
                
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', 
                  gap: '24px',
                  width: '100%'
                }}>
                  {activeImages.map((img, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: Math.min(i * 0.05, 0.3) }}
                      whileHover={{ y: -4 }}
                      onClick={() => setSelectedImage(img)}
                      style={{ 
                        borderRadius: '12px', 
                        overflow: 'hidden', 
                        boxShadow: '0 4px 12px rgba(0,0,0,0.06)', 
                        cursor: 'pointer', 
                        backgroundColor: 'var(--bg-primary)',
                        border: '1px solid #f1f3f4'
                      }}
                    >
                      <div style={{ position: 'relative', height: '170px', overflow: 'hidden' }}>
                        <img 
                          src={img.url} 
                          alt={img.title} 
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                          loading="lazy"
                          decoding="async"
                        />
                        <div style={{ 
                          position: 'absolute', 
                          top: '10px', 
                          left: '10px', 
                          backgroundColor: 'rgba(0,0,0,0.6)', 
                          color: 'white', 
                          padding: '3px 8px', 
                          borderRadius: '4px',
                          fontSize: '11px',
                          fontWeight: 'bold'
                        }}>
                          {img.source}
                        </div>
                      </div>
                      <div style={{ padding: '12px', fontSize: '13px', color: 'var(--text-primary)', fontWeight: '500', lineHeight: '1.4' }}>
                        {img.title}
                        <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '3px' }}>
                          <Globe size={10} /> {img.sourceUrl.replace('https://', '').replace('/', '')}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* ------------------ TAB: VIDEOS ------------------ */}
            {activeTab === 'Videos' && (
              <div style={{ width: '100%', maxWidth: '800px' }}>
                <div style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '20px' }}>
                  About {activeVideos.length} video results for "{searchQuery}"
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {activeVideos.map((vid, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                      onClick={() => setPlayingVideo(vid)}
                      className="video-result-item"
                      onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)')}
                      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = 'none')}
                    >
                      <div className="video-thumbnail-container">
                        <img src={vid.thumbnail} alt={vid.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        <div style={{ 
                          position: 'absolute', 
                          bottom: '6px', 
                          right: '6px', 
                          backgroundColor: 'rgba(0,0,0,0.8)', 
                          color: 'white', 
                          padding: '2px 6px', 
                          borderRadius: '4px',
                          fontSize: '11px',
                          fontWeight: 'bold'
                        }}>
                          {vid.duration}
                        </div>
                        <div style={{ 
                          position: 'absolute', 
                          inset: 0, 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center', 
                          backgroundColor: 'rgba(0,0,0,0.2)' 
                        }}>
                          <PlayCircle size={40} color="white" style={{ opacity: 0.9 }} />
                        </div>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                        <h4 style={{ fontSize: '17px', color: 'var(--primary)', fontWeight: '500', marginBottom: '6px' }}>{vid.title}</h4>
                        <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '4px', display: 'flex', gap: '8px', alignItems: 'center' }}>
                          <span style={{ fontWeight: 'bold', color: 'var(--primary)' }}>{vid.channel}</span>
                          <span>•</span>
                          <span>{vid.views}</span>
                          <span>•</span>
                          <span>{vid.uploadedAt}</span>
                        </div>
                        <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.4' }}>
                          Watch this official guide and tutorial video provided by the {vid.channel} production crew on YouTube.
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* ------------------ TAB: NEWS ------------------ */}
            {activeTab === 'News' && (
              <div style={{ width: '100%', maxWidth: '750px' }}>
                <div style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '20px' }}>
                  About {activeNews.length} articles on "{searchQuery}"
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  {activeNews.map((news, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="news-result-item"
                    >
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                          <span style={{ fontWeight: 'bold', color: 'var(--primary)' }}>{news.source}</span>
                          <span>•</span>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={12} /> {news.time}</span>
                        </div>
                        
                        <a 
                          href={news.url} 
                          target="_blank" 
                          rel="noreferrer"
                          style={{ fontSize: '18px', color: 'var(--primary)', fontWeight: '500', display: 'block', marginBottom: '6px', textDecoration: 'none' }}
                          onMouseEnter={(e) => (e.currentTarget.style.textDecoration = 'underline')}
                          onMouseLeave={(e) => (e.currentTarget.style.textDecoration = 'none')}
                        >
                          {news.title}
                        </a>
                        <p style={{ fontSize: '14px', color: 'var(--text-result-desc)', lineHeight: '1.5' }}>{news.desc}</p>
                      </div>

                      <div className="news-thumbnail-container">
                        <img src={news.thumbnail} alt={news.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* ------------------ KNOWLEDGE GRAPH SIDEBAR ------------------ */}
            {activeTab === 'All' && currentKG && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                className="search-results-knowledge-card"
              >
                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <div>
                    <h2 style={{ fontSize: '26px', fontWeight: '400', color: 'var(--text-primary)', letterSpacing: '-0.5px' }}>{currentKG.title}</h2>
                    <div style={{ fontSize: '14px', color: 'var(--text-muted)', marginTop: '2px' }}>{currentKG.subtitle}</div>
                  </div>
                  <img 
                    src={currentKG.logo} 
                    alt={currentKG.title} 
                    style={{ width: '56px', height: '56px', objectFit: 'contain', borderRadius: '8px', border: '1px solid #f1f3f4', padding: '4px' }} 
                    fetchPriority="high"
                    decoding="async"
                  />
                </div>

                <div style={{ height: '1px', backgroundColor: '#dfe1e5', marginBottom: '16px' }}></div>

                {/* Description */}
                <p style={{ fontSize: '14px', color: 'var(--text-primary)', lineHeight: '1.58', marginBottom: '20px' }}>
                  {getLocalizedOverview(currentKG)}
                </p>

                {/* Details Attributes */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '24px' }}>
                  {currentKG.attributes.map((attr, index) => (
                    <div key={index} style={{ fontSize: '13.5px', lineHeight: '1.4' }}>
                      <strong style={{ color: 'var(--text-primary)', fontWeight: '600' }}>{attr.label}: </strong>
                      <span style={{ color: 'var(--text-result-desc)' }}>{attr.value}</span>
                    </div>
                  ))}
                </div>

                <div style={{ height: '1px', backgroundColor: '#dfe1e5', marginBottom: '16px' }}></div>

                {/* Social Channels */}
                <h4 style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '12px' }}>Official Profiles</h4>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {currentKG.socials.map((social, idx) => (
                    <a
                      key={idx}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        padding: '6px 12px',
                        backgroundColor: 'var(--bg-secondary)',
                        border: '1px solid var(--border-card)',
                        borderRadius: '16px',
                        fontSize: '12px',
                        color: 'var(--primary)',
                        fontWeight: '500',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        textDecoration: 'none'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = 'var(--bg-hover)';
                        e.currentTarget.style.borderColor = 'var(--primary)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'var(--bg-secondary)';
                        e.currentTarget.style.borderColor = 'var(--border-card)';
                      }}
                    >
                      {getSocialLogo(social.name) ? (
                        <img 
                          src={getSocialLogo(social.name)} 
                          alt="" 
                          style={{ width: '14px', height: '14px', objectFit: 'contain' }} 
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <Link2 size={12} />
                      )}
                      <span>{social.name}</span>
                    </a>
                  ))}
                </div>
              </motion.div>
            )}

          </main>

          {/* Results Footer */}
          <footer style={{ backgroundColor: 'var(--footer-bg)', borderTop: '1px solid #dadce0', marginTop: 'auto' }}>
            <div className="search-results-footer-section" style={{ borderBottom: '1px solid var(--border-card)' }}>
              Bangladesh • Based on your past activity - Update location
            </div>
            <div className="search-results-footer-links">
              <Link to="/help" style={{ color: 'var(--text-muted)' }}>Help</Link>
              <Link to="/feedback" style={{ color: 'var(--text-muted)' }}>Send feedback</Link>
              <Link to="/privacy" style={{ color: 'var(--text-muted)' }}>Privacy</Link>
              <Link to="/terms" style={{ color: 'var(--text-muted)' }}>Terms</Link>
            </div>
          </footer>
        </div>
      ) : (
        
        // ----------------------------------------------------
        // HOME / LANDING VIEW
        // ----------------------------------------------------
        <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', justifyContent: 'space-between' }}>
          {/* Home Header */}
          <header style={{ 
            display: 'flex', 
            justifyContent: 'flex-end', 
            alignItems: 'center', 
            padding: '16px 24px',
            gap: '18px'
          }}>
            <Link 
              to="/mail" 
              style={{ fontSize: '13px', color: 'rgba(0,0,0,0.87)', textDecoration: 'none', fontWeight: '500' }} 
              onMouseEnter={(e) => (e.currentTarget.style.textDecoration = 'underline')} 
              onMouseLeave={(e) => (e.currentTarget.style.textDecoration = 'none')}
            >
              Rmail
            </Link>
            <div 
              onClick={() => {
                setActiveTab('Images');
                setSearchParams({ q: 'Rizqara' });
              }}
              style={{ fontSize: '13px', color: 'rgba(0,0,0,0.87)', textDecoration: 'none', cursor: 'pointer', fontWeight: '500' }} 
              onMouseEnter={(e) => (e.currentTarget.style.textDecoration = 'underline')} 
              onMouseLeave={(e) => (e.currentTarget.style.textDecoration = 'none')}
            >
              Images
            </div>
            {/* Language Globe Dropdown */}
            <div className="desktop-only" style={{ position: 'relative', zIndex: 1000 }}>
              <button
                onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'transparent',
                  border: 'none',
                  borderRadius: '20px',
                  padding: '6px 12px',
                  fontSize: '13px',
                  cursor: 'pointer',
                  color: 'rgba(0,0,0,0.87)',
                  transition: 'all 0.2s',
                  outline: 'none',
                  fontWeight: '500'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.04)')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
              >
                <Globe size={18} color="var(--primary)" />
                <span>{supportedLanguages.find(l => l.code === currentLanguage)?.name}</span>
                <ChevronDown size={14} color="rgba(0,0,0,0.54)" />
              </button>
              
              {isLangDropdownOpen && (
                <>
                  <div 
                    onClick={() => setIsLangDropdownOpen(false)}
                    style={{ position: 'fixed', inset: 0, zIndex: 999 }}
                  />
                  <div style={{
                    position: 'absolute',
                    top: 'calc(100% + 6px)',
                    right: 0,
                    backgroundColor: 'var(--bg-primary)',
                    border: '1px solid var(--border-card)',
                    borderRadius: '8px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    padding: '6px 0',
                    minWidth: '130px',
                    zIndex: 1000,
                    display: 'flex',
                    flexDirection: 'column'
                  }}>
                    {supportedLanguages.map(lang => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setCurrentLanguage(lang.code);
                          setIsLangDropdownOpen(false);
                        }}
                        style={{
                          padding: '8px 16px',
                          textAlign: 'left',
                          background: lang.code === currentLanguage ? 'var(--bg-secondary)' : 'transparent',
                          border: 'none',
                          fontSize: '13px',
                          color: lang.code === currentLanguage ? 'var(--primary)' : 'var(--text-primary)',
                          fontWeight: lang.code === currentLanguage ? '600' : '400',
                          cursor: 'pointer',
                          width: '100%',
                          transition: 'all 0.15s'
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--bg-hover)')}
                        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = lang.code === currentLanguage ? 'var(--bg-secondary)' : 'transparent')}
                      >
                        {lang.name}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className="desktop-only">
              <AppsMenu />
            </div>
            <ProfileMenu />
          </header>

          {/* Home Main Content */}
          <main style={{ 
            flex: 1, 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center',
            paddingBottom: '120px',
            paddingLeft: '20px',
            paddingRight: '20px'
          }}>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
            >
              <img 
                src={logo} 
                alt="Rizqara" 
                style={{ width: '320px', marginBottom: '20px', objectFit: 'contain' }} 
                fetchPriority="high"
                decoding="async"
              />

              <div style={{ width: '100%', maxWidth: '584px', position: 'relative' }}>
                <form onSubmit={(e) => handleSearch(e)} style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div className="search-pill" style={{ position: 'relative' }}>
                    <Search size={20} color="#9aa0a6" style={{ marginRight: '10px' }} />
                    <input 
                      type="text"
                      ref={inputRef}
                      value={query}
                      onChange={(e) => {
                        setQuery(e.target.value);
                        setShowSuggestions(true);
                      }}
                      onFocus={() => setShowSuggestions(true)}
                      onKeyDown={handleKeyDown}
                      autoFocus
                      placeholder={t('searchPlaceholder')}
                      style={{
                        flex: 1,
                        border: 'none',
                        fontSize: '16px',
                        backgroundColor: 'transparent'
                      }}
                    />
                    <div style={{ display: 'flex', gap: '15px', marginLeft: '10px', alignItems: 'center' }}>
                      {query && (
                        <X 
                          size={18} 
                          color="#70757a" 
                          style={{ cursor: 'pointer' }} 
                          onClick={() => {
                            setQuery('');
                            inputRef.current?.focus();
                          }} 
                        />
                      )}
                      <Mic size={20} color="var(--primary)" style={{ cursor: 'pointer' }} onClick={() => setIsListening(true)} />
                      <Camera size={20} color="var(--primary)" style={{ cursor: 'pointer' }} onClick={() => setIsLensOpen(true)} />
                    </div>
                  </div>

                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'center', 
                    marginTop: '25px', 
                    gap: '12px' 
                  }}>
                    <button type="submit" className="google-button" style={{ fontWeight: '500' }}>{t('searchButton')}</button>
                    <button 
                      type="button" 
                      className="google-button" 
                      style={{ fontWeight: '500' }}
                      onClick={() => handleSearch(undefined, 'Rizqara Tech')}
                    >
                      {t('feelingLucky')}
                    </button>
                  </div>
                </form>

                {/* Autocomplete suggestion dropdown in home */}
                <AnimatePresence>
                  {showSuggestions && suggestions.length > 0 && (
                    <motion.div 
                      ref={suggestionsRef}
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      style={{
                        position: 'absolute',
                        top: '48px',
                        left: 0,
                        right: 0,
                        backgroundColor: 'var(--bg-primary)',
                        borderRadius: '0 0 24px 24px',
                        boxShadow: '0 4px 6px rgba(32,33,36,0.15)',
                        border: '1px solid var(--border)',
                        borderTop: 'none',
                        zIndex: 999,
                        overflow: 'hidden',
                        paddingBottom: '10px'
                      }}
                    >
                      {suggestions.map((suggestion, idx) => (
                        <div 
                          key={idx}
                          onClick={() => {
                            setQuery(suggestion);
                            handleSearch(undefined, suggestion);
                          }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '12px 18px',
                            cursor: 'pointer',
                            fontSize: '15px',
                            color: 'var(--text-primary)',
                            textAlign: 'left'
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#f1f3f4')}
                          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                        >
                          <Search size={16} color="#9aa0a6" />
                          <span>{suggestion}</span>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div style={{ marginTop: '28px', fontSize: '13px', color: 'var(--text-primary)', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: '4px' }}>
                <span>{t('offeredIn')}</span>
                {supportedLanguages.slice(0, 3).map((lang) => (
                  <span
                    key={lang.code}
                    onClick={(e) => {
                      e.preventDefault();
                      setCurrentLanguage(lang.code);
                    }}
                    style={{
                      color: 'var(--primary)',
                      marginLeft: '6px',
                      fontWeight: lang.code === currentLanguage ? '700' : '500',
                      cursor: 'pointer',
                      textDecoration: lang.code === currentLanguage ? 'underline' : 'none'
                    }}
                  >
                    {lang.name}
                  </span>
                ))}
                
                <div style={{ position: 'relative', display: 'inline-block' }}>
                  <span
                    onClick={() => setIsHomeLangMenuOpen(true)}
                    style={{
                      color: 'var(--text-secondary)',
                      marginLeft: '8px',
                      fontWeight: '500',
                      cursor: 'pointer',
                      fontSize: '12px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '2px',
                      userSelect: 'none'
                    }}
                  >
                    and more <ChevronDown size={12} style={{ verticalAlign: 'middle' }} />
                  </span>
                  
                  {isHomeLangMenuOpen && (
                    <>
                      <div 
                        onClick={() => setIsHomeLangMenuOpen(false)}
                        style={{ position: 'fixed', inset: 0, zIndex: 999 }}
                      />
                      <div style={{
                        position: 'absolute',
                        bottom: 'calc(100% + 8px)',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        backgroundColor: 'var(--bg-primary)',
                        border: '1px solid var(--border-card)',
                        borderRadius: '8px',
                        boxShadow: '0 -4px 16px rgba(0,0,0,0.15)',
                        padding: '6px 0',
                        minWidth: '130px',
                        zIndex: 1000,
                        display: 'flex',
                        flexDirection: 'column',
                        maxHeight: '200px',
                        overflowY: 'auto'
                      }}>
                        {supportedLanguages.map(lang => (
                          <button
                            key={lang.code}
                            onClick={() => {
                              setCurrentLanguage(lang.code);
                              setIsHomeLangMenuOpen(false);
                            }}
                            style={{
                              padding: '8px 16px',
                              textAlign: 'left',
                              background: lang.code === currentLanguage ? 'var(--bg-secondary)' : 'transparent',
                              border: 'none',
                              color: 'var(--text-primary)',
                              fontSize: '13px',
                              cursor: 'pointer',
                              fontWeight: lang.code === currentLanguage ? '600' : '400',
                              width: '100%'
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--bg-hover)')}
                            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = lang.code === currentLanguage ? 'var(--bg-secondary)' : 'transparent')}
                          >
                            {lang.name}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          </main>

          {/* Home Footer */}
          <footer style={{ 
            backgroundColor: 'var(--footer-bg)', 
            color: 'var(--text-muted)',
            fontSize: '14px'
          }}>
            <div style={{ padding: '15px 30px', borderBottom: '1px solid var(--border-card)' }}>
              Bangladesh
            </div>
            <div style={{ 
              padding: '15px 30px', 
              display: 'flex', 
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '15px'
            }}>
              <div style={{ display: 'flex', gap: '25px' }}>
                <Link to="/about" style={{ color: 'var(--text-muted)' }}>About</Link>
                <Link to="/advertising" style={{ color: 'var(--text-muted)' }}>Advertising</Link>
                <Link to="/business" style={{ color: 'var(--text-muted)' }}>Business</Link>
                <Link to="/how-search-works" style={{ color: 'var(--text-muted)' }}>How Search works</Link>
              </div>
              <div style={{ display: 'flex', gap: '25px' }}>
                <Link to="/privacy" style={{ color: 'var(--text-muted)' }}>Privacy</Link>
                <Link to="/terms" style={{ color: 'var(--text-muted)' }}>Terms</Link>
                <Link to="/settings" style={{ color: 'var(--text-muted)' }}>Settings</Link>
              </div>
            </div>
          </footer>
        </div>
      )}

      {/* ----------------------------------------------------
          VOICE SEARCH OVERLAY
          ---------------------------------------------------- */}
      <AnimatePresence>
        {isListening && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'var(--bg-primary)',
              zIndex: 1000,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px'
            }}
          >
            <button 
              onClick={() => setIsListening(false)}
              style={{ position: 'absolute', top: '30px', right: '30px', padding: '10px' }}
            >
              <X size={32} color="#5f6368" />
            </button>
            <h1 style={{ fontSize: '32px', color: 'var(--text-secondary)', marginBottom: '80px', fontWeight: '400' }}>Speak now</h1>
            <div style={{ position: 'relative' }}>
              <motion.div
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                style={{
                  position: 'absolute',
                  inset: -20,
                  borderRadius: '50%',
                  backgroundColor: 'var(--primary)',
                  opacity: 0.1
                }}
              />
              <div style={{ 
                width: '100px', 
                height: '100px', 
                borderRadius: '50%', 
                backgroundColor: 'var(--primary)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
              }}>
                <Mic size={48} color="white" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ----------------------------------------------------
          LENS OVERLAY
          ---------------------------------------------------- */}
      <AnimatePresence>
        {isLensOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(0,0,0,0.6)',
              zIndex: 1000,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px'
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              style={{
                width: '100%',
                maxWidth: '600px',
                backgroundColor: 'var(--bg-primary)',
                borderRadius: '24px',
                padding: '40px',
                position: 'relative',
                textAlign: 'center'
              }}
            >
              <button 
                onClick={() => setIsLensOpen(false)}
                style={{ position: 'absolute', top: '20px', right: '20px' }}
              ><X size={24} color="#5f6368" /></button>
              
              <h2 style={{ fontSize: '24px', marginBottom: '20px', fontWeight: '400', color: 'var(--text-primary)' }}>Search any image with Rizqara Lens</h2>
              
              <div style={{ 
                border: '2px dashed #dadce0', 
                borderRadius: '12px', 
                padding: '60px 20px',
                backgroundColor: 'var(--bg-secondary)',
                cursor: 'pointer',
                marginBottom: '20px'
              }}>
                <div style={{ marginBottom: '15px' }}><Upload size={48} color="var(--primary)" style={{ margin: '0 auto' }} /></div>
                <p style={{ fontSize: '16px', color: 'var(--text-primary)' }}>Drag an image here or <span style={{ color: 'var(--primary)', fontWeight: '500' }}>upload a file</span></p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '20px' }}>
                <div style={{ flex: 1, height: '1px', backgroundColor: '#dadce0' }}></div>
                <span style={{ color: 'var(--text-muted)', fontSize: '14px' }}>OR</span>
                <div style={{ flex: 1, height: '1px', backgroundColor: '#dadce0' }}></div>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <input 
                  type="text" 
                  placeholder="Paste image link" 
                  style={{ flex: 1, padding: '12px 20px', borderRadius: '24px', border: '1px solid var(--border-card)', fontSize: '16px' }}
                />
                <button 
                  className="primary-button" 
                  style={{ 
                    padding: '0 30px',
                    backgroundColor: 'var(--primary)',
                    color: 'white',
                    borderRadius: '24px',
                    fontWeight: '500',
                    fontSize: '15px'
                  }}
                  onClick={() => {
                    setIsLensOpen(false);
                    setSearchParams({ q: 'Smart POS' });
                  }}
                >
                  Search
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ----------------------------------------------------
          PREMIUM INTERACTIVE LIGHTBOX FOR IMAGES
          ---------------------------------------------------- */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(0,0,0,0.9)',
              zIndex: 2000,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px'
            }}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                backgroundColor: 'var(--bg-primary)',
                borderRadius: '16px',
                overflow: 'hidden',
                maxWidth: '900px',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                boxShadow: '0 24px 64px rgba(0,0,0,0.24)'
              }}
            >
              <button 
                onClick={() => setSelectedImage(null)}
                style={{ 
                  position: 'absolute', 
                  top: '16px', 
                  right: '16px', 
                  backgroundColor: 'rgba(0,0,0,0.5)', 
                  borderRadius: '50%',
                  padding: '6px',
                  color: 'white',
                  zIndex: 10
                }}
              >
                <X size={20} />
              </button>

              <div style={{ height: '480px', backgroundColor: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img 
                  src={selectedImage.url} 
                  alt={selectedImage.title} 
                  style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                  decoding="async"
                />
              </div>

              <div style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
                <div>
                  <h3 style={{ fontSize: '18px', fontWeight: '500', color: 'var(--text-primary)', marginBottom: '6px' }}>{selectedImage.title}</h3>
                  <div style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span>Source: <strong>{selectedImage.source}</strong></span>
                    <span>•</span>
                    <a href={selectedImage.sourceUrl} target="_blank" rel="noreferrer" style={{ color: 'var(--primary)', fontWeight: '500', textDecoration: 'none' }}>
                      Visit Webpage
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                  <button 
                    onClick={() => {
                      navigator.clipboard.writeText(selectedImage.url);
                      alert('Image URL copied to clipboard!');
                    }}
                    style={{ 
                      border: '1px solid var(--border-card)', 
                      padding: '10px 18px', 
                      borderRadius: '20px', 
                      fontSize: '13.5px', 
                      fontWeight: '500', 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '6px',
                      backgroundColor: 'var(--bg-primary)'
                    }}
                  >
                    <Share2 size={14} /> Share Link
                  </button>
                  
                  <a 
                    href={selectedImage.sourceUrl} 
                    target="_blank" 
                    rel="noreferrer" 
                    style={{ 
                      backgroundColor: 'var(--primary)', 
                      color: 'white', 
                      padding: '10px 22px', 
                      borderRadius: '20px', 
                      fontSize: '13.5px', 
                      fontWeight: '500',
                      textDecoration: 'none' 
                    }}
                  >
                    Visit Page
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ----------------------------------------------------
          PREMIUM VIDEO PLAYER MODAL
          ---------------------------------------------------- */}
      <AnimatePresence>
        {playingVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPlayingVideo(null)}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(0,0,0,0.85)',
              zIndex: 2000,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px'
            }}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                backgroundColor: '#1c1b1b',
                color: 'white',
                borderRadius: '16px',
                overflow: 'hidden',
                maxWidth: '850px',
                width: '100%',
                position: 'relative',
                boxShadow: '0 24px 64px rgba(0,0,0,0.3)'
              }}
            >
              <button 
                onClick={() => setPlayingVideo(null)}
                style={{ 
                  position: 'absolute', 
                  top: '16px', 
                  right: '16px', 
                  backgroundColor: 'rgba(0,0,0,0.6)', 
                  borderRadius: '50%',
                  padding: '6px',
                  color: 'white',
                  zIndex: 10
                }}
              >
                <X size={20} />
              </button>

              {/* Real YouTube Embed */}
              {(() => {
                const ytId = getYouTubeId(playingVideo.url);
                return ytId ? (
                  <div style={{ position: 'relative', paddingTop: '56.25%', backgroundColor: '#000' }}>
                    <iframe
                      src={`https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0`}
                      title={playingVideo.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 'none' }}
                    />
                  </div>
                ) : (
                  <div style={{ position: 'relative', height: '420px', backgroundColor: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <img src={playingVideo.thumbnail} alt={playingVideo.title} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.4) blur(1px)' }} />
                    <div style={{ position: 'absolute', color: 'white', textAlign: 'center', padding: '20px' }}>
                      <Play size={48} color="white" fill="white" />
                      <p style={{ marginTop: '16px', fontSize: '16px' }}>{playingVideo.title}</p>
                    </div>
                  </div>
                );
              })()}

              <div style={{ padding: '20px 24px', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '500', marginBottom: '6px', color: 'var(--primary)' }}>{playingVideo.title}</h3>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                  <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                    <strong>{playingVideo.channel}</strong> • {playingVideo.views} • {playingVideo.uploadedAt}
                  </span>
                  <a 
                    href={playingVideo.url} 
                    target="_blank" 
                    rel="noreferrer"
                    style={{
                      backgroundColor: '#ff0000',
                      color: 'white',
                      padding: '8px 20px',
                      borderRadius: '20px',
                      fontSize: '13px',
                      fontWeight: 'bold',
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    <Play size={13} fill="white" /> Watch on YouTube
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ============================================
          BOOKMARK PANEL SIDEBAR
          ============================================ */}
      <AnimatePresence>
        {showBookmarks && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowBookmarks(false)}
              style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.3)', zIndex: 850 }}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 280 }}
              className="bookmark-panel"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bookmark-panel-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Bookmark size={20} color="var(--primary)" />
                  <span style={{ fontWeight: '600', fontSize: '16px', color: 'var(--text-primary)' }}>
                    Saved Results
                  </span>
                  {bookmarks.length > 0 && (
                    <span style={{
                      background: 'var(--primary)', color: 'white',
                      borderRadius: '20px', padding: '1px 8px', fontSize: '12px', fontWeight: '600'
                    }}>
                      {bookmarks.length}
                    </span>
                  )}
                </div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  {bookmarks.length > 0 && (
                    <button
                      onClick={() => setBookmarks([])}
                      style={{ fontSize: '12px', color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer', padding: '4px 8px', borderRadius: '4px' }}
                    >
                      Clear all
                    </button>
                  )}
                  <button
                    onClick={() => setShowBookmarks(false)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: '4px', borderRadius: '50%', display: 'flex' }}
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              <div style={{ flex: 1, overflowY: 'auto' }}>
                {bookmarks.length === 0 ? (
                  <div className="bookmark-empty">
                    <Bookmark size={40} color="#dadce0" />
                    <p style={{ fontSize: '15px', fontWeight: '500', color: 'var(--text-primary)' }}>No saved results yet</p>
                    <p style={{ fontSize: '13px' }}>Click the bookmark icon next to any search result to save it here.</p>
                    <p style={{ fontSize: '12px', marginTop: '8px' }}>
                      Shortcut: <span className="kbd-badge">B</span>
                    </p>
                  </div>
                ) : (
                  bookmarks.map((bk, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                      className="bookmark-item"
                      onClick={() => window.open(bk.url, '_blank')}
                    >
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: '14px', fontWeight: '500', color: 'var(--primary)', marginBottom: '3px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {bk.title}
                        </div>
                        <div style={{ fontSize: '12px', color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {bk.url}
                        </div>
                        <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                          {bk.desc}
                        </div>
                      </div>
                      <button
                        onClick={(e) => { e.stopPropagation(); toggleBookmark(bk); }}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary)', padding: '2px', flexShrink: 0 }}
                        title="Remove"
                      >
                        <X size={14} />
                      </button>
                    </motion.div>
                  ))
                )}
              </div>

              {/* Footer: keyboard hint */}
              <div style={{ padding: '12px 16px', borderTop: '1px solid #dfe1e5', display: 'flex', gap: '16px', flexWrap: 'wrap', fontSize: '12px', color: 'var(--text-muted)' }}>
                <span><span className="kbd-badge">B</span> Toggle panel</span>
                <span><span className="kbd-badge">Esc</span> Close</span>
                <span><span className="kbd-badge">/</span> Focus search</span>
                <span><span className="kbd-badge">D</span> Dark mode</span>
                <span><span className="kbd-badge">?</span> All shortcuts</span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ============================================
          KEYBOARD SHORTCUT TOAST
          ============================================ */}
      <AnimatePresence>
        {showKbdToast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="kbd-help-toast"
          >
            <span><span className="kbd-badge">/</span> Focus search</span>
            <span><span className="kbd-badge">Esc</span> Clear</span>
            <span><span className="kbd-badge">B</span> Bookmarks</span>
            <span><span className="kbd-badge">D</span> Dark mode</span>
            <span><span className="kbd-badge">?</span> This help</span>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default SearchPage;
