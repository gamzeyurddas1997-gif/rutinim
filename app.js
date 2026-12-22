// Günlük Macera — Çocuk Takvim, Görev & Ödül Uygulaması

const STORAGE_KEY = "gunluk_macera_state_v1";

const TR_DAYS = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"];
const TR_DAYS_FULL = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
const TR_MONTHS = [
  "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
  "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"
];

let state = loadState();
let selectedDate = toDateKey(new Date());
let weekOffset = 0;
let activeTab = "tasks";
let activeSubTab = "gifts";
let editingProfileId = null;
let editingTaskId = null;
let selectedCharacterId = "dino";
let selectedProfileColor = COLOR_THEMES[0].id;
let selectedTaskEmoji = TASK_EMOJIS[0];
let selectedRewardEmoji = REWARD_EMOJIS[0];

// Yardımcılar
function uid(prefix = "id") {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

function toDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function parseDateKey(key) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function formatAge(age) {
  const str = String(age).replace(".", ",");
  return `${str} yaş`;
}

function getTheme(colorId) {
  return COLOR_THEMES.find(c => c.id === colorId) || COLOR_THEMES[0];
}

function getDefaultState() {
  const egeId = "prof_ege";
  const aliId = "prof_ali";
  return {
    soundEnabled: true,
    activeProfileId: egeId,
    profiles: [
      {
        id: egeId,
        name: "Ege",
        age: 3.5,
        ageGroup: "little",
        characterId: "dino",
        emoji: "🦕",
        color: "orange",
        tasks: DEFAULT_TASKS.little.map(t => ({ ...t, id: uid("task") })),
        rewards: DEFAULT_REWARDS.little.map(r => ({ ...r, id: uid("rew") })),
        completions: {},
        spentStars: 0
      },
      {
        id: aliId,
        name: "Ali",
        age: 9,
        ageGroup: "big",
        characterId: "astro",
        emoji: "🚀",
        color: "blue",
        tasks: DEFAULT_TASKS.big.map(t => ({ ...t, id: uid("task") })),
        rewards: DEFAULT_REWARDS.big.map(r => ({ ...r, id: uid("rew") })),
        completions: {},
        spentStars: 0
      }
    ]
  };
}

function getProfileCharacter(profile) {
  if (profile.characterId) return getCharacterById(profile.characterId);
  return getCharacterById(profile.ageGroup === "big" ? "astro" : "dino");
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw);
    if (!parsed.profiles || !parsed.profiles.length) return getDefaultState();
    // Eski profillere yeni özel karakter, sağlıklı beslenme ve Ödev & Kitap bölümü ataması
    parsed.profiles.forEach(p => {
      if (!p.characterId) {
        p.characterId = p.ageGroup === "big" ? "astro" : "dino";
      }
      if (Array.isArray(p.tasks)) {
        const isBig = p.ageGroup === "big";
        const hasHealthy = p.tasks.some(t =>
          t.title.toLowerCase().includes("sağlıklı beslen")
        );
        if (!hasHealthy) {
          p.tasks.push({
            id: uid("task"),
            title: isBig ? "Sağlıklı beslendim" : "Sağlıklı beslendim (meyve/sebze)",
            emoji: isBig ? "🥗" : "🥦",
            period: "day",
            stars: 2
          });
        }
        // Mevcut ödev ve kitap görevlerini yeni "study" (Ödev & Kitap) bölümüne taşı
        let hasHomework = false;
        let hasBook = false;
        p.tasks.forEach(t => {
          const lower = t.title.toLowerCase();
          if (lower.includes("ödev")) {
            t.period = "study";
            hasHomework = true;
          }
          if (lower.includes("kitap")) {
            t.period = "study";
            hasBook = true;
          }
        });
        if (!hasHomework) {
          p.tasks.push({
            id: uid("task"),
            title: isBig ? "Ödevlerimi yaptım" : "Ödevlerimi / etkinliğimi yaptım",
            emoji: "📝",
            period: "study",
            stars: 2
          });
        }
        if (!hasBook) {
          p.tasks.push({
            id: uid("task"),
            title: isBig ? "Kitap okudum (20 dakika)" : "Kitap okudum / dinledim",
            emoji: "📚",
            period: "study",
            stars: 2
          });
        }
      }
    });
    return parsed;
  } catch {
    return getDefaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getActiveProfile() {
  return state.profiles.find(p => p.id === state.activeProfileId) || state.profiles[0];
}

function getEarnedStars(profile) {
  const taskMap = new Map(profile.tasks.map(t => [t.id, t.stars || 1]));
  let total = 0;
  Object.values(profile.completions || {}).forEach(dayIds => {
    if (!Array.isArray(dayIds)) return;
    dayIds.forEach(tid => {
      total += taskMap.get(tid) || 1;
    });
  });
  return total;
}

function getAvailableStars(profile) {
  return Math.max(0, getEarnedStars(profile) - (profile.spentStars || 0));
}

function getStreak(profile) {
  if (!profile.tasks.length) return 0;
  let streak = 0;
  const cursor = new Date();
  // Bugün henüz tamamlanmamışsa dünden kontrol et
  const todayKey = toDateKey(cursor);
  const todayDone = (profile.completions[todayKey] || []).length;
  if (todayDone < profile.tasks.length) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (true) {
    const key = toDateKey(cursor);
    const doneCount = (profile.completions[key] || []).filter(id =>
      profile.tasks.some(t => t.id === id)
    ).length;
    if (doneCount >= profile.tasks.length) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

// Ses Efekti (Web Audio API)
let audioCtx = null;
function playTone(type = "check") {
  if (!state.soundEnabled) return;
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    const now = audioCtx.currentTime;
    const notes =
      type === "celebrate"
        ? [523.25, 659.25, 783.99, 1046.5]
        : type === "redeem"
          ? [440, 554.37, 659.25, 880]
          : [587.33, 880];

    notes.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      gain.gain.setValueAtTime(0.001, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.18, now + idx * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.24);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.25);
    });
  } catch {
    // Sessiz geç
  }
}

// Konfeti Efekti
const confettiCanvas = document.getElementById("confetti-canvas");
const cCtx = confettiCanvas.getContext("2d");
let particles = [];
let animId = null;

function resizeCanvas() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function launchConfetti(count = 45) {
  const colors = ["#ff8c42", "#ffd166", "#22b573", "#3b9eff", "#ff6b9d", "#8b6bff"];
  for (let i = 0; i < count; i++) {
    particles.push({
      x: window.innerWidth * (0.2 + Math.random() * 0.6),
      y: window.innerHeight * 0.28,
      vx: (Math.random() - 0.5) * 11,
      vy: -Math.random() * 10 - 3,
      size: 6 + Math.random() * 6,
      color: colors[i % colors.length],
      life: 1,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.25
    });
  }
  if (!animId) animateConfetti();
}

function animateConfetti() {
  cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  particles = particles.filter(p => p.life > 0.02);
  particles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.28;
    p.rot += p.vr;
    p.life -= 0.016;
    cCtx.save();
    cCtx.translate(p.x, p.y);
    cCtx.rotate(p.rot);
    cCtx.globalAlpha = p.life;
    cCtx.fillStyle = p.color;
    cCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    cCtx.restore();
  });
  if (particles.length) {
    animId = requestAnimationFrame(animateConfetti);
  } else {
    animId = null;
    cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  }
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("hidden"), 2500);
}

// Tema uygulama
function applyTheme(profile) {
  const theme = getTheme(profile.color);
  document.documentElement.style.setProperty("--accent", theme.accent);
  document.documentElement.style.setProperty("--accent-dark", theme.dark);
  document.documentElement.style.setProperty("--accent-soft", theme.soft);
}

// Ana Render
function render() {
  const profile = getActiveProfile();
  applyTheme(profile);

  // Üst tarih
  const now = new Date();
  document.getElementById("today-label").textContent =
    `${now.getDate()} ${TR_MONTHS[now.getMonth()]} ${TR_DAYS_FULL[now.getDay()]}`;

  // Ses ikonu
  document.getElementById("sound-toggle").textContent = state.soundEnabled ? "🔊" : "🔇";

  renderProfiles(profile);
  renderHero(profile);
  renderWeekStrip(profile);
  renderTasks(profile);
  renderRewardsTab(profile);
}

function renderProfiles(active) {
  const list = document.getElementById("profile-list");
  list.innerHTML = "";
  state.profiles.forEach(p => {
    const theme = getTheme(p.color);
    const char = getProfileCharacter(p);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `profile-chip ${p.id === active.id ? "active" : ""}`;
    btn.style.setProperty("--chip-color", theme.accent);
    btn.style.setProperty("--chip-soft", theme.soft);
    btn.innerHTML = `
      <span class="profile-chip-avatar">${char.svg}</span>
      <span>${escapeHtml(p.name)}</span>
      <span class="profile-chip-age">${formatAge(p.age)}</span>
    `;
    btn.addEventListener("click", () => {
      state.activeProfileId = p.id;
      saveState();
      document.getElementById("random-result").classList.add("hidden");
      render();
    });
    list.appendChild(btn);
  });
}

function renderHero(profile) {
  const char = getProfileCharacter(profile);
  document.getElementById("hero-avatar").innerHTML = char.svg;
  document.getElementById("hero-name").textContent = profile.name;
  document.getElementById("hero-age").textContent =
    `${formatAge(profile.age)} • ${char.name} (${char.title})`;
  document.getElementById("hero-motto").textContent = `“${char.motto}”`;

  document.getElementById("star-count").textContent = getAvailableStars(profile);
  document.getElementById("streak-count").textContent = getStreak(profile);

  const dayDoneIds = (profile.completions[selectedDate] || []).filter(id =>
    profile.tasks.some(t => t.id === id)
  );
  const total = profile.tasks.length;
  const done = dayDoneIds.length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  const isToday = selectedDate === toDateKey(new Date());
  const dObj = parseDateKey(selectedDate);
  document.getElementById("progress-label").textContent = isToday
    ? "Bugünkü görevler"
    : `${dObj.getDate()} ${TR_MONTHS[dObj.getMonth()]} görevleri`;
  document.getElementById("progress-text").textContent = `${done} / ${total}`;
  document.getElementById("progress-fill").style.width = `${pct}%`;
  document.getElementById("progress-bar").setAttribute("aria-valuenow", String(pct));

  let msg = "Hadi ilk görevi tamamlayalım! 🌟";
  if (total === 0) msg = "Henüz görev yok. Aşağıdan yeni görev ekleyebilirsin!";
  else if (done === total) msg = `Harikasın ${profile.name}! Bugünkü tüm görevler bitti! 🎉`;
  else if (pct >= 60) msg = "Çok az kaldı, süper gidiyorsun! 🚀";
  else if (done > 0) msg = "Harika başlangıç! Devam edelim! ⭐";
  document.getElementById("progress-message").textContent = msg;
}

function getWeekDates(offset = 0) {
  const base = new Date();
  const day = base.getDay();
  const diffToMon = day === 0 ? -6 : 1 - day;
  const monday = new Date(base);
  monday.setDate(base.getDate() + diffToMon + offset * 7);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });
}

function renderWeekStrip(profile) {
  const dates = getWeekDates(weekOffset);
  const mid = dates[3];
  document.getElementById("week-month-label").textContent =
    `${TR_MONTHS[mid.getMonth()]} ${mid.getFullYear()}`;

  const todayKey = toDateKey(new Date());
  const container = document.getElementById("week-days");
  container.innerHTML = "";

  dates.forEach(d => {
    const key = toDateKey(d);
    const doneCount = (profile.completions[key] || []).filter(id =>
      profile.tasks.some(t => t.id === id)
    ).length;
    let dotClass = "";
    if (profile.tasks.length && doneCount >= profile.tasks.length) dotClass = "full";
    else if (doneCount > 0) dotClass = "partial";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `day-btn ${key === todayKey ? "today" : ""} ${key === selectedDate ? "selected" : ""}`;
    btn.innerHTML = `
      <span class="day-name">${TR_DAYS[d.getDay()]}</span>
      <span class="day-num">${d.getDate()}</span>
      <span class="day-dot ${dotClass}"></span>
    `;
    btn.addEventListener("click", () => {
      selectedDate = key;
      render();
    });
    container.appendChild(btn);
  });
}

function renderTasks(profile) {
  const container = document.getElementById("task-groups");
  container.innerHTML = "";
  const doneSet = new Set(profile.completions[selectedDate] || []);

  PERIODS.forEach(period => {
    const tasks = profile.tasks.filter(t => t.period === period.id);
    if (!tasks.length) return;

    const doneInPeriod = tasks.filter(t => doneSet.has(t.id)).length;
    const section = document.createElement("section");
    section.className = "task-group";
    section.innerHTML = `
      <div class="task-group-header">
        <div class="task-group-title">
          <span>${period.icon}</span>
          <span>${period.label}</span>
        </div>
        <span class="task-group-count">${doneInPeriod} / ${tasks.length}</span>
      </div>
      <div class="task-list"></div>
    `;

    const listEl = section.querySelector(".task-list");
    tasks.forEach(task => {
      const isDone = doneSet.has(task.id);
      const item = document.createElement("div");
      item.className = `task-item ${isDone ? "done" : ""}`;
      item.innerHTML = `
        <div class="task-check" aria-hidden="true">${isDone ? "✓" : ""}</div>
        <span class="task-emoji">${task.emoji}</span>
        <div class="task-body">
          <div class="task-title">${escapeHtml(task.title)}</div>
          <div class="task-stars">${"⭐".repeat(task.stars || 1)} +${task.stars || 1} yıldız</div>
        </div>
        <button class="task-edit-btn" type="button" title="Görevi düzenle" aria-label="Görevi düzenle">✏️</button>
      `;

      item.addEventListener("click", e => {
        if (e.target.closest(".task-edit-btn")) {
          openTaskModal(task);
          return;
        }
        toggleTask(profile, task);
      });

      listEl.appendChild(item);
    });

    container.appendChild(section);
  });

  if (!profile.tasks.length) {
    container.innerHTML = `<div class="task-group empty-state">Henüz görev eklenmemiş. Aşağıdaki butondan yeni görev ekleyebilirsin!</div>`;
  }
}

function toggleTask(profile, task) {
  if (!profile.completions[selectedDate]) profile.completions[selectedDate] = [];
  const arr = profile.completions[selectedDate];
  const idx = arr.indexOf(task.id);

  if (idx >= 0) {
    arr.splice(idx, 1);
  } else {
    arr.push(task.id);
    const allDone = profile.tasks.every(t => arr.includes(t.id));
    if (allDone && profile.tasks.length > 0) {
      playTone("celebrate");
      launchConfetti(90);
      showToast(`Tebrikler ${profile.name}! Tüm görevler tamam! 🎉`);
    } else {
      playTone("check");
      launchConfetti(22);
      showToast(`+${task.stars || 1} yıldız kazandın! ⭐`);
    }
  }
  saveState();
  render();
}

// Ödül & Fikirler Sekmesi
function renderRewardsTab(profile) {
  const group = profile.ageGroup === "big" ? "big" : "little";
  const groupText = group === "big" ? "7–11 yaş" : "3–6 yaş";
  const content = document.getElementById("rewards-content");
  const addWrap = document.getElementById("add-reward-wrap");
  const titleEl = document.getElementById("subtab-title");
  const descEl = document.getElementById("subtab-desc");
  const stars = getAvailableStars(profile);

  content.innerHTML = "";
  addWrap.classList.toggle("hidden", activeSubTab !== "gifts");

  if (activeSubTab === "gifts") {
    titleEl.textContent = "🎁 Ödül Sandığı";
    descEl.textContent = `${profile.name} için şu an ${stars} yıldız kullanılabilir.`;

    if (!profile.rewards.length) {
      content.innerHTML = `<div class="idea-card empty-state">Henüz ödül yok. Aşağıdan yeni ödül ekleyebilirsin!</div>`;
      return;
    }

    profile.rewards.forEach(r => {
      const canRedeem = stars >= r.cost;
      const card = document.createElement("article");
      card.className = "idea-card";
      card.innerHTML = `
        <div class="idea-card-top">
          <span class="idea-emoji">${r.emoji}</span>
          <button class="reward-delete-btn" type="button" title="Ödülü sil" aria-label="Ödülü sil">🗑️</button>
        </div>
        <div class="idea-title">${escapeHtml(r.title)}</div>
        <div class="reward-footer">
          <span class="reward-cost">⭐ ${r.cost}</span>
          <button class="redeem-btn" type="button" ${canRedeem ? "" : "disabled"}>
            ${canRedeem ? "Al! 🎉" : `${r.cost - stars} ⭐ eksik`}
          </button>
        </div>
      `;
      card.querySelector(".reward-delete-btn").addEventListener("click", () => {
        profile.rewards = profile.rewards.filter(item => item.id !== r.id);
        saveState();
        render();
      });
      card.querySelector(".redeem-btn").addEventListener("click", () => {
        if (getAvailableStars(profile) < r.cost) return;
        profile.spentStars = (profile.spentStars || 0) + r.cost;
        saveState();
        playTone("redeem");
        launchConfetti(80);
        showToast(`${r.emoji} "${r.title}" ödülü açıldı! 🎉`);
        render();
      });
      content.appendChild(card);
    });
  } else {
    let items = [];
    if (activeSubTab === "books") {
      titleEl.textContent = `📚 Kitap Önerileri (${groupText})`;
      descEl.textContent = `${profile.name} yaşına uygun seçilmiş kitaplar`;
      items = BOOK_IDEAS[group];
    } else if (activeSubTab === "movies") {
      titleEl.textContent = `🎬 Film Önerileri (${groupText})`;
      descEl.textContent = `${profile.name} ile ailece izlenebilecek filmler`;
      items = MOVIE_IDEAS[group];
    } else {
      titleEl.textContent = `💡 Etkinlik Fikirleri (${groupText})`;
      descEl.textContent = "Canın sıkıldığında hemen deneyebileceğin fikirler";
      items = ACTIVITY_IDEAS[group];
    }

    items.forEach(item => {
      const card = document.createElement("article");
      card.className = "idea-card";
      card.innerHTML = `
        <div class="idea-card-top">
          <span class="idea-emoji">${item.emoji}</span>
          <span class="idea-badge">${item.badge}</span>
        </div>
        <div class="idea-title">${escapeHtml(item.title)}</div>
        ${item.meta ? `<div class="idea-meta">${escapeHtml(item.meta)}</div>` : ""}
        <p class="idea-desc">${escapeHtml(item.desc)}</p>
      `;
      content.appendChild(card);
    });
  }
}

function pickRandomSuggestion() {
  const profile = getActiveProfile();
  const group = profile.ageGroup === "big" ? "big" : "little";
  let pool = [];
  if (activeSubTab === "gifts") pool = profile.rewards;
  else if (activeSubTab === "books") pool = BOOK_IDEAS[group];
  else if (activeSubTab === "movies") pool = MOVIE_IDEAS[group];
  else pool = ACTIVITY_IDEAS[group];

  if (!pool.length) return;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  const box = document.getElementById("random-result");
  box.classList.remove("hidden");
  box.innerHTML = `
    <span style="font-size:2rem">${pick.emoji}</span>
    <div>
      <div style="font-family:Fredoka,sans-serif;font-weight:700;font-size:1.05rem">
        Sürpriz Öneri: ${escapeHtml(pick.title)}
      </div>
      <div style="font-size:0.86rem;color:var(--text-muted);font-weight:700;margin-top:2px">
        ${escapeHtml(pick.desc || (pick.cost ? `${pick.cost} yıldızla açılabilir!` : ""))}
      </div>
    </div>
  `;
  playTone("check");
}

// Emoji & Renk Seçicileri
function renderEmojiPicker(containerId, list, current, onSelect) {
  const el = document.getElementById(containerId);
  el.innerHTML = "";
  list.forEach(emoji => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `emoji-opt ${emoji === current ? "active" : ""}`;
    b.textContent = emoji;
    b.addEventListener("click", () => {
      onSelect(emoji);
      renderEmojiPicker(containerId, list, emoji, onSelect);
    });
    el.appendChild(b);
  });
}

function renderColorPicker(containerId, current, onSelect) {
  const el = document.getElementById(containerId);
  el.innerHTML = "";
  COLOR_THEMES.forEach(theme => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `color-opt ${theme.id === current ? "active" : ""}`;
    b.style.background = theme.accent;
    b.title = theme.id;
    b.addEventListener("click", () => {
      onSelect(theme.id);
      renderColorPicker(containerId, theme.id, onSelect);
    });
    el.appendChild(b);
  });
}

function renderCharacterPicker(containerId, currentId, onSelect) {
  const el = document.getElementById(containerId);
  el.innerHTML = "";
  const groups = [
    { id: "big", label: "🚀 7–11 Yaş Kahramanları" },
    { id: "little", label: "🦕 3–6 Yaş Dostları" }
  ];
  groups.forEach(g => {
    const title = document.createElement("div");
    title.className = "char-group-label";
    title.textContent = g.label;
    el.appendChild(title);

    const grid = document.createElement("div");
    grid.className = "char-grid";
    CHARACTERS.filter(c => c.group === g.id).forEach(char => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = `char-card ${char.id === currentId ? "active" : ""}`;
      card.innerHTML = `
        <div class="char-card-art">${char.svg}</div>
        <div class="char-card-name">${char.name}</div>
        <div class="char-card-title">${char.title}</div>
      `;
      card.addEventListener("click", () => {
        onSelect(char.id);
        renderCharacterPicker(containerId, char.id, onSelect);
      });
      grid.appendChild(card);
    });
    el.appendChild(grid);
  });
}

function updateProfileNamePlaceholder(ageGroup) {
  const input = document.getElementById("profile-name-input");
  input.placeholder = ageGroup === "little" ? "Örn: Ege" : "Örn: Ali";
}

// Modallar
function openProfileModal(profile = null) {
  editingProfileId = profile ? profile.id : null;
  document.getElementById("profile-modal-title").textContent = profile
    ? "Profili Düzenle"
    : "Yeni Profil Ekle";
  document.getElementById("profile-name-input").value = profile ? profile.name : "";
  document.getElementById("profile-age-input").value = profile ? profile.age : 9;
  const ageGroup = profile ? profile.ageGroup : "big";
  document.getElementById("profile-group-input").value = ageGroup;
  updateProfileNamePlaceholder(ageGroup);
  selectedCharacterId = profile ? getProfileCharacter(profile).id : "astro";
  selectedProfileColor = profile ? profile.color : COLOR_THEMES[state.profiles.length % COLOR_THEMES.length].id;

  const delBtn = document.getElementById("delete-profile-btn");
  delBtn.classList.toggle("hidden", !profile || state.profiles.length <= 1);

  renderCharacterPicker("profile-emoji-picker", selectedCharacterId, id => {
    selectedCharacterId = id;
  });
  renderColorPicker("profile-color-picker", selectedProfileColor, c => {
    selectedProfileColor = c;
  });

  document.getElementById("profile-modal").classList.remove("hidden");
  document.getElementById("profile-name-input").focus();
}

function openTaskModal(task = null) {
  editingTaskId = task ? task.id : null;
  document.getElementById("task-modal-title").textContent = task ? "Görevi Düzenle" : "Yeni Görev Ekle";
  document.getElementById("task-title-input").value = task ? task.title : "";
  document.getElementById("task-period-input").value = task ? task.period : "morning";
  document.getElementById("task-stars-input").value = task ? String(task.stars || 1) : "1";
  selectedTaskEmoji = task ? task.emoji : TASK_EMOJIS[0];

  document.getElementById("delete-task-btn").classList.toggle("hidden", !task);
  renderEmojiPicker("task-emoji-picker", TASK_EMOJIS, selectedTaskEmoji, e => {
    selectedTaskEmoji = e;
  });

  document.getElementById("task-modal").classList.remove("hidden");
  document.getElementById("task-title-input").focus();
}

function openRewardModal() {
  document.getElementById("reward-title-input").value = "";
  document.getElementById("reward-cost-input").value = "6";
  selectedRewardEmoji = REWARD_EMOJIS[0];
  renderEmojiPicker("reward-emoji-picker", REWARD_EMOJIS, selectedRewardEmoji, e => {
    selectedRewardEmoji = e;
  });
  document.getElementById("reward-modal").classList.remove("hidden");
  document.getElementById("reward-title-input").focus();
}

function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// Event Bağlantıları
document.getElementById("sound-toggle").addEventListener("click", () => {
  state.soundEnabled = !state.soundEnabled;
  saveState();
  render();
});

document.getElementById("add-profile-btn").addEventListener("click", () => openProfileModal());
document.getElementById("edit-profile-btn").addEventListener("click", () => openProfileModal(getActiveProfile()));
document.getElementById("add-task-btn").addEventListener("click", () => openTaskModal());
document.getElementById("add-reward-btn").addEventListener("click", () => openRewardModal());
document.getElementById("random-pick-btn").addEventListener("click", pickRandomSuggestion);

document.getElementById("prev-week-btn").addEventListener("click", () => {
  weekOffset -= 1;
  renderWeekStrip(getActiveProfile());
});
document.getElementById("next-week-btn").addEventListener("click", () => {
  weekOffset += 1;
  renderWeekStrip(getActiveProfile());
});

document.getElementById("profile-age-input").addEventListener("input", e => {
  const val = parseFloat(e.target.value);
  if (!Number.isNaN(val)) {
    const group = val >= 7 ? "big" : "little";
    document.getElementById("profile-group-input").value = group;
    updateProfileNamePlaceholder(group);
  }
});

document.getElementById("profile-group-input").addEventListener("change", e => {
  updateProfileNamePlaceholder(e.target.value);
});

document.getElementById("profile-form").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("profile-name-input").value.trim();
  const age = parseFloat(document.getElementById("profile-age-input").value) || 5;
  const ageGroup = document.getElementById("profile-group-input").value;
  if (!name) return;

  if (editingProfileId) {
    const p = state.profiles.find(item => item.id === editingProfileId);
    if (p) {
      p.name = name;
      p.age = age;
      p.ageGroup = ageGroup;
      p.characterId = selectedCharacterId;
      p.color = selectedProfileColor;
    }
    showToast(`${name} profili güncellendi!`);
  } else {
    const newProfile = {
      id: uid("prof"),
      name,
      age,
      ageGroup,
      characterId: selectedCharacterId,
      color: selectedProfileColor,
      tasks: DEFAULT_TASKS[ageGroup].map(t => ({ ...t, id: uid("task") })),
      rewards: DEFAULT_REWARDS[ageGroup].map(r => ({ ...r, id: uid("rew") })),
      completions: {},
      spentStars: 0
    };
    state.profiles.push(newProfile);
    state.activeProfileId = newProfile.id;
    showToast(`Hoş geldin ${name}! 🎉`);
  }
  saveState();
  closeModal("profile-modal");
  render();
});

document.getElementById("delete-profile-btn").addEventListener("click", () => {
  if (!editingProfileId || state.profiles.length <= 1) return;
  state.profiles = state.profiles.filter(p => p.id !== editingProfileId);
  if (state.activeProfileId === editingProfileId) {
    state.activeProfileId = state.profiles[0].id;
  }
  saveState();
  closeModal("profile-modal");
  showToast("Profil silindi.");
  render();
});

document.getElementById("task-form").addEventListener("submit", e => {
  e.preventDefault();
  const profile = getActiveProfile();
  const title = document.getElementById("task-title-input").value.trim();
  const period = document.getElementById("task-period-input").value;
  const stars = parseInt(document.getElementById("task-stars-input").value, 10) || 1;
  if (!title) return;

  if (editingTaskId) {
    const t = profile.tasks.find(item => item.id === editingTaskId);
    if (t) {
      t.title = title;
      t.period = period;
      t.stars = stars;
      t.emoji = selectedTaskEmoji;
    }
    showToast("Görev güncellendi!");
  } else {
    profile.tasks.push({ id: uid("task"), title, period, stars, emoji: selectedTaskEmoji });
    showToast("Yeni görev eklendi! ⭐");
  }
  saveState();
  closeModal("task-modal");
  render();
});

document.getElementById("delete-task-btn").addEventListener("click", () => {
  const profile = getActiveProfile();
  if (!editingTaskId) return;
  profile.tasks = profile.tasks.filter(t => t.id !== editingTaskId);
  saveState();
  closeModal("task-modal");
  showToast("Görev silindi.");
  render();
});

document.getElementById("reward-form").addEventListener("submit", e => {
  e.preventDefault();
  const profile = getActiveProfile();
  const title = document.getElementById("reward-title-input").value.trim();
  const cost = Math.max(1, parseInt(document.getElementById("reward-cost-input").value, 10) || 5);
  if (!title) return;

  profile.rewards.push({ id: uid("rew"), title, cost, emoji: selectedRewardEmoji });
  saveState();
  closeModal("reward-modal");
  showToast("Yeni ödül eklendi! 🎁");
  render();
});

// Sekme geçişleri
document.querySelectorAll(".main-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    activeTab = tab.dataset.tab;
    document.querySelectorAll(".main-tab").forEach(t => {
      const on = t.dataset.tab === activeTab;
      t.classList.toggle("active", on);
      t.setAttribute("aria-selected", String(on));
    });
    document.getElementById("tab-tasks").classList.toggle("active", activeTab === "tasks");
    document.getElementById("tab-rewards").classList.toggle("active", activeTab === "rewards");
    render();
  });
});

document.querySelectorAll(".sub-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    activeSubTab = tab.dataset.subtab;
    document.querySelectorAll(".sub-tab").forEach(t => {
      t.classList.toggle("active", t.dataset.subtab === activeSubTab);
    });
    document.getElementById("random-result").classList.add("hidden");
    renderRewardsTab(getActiveProfile());
  });
});

// Modal kapatma
document.querySelectorAll("[data-close]").forEach(btn => {
  btn.addEventListener("click", () => closeModal(btn.dataset.close));
});
document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
  backdrop.addEventListener("click", e => {
    if (e.target === backdrop) backdrop.classList.add("hidden");
  });
});

// Başlat
render();
