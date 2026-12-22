// Hazır temalar, emojiler, yaşa göre görevler, ödüller, kitaplar, filmler ve fikirler

const COLOR_THEMES = [
  { id: "orange", accent: "#ff8c42", dark: "#e66e22", soft: "#fff0e2" },
  { id: "blue", accent: "#3b9eff", dark: "#1d7ee0", soft: "#e6f3ff" },
  { id: "green", accent: "#22b573", dark: "#16945b", soft: "#e6f9f0" },
  { id: "purple", accent: "#8b6bff", dark: "#6c48f0", soft: "#f0ebff" },
  { id: "pink", accent: "#ff6b9d", dark: "#e84b82", soft: "#ffeaf2" },
  { id: "teal", accent: "#1fb8b8", dark: "#149292", soft: "#e4fafa" }
];

const PROFILE_EMOJIS = ["🦕", "🚀", "🦁", "🐱", "🌸", "🎨", "⚽", "🦋", "🐼", "🦄", "🚗", "🌟"];
const TASK_EMOJIS = ["⏰", "🧼", "🪥", "🛏️", "🍳", "🥦", "🥗", "🧸", "💧", "📚", "🎨", "⚽", "📝", "🧹", "🌙", "😴", "🍎", "🚿", "🎵", "🌳"];
const REWARD_EMOJIS = ["🍦", "🎬", "🍪", "🎮", " park", "⭐", "🎁", "🧩", "🏖️", "🎈", "🥞", "🚲"].map(e => e.trim() === "park" ? "🛝" : e);

// Özel çizimli karakterler (3–6 yaş & 7–11 yaş)
const CHARACTERS = [
  // 3–6 yaş (Minik Kaşifler)
  {
    id: "dino",
    name: "Pofuduk Dino",
    title: "Minik Kaşif",
    group: "little",
    bg: "linear-gradient(135deg,#ffe29f,#ffa99f)",
    motto: "Raaawr! Görevler beni bekliyor!",
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="46" fill="#d8f5c7"/>
      <ellipse cx="50" cy="64" rx="28" ry="22" fill="#59c97b"/>
      <circle cx="50" cy="40" r="24" fill="#59c97b"/>
      <path d="M40 16 L46 6 L52 17 L59 8 L63 20" fill="#ff9f43"/>
      <ellipse cx="50" cy="70" rx="16" ry="12" fill="#b7f0a5"/>
      <circle cx="40" cy="36" r="5" fill="#fff"/>
      <circle cx="60" cy="36" r="5" fill="#fff"/>
      <circle cx="41" cy="36" r="2.6" fill="#2e2a36"/>
      <circle cx="61" cy="36" r="2.6" fill="#2e2a36"/>
      <circle cx="34" cy="44" r="4" fill="#ff9aa2" opacity="0.7"/>
      <circle cx="66" cy="44" r="4" fill="#ff9aa2" opacity="0.7"/>
      <path d="M42 46 Q50 53 58 46" stroke="#2e2a36" stroke-width="3" fill="none" stroke-linecap="round"/>
      <circle cx="72" cy="24" r="3" fill="#ffd166"/>
    </svg>`
  },
  {
    id: "cat",
    name: "Pati Kedi",
    title: "Neşeli Dost",
    group: "little",
    bg: "linear-gradient(135deg,#ffd6e7,#fff1c9)",
    motto: "Miyav! Bugün çok güzel olacak!",
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="46" fill="#ffedf4"/>
      <polygon points="24,42 30,16 46,32" fill="#ff9e64"/>
      <polygon points="76,42 70,16 54,32" fill="#ff9e64"/>
      <polygon points="29,38 33,23 42,32" fill="#ffc2d4"/>
      <polygon points="71,38 67,23 58,32" fill="#ffc2d4"/>
      <ellipse cx="50" cy="54" rx="28" ry="24" fill="#ff9e64"/>
      <ellipse cx="50" cy="60" rx="14" ry="10" fill="#fff4e6"/>
      <circle cx="39" cy="48" r="4.5" fill="#2e2a36"/>
      <circle cx="61" cy="48" r="4.5" fill="#2e2a36"/>
      <circle cx="40.5" cy="46.5" r="1.5" fill="#fff"/>
      <circle cx="62.5" cy="46.5" r="1.5" fill="#fff"/>
      <polygon points="46,56 54,56 50,61" fill="#ff6b9d"/>
      <path d="M44 63 Q50 67 56 63" stroke="#2e2a36" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M22 56 H35 M22 62 H34 M65 56 H78 M66 62 H78" stroke="#7a4b2a" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "panda",
    name: "Mırmır Panda",
    title: "Sakin Dost",
    group: "little",
    bg: "linear-gradient(135deg,#e0f7fa,#e8f5e9)",
    motto: "Adım adım hepsini başarırız!",
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="46" fill="#e6f9f0"/>
      <circle cx="29" cy="28" r="11" fill="#2e2a36"/>
      <circle cx="71" cy="28" r="11" fill="#2e2a36"/>
      <circle cx="50" cy="52" r="29" fill="#ffffff" stroke="#d9ece3" stroke-width="2"/>
      <ellipse cx="38" cy="49" rx="9" ry="7.5" transform="rotate(-15 38 49)" fill="#2e2a36"/>
      <ellipse cx="62" cy="49" rx="9" ry="7.5" transform="rotate(15 62 49)" fill="#2e2a36"/>
      <circle cx="39" cy="48" r="3" fill="#fff"/>
      <circle cx="61" cy="48" r="3" fill="#fff"/>
      <ellipse cx="50" cy="59" rx="5" ry="3.5" fill="#2e2a36"/>
      <circle cx="30" cy="60" r="4.5" fill="#ff9aa2" opacity="0.65"/>
      <circle cx="70" cy="60" r="4.5" fill="#ff9aa2" opacity="0.65"/>
      <path d="M44 65 Q50 70 56 65" stroke="#2e2a36" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "unicorn",
    name: "Bulut Unicorn",
    title: "Rüya Yolcusu",
    group: "little",
    bg: "linear-gradient(135deg,#e9d8fd,#ffd6e7)",
    motto: "Parıldayan yıldızlar bizi bekliyor!",
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="46" fill="#f5e9ff"/>
      <polygon points="50,8 43,32 57,32" fill="#ffd166"/>
      <path d="M45 25 L55 21 M44 30 L56 26" stroke="#f59e0b" stroke-width="2"/>
      <path d="M24 44 C26 28 40 24 50 28 C64 24 76 34 74 52" fill="#ff6b9d"/>
      <path d="M28 46 C30 33 42 29 52 32 C62 30 70 37 69 49" fill="#8b6bff"/>
      <ellipse cx="50" cy="56" rx="25" ry="23" fill="#ffffff"/>
      <circle cx="40" cy="52" r="4" fill="#2e2a36"/>
      <circle cx="60" cy="52" r="4" fill="#2e2a36"/>
      <circle cx="41.5" cy="50.5" r="1.4" fill="#fff"/>
      <circle cx="61.5" cy="50.5" r="1.4" fill="#fff"/>
      <circle cx="33" cy="60" r="4.5" fill="#ffb3c6" opacity="0.7"/>
      <circle cx="67" cy="60" r="4.5" fill="#ffb3c6" opacity="0.7"/>
      <path d="M44 63 Q50 68 56 63" stroke="#2e2a36" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <circle cx="22" cy="24" r="3" fill="#ffd166"/>
      <circle cx="78" cy="22" r="2.5" fill="#3b9eff"/>
    </svg>`
  },
  {
    id: "lion",
    name: "Minik Aslan",
    title: "Cesur Dost",
    group: "little",
    bg: "linear-gradient(135deg,#fff0c2,#ffcf99)",
    motto: "Cesur ol, gülümse ve başla!",
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="46" fill="#fff4d6"/>
      <circle cx="50" cy="52" r="32" fill="#e67e22"/>
      <circle cx="32" cy="28" r="8" fill="#f6b93b"/>
      <circle cx="68" cy="28" r="8" fill="#f6b93b"/>
      <circle cx="50" cy="52" r="22" fill="#ffd166"/>
      <circle cx="41" cy="48" r="4" fill="#2e2a36"/>
      <circle cx="59" cy="48" r="4" fill="#2e2a36"/>
      <circle cx="42" cy="46.8" r="1.3" fill="#fff"/>
      <circle cx="60" cy="46.8" r="1.3" fill="#fff"/>
      <polygon points="46,56 54,56 50,61" fill="#7c3a14"/>
      <path d="M44 64 Q50 69 56 64" stroke="#7c3a14" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "butterfly",
    name: "Çiçek Kelebek",
    title: "Renk Avcısı",
    group: "little",
    bg: "linear-gradient(135deg,#d4fc79,#96e6a1)",
    motto: "Bugün dünyaya renk katalım!",
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="46" fill="#e9fff0"/>
      <ellipse cx="32" cy="42" rx="18" ry="15" transform="rotate(-18 32 42)" fill="#ff6b9d"/>
      <ellipse cx="68" cy="42" rx="18" ry="15" transform="rotate(18 68 42)" fill="#ff6b9d"/>
      <ellipse cx="34" cy="64" rx="14" ry="11" transform="rotate(15 34 64)" fill="#8b6bff"/>
      <ellipse cx="66" cy="64" rx="14" ry="11" transform="rotate(-15 66 64)" fill="#8b6bff"/>
      <circle cx="29" cy="40" r="5" fill="#ffd166"/>
      <circle cx="71" cy="40" r="5" fill="#ffd166"/>
      <rect x="44" y="32" width="12" height="44" rx="6" fill="#2e2a36"/>
      <circle cx="50" cy="30" r="9" fill="#ffd6a5"/>
      <circle cx="47" cy="29" r="1.8" fill="#2e2a36"/>
      <circle cx="53" cy="29" r="1.8" fill="#2e2a36"/>
      <path d="M45 22 Q40 12 34 15 M55 22 Q60 12 66 15" stroke="#2e2a36" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    </svg>`
  },

  // 7–11 yaş (Büyük Kaşifler — Yaratıcı Kahramanlar)
  {
    id: "astro",
    name: "Astro Pilot",
    title: "Uzay Kaptanı",
    group: "big",
    bg: "linear-gradient(135deg,#1d3557,#3b9eff)",
    motto: "Görev kontrol hazır, kalkışa geçiyoruz!",
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="46" fill="#1b2b4b"/>
      <circle cx="20" cy="26" r="2.2" fill="#ffd166"/>
      <circle cx="80" cy="24" r="2.8" fill="#fff"/>
      <circle cx="76" cy="72" r="2" fill="#72efdd"/>
      <circle cx="24" cy="70" r="1.8" fill="#fff"/>
      <path d="M22 86 C22 68 78 68 78 86" fill="#e6ecf5"/>
      <rect x="40" y="72" width="20" height="10" rx="4" fill="#3b9eff"/>
      <circle cx="50" cy="48" r="27" fill="#ffffff"/>
      <rect x="30" y="34" width="40" height="27" rx="13" fill="#0f2544"/>
      <path d="M36 41 Q45 36 58 39" stroke="#72efdd" stroke-width="3.5" fill="none" stroke-linecap="round" opacity="0.8"/>
      <circle cx="42" cy="48" r="3" fill="#72efdd"/>
      <circle cx="58" cy="48" r="3" fill="#72efdd"/>
      <path d="M45 54 Q50 57 55 54" stroke="#72efdd" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <path d="M77 45 h6 v10 h-6 z" fill="#ff8c42"/>
      <path d="M17 45 h6 v10 h-6 z" fill="#ff8c42"/>
      <line x1="50" y1="21" x2="50" y2="11" stroke="#cbd5e1" stroke-width="3"/>
      <circle cx="50" cy="10" r="4" fill="#ff6b6b"/>
    </svg>`
  },
  {
    id: "robo",
    name: "Robo Mühendis",
    title: "İcat Ustası",
    group: "big",
    bg: "linear-gradient(135deg,#0f766e,#2dd4bf)",
    motto: "Hata yok, yeni icat fırsatı var!",
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="46" fill="#113840"/>
      <line x1="50" y1="24" x2="50" y2="12" stroke="#94f7e4" stroke-width="4" stroke-linecap="round"/>
      <circle cx="50" cy="11" r="5" fill="#ffd166"/>
      <rect x="20" y="42" width="10" height="18" rx="4" fill="#ff8c42"/>
      <rect x="70" y="42" width="10" height="18" rx="4" fill="#ff8c42"/>
      <rect x="26" y="26" width="48" height="46" rx="14" fill="#dbeafe"/>
      <rect x="33" y="36" width="34" height="20" rx="8" fill="#0f172a"/>
      <circle cx="43" cy="46" r="4.5" fill="#2dd4bf"/>
      <circle cx="57" cy="46" r="4.5" fill="#2dd4bf"/>
      <circle cx="44" cy="44.8" r="1.4" fill="#fff"/>
      <circle cx="58" cy="44.8" r="1.4" fill="#fff"/>
      <rect x="39" y="61" width="22" height="5" rx="2.5" fill="#334155"/>
      <path d="M44 61 V66 M50 61 V66 M56 61 V66" stroke="#dbeafe" stroke-width="1.8"/>
      <path d="M30 88 C30 74 70 74 70 88" fill="#14b8a6"/>
      <circle cx="50" cy="82" r="4" fill="#ffd166"/>
    </svg>`
  },
  {
    id: "ninja",
    name: "Gölge Ninja",
    title: "Odak Ustası",
    group: "big",
    bg: "linear-gradient(135deg,#2b2d42,#6c48f0)",
    motto: "Sessizce odaklan, hızlıca tamamla!",
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="46" fill="#23243a"/>
      <circle cx="72" cy="24" r="10" fill="#ffd166"/>
      <circle cx="76" cy="21" r="8.5" fill="#23243a"/>
      <circle cx="28" cy="26" r="2.2" fill="#fff"/>
      <path d="M22 86 C22 66 78 66 78 86" fill="#343652"/>
      <circle cx="50" cy="48" r="25" fill="#1f2030"/>
      <rect x="27" y="42" width="46" height="14" rx="7" fill="#ffd6a5"/>
      <rect x="25" y="34" width="50" height="9" rx="4" fill="#ff4d6d"/>
      <path d="M74 37 L88 30 L85 40 L90 45 L73 41 Z" fill="#ff4d6d"/>
      <path d="M36 47 L46 50 L36 51 Z" fill="#1f2030"/>
      <path d="M64 47 L54 50 L64 51 Z" fill="#1f2030"/>
      <circle cx="42" cy="49" r="2.5" fill="#1f2030"/>
      <circle cx="58" cy="49" r="2.5" fill="#1f2030"/>
      <polygon points="50,72 53,78 59,79 54,82 55,88 50,84 45,88 46,82 41,79 47,78" fill="#ffd166"/>
    </svg>`
  },
  {
    id: "wizard",
    name: "Piksel Büyücü",
    title: "Hayal Ustası",
    group: "big",
    bg: "linear-gradient(135deg,#5b21b6,#c084fc)",
    motto: "Bilgi ve merak en güçlü büyüdür!",
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="46" fill="#2e1065"/>
      <path d="M24 88 C24 68 76 68 76 88" fill="#6d28d9"/>
      <circle cx="50" cy="55" r="20" fill="#fde2c4"/>
      <polygon points="50,8 22,43 78,43" fill="#7c3aed"/>
      <ellipse cx="50" cy="43" rx="33" ry="7" fill="#4c1d95"/>
      <polygon points="50,20 53,27 60,28 55,32 56,39 50,35 44,39 45,32 40,28 47,27" fill="#ffd166"/>
      <circle cx="42" cy="55" r="3.4" fill="#2e2a36"/>
      <circle cx="58" cy="55" r="3.4" fill="#2e2a36"/>
      <circle cx="42" cy="55" r="7" fill="none" stroke="#ffd166" stroke-width="2.2"/>
      <circle cx="58" cy="55" r="7" fill="none" stroke="#ffd166" stroke-width="2.2"/>
      <line x1="49" y1="55" x2="51" y2="55" stroke="#ffd166" stroke-width="2.2"/>
      <path d="M44 65 Q50 70 56 65" stroke="#2e2a36" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <circle cx="20" cy="24" r="3" fill="#67e8f9"/>
      <circle cx="80" cy="28" r="2.5" fill="#ffd166"/>
    </svg>`
  },
  {
    id: "dragon",
    name: "Ejderha Kaptanı",
    title: "Cesur Maceracı",
    group: "big",
    bg: "linear-gradient(135deg,#b91c1c,#fb923c)",
    motto: "Büyük hedefler cesur kalpler ister!",
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="46" fill="#451a1a"/>
      <polygon points="28,36 22,12 40,28" fill="#ffd166"/>
      <polygon points="72,36 78,12 60,28" fill="#ffd166"/>
      <polygon points="50,18 44,30 56,30" fill="#fb923c"/>
      <path d="M24 54 C24 34 36 24 50 24 C64 24 76 34 76 54 C76 74 64 82 50 82 C36 82 24 74 24 54 Z" fill="#ef4444"/>
      <ellipse cx="50" cy="65" rx="18" ry="13" fill="#fde047"/>
      <path d="M34 45 L45 50 L35 52 Z" fill="#fff"/>
      <path d="M66 45 L55 50 L65 52 Z" fill="#fff"/>
      <circle cx="41" cy="49" r="2.4" fill="#1e1b26"/>
      <circle cx="59" cy="49" r="2.4" fill="#1e1b26"/>
      <circle cx="44" cy="63" r="2.5" fill="#991b1b"/>
      <circle cx="56" cy="63" r="2.5" fill="#991b1b"/>
      <path d="M40 71 Q50 76 60 71" stroke="#991b1b" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M78 68 Q88 60 84 52 Q79 58 76 64 Z" fill="#ffd166"/>
    </svg>`
  },
  {
    id: "owl",
    name: "Dedektif Baykuş",
    title: "Gizem Çözücü",
    group: "big",
    bg: "linear-gradient(135deg,#78350f,#f59e0b)",
    motto: "İpuçlarını topla, günü fethet!",
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="46" fill="#fef3c7"/>
      <polygon points="28,36 26,18 42,28" fill="#92400e"/>
      <polygon points="72,36 74,18 58,28" fill="#92400e"/>
      <ellipse cx="50" cy="56" rx="28" ry="27" fill="#92400e"/>
      <ellipse cx="50" cy="64" rx="17" ry="15" fill="#fde68a"/>
      <circle cx="39" cy="45" r="10" fill="#ffffff" stroke="#451a03" stroke-width="3"/>
      <circle cx="61" cy="45" r="10" fill="#ffffff" stroke="#451a03" stroke-width="3"/>
      <line x1="49" y1="45" x2="51" y2="45" stroke="#451a03" stroke-width="3"/>
      <circle cx="39" cy="45" r="4" fill="#1e293b"/>
      <circle cx="61" cy="45" r="4" fill="#1e293b"/>
      <polygon points="46,53 54,53 50,61" fill="#f59e0b"/>
      <rect x="33" y="20" width="34" height="8" rx="3" fill="#451a03"/>
      <path d="M40 20 Q50 10 60 20" fill="#78350f"/>
    </svg>`
  },
  {
    id: "wolf",
    name: "Sörfçü Kurt",
    title: "Spor Kahramanı",
    group: "big",
    bg: "linear-gradient(135deg,#0284c7,#38bdf8)",
    motto: "Dalgaları yakala, enerjini göster!",
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="46" fill="#0c4a6e"/>
      <path d="M12 76 Q30 62 50 74 T88 70 L88 94 L12 94 Z" fill="#38bdf8"/>
      <polygon points="28,42 26,18 44,32" fill="#64748b"/>
      <polygon points="72,42 74,18 56,32" fill="#64748b"/>
      <ellipse cx="50" cy="52" rx="25" ry="23" fill="#64748b"/>
      <path d="M30 56 Q50 78 70 56 Q58 46 50 54 Q42 46 30 56 Z" fill="#f1f5f9"/>
      <rect x="28" y="34" width="44" height="8" rx="3" fill="#f97316"/>
      <circle cx="40" cy="48" r="3.6" fill="#0f172a"/>
      <circle cx="60" cy="48" r="3.6" fill="#0f172a"/>
      <ellipse cx="50" cy="59" rx="5" ry="3.5" fill="#0f172a"/>
      <path d="M44 65 Q50 69 56 65" stroke="#0f172a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "music",
    name: "Ritim Yıldızı",
    title: "Müzik & Sanat",
    group: "big",
    bg: "linear-gradient(135deg,#db2777,#fb7185)",
    motto: "Kendi ritmini yakala, parılda!",
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="46" fill="#831843"/>
      <path d="M24 50 C24 28 76 28 76 50" stroke="#38bdf8" stroke-width="8" fill="none" stroke-linecap="round"/>
      <circle cx="50" cy="54" r="22" fill="#fde2c4"/>
      <path d="M29 48 C33 31 67 31 71 48 C62 40 42 40 29 48 Z" fill="#2e2a36"/>
      <rect x="19" y="46" width="12" height="22" rx="6" fill="#38bdf8"/>
      <rect x="69" y="46" width="12" height="22" rx="6" fill="#38bdf8"/>
      <rect x="33" y="49" width="14" height="9" rx="4" fill="#fbbf24"/>
      <rect x="53" y="49" width="14" height="9" rx="4" fill="#fbbf24"/>
      <line x1="47" y1="53" x2="53" y2="53" stroke="#fbbf24" stroke-width="3"/>
      <path d="M43 66 Q50 72 57 66" stroke="#2e2a36" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <text x="74" y="28" font-size="16" fill="#ffd166">♪</text>
      <text x="16" y="30" font-size="14" fill="#67e8f9">♫</text>
    </svg>`
  }
];

function getCharacterById(id) {
  return CHARACTERS.find(c => c.id === id) || CHARACTERS[0];
}

const PERIODS = [
  { id: "morning", label: "Sabah", icon: "🌅" },
  { id: "day", label: "Gündüz", icon: "☀️" },
  { id: "study", label: "Ödev & Kitap", icon: "📚" },
  { id: "evening", label: "Akşam", icon: "🌙" }
];

const DEFAULT_TASKS = {
  little: [
    { title: "Uyandım, gülümsedim", emoji: "⏰", period: "morning", stars: 1 },
    { title: "Elimi yüzümü yıkadım", emoji: "🧼", period: "morning", stars: 1 },
    { title: "Dişlerimi fırçaladım", emoji: "🪥", period: "morning", stars: 1 },
    { title: "Kahvaltımı yaptım", emoji: "🍳", period: "morning", stars: 1 },
    { title: "Su içtim", emoji: "💧", period: "day", stars: 1 },
    { title: "Sağlıklı beslendim (meyve/sebze)", emoji: "🥦", period: "day", stars: 2 },
    { title: "Oyuncaklarımı topladım", emoji: "🧸", period: "day", stars: 2 },
    { title: "Resim çizdim veya boyadım", emoji: "🎨", period: "day", stars: 1 },
    { title: "Ödevlerimi / etkinliğimi yaptım", emoji: "📝", period: "study", stars: 2 },
    { title: "Kitap okudum / dinledim", emoji: "📚", period: "study", stars: 2 },
    { title: "Pijamalarımı giydim", emoji: "🌙", period: "evening", stars: 1 },
    { title: "Akşam dişlerimi fırçaladım", emoji: "🪥", period: "evening", stars: 1 },
    { title: "Hikâye dinledim ve uyudum", emoji: "😴", period: "evening", stars: 2 }
  ],
  big: [
    { title: "Uyandım ve yatağımı topladım", emoji: "🛏️", period: "morning", stars: 1 },
    { title: "Elimi yüzümü yıkadım", emoji: "🧼", period: "morning", stars: 1 },
    { title: "Dişlerimi fırçaladım", emoji: "🪥", period: "morning", stars: 1 },
    { title: "Kahvaltımı yaptım", emoji: "🍳", period: "morning", stars: 1 },
    { title: "Sağlıklı beslendim", emoji: "🥗", period: "day", stars: 2 },
    { title: "Odamı ve masamı düzenledim", emoji: "🧹", period: "day", stars: 1 },
    { title: "Hareket / spor yaptım", emoji: "⚽", period: "day", stars: 1 },
    { title: "Ödevlerimi yaptım", emoji: "📝", period: "study", stars: 2 },
    { title: "Kitap okudum (20 dakika)", emoji: "📚", period: "study", stars: 2 },
    { title: "Akşam dişlerimi fırçaladım", emoji: "🪥", period: "evening", stars: 1 },
    { title: "Yarınki çantamı hazırladım", emoji: "🌙", period: "evening", stars: 2 }
  ]
};

const DEFAULT_REWARDS = {
  little: [
    { title: "Sevdiğin masaldan 2 tane", emoji: "📚", cost: 4 },
    { title: "Birlikte kurabiye yapalım", emoji: "🍪", cost: 8 },
    { title: "Ekstra park saati", emoji: "🛝", cost: 10 },
    { title: "Aile film gecesi seçimi", emoji: "🎬", cost: 12 }
  ],
  big: [
    { title: "Ekstra 20 dk oyun / ekran", emoji: "🎮", cost: 6 },
    { title: "Sevdiğin tatlı veya dondurma", emoji: "🍦", cost: 8 },
    { title: "Film gecesi filmini sen seç", emoji: "🎬", cost: 12 },
    { title: "Hafta sonu özel etkinlik", emoji: "🚲", cost: 18 }
  ]
};

const BOOK_IDEAS = {
  little: [
    {
      emoji: "💭",
      title: "Çok Hayal Kuran Çocuk",
      meta: "Şermin Yaşar • 4–6 yaş",
      badge: "Şermin Yaşar",
      desc: "Hayal kurmanın ve merak etmenin güzelliğini anlatan sıcacık, bol tebessümlü bir hikâye."
    },
    {
      emoji: "🧰",
      title: "Cesaret Sandığı",
      meta: "Şermin Yaşar • 4–6 yaş",
      badge: "Şermin Yaşar",
      desc: "Küçük korkuları cesarete dönüştürmek için miniklere ilham veren çok tatlı bir kitap."
    },
    {
      emoji: "🪄",
      title: "Ev Yapımı Sihirli Değnek",
      meta: "Şermin Yaşar • 3–6 yaş",
      badge: "Şermin Yaşar",
      desc: "Evdeki oyunları ve hayal gücünü harekete geçiren neşeli bir aile kitabı."
    },
    {
      emoji: "🐛",
      title: "Aç Tırtıl",
      meta: "Eric Carle • 3–5 yaş",
      badge: "Klasik",
      desc: "Renkli çizimleriyle sayıları, günleri ve meyveleri eğlenceli bir şekilde öğretiyor."
    },
    {
      emoji: "🦉",
      title: "Gece Baykuşunun Sırrı",
      meta: "Okul Öncesi • 3–6 yaş",
      badge: "Uyku öncesi",
      desc: "Karanlıktan çekinen minikler için yumuşacık, sakinleştirici bir uyku hikâyesi."
    },
    {
      emoji: "🐻",
      title: "İyi Geceler Ay",
      meta: "Margaret Wise Brown • 2–5 yaş",
      badge: "Ritmik",
      desc: "Odadaki eşyalara tek tek iyi geceler diyerek uykuya geçişi kolaylaştırır."
    },
    {
      emoji: "🦊",
      title: "Tostos Tilki ve Arkadaşları",
      meta: "Paylaşma • 3–6 yaş",
      badge: "Değerler",
      desc: "Arkadaşlık, paylaşmak ve sırasını beklemek üzerine sıcacık bir orman macerası."
    },
    {
      emoji: "🌈",
      title: "Duygularım ve Ben",
      meta: "Keşif Kitabı • 3–6 yaş",
      badge: "Duygular",
      desc: "Mutlu, kızgın, heyecanlı ve üzgün olmanın çok normal olduğunu miniklerle konuşmak için harika."
    },
    {
      emoji: "🚜",
      title: "Küçük Traktörün Büyük Günü",
      meta: "Resimli Öykü • 3–5 yaş",
      badge: "Macera",
      desc: "Yardımlaşma ve pes etmeme üzerine bol görselli, keyifli bir hikâye."
    },
    {
      emoji: "🌬️",
      title: "Vahşi Rüzgar İzlediğinde",
      meta: "Resimli Öykü • 3–6 yaş",
      badge: "Doğa",
      desc: "Merak uyandıran atmosferiyle hayal gücünü ve doğa sevgisini besleyen özel bir hikâye."
    },
    {
      emoji: "🐰",
      title: "Utangaç Tavşan",
      meta: "Resimli Öykü • 3–6 yaş",
      badge: "Duygular",
      desc: "Çekingenliği aşmak, arkadaş edinmek ve kendine güvenmek üzerine sıcacık bir öykü."
    },
    {
      emoji: "🦔",
      title: "Utangaç Momo",
      meta: "Resimli Öykü • 3–6 yaş",
      badge: "Cesaret",
      desc: "Utangaç duyguları anlamaya ve yeni ortamlarda rahatlamaya yardımcı tatlı bir kitap."
    },
    {
      emoji: "🦋",
      title: "Kelebek Çocuk",
      meta: "Resimli Öykü • 4–6 yaş",
      badge: "Hayal gücü",
      desc: "Farklı olmanın güzelliğini ve dönüşümü şiirsel bir dille anlatan özel bir hikâye."
    },
    {
      emoji: "😊",
      title: "Yüz Yüz",
      meta: "Resimli Öykü • 3–6 yaş",
      badge: "Keşif",
      desc: "Yüz ifadeleri, duygular ve empati üzerine eğlenceli, etkileşimli bir çocuk kitabı."
    },
    {
      emoji: "🐯",
      title: "Bir Zamanlar Bir Kaplan",
      meta: "Resimli Öykü • 3–6 yaş",
      badge: "Dostluk",
      desc: "İyilik, cesaret ve beklenmedik dostluklar üzerine sürükleyici bir hikâye."
    },
    {
      emoji: "🩰",
      title: "Köpekler Bale Yapmaz",
      meta: "Resimli Öykü • 3–6 yaş",
      badge: "Klasik",
      desc: "Hayallerinin peşinden gitmekten vazgeçmeyen sevimli bir köpeğin çok komik macerası."
    }
  ],
  big: [
    {
      emoji: "🏪",
      title: "Dedemin Bakkalı",
      meta: "Şermin Yaşar • 8–11 yaş",
      badge: "Şermin Yaşar",
      desc: "Çocukların en sevdiği, mahalle sıcaklığıyla dolu çok komik bir girişimcilik ve çocukluk hikâyesi."
    },
    {
      emoji: "✨",
      title: "Abartma Tozu",
      meta: "Şermin Yaşar • 8–11 yaş",
      badge: "Şermin Yaşar",
      desc: "Her şeyin abartıldığı bir kasabada geçen, kahkaha garantili ve düşündürücü bir macera."
    },
    {
      emoji: "🚲",
      title: "Cingo",
      meta: "Şermin Yaşar • 8–11 yaş",
      badge: "Şermin Yaşar",
      desc: "Dostluk, merak ve çocukluğun o unutulmaz sokak maceralarıyla dolu keyifli bir roman."
    },
    {
      emoji: "🌱",
      title: "Büyüdüm Ben",
      meta: "Şermin Yaşar • 6–9 yaş",
      badge: "Şermin Yaşar",
      desc: "Büyümek, sorumluluk almak ve kendi ayakları üzerinde durmak üzerine sıcacık ve eğlenceli bir kitap."
    },
    {
      emoji: "🌹",
      title: "Küçük Prens",
      meta: "Antoine de Saint-Exupéry • 8+",
      badge: "Klasik",
      desc: "Dostluk, merak ve hayal gücü üzerine her yaşta yeniden sevilen zamansız bir kitap."
    },
    {
      emoji: "🍫",
      title: "Charlie'nin Çikolata Fabrikası",
      meta: "Roald Dahl • 8–11 yaş",
      badge: "Hayal gücü",
      desc: "Altın bilet ve sürprizlerle dolu, kahkaha garantili bir macera."
    },
    {
      emoji: "⚡",
      title: "Harry Potter ve Felsefe Taşı",
      meta: "J.K. Rowling • 9–12 yaş",
      badge: "Fantastik",
      desc: "Sihir dünyasına, cesarete ve gerçek dostluğa unutulmaz bir giriş."
    },
    {
      emoji: "📓",
      title: "Saftirik Greg'in Günlüğü",
      meta: "Jeff Kinney • 8–11 yaş",
      badge: "Komik",
      desc: "Okumayı sevdirmekte birebir, bol çizimli ve çok eğlenceli günlük hikâyeleri."
    },
    {
      emoji: "🦁",
      title: "Aslan, Cadı ve Dolap (Narnia)",
      meta: "C.S. Lewis • 8–11 yaş",
      badge: "Macera",
      desc: "Eski bir gardırobun arkasındaki karlı dünyaya açılan büyülü bir kapı."
    },
    {
      emoji: "🔬",
      title: "Çocuklar İçin Bilim Hikâyeleri",
      meta: "Merak • 7–11 yaş",
      badge: "Keşif",
      desc: "İcatların, uzayın ve doğanın arkasındaki şaşırtıcı gerçekler."
    }
  ]
};

const MOVIE_IDEAS = {
  little: [
    {
      emoji: "🐻",
      title: "Ayı Paddington",
      meta: "Aile • 95 dk • 3–6+",
      badge: "Sıcacık",
      desc: "Kibarlığı ve marmelat sevgisiyle herkesi gülümseten tatlı bir aile filmi."
    },
    {
      emoji: "🐠",
      title: "Kayıp Balık Nemo",
      meta: "Animasyon • 100 dk • 4+",
      badge: "Macera",
      desc: "Okyanusun altında dostluk ve aile sevgisiyle dolu rengârenk bir yolculuk."
    },
    {
      emoji: "🐰",
      title: "Zootropolis",
      meta: "Animasyon • 108 dk • 4–6+",
      badge: "Neşeli",
      desc: "Hayallerinin peşinden giden cesur bir tavşan ve eğlenceli şehir macerası."
    },
    {
      emoji: "🌲",
      title: "Komşum Totoro",
      meta: "Studio Ghibli • 86 dk • 3+",
      badge: "Büyülü",
      desc: "Sakin temposu, doğa sevgisi ve şirin karakterleriyle okul öncesi için harika."
    },
    {
      emoji: "🚗",
      title: "Arabalar (Cars)",
      meta: "Animasyon • 117 dk • 3+",
      badge: "Klasik",
      desc: "Hızlı olmanın değil, iyi bir arkadaş olmanın daha önemli olduğunu anlatıyor."
    },
    {
      emoji: "❄️",
      title: "Karlar Ülkesi (Frozen)",
      meta: "Müzikal • 102 dk • 4+",
      badge: "Müzikli",
      desc: "Şarkıları ve kardeş sevgisiyle çocukların favori animasyonlarından biri."
    }
  ],
  big: [
    {
      emoji: "🧠",
      title: "Ters Yüz (Inside Out)",
      meta: "Animasyon • 95 dk • 7+",
      badge: "Duygular",
      desc: "Beynimizin içindeki duyguları eğlenceli ve zekice anlatan harika bir film."
    },
    {
      emoji: "🎸",
      title: "Coco",
      meta: "Animasyon • 105 dk • 7+",
      badge: "Müzik & Aile",
      desc: "Müzik tutkusu, aile bağları ve rengârenk görselleriyle çok etkileyici."
    },
    {
      emoji: "🎈",
      title: "Yukarı Bak (Up)",
      meta: "Macera • 96 dk • 7+",
      badge: "İlham verici",
      desc: "Uçan bir ev, beklenmedik bir dostluk ve unutulmaz bir keşif yolculuğu."
    },
    {
      emoji: "🐉",
      title: "Ejderhanı Nasıl Eğitirsin",
      meta: "Fantastik • 98 dk • 8+",
      badge: "Cesaret",
      desc: "Önyargıları kıran dostluk hikâyesi ve muhteşem uçuş sahneleri."
    },
    {
      emoji: "🤖",
      title: "VOL-İ (WALL-E)",
      meta: "Bilim Kurgu • 98 dk • 7+",
      badge: "Doğa",
      desc: "Az sözle çok şey anlatan, dünyayı koruma mesajı veren tatlı bir robot hikâyesi."
    },
    {
      emoji: "🐼",
      title: "Kung Fu Panda",
      meta: "Komedi • 92 dk • 7+",
      badge: "Kahkaha",
      desc: "Kendine inanmak ve çalışmak üzerine bol aksiyonlu, çok komik bir klasik."
    }
  ]
};

const ACTIVITY_IDEAS = {
  little: [
    { emoji: "🏰", title: "Yastıktan Kale Kur", badge: "Ev içi", desc: "Koltuk minderleri ve battaniyeyle minik bir mağara yapıp içinde hikâye okuyun." },
    { emoji: "🎨", title: "Parmak Boyası / Çizim", badge: "Sanat", desc: "Kâğıda kocaman bir gökkuşağı veya el izinden hayvanlar çizin." },
    { emoji: "🔍", title: "Renk Avı Oyunu", badge: "Hareket", desc: "Evde sarı, kırmızı veya mavi 3 tane eşya bulma yarışı yapın." },
    { emoji: "🎵", title: "Heykel Dansı", badge: "Müzik", desc: "Müzik çalarken dans edin, müzik durunca komik bir heykel gibi donun!" },
    { emoji: "🧩", title: "Kule Yarışı", badge: "Oyun", desc: "Blok veya plastik bardaklarla en yüksek kuleyi kurup devirmeye çalışın." },
    { emoji: "🌱", title: "Çiçek Sula / Doğa Bak", badge: "Doğa", desc: "Balkondaki çiçekleri sulayın ya da dışarıda farklı şekilli yapraklar toplayın." }
  ],
  big: [
    { emoji: "🕵️", title: "Ev İçi Hazine Avı", badge: "Zekâ", desc: "4–5 küçük ipucu yazıp evin farklı yerlerine saklayarak hazineyi bulun." },
    { emoji: "🧪", title: "Basit Mutfak Deneyi", badge: "Bilim", desc: "Karbonat + sirke yanardağı ya da yüzen/batan nesne deneyi yapın." },
    { emoji: "📖", title: "Kendi Çizgi Romanını Yap", badge: "Yaratıcı", desc: "Bir A4 kâğıdını 6 kutuya bölüp kendi süper kahraman maceranı çiz." },
    { emoji: "♟️", title: "Masa Oyunu Turnuvası", badge: "Aile", desc: "Satranç, UNO, Jenga veya kelime oyunuyla eğlenceli bir akşam turnuvası." },
    { emoji: "🍳", title: "Şef Sensin!", badge: "Mutfak", desc: "Ebeveyn eşliğinde kendi sandviçini, meyve şişini veya pizzanı hazırla." },
    { emoji: "🌌", title: "Kağıttan Uçak Yarışı", badge: "Hareket", desc: "Farklı modellerde kâğıt uçaklar katlayıp en uzağa gideni test edin." }
  ]
};
