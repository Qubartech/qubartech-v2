export const productsData = [
  {
    id: 1,
    slug: "alquran",
    name: "Al-Quran Kareem - Digital Quran Platform",
    shortName: "Al-Quran Kareem",
    isNonProfit: true,
    badge: "❤️ Non-Profit Initiative",
    category: "Community & Non-Profit",
    tagline: "A 100% Free, Ad-Free Digital Quran Reading & Audio Experience Built for the Global Ummah",
    description: "A modern, elegant, and distraction-free digital Al-Quran platform. Read Arabic script, listen to ayah-by-ayah recitations by renowned international Qaris, study multiple translations and Tafseer, and search keywords instantly — completely ad-free and subscription-free as a Sadaqah Jariyah initiative.",
    liveUrl: "https://alquran.qubartech.com/",
    githubUrl: "https://github.com/qubartech",
    icon: "📖",
    color: "from-emerald-600 via-teal-600 to-cyan-700",
    coverGradient: "from-emerald-950 via-teal-950 to-gray-950",
    image: "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&w=1200&q=80",
    tags: ["Non-Profit", "Al-Quran", "Sadaqah Jariyah", "Audio Recitation", "Translations", "Tafseer", "Open Community"],
    stats: [
      { label: "Surahs & Ayahs", value: "114 / 6,236" },
      { label: "Supported Languages", value: "20+ Translations" },
      { label: "Audio Reciters", value: "15+ Global Qaris" },
      { label: "Monetization", value: "100% Free & Ad-Free" },
    ],
    features: [
      {
        title: "Ayah-by-Ayah Audio Recitation",
        desc: "Stream crystalline audio recitations from globally renowned Qaris (Mishary Rashid Alafasy, Abdul Basit, Al-Sudais, Al-Ghamadi) with real-time active ayah highlighting.",
        icon: "🔊",
      },
      {
        title: "Multi-Language Translations",
        desc: "Access verified translations in English (Sahih International, Clear Quran), Bengali (Taisirul Quran, Mujibur Rahman), Urdu, Turkish, French, Hindi, and more.",
        icon: "🌐",
      },
      {
        title: "In-Depth Tafseer & Commentary",
        desc: "Study authentic Tafseer commentary (Tafseer Ibn Kathir, Jalalayn, Maariful Quran) to understand the historical context and wisdom behind each revelation.",
        icon: "📚",
      },
      {
        title: "Lightning-Fast Arabic & Semantic Search",
        desc: "Search for specific topics, root words, or English/Bengali keywords to find relevant verses and chapters instantly.",
        icon: "🔍",
      },
      {
        title: "Custom Reading Playlists & Bookmarking",
        desc: "Save your favorite Surahs, set daily recitation goals, and pick up right where you left off across any device.",
        icon: "🔖",
      },
      {
        title: "Zero Ads & Zero Tracking",
        desc: "100% free, forever. No popups, no distracting banners, no paywalls, and no user tracking. Built solely for the sake of Allah as Sadaqah Jariyah.",
        icon: "🛡️",
      },
    ],
    techStack: [
      "Next.js 15",
      "React 19",
      "TailwindCSS",
      "HTML5 Web Audio API",
      "Cloudflare CDN",
      "Quran Foundation Open API",
    ],
    mission: "Our mission with Al-Quran Kareem is to provide a clean, modern, and accessible digital sanctuary for Muslims and seekers of knowledge worldwide. We believe sacred texts should remain free of commercial monetization and advertisements. QubarTech develops, hosts, and maintains this platform as an ongoing non-profit community initiative.",
  },
  {
    id: 2,
    slug: "cv-version-manager",
    name: "CV / Resume Version Manager",
    shortName: "CV Version Manager",
    isNonProfit: false,
    badge: "📄 Google Docs Add-On",
    category: "Productivity",
    tagline: "Manage Multiple Tailored Resume Versions Inside Google Docs with 1-Click History Snapshots",
    description: "A powerful Google Docs workspace add-on designed for modern job seekers. Create named snapshots of your resume tailored for specific roles, organize revisions by category, export to clean PDF or DOCX formats, and restore any historical draft in a single click.",
    liveUrl: "/cv-version-manager",
    githubUrl: "",
    icon: "📄",
    color: "from-blue-600 via-indigo-600 to-purple-600",
    coverGradient: "from-blue-950 via-indigo-950 to-gray-950",
    image: "https://i.ibb.co/ycFdFH1f/Screenshot-2026-05-31-at-1-07-34-PM.png",
    tags: ["Google Docs", "Resume", "CV", "Version Control", "Productivity"],
    stats: [
      { label: "Snapshot Restore", value: "1-Click" },
      { label: "Data Storage", value: "100% Private Drive" },
      { label: "Export Formats", value: "PDF & DOCX" },
      { label: "Security", value: "Google Verified" },
    ],
    features: [
      {
        title: "Categorized Job Snapshots",
        desc: "Save distinct iterations of your resume customized for different industries, roles, and job descriptions.",
        icon: "📑",
      },
      {
        title: "Instant History Checkout",
        desc: "Revert your active Google Doc to any previously saved version in seconds without losing formatting.",
        icon: "⏱️",
      },
      {
        title: "Automated Multi-Format Export",
        desc: "Generate print-ready PDFs and editable DOC files directly from your snapshot repository.",
        icon: "📥",
      },
      {
        title: "100% Private & Self-Contained",
        desc: "All versions are stored directly in your personal Google Drive and connected Spreadsheet — zero third-party data scraping.",
        icon: "🔒",
      },
    ],
    techStack: ["Google Apps Script", "Google Docs API", "Google Drive API", "Google Sheets", "JavaScript"],
    mission: "Built to eliminate the chaos of having dozens of 'Resume_Final_v3_Final.docx' files. CV Version Manager brings Git-style version control and peace of mind to standard Google Docs.",
  },
  {
    id: 3,
    slug: "playque",
    name: "PlayQue - Learning Playlist Tracker",
    shortName: "PlayQue",
    isNonProfit: false,
    badge: "⚡ EdTech & Productivity",
    category: "Productivity",
    tagline: "Track, Organize, and Conquer Educational Video Playlists with Streak Counters & Notes",
    description: "A smart productivity web application designed to help self-taught engineers, students, and lifelong learners finish long video playlists. Import courses from YouTube or custom URLs, track completed modules, log timestamped notes, and maintain learning streaks.",
    liveUrl: "https://playque.qubartech.com/",
    githubUrl: "",
    icon: "📺",
    color: "from-purple-600 via-pink-600 to-rose-600",
    coverGradient: "from-purple-950 via-pink-950 to-gray-950",
    image: "https://i.ibb.co/30n0hm9/playque-productivity-app-image.png",
    tags: ["Productivity", "Playlist", "Tracker", "EdTech", "Motivation"],
    stats: [
      { label: "Playlist Import", value: "Instant URL" },
      { label: "Sync", value: "Real-Time Cloud" },
      { label: "Learning Notes", value: "Timestamped" },
      { label: "Progress", value: "Analytics HUD" },
    ],
    features: [
      {
        title: "1-Click YouTube Playlist Import",
        desc: "Paste any YouTube course or tutorial playlist URL to auto-generate a structured learning curriculum.",
        icon: "🔗",
      },
      {
        title: "Video Completion Tracking",
        desc: "Mark videos complete, view percentage bars, and receive projected completion date milestones.",
        icon: "✅",
      },
      {
        title: "Timestamped Study Notes",
        desc: "Take Markdown notes synchronized to the video playback time for effortless revision.",
        icon: "📝",
      },
      {
        title: "Daily Habits & Streaks",
        desc: "Stay motivated with gamified study streaks and smart email reminders.",
        icon: "🔥",
      },
    ],
    techStack: ["React 19", "Next.js", "TailwindCSS", "YouTube Data API v3", "Supabase", "Framer Motion"],
    mission: "PlayQue was created to solve the tutorial purgatory problem — helping learners stay accountable and actually complete the video courses they start.",
  },
  {
    id: 4,
    slug: "diu-results",
    name: "DIU Academic Result Analytics",
    shortName: "DIU Results",
    isNonProfit: false,
    badge: "🎓 Student EdTech",
    category: "Education",
    tagline: "Real-Time Semester Result Analytics, GPA Forecasting, and Academic Performance Tracking",
    description: "A dedicated academic analytics portal built for university students to track semester grades, calculate cumulative GPAs, forecast target scores, and view grade distributions across course terms.",
    liveUrl: "https://diu-results.qubartech.com/",
    githubUrl: "",
    icon: "🎓",
    color: "from-blue-600 via-cyan-600 to-teal-600",
    coverGradient: "from-blue-950 via-cyan-950 to-gray-950",
    image: "https://i.ibb.co.com/N2fhkTgj/diu-results-feature.png",
    tags: ["Education", "Results", "Academic", "Tracking", "Analytics"],
    stats: [
      { label: "Result Retrieval", value: "Instant" },
      { label: "GPA Forecast", value: "Interactive" },
      { label: "History", value: "All Semesters" },
      { label: "Reports", value: "PDF Export" },
    ],
    features: [
      {
        title: "Real-Time Grade Ingestion",
        desc: "Query and visualize semester marks, credits, and grade point averages with sub-second lookups.",
        icon: "📊",
      },
      {
        title: "Target GPA Forecaster",
        desc: "Simulate upcoming course grades to determine the exact scores needed to reach target honors.",
        icon: "🎯",
      },
      {
        title: "Historical Term Progression",
        desc: "Interactive charts showing your CGPA trajectory over time across all completed semesters.",
        icon: "📈",
      },
      {
        title: "Downloadable Transcripts",
        desc: "Export clean, formatted PDF academic summary sheets for internship and job applications.",
        icon: "📄",
      },
    ],
    techStack: ["Next.js", "React", "Chart.js", "TailwindCSS", "Node.js", "PostgreSQL"],
    mission: "Empowering university students with clear, actionable academic insights to monitor their growth and achieve their educational ambitions.",
  },
];

export function getProductBySlug(slug) {
  if (!slug) return null;
  const cleanSlug = slug.toLowerCase().trim();
  return productsData.find(
    (p) =>
      p.slug.toLowerCase() === cleanSlug ||
      p.id.toString() === cleanSlug ||
      p.name.toLowerCase().replace(/[^a-z0-9]/g, "-").includes(cleanSlug)
  );
}
