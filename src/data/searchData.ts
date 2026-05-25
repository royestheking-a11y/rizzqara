export interface Sitelink {
  title: string;
  url: string;
  desc: string;
}

export interface SearchResult {
  id: string;
  title: string;
  url: string;
  breadcrumb: string;
  desc: string;
  keywords: string[];
  category: string;
  sitelinks?: Sitelink[];
}

export interface ImageResult {
  url: string;
  title: string;
  source: string;
  sourceUrl: string;
  keywords: string[];
}

export interface VideoResult {
  url: string;
  title: string;
  duration: string;
  channel: string;
  views: string;
  uploadedAt: string;
  thumbnail: string;
  keywords: string[];
}

export interface NewsResult {
  title: string;
  source: string;
  time: string;
  url: string;
  desc: string;
  thumbnail: string;
  keywords: string[];
}

export interface PeopleAlsoAskItem {
  question: string;
  answer: string;
  linkTitle: string;
  linkUrl: string;
}

export interface KnowledgeGraph {
  title: string;
  subtitle: string;
  logo: string;
  desc: string;
  attributes: { label: string; value: string }[];
  socials: { name: string; url: string }[];
}

// ----------------------------------------------------
// WEB SEARCH DATA
// ----------------------------------------------------
export const searchItems: SearchResult[] = [
  // Rizqara Search Engine
  {
    id: "rizqara-search-engine",
    title: "Rizqara Search | Privacy-First Ecosystem Search Engine",
    url: "https://search.rizqara.tech",
    breadcrumb: "https://search.rizqara.tech",
    category: "Search",
    keywords: ["rizqara search", "search engine", "rizqara search engine", "search.rizqara.tech", "privacy search", "royestheking", "search engine for rizqara"],
    desc: "Welcome to Rizqara Search (search.rizqara.tech) — the custom, privacy-centric search engine engineered for the Rizqara Group ecosystem. Search all 12 conglomerate divisions, explore real-time RSS news feeds, interact with the local Pengu AI assistant, and bookmark key resources with zero trackers or cookies.",
    sitelinks: [
      { title: "Search Settings", url: "https://search.rizqara.tech/settings", desc: "Customize language presets, SafeSearch, and clear bookmark caches." },
      { title: "Pengu AI Assistant", url: "https://search.rizqara.tech/chat", desc: "Start a multi-turn, local sandboxed AI conversation with Pengu AI." },
      { title: "Rizqara Group", url: "https://search.rizqara.tech/?q=Rizqara+Group", desc: "Search and learn more about our multi-division technology conglomerate." },
      { title: "System Developer", url: "https://search.rizqara.tech/?q=Aurangzeb+Sunny", desc: "Explore details of Rizqara's founder Aurangzeb Sunny and the IT division." }
    ]
  },
  // Rizqara Group
  {
    id: "rizqara-group",
    title: "Rizqara Group | Leading Multinational Conglomerate",
    url: "https://www.facebook.com/rizqaragroup",
    breadcrumb: "https://www.facebook.com > rizqaragroup",
    category: "Group",
    keywords: ["rizqara", "group", "rizqara group", "parent company", "conglomerate", "corporation"],
    desc: "Rizqara Group is a leading multinational conglomerate managing diverse portfolios across technology (Rizqara Tech), e-commerce (Rizqara Shop), education (Rizqara Global Education), hospitality (Rizqara Restaurant), healthcare (Rizqara Healthcare), media (Rizqara Times), and social welfare (Rizqara Foundation). We innovate to solve modern challenges and deliver peak value.",
    sitelinks: [
      { title: "Rizqara Tech", url: "https://www.rizqara.tech/", desc: "Custom software solutions and digital products." },
      { title: "Rizqara Shop", url: "https://www.rizqarashop.me/", desc: "Shop premium merchandise, clothing, and gadgets." },
      { title: "Global Education", url: "https://rizqaraglobaleducation.vercel.app/", desc: "Comprehensive university admissions consultant." },
      { title: "Restaurant", url: "https://rizqararestaurant.vercel.app/", desc: "Fine dining, gourmet delicacies, and catering services." },
      { title: "Rizqara Healthcare", url: "https://www.facebook.com/rizqarahealthcare/", desc: "Smart digital medical services, telehealth consultations, and patient care." },
      { title: "Science & Innovation", url: "https://rsiclub.vercel.app/", desc: "STEM activities, hands-on robotics workshops, and scientific research." },
      { title: "Rizqara Foundation", url: "https://www.facebook.com/rizqaragroup", desc: "Non-profit charitable organization focused on education and social welfare." },
      { title: "Rizqara Times", url: "https://www.rizqara.tech", desc: "Latest global updates, tech insights, and conglomerate news." }
    ]
  },
  // Rizqara Tech
  {
    id: "rizqara-tech",
    title: "Rizqara Tech | Premium Software Development & Automation",
    url: "https://www.rizqara.tech/",
    breadcrumb: "https://www.rizqara.tech",
    category: "Tech",
    keywords: ["rizqara tech", "technology", "software", "development", "it company", "web development", "automation", "ai"],
    desc: "Rizqara Tech is an industry-leading software solution provider. We specialize in custom web applications, automation bots, artificial intelligence integrations, enterprise systems, and next-generation mobile development. Empowering businesses to transform and scale with top-tier technology.",
    sitelinks: [
      { title: "Official Facebook", url: "https://www.facebook.com/rizqaratechology/", desc: "Stay updated with our latest news and events." },
      { title: "LinkedIn Corporate", url: "https://www.linkedin.com/company/rizqara-tech", desc: "Join our professional network and see career openings." },
      { title: "YouTube Channel", url: "https://www.youtube.com/@rizqaratech", desc: "Watch tutorials, system demos, and project highlights." },
      { title: "Medium Blog", url: "https://medium.com/@rizqaratech", desc: "Read technology guides, engineering articles, and insights." }
    ]
  },
  // Social Links of Rizqara Tech explicitly added
  {
    id: "rizqara-tech-facebook",
    title: "Rizqara Technology - Home | Facebook",
    url: "https://www.facebook.com/rizqaratechology/",
    breadcrumb: "https://www.facebook.com > rizqaratechology",
    category: "Social",
    keywords: ["rizqara tech facebook", "rizqara facebook", "rizqara tech page"],
    desc: "Follow the official Facebook page of Rizqara Technology. Get live updates on our newest product launches, tech tips, student seminars, and announcements from the CEO."
  },
  {
    id: "rizqara-tech-linkedin",
    title: "Rizqara Tech | LinkedIn",
    url: "https://www.linkedin.com/company/rizqara-tech",
    breadcrumb: "https://www.linkedin.com > company > rizqara-tech",
    category: "Social",
    keywords: ["rizqara tech linkedin", "rizqara jobs", "rizqara career"],
    desc: "Rizqara Tech | 51-200 employees. We craft custom software, automate enterprise workflows, and build AI products. Follow for corporate announcements and professional networking."
  },
  {
    id: "rizqara-tech-youtube",
    title: "Rizqara Tech (@rizqaratech) | YouTube",
    url: "https://www.youtube.com/@rizqaratech",
    breadcrumb: "https://www.youtube.com > @rizqaratech",
    category: "Social",
    keywords: ["rizqara tech youtube", "rizqara videos", "rizqara youtube channel"],
    desc: "Subscribe to Rizqara Tech on YouTube. Watch high-fidelity demonstrations of our web platforms, AI resume builders, automated healthcare systems, and student guidance videos."
  },
  {
    id: "rizqara-tech-instagram",
    title: "Rizqara Tech (@rizqaratech) | Instagram",
    url: "https://www.instagram.com/rizqaratech/",
    breadcrumb: "https://www.instagram.com > rizqaratech",
    category: "Social",
    keywords: ["rizqara tech instagram", "rizqara instagram"],
    desc: "See photos, behind-the-scenes stories, design work, and office culture of our team members at Rizqara Tech on Instagram."
  },
  {
    id: "rizqara-tech-medium",
    title: "Rizqara Tech – Medium",
    url: "https://medium.com/@rizqaratech",
    breadcrumb: "https://medium.com > @rizqaratech",
    category: "Social",
    keywords: ["rizqara tech medium", "rizqara articles", "rizqara blog"],
    desc: "Read writing from Rizqara Tech on Medium. Industry experts sharing knowledge on software development, AI automation, resume parsing, and building hybrid web applications."
  },
  {
    id: "rizqara-tech-twitter",
    title: "Rizqara Tech (@Rizqaratech) | X",
    url: "https://x.com/Rizqaratech",
    breadcrumb: "https://x.com > Rizqaratech",
    category: "Social",
    keywords: ["rizqara tech twitter", "rizqara x", "rizqara tweets"],
    desc: "The latest Tweets from Rizqara Tech (@Rizqaratech). Breaking announcements, tech stack reviews, coding tutorials, and updates about the global Rizqara ecosystem."
  },
  // Rizqara Shop
  {
    id: "rizqara-shop",
    title: "Rizqara Shop | Discover Premium Lifestyle & Tech Products",
    url: "https://www.rizqarashop.me/",
    breadcrumb: "https://www.rizqarashop.me",
    category: "Shop",
    keywords: ["rizqara shop", "ecommerce", "shopping", "merchandise", "gadgets", "buy online", "rizqarashop"],
    desc: "Rizqara Shop is the leading e-commerce portal of Rizqara Group. We offer high-quality clothing, tech gadgets, customized gear, accessories, and digital licensing. Experience secure payment methods, rapid home delivery, and dedicated customer support.",
    sitelinks: [
      { title: "Shop Facebook Page", url: "https://www.facebook.com/rizqarashop", desc: "Interactive customer support and seasonal discounts." },
      { title: "Instagram Profile", url: "https://www.instagram.com/rizqarashop/", desc: "Stay stylish with our newest fashion arrivals." },
      { title: "Pinterest Inspiration", url: "https://www.pinterest.com/rizqarashop/", desc: "Curated lifestyle products, board designs, and trends." }
    ]
  },
  // Rizqara Global Education
  {
    id: "rizqara-global-education",
    title: "Rizqara Global Education | Trusted Study Abroad Consultants",
    url: "https://rizqaraglobaleducation.vercel.app/",
    breadcrumb: "https://rizqaraglobaleducation.vercel.app",
    category: "Education",
    keywords: ["rizqara global education", "study abroad", "university admission", "consultancy", "scholarship", "visa help"],
    desc: "Rizqara Global Education stands as a premier advisory board for higher studies overseas. We assist international students in getting admission to top-ranked universities in the US, UK, Canada, Australia, and Europe. Free visa assessment, letter of motivation (SOP) design, and funding assistance.",
    sitelinks: [
      { title: "Global Ed Facebook", url: "https://www.facebook.com/rizqaraglobaledu/", desc: "Daily posts on scholarship notices and event news." },
      { title: "LinkedIn Page", url: "https://www.linkedin.com/company/rizqaraglobaleducation/", desc: "Connect with our certified student advisors." },
      { title: "Instagram Community", url: "https://www.instagram.com/rizqaraglobaledu/", desc: "Student success stories, visual campus reviews, and tips." }
    ]
  },
  // Rizqara Restaurant
  {
    id: "rizqara-restaurant",
    title: "Rizqara Restaurant | Gourmet Dining, Delivery & Catering",
    url: "https://rizqararestaurant.vercel.app/",
    breadcrumb: "https://rizqararestaurant.vercel.app",
    category: "Restaurant",
    keywords: ["rizqara restaurant", "food", "dining", "menu", "restaurant near me", "cafe", "order food"],
    desc: "Rizqara Restaurant is a highly-acclaimed casual dining spot offering continental, oriental, and rich traditional cuisines. Prepared with extreme hygiene, our chef-curated meals are perfect for family dinners, corporate events, and direct home deliveries."
  },
  // Rizqara Science and Innovation Club
  {
    id: "rizqara-science-club",
    title: "Rizqara Science and Innovation Club | Empowering Young Creators",
    url: "https://rsiclub.vercel.app/",
    breadcrumb: "https://rsiclub.vercel.app",
    category: "Tech",
    keywords: ["rizqara science and innovation club", "rsic", "science club", "robotics", "coding club", "student research"],
    desc: "Rizqara Science and Innovation Club (RSIC) is a student-focused incubation center fostering technical coding skills, scientific research, robotics building, and structural problem-solving. Join our national hackathons, weekly science workshops, and science fairs.",
    sitelinks: [
      { title: "Official Facebook", url: "https://www.facebook.com/rizqarascienceandinnovationclub/", desc: "Connect with our student executive committee." }
    ]
  },
  // Rizqara Times
  {
    id: "rizqara-times",
    title: "Rizqara Times | Live Breaking News, Tech Insights & Business",
    url: "https://www.facebook.com/rizqaratimes",
    breadcrumb: "https://www.facebook.com > rizqaratimes",
    category: "News",
    keywords: ["rizqara times", "news", "newspaper", "daily news", "breaking news", "rizqaratimes"],
    desc: "Rizqara Times delivers up-to-the-minute global news coverage, specializing in tech advancements, economic trends, societal issues, and updates on the Rizqara corporate grid. Read balanced, factual journalism."
  },
  // Rizqara Foundation
  {
    id: "rizqara-foundation",
    title: "Rizqara Foundation | Spreading Education, Hope & Disaster Relief",
    url: "https://www.facebook.com/rizqarafoundation",
    breadcrumb: "https://www.facebook.com > rizqarafoundation",
    category: "Social",
    keywords: ["rizqara foundation", "charity", "social work", "ngo", "help people", "volunteer", "donation"],
    desc: "Rizqara Foundation is the dedicated non-profit wing of Rizqara Group. We stand committed to providing quality education materials to orphanages, medical relief to disaster zones, food security drives, and micro-loans for sustainable self-employment."
  },
  // Rizqara POS System
  {
    id: "rizqara-pos",
    title: "Rizqara POS | Enterprise Cloud-Based Billing & Retail POS",
    url: "https://www.rizqara.tech/",
    breadcrumb: "https://www.rizqara.tech > pos",
    category: "Tech",
    keywords: ["rizqara pos system", "pos system", "billing software", "retail pos", "inventory tracker", "invoice generator"],
    desc: "Rizqara POS is a high-speed Point-of-Sale billing platform. Track inventory real-time, generate automated barcode labels, print digital receipts, email customer statements, and analyze multi-store sales metrics from a centralized dashboard."
  },
  // Rizqara Solution
  {
    id: "rizqara-solution",
    title: "Rizqara Solution | Comprehensive Corporate Consulting",
    url: "https://rizqarasolution.vercel.app/",
    breadcrumb: "https://rizqarasolution.vercel.app",
    category: "Tech",
    keywords: ["rizqara solution", "business consultant", "corporate management", "auditing", "tax advisory"],
    desc: "Rizqara Solution provides legal framework support, business management optimization plans, corporate compliance audits, tax filings, and custom ERP integration consultancies for rising startups."
  },
  // GetProjects
  {
    id: "getprojects",
    title: "GetProjects | AI-Driven Client Lead & Project Tracker",
    url: "https://getprojects.vercel.app/",
    breadcrumb: "https://getprojects.vercel.app",
    category: "Tech",
    keywords: ["getprojects", "client manage", "lead generation", "crm", "project manager", "freelancer system"],
    desc: "GetProjects is an auto-lead capture and client pipeline management system. Connect your website or socials to scrape customer queries, generate instant task boards, track billable hours, and email professional automated invoices."
  },
  // Pengu Tech
  {
    id: "pengu",
    title: "Pengu Tech | AI-Powered Student & Career Guidance Hub",
    url: "https://pengui.tech/",
    breadcrumb: "https://pengui.tech",
    category: "Tech",
    keywords: ["pengu", "pengui.tech", "pengu tech", "career help", "student guidance", "ai counseling"],
    desc: "Pengu is Rizqara Tech's flagship educational ecosystem. Powered by specialized algorithms, Pengu guides students through university options, identifies optimal career skills, provides free coding courses, and offers an intelligent pathway to top-tier internships.",
    sitelinks: [
      { title: "ElevateCV Resume Builder", url: "https://elevatecvs.vercel.app/", desc: "ATS-friendly resume repair and custom mail sender." },
      { title: "Admission Bondu", url: "https://www.admissionbondu.me/", desc: "Your direct companion for local and global university selections." },
      { title: "Zero Code Academy", url: "https://zerocodeacademy.vercel.app/", desc: "Coding courses designed specifically for complete beginners." }
    ]
  },
  // ElevateCV
  {
    id: "elevatecv",
    title: "ElevateCV | ATS Resume Score, Cover Letter Creator & Auto Mailer",
    url: "https://elevatecvs.vercel.app/",
    breadcrumb: "https://elevatecvs.vercel.app",
    category: "Tech",
    keywords: ["elevatecv", "resume builder", "ats score", "cv maker", "cover letter writer", "email cv"],
    desc: "ElevateCV is an AI-powered resume repair system. Score your resume against standard applicant tracking systems (ATS), fix structure issues, write professional cover letters, and send targeted emails directly to corporate recruiters."
  },
  // Admission Bondu
  {
    id: "admission-bondu",
    title: "Admission Bondu | Perfect Advisor for University Admissions",
    url: "https://www.admissionbondu.me/",
    breadcrumb: "https://www.admissionbondu.me",
    category: "Education",
    keywords: ["admission bondu", "university portal", "student admission", "apply university", "scholarship finder"],
    desc: "Admission Bondu is a modern portal helping students find their dream college or university. Filter institutions by tuition fees, campus amenities, rankings, and funding options, and submit multi-university applications at once."
  },
  // Zero Code Academy
  {
    id: "zero-code-academy",
    title: "Zero Code Academy | Master Modern Coding & AI App Building",
    url: "https://zerocodeacademy.vercel.app/",
    breadcrumb: "https://zerocodeacademy.vercel.app",
    category: "Education",
    keywords: ["zero code academy", "learn coding", "coding for students", "web development courses", "learn html css javascript"],
    desc: "Zero Code Academy breaks tech barriers. Designed for complete beginners and students, we provide practical project-driven courses in React, Python, UI/UX design, and AI automation. Learn to code from scratch and build robust portfolios."
  },
  // Jeevita
  {
    id: "jeevita",
    title: "Jeevita Healthcare | Auto Prescription Reader & Medicine Delivery",
    url: "https://jeevita.vercel.app/",
    breadcrumb: "https://jeevita.vercel.app",
    category: "Tech",
    keywords: ["jeevita", "medical app", "prescription reader", "order medicine", "online pharmacy", "healthcare tracker"],
    desc: "Jeevita simplifies medical management. Upload any handwritten or digital doctor prescription; our AI reads it, matches correct pill dosages, automatically populates your health cart, and schedules rapid delivery with secure pharmacy partners."
  },
  // Voca Messenger
  {
    id: "voca-messenger",
    title: "Voca Messenger | Free Voice & Video Calls, Audio Feed & Posts",
    url: "https://vocamessenger.vercel.app/",
    breadcrumb: "https://vocamessenger.vercel.app",
    category: "Tech",
    keywords: ["voca messenger", "voca", "chat app", "video call app", "voice call", "secure messenger", "audio posts"],
    desc: "Voca Messenger is an advanced instant messenger. Engage in HD audio/video calling, send voice messages, post text and media onto your personal timeline, and enjoy end-to-end encrypted messaging. Communication, simplified."
  },
  // Velvii
  {
    id: "velvii",
    title: "Velvii Dating | Safe, Curated Social Matching & Video Chat",
    url: "https://velvii.vercel.app/login",
    breadcrumb: "https://velvii.vercel.app > login",
    category: "Tech",
    keywords: ["velvii", "velvii dating", "dating app", "match singles", "online dating web app", "find dates"],
    desc: "Velvii is a secure, premium online dating and social matching web application. Featuring verified user profiles, matching algorithms, interactive safe-video calling, and real-time chat. Find meaningful connections safely in your city."
  },
  // Rizqara Healthcare
  {
    id: "rizqara-healthcare",
    title: "Rizqara Healthcare | Smart Digital Medical & Patient Services",
    url: "https://www.facebook.com/rizqarahealthcare/",
    breadcrumb: "https://www.facebook.com > rizqarahealthcare",
    category: "Healthcare",
    keywords: ["rizqara healthcare", "healthcare", "medical", "doctor", "health services", "medicine", "rizqara group"],
    desc: "Rizqara Healthcare is a state-of-the-art medical services wing under Rizqara Group, dedicated to bringing modern telehealth, automated prescription analysis, patient care management, and swift healthcare delivery solutions to families."
  },
  // Rizqara Extraction
  {
    id: "rizqara-extraction",
    title: "Rizqara Extraction | Professional Lead Intelligence Tool for Google Maps",
    url: "https://rizqaraextraction.vercel.app/",
    breadcrumb: "https://rizqaraextraction.vercel.app",
    category: "Tech",
    keywords: ["rizqara extraction", "extraction", "lead intelligence", "google maps", "scraper", "lead scoring", "email finder", "social media detector", "ai insights", "excel export", "chrome extension"],
    desc: "Rizqara Extraction is a premium lead intelligence tool for Google Maps consisting of a Chrome Extension + Node.js. Extract rich metadata with features like Lead Scoring, Email Finder, Social Media Detector, AI Insights, and Excel Export."
  },
  // The Higher Academy of Symbols
  {
    id: "symbols-academy",
    title: "The Higher Academy of Symbols | Center for Semiotics & Cryptography",
    url: "https://symbolsacademy.vercel.app/",
    breadcrumb: "https://symbolsacademy.vercel.app",
    category: "Client",
    keywords: ["the higher academy of symbols", "symbols academy", "semiotics", "cryptography", "scientific research", "arab world symbolism", "educational institution"],
    desc: "The Higher Academy of Symbols is a smart educational institution focused on rigorous scientific research. It is dedicated to being the primary reference in the Arab world for the study of symbolism, semiotics, and cryptography."
  },
  // Pengu Inc (AI Software Company)
  {
    id: "pengu-inc",
    title: "Pengu Inc | AI-Agent Managed Software Development Company",
    url: "https://penguinc.vercel.app/",
    breadcrumb: "https://penguinc.vercel.app",
    category: "Tech",
    keywords: ["pengu inc", "pengu software", "ai agents", "software company", "managed by ai", "ai software company", "penguinc"],
    desc: "Pengu Inc is a futuristic AI software company entirely managed by intelligent AI agents. We deliver high-end digital products, microservice architectures, and robust automation pipelines using autonomous workflows."
  },
  // Pengu AI (Student Assistant)
  {
    id: "pengu-ai",
    title: "Pengu AI | Advanced AI Assistant for Students & Creators",
    url: "https://penguaii.vercel.app/",
    breadcrumb: "https://penguaii.vercel.app",
    category: "Tech",
    keywords: ["pengu ai", "penguai", "ai for students", "study companion", "homework helper", "ai homework"],
    desc: "Pengu AI is an intelligent assistant built for everyone, specifically optimized for students. Get homework guidance, complex engineering explanations, customized lesson plans, and smart research assistance."
  },
  // Aurangzeb Sunny Portfolio (V1)
  {
    id: "aurangzeb-portfolio-1",
    title: "Aurangzeb Sunny Portfolio — High-End Developer Experience (V1)",
    url: "https://aurangzebsunny.vercel.app/",
    breadcrumb: "https://aurangzebsunny.vercel.app",
    category: "Portfolio",
    keywords: ["aurangzeb sunny", "sunny portfolio", "full stack developer", "next js engineer", "aurangzebsunny"],
    desc: "The official high-end portfolio of Aurangzeb Sunny. Spotlighting premium software design, responsive web interfaces, advanced automation pipelines, and custom AI tooling benchmarks."
  },
  // Aurangzeb Sunny Portfolio (V2)
  {
    id: "aurangzeb-portfolio-2",
    title: "Aurangzeb Sunny Portfolio — Professional Developer & Systems Architect (V2)",
    url: "https://aurangzebsunnyy.vercel.app/",
    breadcrumb: "https://aurangzebsunnyy.vercel.app",
    category: "Portfolio",
    keywords: ["aurangzeb sunny v2", "sunny portfolio y", "software architect", "aurangzebsunnyy"],
    desc: "An alternative interactive showcase of Aurangzeb Sunny's software systems, showcasing custom client dashboards, automated web integrations, and production-scale SaaS deployment experiences."
  },
  // Aurangzeb Sunny GitHub
  {
    id: "aurangzeb-sunny-github",
    title: "Aurangzeb Sunny (royestheking-a11y) · GitHub",
    url: "https://github.com/royestheking-a11y",
    breadcrumb: "https://github.com > royestheking-a11y",
    category: "Social",
    keywords: ["aurangzeb sunny github", "sunny github", "royestheking", "royestheking-a11y", "aurangzeb github"],
    desc: "Follow Aurangzeb Sunny (royestheking-a11y) on GitHub. View public code repositories, full-stack Next.js dashboards, Chrome extensions, automation algorithms, and contributions to modern software systems."
  },
  // Rizqara Tech GitHub Official
  {
    id: "rizqara-tech-github-official",
    title: "Rizqara Tech (rizqaratech) · GitHub",
    url: "https://github.com/rizqaratech",
    breadcrumb: "https://github.com > rizqaratech",
    category: "Tech",
    keywords: ["rizqara tech github", "rizqara github", "rizqaratech github"],
    desc: "The official corporate organization for Rizqara Tech on GitHub. Access premium open-source repositories, automated administrative systems, and API integration SDKs."
  },
  // Rizqara Tech Workspace Github
  {
    id: "rizqara-tech-projects-github-workspace",
    title: "Rizqara Tech Projects Workspace (royestheking-a11y) · GitHub",
    url: "https://github.com/royestheking-a11y",
    breadcrumb: "https://github.com > royestheking-a11y > rizqara-projects",
    category: "Tech",
    keywords: ["rizqara projects github", "rizqara project repo", "rizqara workspace github", "rizqara code"],
    desc: "Active development workspace repository for current Rizqara Tech client websites, automation applications, and active conglomerate portals."
  },
  // QuickHire
  {
    id: "quick-hire",
    title: "QuickHire | Connect Ambitious Talent with Startup Jobs",
    url: "https://quickhiree.vercel.app/",
    breadcrumb: "https://quickhiree.vercel.app",
    category: "Portfolio",
    keywords: ["quickhire", "quick hire", "career platform", "job finder", "startup recruitment", "profile management"],
    desc: "QuickHire is a premium career platform connecting ambitious talent with innovative startups. Features comprehensive professional profile management, one-click job applications, and real-time candidate pipeline tracking."
  },
  // Techno Care Academy
  {
    id: "techno-care-academy",
    title: "Techno Care Academy - Complete Educational Platform",
    url: "https://technocareacademy.vercel.app/",
    breadcrumb: "https://technocareacademy.vercel.app",
    category: "Portfolio",
    keywords: ["techno care academy", "educational platform", "bangladesh coaching", "class 9", "class 10", "polytechnic portal"],
    desc: "Techno Care Academy is a full-featured educational coaching platform for Class 9, Class 10, and Polytechnic programs in Bangladesh. Offers student portals for course enrollment, books ordering, notes access, CMS admin panels, real-time live classes, and Bengali interface."
  },
  // Lovedetox
  {
    id: "lovedetox",
    title: "Lovedetox | Helping Hearts Heal, One Day at a Time",
    url: "https://lovedetox.vercel.app/",
    breadcrumb: "https://lovedetox.vercel.app",
    category: "Portfolio",
    keywords: ["lovedetox", "love detox", "relationship healing", "mental wellness", "heartbreak recovery"],
    desc: "Lovedetox is a curated emotional wellness and relationship healing application. Providing guided journaling, motivational micro-steps, recovery tracking, and a warm community for healing hearts."
  },
  // Auraz Multi-Vendor E-Commerce
  {
    id: "auraz-ecommerce",
    title: "Auraz | Complete Multi-Vendor E-Commerce Marketplace",
    url: "https://aurazecommerce.vercel.app/",
    breadcrumb: "https://aurazecommerce.vercel.app",
    category: "Portfolio",
    keywords: ["auraz ecommerce", "multi vendor", "online shopping", "ecommerce marketplace", "aurazecommerce"],
    desc: "Auraz is a state-of-the-art multi-vendor e-commerce platform. Connects dozens of verified sellers and thousands of products under a secure billing, cart management, instant checkout, and real-time shipping tracking grid."
  },
  // Sunflix Entertainment
  {
    id: "sunflix",
    title: "Sunflix Pro | Watch. Shine. Repeat. — Premium Entertainment Hub",
    url: "https://sunflixpro.vercel.app/",
    breadcrumb: "https://sunflixpro.vercel.app",
    category: "Portfolio",
    keywords: ["sunflix", "sunflixpro", "streaming service", "movies online", "video distribution", "entertainment platform"],
    desc: "Sunflix Pro is your ultimate destination for entertainment that brightens your day. Stream 4K cinematic movies, original TV shows, live broadcasts, and customized playlists on an ad-free user interface."
  },
  // Aura Movies
  {
    id: "aura-movies",
    title: "Aura Movies | Discover, Watch, and Download 4K Movies",
    url: "https://auramoviespro.vercel.app/",
    breadcrumb: "https://auramoviespro.vercel.app",
    category: "Portfolio",
    keywords: ["aura movies", "discover movies", "download movies", "4k streaming", "auramoviespro"],
    desc: "Aura Movies is a next-generation film directory. Discover popular releases, explore details, watch high-fidelity movie trailers, and download copies securely under a mobile-first premium UI."
  },
  // Dr Project (Dr. Khairul Islam)
  {
    id: "dr-khairul",
    title: "Dr. Khairul Islam | Professional Medical Consultation & Portal",
    url: "https://drkhairulislam.vercel.app/",
    breadcrumb: "https://drkhairulislam.vercel.app",
    category: "Client",
    keywords: ["dr khairul islam", "dr project", "medical consulting", "dhaka doctor", "drkhairulislam"],
    desc: "Official professional medical advisory portal of Dr. Khairul Islam. Booking real-time appointments, reading medical articles, downloading prescriptions, and viewing patient reviews."
  },
  // Habiba Khairy
  {
    id: "habiba-khairy",
    title: "Habiba Khairy | Web Developer & Software Specialist (HK Logo)",
    url: "https://habibakhiry.vercel.app/",
    breadcrumb: "https://habibakhiry.vercel.app",
    category: "Client",
    keywords: ["habiba khairy", "hk logo", "habibakhiry", "web development client", "portfolio"],
    desc: "Official custom portfolio site of Habiba Khairy. Displaying elite frontend work, professional brand styling with the custom HK signature branding, and interactive interface showcases."
  },
  // Humanity Public Library (Sponsored product added at the bottom because it's old and free)
  {
    id: "humanity-public-library",
    title: "Humanity Public Library | Free Sponsored Education for Everyone",
    url: "https://www.humanitypubliclibrary.org/",
    breadcrumb: "https://www.humanitypubliclibrary.org",
    category: "Sponsored",
    keywords: ["humanity public library", "human public library", "free books", "sponsored education", "free library"],
    desc: "Humanity Public Library is our proudly sponsored non-profit product, providing thousands of educational books and documents completely free. We do not accept even a single penny, aiming to support human knowledge and free education."
  },
  // QuakeShield (Old product added at the bottom because it's old)
  {
    id: "quakeshield",
    title: "QuakeShield | AI-Powered Seismic Monitoring & Emergency Response",
    url: "https://quekshield.vercel.app/",
    breadcrumb: "https://quekshield.vercel.app",
    category: "Old Projects",
    keywords: ["quakeshield", "quekshield", "seismic monitoring", "earthquake prediction", "ai emergency response", "hyper-local risk assessment"],
    desc: "QuakeShield is a state-of-the-art, AI-powered seismic monitoring and emergency response application designed to protect lives through predictive intelligence and hyper-local risk assessment."
  }
];

// ----------------------------------------------------
// IMAGE SEARCH DATA
// ----------------------------------------------------
export const imageResults: ImageResult[] = [
  // Rizqara Tech
  {
    url: "/rizqaratech.png",
    title: "Rizqara Tech - Official Software division identity branding logo",
    source: "Rizqara Tech",
    sourceUrl: "https://www.rizqara.tech/",
    keywords: ["rizqara", "tech", "technology", "software", "logo", "branding"]
  },
  {
    url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop",
    title: "Rizqara Tech Software Labs: Enterprise-grade web system engineering",
    source: "Rizqara Tech",
    sourceUrl: "https://www.rizqara.tech/",
    keywords: ["rizqara", "tech", "software", "development", "workspace", "code"]
  },
  
  // Rizqara Shop
  {
    url: "/rizqarashop.png",
    title: "Rizqara Shop - E-Commerce platform corporate identity logo",
    source: "Rizqara Shop",
    sourceUrl: "https://www.rizqarashop.me/",
    keywords: ["rizqara", "shop", "ecommerce", "shopping", "logo", "branding"]
  },
  {
    url: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=600&h=400&fit=crop",
    title: "Rizqara Shop: Curated lifestyle merchandise, clothing, and digital gadgets catalog",
    source: "Rizqara Shop",
    sourceUrl: "https://www.rizqarashop.me/",
    keywords: ["rizqara", "shop", "ecommerce", "merchandise", "retail", "store"]
  },
  
  // Rizqara Global Education
  {
    url: "/rizqaraglobaledu.png",
    title: "Rizqara Global Education - Student advising consultancy logo",
    source: "Rizqara Global Education",
    sourceUrl: "https://rizqaraglobaleducation.vercel.app/",
    keywords: ["rizqara", "global education", "education", "study abroad", "logo", "branding"]
  },
  {
    url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&h=400&fit=crop",
    title: "Rizqara Global Education Study Abroad Seminar and Career Advisory Hub",
    source: "Rizqara Global Education",
    sourceUrl: "https://rizqaraglobaleducation.vercel.app/",
    keywords: ["rizqara", "global education", "seminar", "guidance", "consultant"]
  },
  
  // Rizqara Restaurant
  {
    url: "/rizqararestaurant.png",
    title: "Rizqara Restaurant - Gourmet dining and elite cafe logo",
    source: "Rizqara Restaurant",
    sourceUrl: "https://rizqararestaurant.vercel.app/",
    keywords: ["rizqara", "restaurant", "cafe", "food", "dining", "logo", "branding"]
  },
  {
    url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop",
    title: "Rizqara Restaurant: Premium catering, fine dining ambiance, and gourmet delicacies",
    source: "Rizqara Restaurant",
    sourceUrl: "https://rizqararestaurant.vercel.app/",
    keywords: ["rizqara", "restaurant", "cafe", "food", "catering", "dining"]
  },
  
  // Rizqara Science & Innovation Club (RSIC)
  {
    url: "/rizqaraclub.png",
    title: "Rizqara Science and Innovation Club - STEM & Robotics center logo",
    source: "Rizqara Science Club",
    sourceUrl: "https://rsiclub.vercel.app/",
    keywords: ["rizqara", "science", "innovation club", "rsic", "robotics", "logo", "branding"]
  },
  {
    url: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop",
    title: "STEM Research and Robotics Automation Laboratory at Rizqara Science Club",
    source: "Rizqara Science Club",
    sourceUrl: "https://rsiclub.vercel.app/",
    keywords: ["rizqara", "science", "innovation club", "rsic", "robotics", "automation", "lab"]
  },
  
  // Rizqara Foundation
  {
    url: "/rizqarafoundation.png",
    title: "Rizqara Foundation - Non-profit social welfare organization logo",
    source: "Rizqara Foundation",
    sourceUrl: "https://www.facebook.com/rizqarafoundation",
    keywords: ["rizqara", "foundation", "charity", "social work", "logo", "branding"]
  },
  {
    url: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&h=400&fit=crop",
    title: "Community Welfare Support Programs and Educational Relief Drives by Rizqara Foundation",
    source: "Rizqara Foundation",
    sourceUrl: "https://www.facebook.com/rizqarafoundation",
    keywords: ["rizqara", "foundation", "charity", "social work", "welfare", "donation"]
  },
  
  // GetProjects CRM
  {
    url: "/getproject.png",
    title: "GetProjects CRM - Lead capture and sales pipeline management tool logo",
    source: "GetProjects CRM",
    sourceUrl: "https://getprojects.vercel.app/",
    keywords: ["getprojects", "crm", "lead tool", "sales pipeline", "logo", "branding"]
  },
  {
    url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    title: "GetProjects Dashboard Interface: Interactive Lead Tracker, task boards, and automated billing",
    source: "GetProjects CRM",
    sourceUrl: "https://getprojects.vercel.app/",
    keywords: ["getprojects", "crm", "leads", "dashboard", "billing", "interface"]
  },
  
  // Voca Messenger
  {
    url: "/voca messenger.png",
    title: "Voca Messenger - Live real-time chat & VoIP application logo",
    source: "Voca Messenger",
    sourceUrl: "https://vocamessenger.vercel.app/",
    keywords: ["voca messenger", "voca", "messenger", "chat app", "voip", "logo", "branding"]
  },
  {
    url: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=600&h=400&fit=crop",
    title: "Voca Messenger Application Interface: Real-time text chat, high-fidelity voice call, and group channels",
    source: "Voca Messenger",
    sourceUrl: "https://vocamessenger.vercel.app/",
    keywords: ["voca messenger", "voca", "chat", "voip", "messenger", "interface", "app"]
  },
  
  // Admission Bondu
  {
    url: "/admission bondu.png",
    title: "Admission Bondu - Academic advisor and planning assistant logo",
    source: "Admission Bondu",
    sourceUrl: "https://www.admissionbondu.me/",
    keywords: ["admission bondu", "university", "admission", "student advisor", "logo", "branding"]
  },
  {
    url: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&h=400&fit=crop",
    title: "Admission Bondu Support Desk: Guiding international admissions, visa tracking, and courses planning",
    source: "Admission Bondu",
    sourceUrl: "https://www.admissionbondu.me/",
    keywords: ["admission bondu", "university", "consultant", "student advisor", "portal"]
  },
  
  // Zero Code Academy
  {
    url: "/zerocode.svg",
    title: "Zero Code Academy - Learn tech without coding official logo",
    source: "Zero Code Academy",
    sourceUrl: "https://zerocodeacademy.vercel.app/",
    keywords: ["zero code academy", "learn", "academy", "nocode", "logo", "branding"]
  },
  {
    url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop",
    title: "Learn drag-and-drop web tools, product mockups, and visual workflow engineering at Zero Code Academy",
    source: "Zero Code Academy",
    sourceUrl: "https://zerocodeacademy.vercel.app/",
    keywords: ["zero code academy", "learn", "nocode", "workshop", "academy"]
  },
  
  // Pengu Ecosystem
  {
    url: "/pengu.png",
    title: "Pengu Tech Ecosystem - Career guidance portal logo",
    source: "Pengu Ecosystem",
    sourceUrl: "https://pengui.tech/",
    keywords: ["pengu tech", "pengu", "career portal", "ecosystem", "logo", "branding"]
  },
  {
    url: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop",
    title: "Pengu Tech Ecosystem: Collaborative Career Development, talent search, and recruitment portals",
    source: "Pengu Ecosystem",
    sourceUrl: "https://pengui.tech/",
    keywords: ["pengu tech", "pengu", "career development", "team", "recruitment"]
  },
  // Rizqara Healthcare
  {
    url: "/rizqarahealthcare.png",
    title: "Rizqara Healthcare - Official Healthcare division logo",
    source: "Rizqara Healthcare",
    sourceUrl: "https://www.facebook.com/rizqarahealthcare/",
    keywords: ["rizqara", "healthcare", "medical", "logo", "branding"]
  },
  // Rizqara Extraction
  {
    url: "/rizqara extraction.png",
    title: "Rizqara Extraction - Google Maps Lead Intelligence Chrome Extension and Node.js Dashboard",
    source: "Rizqara Extraction",
    sourceUrl: "https://rizqaraextraction.vercel.app/",
    keywords: ["rizqara extraction", "extraction", "scraper", "maps", "leads", "extension"]
  },
  // The Higher Academy of Symbols
  {
    url: "/symbolacademy.png",
    title: "The Higher Academy of Symbols - Academic research center on semiotics and cryptography in the Arab world",
    source: "Academy of Symbols",
    sourceUrl: "https://symbolsacademy.vercel.app/",
    keywords: ["academy of symbols", "symbols academy", "semiotics", "cryptography", "scientific", "research"]
  },
  // Pengu AI Company (managed by AI agents)
  {
    url: "/mainpengu.png",
    title: "Pengu Inc - Future AI-agent managed software development company branding",
    source: "Pengu Inc",
    sourceUrl: "https://penguinc.vercel.app/",
    keywords: ["pengu inc", "ai agent", "software company", "branding", "logo"]
  },
  // Humanity Public Library
  {
    url: "/Humanity Public Library.png",
    title: "Humanity Public Library - Free sponsored education and human knowledge library project",
    source: "Humanity Library",
    sourceUrl: "https://www.humanitypubliclibrary.org/",
    keywords: ["humanity", "public library", "sponsored", "books", "education", "free"]
  },
  // QuakeShield
  {
    url: "/Quekshield.png",
    title: "QuakeShield - State-of-the-art AI-powered seismic monitoring and risk assessment emergency response application",
    source: "QuakeShield AI",
    sourceUrl: "https://quekshield.vercel.app/",
    keywords: ["quakeshield", "quekshield", "seismic", "earthquake", "monitoring", "alert"]
  },
  // Aurangzeb Sunny Portfolio 1
  {
    url: "/aurangzebsunny.png",
    title: "Aurangzeb Sunny - High-end premium developer portfolio experience layout and interface showcase",
    source: "Sunny Portfolio V1",
    sourceUrl: "https://aurangzebsunny.vercel.app/",
    keywords: ["aurangzeb sunny", "sunny portfolio", "developer", "resume", "designer"]
  },
  // Aurangzeb Sunny Portfolio 2
  {
    url: "/aurangzeb.png",
    title: "Aurangzeb Sunny - Interactive Full-Stack engineer software systems architect dashboard showcase",
    source: "Sunny Portfolio V2",
    sourceUrl: "https://aurangzebsunnyy.vercel.app/",
    keywords: ["aurangzeb", "sunny", "systems", "architect", "engineer", "dashboard"]
  },
  // QuickHire
  {
    url: "/QH.svg",
    title: "QuickHire - Premium career platform matching ambitious startup talents with job profiles",
    source: "QuickHire",
    sourceUrl: "https://quickhiree.vercel.app/",
    keywords: ["quickhire", "quick hire", "career", "job", "recruiter", "talent"]
  },
  // Techno Care Academy
  {
    url: "/technocareacademy.svg",
    title: "Techno Care Academy - Complete coaching website student portal dashboard and CMS interface",
    source: "Techno Care",
    sourceUrl: "https://technocareacademy.vercel.app/",
    keywords: ["technocare", "care academy", "coaching", "education", "student", "portal"]
  },
  // Lovedetox
  {
    url: "/lovedetox.png",
    title: "Lovedetox - Emotional relationship healing and mental wellness tracking application dashboard",
    source: "Lovedetox",
    sourceUrl: "https://lovedetox.vercel.app/",
    keywords: ["lovedetox", "relationship", "healing", "wellness", "hearts"]
  },
  // Auraz complete e commerce website multi vendor website
  {
    url: "/aurazecommerce.svg",
    title: "Auraz Multi-Vendor - Premium e-commerce multi-store checkout, billing, and cart catalog management",
    source: "Auraz Shop",
    sourceUrl: "https://aurazecommerce.vercel.app/",
    keywords: ["auraz", "ecommerce", "vendors", "shopping", "marketplace", "multi vendor"]
  },
  // Sunflix streaming
  {
    url: "/sunflix.png",
    title: "Sunflix Pro - Watch. Shine. Repeat. 4K Video streaming player and catalog movie gallery layout",
    source: "Sunflix Pro",
    sourceUrl: "https://sunflixpro.vercel.app/",
    keywords: ["sunflix", "streaming", "movies", "tv shows", "player"]
  },
  // Aura Movies
  {
    url: "/auramovies.svg",
    title: "Aura Movies - Watch, discover, and download high fidelity cinematic release trailer listings",
    source: "Aura Movies",
    sourceUrl: "https://auramoviespro.vercel.app/",
    keywords: ["aura movies", "download movies", "discover", "cinema", "trailers"]
  },
  // Dr Project
  {
    url: "/dhk.png",
    title: "Dr. Khairul Islam Portal - Client doctor appointment, health articles download, and consultations",
    source: "Dr Khairul",
    sourceUrl: "https://drkhairulislam.vercel.app/",
    keywords: ["dr khairul", "doctor", "appointment", "consultation", "medical portal"]
  },
  // Habiba khairy client project
  {
    url: "/Hk.png",
    title: "Habiba Khairy Portfolio - Client developer design system showcase and HK signature identity",
    source: "Habiba Khairy",
    sourceUrl: "https://habibakhiry.vercel.app/",
    keywords: ["habiba khairy", "hk logo", "web developer", "design system"]
  }
];

// ----------------------------------------------------
// VIDEO SEARCH DATA
// ----------------------------------------------------
export const videoResults: VideoResult[] = [
  {
    url: "https://www.youtube.com/watch?v=rdXmBFz_STw",
    title: "From Tension to Solution in 30 Seconds | Pengu - Rizqara Tech",
    duration: "0:30",
    channel: "Rizqara Tech",
    views: "12k views",
    uploadedAt: "1 month ago",
    thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=480&h=270&fit=crop",
    keywords: ["pengu", "tension", "solution", "rizqara tech", "automation"]
  },
  {
    url: "https://www.youtube.com/watch?v=9FDiIJWGMng",
    title: "Modern Rizqara Restaurant POS System | Billing, Kitchen & Inventory Management - Rizqara Tech",
    duration: "10:15",
    channel: "Rizqara Tech",
    views: "8.5k views",
    uploadedAt: "2 weeks ago",
    thumbnail: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=480&h=270&fit=crop",
    keywords: ["restaurant pos", "pos system", "billing", "inventory management", "rizqara restaurant", "rizqara tech"]
  },
  {
    url: "https://www.youtube.com/watch?v=rlSnjt0tiCA&t=18s",
    title: "Discover the Ultimate Gym & Fitness Expert App - Rizqara Tech",
    duration: "5:40",
    channel: "Rizqara Tech",
    views: "3.1k views",
    uploadedAt: "3 weeks ago",
    thumbnail: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=480&h=270&fit=crop",
    keywords: ["gym app", "fitness expert", "fitness app", "rizqara tech"]
  },
  {
    url: "https://www.youtube.com/watch?v=0z2riTROk3I",
    title: "Elevated CV Free CV Builder for Students & Freshers | Build Professional CV in Minutes - Rizqara Tech",
    duration: "8:25",
    channel: "Rizqara Tech",
    views: "18k views",
    uploadedAt: "2 months ago",
    thumbnail: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=480&h=270&fit=crop",
    keywords: ["elevatecv", "cv builder", "free cv builder", "resume builder", "freshers", "students"]
  },
  {
    url: "https://www.youtube.com/watch?v=TftIIrSM3zM&t=1s",
    title: "Get Project — Where Leads Turn Into Clients | The Future of Marketing Automation",
    duration: "6:50",
    channel: "Rizqara Tech",
    views: "14k views",
    uploadedAt: "1 month ago",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=480&h=270&fit=crop",
    keywords: ["get project", "crm", "lead generation", "marketing automation", "getprojects"]
  },
  {
    url: "https://www.youtube.com/watch?v=oOvI05auveg",
    title: "Modern Restaurant Website UI Design | Premium UI UX with Smooth Animations - Rizqara Tech",
    duration: "12:35",
    channel: "Rizqara Tech",
    views: "9.2k views",
    uploadedAt: "3 weeks ago",
    thumbnail: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=480&h=270&fit=crop",
    keywords: ["restaurant website", "ui design", "ui ux", "smooth animations", "restaurant ui"]
  },
  {
    url: "https://www.youtube.com/watch?v=rdXmBFz_STw&t=19s",
    title: "We Built an AI Agency to Apply to Jobs FOR Us 🤯 (Next.js & CrewAI) - Rizqara Tech",
    duration: "15:45",
    channel: "Rizqara Tech",
    views: "35k views",
    uploadedAt: "3 days ago",
    thumbnail: "https://images.unsplash.com/photo-1677442136019-21780efad99a?w=480&h=270&fit=crop",
    keywords: ["ai agency", "apply to jobs", "crewai", "nextjs", "automation", "rizqara tech", "job application"]
  },
  {
    url: "https://www.youtube.com/@rizqaratech",
    title: "Introducing Rizqara Tech: Automated Software & Client CRM systems",
    duration: "3:45",
    channel: "Rizqara Tech",
    views: "25k views",
    uploadedAt: "2 weeks ago",
    thumbnail: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=480&h=270&fit=crop",
    keywords: ["rizqara tech", "software", "development", "crm", "automation"]
  },
  {
    url: "https://www.youtube.com/@rizqaratech",
    title: "How to Study Abroad in 2026 - Rizqara Global Education Admissions",
    duration: "12:10",
    channel: "Rizqara Global Education",
    views: "4.2k views",
    uploadedAt: "3 days ago",
    thumbnail: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=480&h=270&fit=crop",
    keywords: ["rizqara global education", "study abroad", "admission", "scholarship"]
  },
  {
    url: "https://www.youtube.com/@rizqaratech",
    title: "Build Your First Dynamic Web App in 10 Minutes - Zero Code Academy",
    duration: "5:30",
    channel: "Zero Code Academy",
    views: "15k views",
    uploadedAt: "1 month ago",
    thumbnail: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=480&h=270&fit=crop",
    keywords: ["zero code academy", "learn coding", "coding for students", "web development"]
  },
  {
    url: "https://www.youtube.com/@rizqaratech",
    title: "Voca Messenger: End-to-End Secure Call & Audio timeline features",
    duration: "2:15",
    channel: "Voca Messenger",
    views: "9.8k views",
    uploadedAt: "5 days ago",
    thumbnail: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=480&h=270&fit=crop",
    keywords: ["voca messenger", "voca", "chat app", "messenger", "call"]
  },
  {
    url: "https://www.youtube.com/@rizqaratech",
    title: "Jeevita Healthcare: Automated Prescription Read demo",
    duration: "4:02",
    channel: "Jeevita",
    views: "1.5k views",
    uploadedAt: "1 week ago",
    thumbnail: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=480&h=270&fit=crop",
    keywords: ["jeevita", "medical app", "prescription", "pharmacy"]
  }
];

// ----------------------------------------------------
// NEWS SEARCH DATA
// ----------------------------------------------------
export const newsResults: NewsResult[] = [
  {
    title: "Rizqara Tech Launches Voca Messenger to Revolutionize Secure Communications",
    source: "Rizqara Times",
    time: "10 hours ago",
    url: "https://www.facebook.com/rizqaratimes",
    desc: "DHAKA - Rizqara Tech announced the official rollout of Voca Messenger. Designed with military-grade encryption and an innovative audio-based feeds panel, the app aims to bring interactive real-time calling globally.",
    thumbnail: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=150&h=150&fit=crop",
    keywords: ["rizqara tech", "voca messenger", "messenger", "chat", "voca"]
  },
  {
    title: "Rizqara Global Education Partners with Leading European Universities",
    source: "Education News",
    time: "1 day ago",
    url: "https://rizqaraglobaleducation.vercel.app/",
    desc: "Rizqara Global Education has inked collaborative advisory agreements with top universities in Germany, France, and Sweden to streamline scholarship quotas for Asian students for 2026 admissions.",
    thumbnail: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=150&h=150&fit=crop",
    keywords: ["rizqara global education", "study abroad", "admissions", "scholarship"]
  },
  {
    title: "Zero Code Academy Empowering 5,000+ Students with Web Coding and AI Skills",
    source: "TechinAsia Journal",
    time: "3 days ago",
    url: "https://zerocodeacademy.vercel.app/",
    desc: "A massive success! Zero Code Academy celebrates training over 5,000 students this semester, offering practical workshops in building custom apps and deploying on Vercel without prior experiences.",
    thumbnail: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=150&h=150&fit=crop",
    keywords: ["zero code academy", "learn coding", "coding for students"]
  },
  {
    title: "How ElevateCV is Helping Tech Seekers Secure Interviews in the AI Age",
    source: "Rizqara Times",
    time: "5 days ago",
    url: "https://www.facebook.com/rizqaratimes",
    desc: "Job hunting has entered a new phase. ElevateCV's automated resume score algorithms and cover letter generator assist job seekers in scaling past rigid recruiter tracking filters easily.",
    thumbnail: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=150&h=150&fit=crop",
    keywords: ["elevatecv", "cv", "resume", "ats score"]
  },
  {
    title: "Rizqara Foundation Announces Free IT Scholarship Program for Orphan Students",
    source: "Times of Dhaka",
    time: "1 week ago",
    url: "https://www.facebook.com/rizqarafoundation",
    desc: "The philanthropy wing of Rizqara Group has launched an ambitious scholarship target, funding full computer training and hardware support to over 200 underprivileged youth.",
    thumbnail: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=150&h=150&fit=crop",
    keywords: ["rizqara foundation", "foundation", "charity"]
  }
];

// ----------------------------------------------------
// PEOPLE ALSO ASK DATA
// ----------------------------------------------------
export const peopleAlsoAsk: PeopleAlsoAskItem[] = [
  {
    question: "What is Rizqara Tech?",
    answer: "Rizqara Tech is the technology division of Rizqara Group, specializing in dynamic web applications, AI automation, POS platforms, messaging hubs, and customer lead management systems. They maintain a presence across the web, Facebook, LinkedIn, YouTube, and X.",
    linkTitle: "Visit Rizqara Tech Website",
    linkUrl: "https://www.rizqara.tech/"
  },
  {
    question: "How can I contact Rizqara Global Education?",
    answer: "You can visit their official site or connect with them on their social media handles on Facebook, LinkedIn, and Instagram. They specialize in overseas study consulting and college admission help.",
    linkTitle: "Visit Rizqara Global Education Vercel",
    linkUrl: "https://rizqaraglobaleducation.vercel.app/"
  },
  {
    question: "What products are built under the Pengu ecosystem?",
    answer: "Pengu is a core educational brand of Rizqara Tech. Sub-products under Pengu include ElevateCV (AI Resume Repair), Admission Bondu (University Portal), Zero Code Academy (Coding Academy for students), Jeevita (Health app), Voca Messenger (WhatsApp clone), and Velvii Dating app.",
    linkTitle: "Explore Pengui Tech",
    linkUrl: "https://pengui.tech/"
  },
  {
    question: "What does the ElevateCV platform do?",
    answer: "ElevateCV is an AI-powered resume parsing and creation app. It allows users to repair and score their resume for ATS compliance, design modern CV templates, draft matching cover letters, and send applications to recruiters.",
    linkTitle: "Open ElevateCV Web App",
    linkUrl: "https://elevatecvs.vercel.app/"
  }
];

// ----------------------------------------------------
// RELATED SEARCHES
// ----------------------------------------------------
export const relatedSearches = [
  "rizqara tech software development",
  "rizqara shop premium gadgets",
  "rizqara global education scholarships",
  "pengu tech career guide admission bondu",
  "jeevita prescription reading app",
  "voca messenger download",
  "velvii dating system login",
  "elevatecv resume scorer tool"
];

// ----------------------------------------------------
// KNOWLEDGE GRAPH CARD DETAILS
// ----------------------------------------------------
export const knowledgeGraphs: Record<string, KnowledgeGraph> = {
  "search": {
    title: "Rizqara Search",
    subtitle: "Ecosystem Search Engine",
    logo: "/rizqara.png",
    desc: "Rizqara Search is the ultimate, privacy-first search hub designed to catalog, index, and explore the entire integrated network of the Rizqara Group, along with global web nodes, under total client-side sandbox execution.",
    attributes: [
      { label: "Industry", value: "Internet & AI Search Technology" },
      { label: "Deployment", value: "https://search.rizqara.tech" },
      { label: "Ecosystem Scope", value: "12 Core Conglomerate Divisions" },
      { label: "Privacy Rating", value: "Grade A+ (No Trackers, Local Sandboxing)" },
      { label: "Developer Group", value: "Rizqara Tech" }
    ],
    socials: [
      { name: "Search Hub", url: "https://search.rizqara.tech" },
      { name: "Parent Company", url: "https://www.rizqara.tech" },
      { name: "Facebook Official", url: "https://www.facebook.com/rizqaratechology/" }
    ]
  },
  "rizqara": {
    title: "Rizqara Group",
    subtitle: "Multinational Conglomerate",
    logo: "/rizqara group.jpg",
    desc: "Rizqara Group is a premium, privacy-first digital technology conglomerate managing an integrated ecosystem of 12 core divisions and projects—including Rizqara Tech, Healthcare, Shop, Global Education, Restaurant, Science Club, Foundation, Times, POS & Solution, Extraction, Pengu AI, and Velvii Dating. Under founder Aurangzeb Sunny, all operations and registers remain sealed locally on your device to eliminate telemetry tracking while achieving ultra-fast performance.",
    attributes: [
      { label: "Founded", value: "2023" },
      { label: "Headquarters", value: "Dhaka, Bangladesh" },
      { label: "CEO & Founder", value: "Aurangzeb Sunny" },
      { label: "Key Divisions", value: "Rizqara Tech, Rizqara Healthcare, Rizqara Shop, Rizqara Global Education, Rizqara Restaurant, Rizqara Science & Innovation Club, Rizqara Foundation, Rizqara Times, Rizqara POS & Solution, Rizqara Extraction, Project Pengu & Pengu AI, Velvii Dating" },
      { label: "Parent Organization", value: "Rizqara Group Holdings" }
    ],
    socials: [
      { name: "Facebook", url: "https://www.facebook.com/rizqaragroup" },
      { name: "Website", url: "https://www.rizqara.tech" }
    ]
  },
  "tech": {
    title: "Rizqara Tech",
    subtitle: "Software Development Division",
    logo: "/rizqaratech.png",
    desc: "Rizqara Tech is the flagship IT branch of Rizqara Group. It specializes in crafting automated administrative consoles, custom business tools, point of sale software (Rizqara POS), and robust social networking clones.",
    attributes: [
      { label: "Industry", value: "Information Technology & Services" },
      { label: "Staff Size", value: "50-100 employees" },
      { label: "Core Tech Stack", value: "React, TypeScript, Node.js, Vercel, Python, AI Integrations" },
      { label: "Associated Brands", value: "Pengu, GetProjects, ElevateCV, Voca Messenger, Velvii, Jeevita" }
    ],
    socials: [
      { name: "Website", url: "https://www.rizqara.tech/" },
      { name: "GitHub (Official)", url: "https://github.com/rizqaratech" },
      { name: "GitHub (Workspace)", url: "https://github.com/royestheking-a11y" },
      { name: "Facebook", url: "https://www.facebook.com/rizqaratechology/" },
      { name: "LinkedIn", url: "https://www.linkedin.com/company/rizqara-tech" },
      { name: "YouTube", url: "https://www.youtube.com/@rizqaratech" },
      { name: "Instagram", url: "https://www.instagram.com/rizqaratech/" },
      { name: "Medium", url: "https://medium.com/@rizqaratech" },
      { name: "X / Twitter", url: "https://x.com/Rizqaratech" }
    ]
  },
  "global": {
    title: "Rizqara Global Education",
    subtitle: "Educational Advisory Service",
    logo: "/rizqaraglobaledu.png",
    desc: "Rizqara Global Education offers student admissions, counseling, visa files evaluation, scholarship guidelines, and statement editing services for international studies globally.",
    attributes: [
      { label: "Service Area", value: "Study in UK, USA, Europe, Canada, Australia" },
      { label: "Success Rate", value: "98.5% Visa Approval" },
      { label: "Consultation Fee", value: "Free Initial Evaluation" },
      { label: "Affiliations", value: "Admission Bondu" }
    ],
    socials: [
      { name: "Website", url: "https://rizqaraglobaleducation.vercel.app/" },
      { name: "Facebook", url: "https://www.facebook.com/rizqaraglobaledu/" },
      { name: "LinkedIn", url: "https://www.linkedin.com/company/rizqaraglobaleducation/" },
      { name: "Instagram", url: "https://www.instagram.com/rizqaraglobaledu/" }
    ]
  },
  "shop": {
    title: "Rizqara Shop",
    subtitle: "E-Commerce Division",
    logo: "/rizqarashop.png",
    desc: "Rizqara Shop is the retail and digital services store of Rizqara Group, serving thousands of customers with clothing, hardware accessories, and merchandise.",
    attributes: [
      { label: "Category", value: "B2C E-Commerce" },
      { label: "Payment Modes", value: "SSLCommerz, Cash on Delivery, Mobile Banking" },
      { label: "Specialty", value: "Tech accessories & premium lifestyle merchandise" }
    ],
    socials: [
      { name: "Website", url: "https://www.rizqarashop.me/" },
      { name: "Facebook", url: "https://www.facebook.com/rizqarashop" },
      { name: "Pinterest", url: "https://www.pinterest.com/rizqarashop/" },
      { name: "Instagram", url: "https://www.instagram.com/rizqarashop/" }
    ]
  },
  "pengu": {
    title: "Pengu Tech",
    subtitle: "Career & Tech Incubator",
    logo: "/pengu.png",
    desc: "Pengu is the ultimate student and career accelerator backed by Rizqara Tech. It functions as an umbrella for Zero Code Academy, ElevateCV, and Admission Bondu, aiming to upskill student generations.",
    attributes: [
      { label: "Parent", value: "Rizqara Tech" },
      { label: "Sector", value: "EdTech & Career Services" },
      { label: "Core Apps", value: "ElevateCV, Admission Bondu, Zero Code Academy" }
    ],
    socials: [
      { name: "Website", url: "https://pengui.tech/" }
    ]
  },
  "restaurant": {
    title: "Rizqara Restaurant",
    subtitle: "Hospitality & Gourmet Dining",
    logo: "/rizqararestaurant.png",
    desc: "Rizqara Restaurant offers exceptional continental and traditional dining experiences, known for premium chef-curated menus, gourmet catering, and express food delivery services.",
    attributes: [
      { label: "Founded", value: "2024" },
      { label: "Cuisine", value: "Continental, Oriental & Traditional fusion" },
      { label: "Features", value: "Fine dining, home delivery, banquet catering" }
    ],
    socials: [
      { name: "Website", url: "https://rizqararestaurant.vercel.app/" }
    ]
  },
  "club": {
    title: "Rizqara Science and Innovation Club",
    subtitle: "Student Incubation & Robotics Center",
    logo: "/rizqaraclub.png",
    desc: "Rizqara Science and Innovation Club (RSIC) is a prominent technology incubator. It guides young minds and students in upskilling their coding, competitive hacking, robotics construction, and science-fair projects.",
    attributes: [
      { label: "Affiliation", value: "Rizqara Tech" },
      { label: "Focus Areas", value: "Robotics, Web Coding, Incubation, Innovation" },
      { label: "Programs", value: "National Hackathons, STEM seminars" }
    ],
    socials: [
      { name: "Website", url: "https://rsiclub.vercel.app/" },
      { name: "Facebook", url: "https://www.facebook.com/rizqarascienceandinnovationclub/" }
    ]
  },
  "foundation": {
    title: "Rizqara Foundation",
    subtitle: "Charitable Trust & NGO Wing",
    logo: "/rizqarafoundation.png",
    desc: "Rizqara Foundation is a non-profit trust dedicated to facilitating education, food security, disaster rescue operations, and self-employment micro-credits for disadvantaged communities.",
    attributes: [
      { label: "Sector", value: "Non-profit Social Welfare" },
      { label: "Current Drives", value: "Orphan computer classes, flood relief" },
      { label: "Head", value: "Sunny Foundation Advisory" }
    ],
    socials: [
      { name: "Facebook", url: "https://www.facebook.com/rizqarafoundation" }
    ]
  },
  "times": {
    title: "Rizqara Times",
    subtitle: "Media & News Division of Rizqara Group",
    logo: "/rizqaratimes.jpg",
    desc: "Rizqara Times is the premier media, journalism, and news division of Rizqara Group. It delivers up-to-the-minute global coverage specializing in tech advancements, economic trends, societal updates, and corporate developments across the Rizqara ecosystem.",
    attributes: [
      { label: "Parent Company", value: "Rizqara Group" },
      { label: "Sector", value: "Media, Publishing & News" },
      { label: "Coverage", value: "Global Technology, Business, & Conglomerate Updates" },
      { label: "Status", value: "Active (Official Facebook Newsroom)" }
    ],
    socials: [
      { name: "Facebook", url: "https://www.facebook.com/rizqaratimes" }
    ]
  },
  "voca": {
    title: "Voca Messenger",
    subtitle: "Encrypted Calling & Social Timeline",
    logo: "/voca messenger.png",
    desc: "Voca Messenger is an advanced instant messaging and timeline sharing platform, providing users with end-to-end encrypted voice/video calling and audio status feeds.",
    attributes: [
      { label: "Parent", value: "Rizqara Tech" },
      { label: "Platform", value: "Web & Mobile Video Communication" },
      { label: "Features", value: "Secure timeline, HD group calls, Encrypted chat" }
    ],
    socials: [
      { name: "Website", url: "https://vocamessenger.vercel.app/" }
    ]
  },
  "getproject": {
    title: "GetProjects CRM",
    subtitle: "Client Pipeline & Lead Tracker",
    logo: "/getproject.png",
    desc: "GetProjects is an AI-driven Customer Relationship Management (CRM) utility built by Rizqara Tech. It automatically scrapes customer inquiry leads and simplifies freelancers' hourly billing and invoicing workflows.",
    attributes: [
      { label: "Category", value: "SaaS Business Automation" },
      { label: "Modules", value: "Client pipeline, timesheet tracker, automatic invoices" },
      { label: "Target Audience", value: "Software agencies, agencies, freelancers" }
    ],
    socials: [
      { name: "Website", url: "https://getprojects.vercel.app/" }
    ]
  },
  "bondu": {
    title: "Admission Bondu",
    subtitle: "Smart University Admission Advisor",
    logo: "/admission bondu.png",
    desc: "Admission Bondu is a student portal matching students to universities based on tuition fees, scholarship structures, campus facilities, and ranking scores.",
    attributes: [
      { label: "Affiliation", value: "Pengu Tech Ecosystem" },
      { label: "Focus", value: "Higher Education Portal" },
      { label: "Service", value: "Multi-university application system" }
    ],
    socials: [
      { name: "Website", url: "https://www.admissionbondu.me/" }
    ]
  },
  "zerocode": {
    title: "Zero Code Academy",
    subtitle: "Beginner Coding Academy",
    logo: "/zerocode.svg",
    desc: "Zero Code Academy breaks tech barriers by educating beginners in modern web engineering, React platforms, Python scripting, UI/UX aesthetics, and AI workflow automation.",
    attributes: [
      { label: "Incubated By", value: "Pengu Tech" },
      { label: "Core Courses", value: "Frontend, Backend, AI App deployments" },
      { label: "Delivery Mode", value: "Online interactive portals" }
    ],
    socials: [
      { name: "Website", url: "https://zerocodeacademy.vercel.app/" }
    ]
  },
  "healthcare": {
    title: "Rizqara Healthcare",
    subtitle: "Healthcare Division of Rizqara Group",
    logo: "/rizqarahealthcare.png",
    desc: "Rizqara Healthcare is the digital health and telemedicine division under Rizqara Group. Committed to streamlining patient care, prescription readings, and telehealth consultations, the organization is launching its official website very soon.",
    attributes: [
      { label: "Parent Company", value: "Rizqara Group" },
      { label: "Status", value: "Website Launching Soon (Facebook Page Active)" },
      { label: "Key Services", value: "Telehealth consultations, automated clinic listings, prescription routing" },
      { label: "Headquarters", value: "Dhaka, Bangladesh" }
    ],
    socials: [
      { name: "Facebook", url: "https://www.facebook.com/rizqarahealthcare/" }
    ]
  },
  "extraction": {
    title: "Rizqara Extraction",
    subtitle: "Professional B2B Lead Scraping Tool",
    logo: "/rizqara extraction.png",
    desc: "Rizqara Extraction is a high-speed, premium-designed lead intelligence and scraping application for Google Maps. Packaged as a Chrome Extension and a robust Node.js backend dashboard, it lets B2B sales teams score leads and extract contact details in bulk.",
    attributes: [
      { label: "Core Technology", value: "Chrome Extension + Node.js REST API" },
      { label: "Key Features", value: "Lead Scoring, Email Finder, Social Media Detector, AI Insights, Excel Export" },
      { label: "Category", value: "SaaS Business Utility / B2B Lead Gen" },
      { label: "Deploy Platform", value: "Vercel / Node" }
    ],
    socials: [
      { name: "Website", url: "https://rizqaraextraction.vercel.app/" }
    ]
  },
  "symbols": {
    title: "The Higher Academy of Symbols",
    subtitle: "Arab Research Institution",
    logo: "/symbolacademy.png",
    desc: "The Higher Academy of Symbols is a smart educational institution focused on rigorous scientific research. It is dedicated to being the primary reference in the Arab world for the study of symbolism, semiotics, and cryptography.",
    attributes: [
      { label: "Specialization", value: "Symbolism, Semiotics, & Cryptography research" },
      { label: "Region Focus", value: "Middle East & Arab World" },
      { label: "Institution Type", value: "Private Research & Educational Center" },
      { label: "System Status", value: "Fully operational" }
    ],
    socials: [
      { name: "Website", url: "https://symbolsacademy.vercel.app/" }
    ]
  },
  "penguinc": {
    title: "Pengu Inc",
    subtitle: "Autonomous AI Software Company",
    logo: "/mainpengu.png",
    desc: "Pengu Inc is a pioneer software organization managed entirely by autonomous AI agents. The platform designs, codes, reviews, and deploys high-end consumer products, SaaS pipelines, and student utilities automatically.",
    attributes: [
      { label: "Parent Brand", value: "Pengu Tech" },
      { label: "Management Mode", value: "100% Autonomous AI Agents" },
      { label: "Key Products", value: "Pengu AI, ElevateCV, Admission Bondu, Zero Code Academy" },
      { label: "Social Media Channels", value: "Facebook, Instagram, TikTok, Pinterest" }
    ],
    socials: [
      { name: "Website", url: "https://penguinc.vercel.app/" },
      { name: "Facebook", url: "https://www.facebook.com/penguproject" },
      { name: "Instagram", url: "https://instagram.com/project.pengu" },
      { name: "TikTok", url: "https://tiktok.com/@pengu.project" },
      { name: "Pinterest", url: "https://www.pinterest.com/penguprojects/" }
    ]
  },
  "sunny": {
    title: "Aurangzeb Sunny",
    subtitle: "Systems Architect & Full-Stack Engineer",
    logo: "/aurangzebsunny.png",
    desc: "Aurangzeb Sunny is a high-end software engineer, systems architect, and the founder of the Rizqara Group digital ecosystem. Specializes in building premium, responsive Next.js apps, AI toolchains, Chrome extensions, and complex multi-vendor e-commerce engines.",
    attributes: [
      { label: "Designation", value: "Founder of Rizqara Group / Full Stack Developer" },
      { label: "Primary Portfolios", value: "aurangzebsunny.vercel.app & aurangzebsunnyy.vercel.app" },
      { label: "Core Skills", value: "React, TypeScript, Next.js, Node.js, AI Agents, Web Scraping" },
      { label: "Key Creations", value: "QuickHire, Techno Care Academy, LoveDetox, Auraz E-Commerce, Sunflix, Aura Movies" }
    ],
    socials: [
      { name: "Portfolio V1", url: "https://aurangzebsunny.vercel.app/" },
      { name: "Portfolio V2", url: "https://aurangzebsunnyy.vercel.app/" },
      { name: "GitHub", url: "https://github.com/royestheking-a11y" }
    ]
  },
  "technocare": {
    title: "Techno Care Academy",
    subtitle: "Bangladesh Academic Coaching Platform",
    logo: "/technocareacademy.svg",
    desc: "Techno Care Academy is a full-featured online and offline educational portal in Bangladesh, designed for Class 9, Class 10, and Polytechnic programs. Supports Bengali-first interactive learning and high-fidelity CMS upload panels.",
    attributes: [
      { label: "Curriculum Focus", value: "Class 9, Class 10 & Polytechnic coaching" },
      { label: "Language Mode", value: "Bengali (বাংলা)" },
      { label: "Tech Stack", value: "React Student Portal, Live Stream Classes, CMS Admin Panel" },
      { label: "Features", value: "Course enrollment, online book store, notes distribution, AI chat support" }
    ],
    socials: [
      { name: "Website", url: "https://technocareacademy.vercel.app/" }
    ]
  },
  "jeevita": {
    title: "Jeevita Healthcare",
    subtitle: "AI Auto Prescription Reader & Rapid Pill Delivery",
    logo: "/jeevita.jpeg",
    desc: "Jeevita Healthcare is a pioneer telemedicine application under Pengu Tech and Rizqara Tech. Utilizing high-end optical character recognition (OCR) and tailored clinical AI models, the app scans handwritten doctor prescriptions, verifies appropriate pill dosages, builds user carts, and coordinates delivery through verified local pharmacies.",
    attributes: [
      { label: "Parent Group", value: "Pengu Tech / Rizqara Tech" },
      { label: "Core Feature", value: "Automated Prescription Digitization & OCR Reading" },
      { label: "Pill Matching", value: "Dosage Validation & Delivery Scheduling" },
      { label: "Platform Status", value: "Active and Fully Operational" }
    ],
    socials: [
      { name: "Website", url: "https://jeevita.vercel.app/" }
    ]
  },
  "solution": {
    title: "Rizqara Solution",
    subtitle: "Corporate Consulting & ERP Management",
    logo: "/rizqarasolution.png",
    desc: "Rizqara Solution is the specialized corporate advisory, business consultancy, and enterprise system integration division of Rizqara Group. It provides comprehensive legal frameworks, administrative optimization schemes, startup tax filings, compliance audits, and tailor-made ERP platforms to maximize business productivity.",
    attributes: [
      { label: "Parent Company", value: "Rizqara Group" },
      { label: "Core Expertise", value: "Corporate Advisory, Startup Auditing, ERP Integration" },
      { label: "Services", value: "Tax Filings, Business Advisory, Regulatory Compliance" },
      { label: "Status", value: "Fully Operational" }
    ],
    socials: [
      { name: "Website", url: "https://rizqarasolution.vercel.app/" }
    ]
  },
  "elevatecv": {
    title: "ElevateCV",
    subtitle: "AI Resume Builder & Smart ATS Optimizer",
    logo: "/elevatecv.png",
    desc: "ElevateCV is an advanced, AI-driven resume drafting and applicant tracking system (ATS) optimization platform incubated under Pengu Tech. It empowers job seekers and students to design professional, ATS-compliant resumes in real-time, offering instant structural feedback, tailored keyword suggestions, and gorgeous, recruiter-approved templates.",
    attributes: [
      { label: "Parent Incubator", value: "Pengu Tech / Rizqara Tech" },
      { label: "Core Technology", value: "AI Resume Parser, ATS Scoring Engine, Tailwind Design Engine" },
      { label: "Services", value: "Resume Review, PDF Exports, Cover Letter Generation" },
      { label: "Status", value: "Active and Fully Operational" }
    ],
    socials: [
      { name: "Website", url: "https://elevatecvv.vercel.app/" }
    ]
  },
  "velvii": {
    title: "Velvii Dating",
    subtitle: "Safe, Premium Online Dating & Curated Matchmaking",
    logo: "/velvii.png",
    desc: "Velvii is a secure, premium online dating and social matching web application incubated under Pengu Tech. Featuring verified user profiles, matching algorithms, interactive safe-video calling, and real-time chat, it lets users discover and build meaningful connections safely.",
    attributes: [
      { label: "Parent Brand / Incubator", value: "Pengu Tech / Rizqara Tech" },
      { label: "Core Technology", value: "Verified Profiles, Dynamic Matching, Safe Video Calling, Real-Time Chat" },
      { label: "Category", value: "Social Networking / Premium Dating" },
      { label: "Platform Status", value: "Active and Fully Operational" }
    ],
    socials: [
      { name: "Website", url: "https://velvii.vercel.app/login" }
    ]
  }
};
