// V3 Pro Esports Platform Layer for SKY PULSE · Cloud9 Arena
// Multi-language i18n (EN/VI/KR/JP/CN), Pro Auth & Player Profile Drawer, AAA Hero Banner, Notifications, Live 4v4 Simulated Arena

import { TournamentArenaSim } from "./arena-sim.js?v=53";
import { translateFullDOM } from "./i18n-dom.js?v=53";

const I18N = {
  en: {
    tickerLive: "LIVE · CLOUD9 × JETBRAINS HACKATHON 2026",
    tickerPatch: "EVENT BOOTH ARENA · 45s REFLEX GAUNTLET",
    switchApp: "⚔ Switch to StratOS Draft",
    brandSub: "Cloud9 Live Event Mini-Game · 45s Reflex Challenge",
    soundBtn: "🔊 Sound ON",
    qrBtn: "📱 Booth QR",
    signInBtn: "Sign In",
    heroEyebrow: "OFFICIAL CLOUD9 LIVE EVENT MINI-GAME · 2026",
    heroTitle: "SKY PULSE · <span>CYBER-VALKYRIE</span> ARENA",
    heroDesc: "Pilot the Cloud9 Cyber-Valkyrie Mecha with auto-firing twin plasma blasters. Chain Sky Orbs, activate Slow-Mo Overcharge, toggle 1×/1.5×/2× combat speed, and top the local booth leaderboard (saved in your browser).",
    heroCtaPlay: "▶ Jump Into 45s Match",
    heroCtaQr: "📱 Open Booth QR",
    heroCtaProfile: "👤 Player Profile",
    hideBanner: "Hide Banner",
    teleTitle: "Live Combat Telemetry",
    lbTitle: "Live Booth Leaderboard",
    lbSub: "Top scores at today's Cloud9 Fan Arena (persisted locally for kiosk mode)",
    phaseTitle: "Match Phases",
    playBtn: "PLAY 45s MATCH →",
    notifTitle: "Arena Events & Booth Feed",
    notifClear: "Mark all read",
    authTitle: "Cloud9 Arena Fan & Pro ID",
    tabSignIn: "Sign In",
    tabSignUp: "Create Account",
    submitSignIn: "Sync Gamertag & Enter →",
    footerCopy: "SKY PULSE · Cloud9 Event Arena · Built with JetBrains WebStorm + HTML5 Canvas",
  },
  vi: {
    tickerLive: "TRỰC TIẾP · GIẢI CLOUD9 × JETBRAINS 2026",
    tickerPatch: "SÀN ĐẤU SỰ KIỆN · THỬ THÁCH PHẢN XẠ 45 GIÂY",
    switchApp: "⚔ Sang StratOS Cấm Chọn 5v5",
    brandSub: "Mini-Game Sự Kiện Cloud9 · Chiến Đấu Mecha 45 Giây",
    soundBtn: "🔊 Âm Thanh BẬT",
    qrBtn: "📱 Mã QR Booth",
    signInBtn: "Đăng Nhập",
    heroEyebrow: "GAME SỰ KIỆN CHÍNH THỨC CLOUD9 · 2026",
    heroTitle: "SKY PULSE · ĐẤU TRƯỜNG <span>MECHA VALKYRIE</span>",
    heroDesc: "Điều khiển chiến cơ Cyber-Valkyrie có súng plasma đôi tự động tiêu diệt Drone địch. Ăn cầu năng lượng nhân combo, bật làm chậm Overcharge, tua tốc độ 1×/1.5×/2× và leo top bảng xếp hạng.",
    heroCtaPlay: "▶ Vào Trận 45 Giây Ngay",
    heroCtaQr: "📱 Mở Mã QR Kiosk",
    heroCtaProfile: "👤 Hồ Sơ Người Chơi",
    hideBanner: "Ẩn Banner",
    teleTitle: "Chỉ Số Công · Thủ · Thắng",
    lbTitle: "Bảng Xếp Hạng Sự Kiện",
    lbSub: "Điểm cao tại Cloud9 Fan Arena hôm nay (lưu trực tiếp chế độ Kiosk)",
    phaseTitle: "Các Giai Đoạn Trận Đấu",
    playBtn: "BẮT ĐẦU TRẬN 45s →",
    notifTitle: "Sự Kiện Đấu Trường & Thông Báo",
    notifClear: "Đã đọc tất cả",
    authTitle: "Tài Khoản Người Chơi Cloud9",
    tabSignIn: "Đăng Nhập",
    tabSignUp: "Đăng Ký Mới",
    submitSignIn: "Đồng Bộ Tên & Vào Game →",
    footerCopy: "SKY PULSE · Cloud9 Event Arena · Phát triển bằng JetBrains WebStorm + HTML5 Canvas",
  },
  kr: {
    tickerLive: "LIVE · CLOUD9 × JETBRAINS 해커톤 2026",
    tickerPatch: "이벤트 부스 아레나 · 45초 반사 신경 챌린지",
    switchApp: "⚔ StratOS 밴픽 스튜디오",
    brandSub: "Cloud9 라이브 이벤트 미니게임 · 45초 챌린지",
    soundBtn: "🔊 사운드 ON",
    qrBtn: "📱 부스 QR",
    signInBtn: "로그인",
    heroEyebrow: "공식 CLOUD9 라이브 이벤트 게임 · 2026",
    heroTitle: "SKY PULSE · <span>사이버 발키리</span> 아레나",
    heroDesc: "자동 플라즈마 블래스터를 장착한 Cyber-Valkyrie 메카를 조종해 적 드론을 격파하고 1×/1.5×/2× 배속 전투로 부스 리더보드 1위에 도전하세요.",
    heroCtaPlay: "▶ 45초 매치 시작",
    heroCtaQr: "📱 부스 QR 열기",
    heroCtaProfile: "👤 플레이어 프로필",
    hideBanner: "배너 숨기기",
    teleTitle: "실시간 전투 텔레메트리",
    lbTitle: "라이브 부스 리더보드",
    lbSub: "오늘의 Cloud9 팬 아레나 최고 점수 기록",
    phaseTitle: "매치 페이즈",
    playBtn: "45초 매치 플레이 →",
    notifTitle: "아레나 이벤트 알림",
    notifClear: "모두 읽음",
    authTitle: "Cloud9 아레나 플레이어 ID",
    tabSignIn: "로그인",
    tabSignUp: "회원가입",
    submitSignIn: "게이머태그 동기화 →",
    footerCopy: "SKY PULSE · Cloud9 Event Arena · JetBrains WebStorm + HTML5 Canvas",
  },
  jp: {
    tickerLive: "LIVE · CLOUD9 × JETBRAINS ハッカソン 2026",
    tickerPatch: "イベントブース · 45秒リフレックスチャレンジ",
    switchApp: "⚔ StratOS ドラフトへ",
    brandSub: "Cloud9 ライブイベントミニゲーム · 45秒チャレンジ",
    soundBtn: "🔊 サウンド ON",
    qrBtn: "📱 ブースQR",
    signInBtn: "ログイン",
    heroEyebrow: "公式 CLOUD9 ライブイベントゲーム · 2026",
    heroTitle: "SKY PULSE · <span>サイバーヴァルキリー</span>",
    heroDesc: "オートプラズマ砲搭載のCyber-Valkyrieメカを操作し、1×/1.5×/2×スピード切替で敵ドローンを撃破してブースランキング首位を目指せ。",
    heroCtaPlay: "▶ 45秒マッチ開始",
    heroCtaQr: "📱 ブースQR表示",
    heroCtaProfile: "👤 プロフィール",
    hideBanner: "バナー非表示",
    teleTitle: "リアルタイム戦闘テレメトリ",
    lbTitle: "ライブブースランキング",
    lbSub: "本日のCloud9ファンアリーナ上位スコア",
    phaseTitle: "マッチフェーズ",
    playBtn: "45秒マッチ開始 →",
    notifTitle: "アリーナイベント通知",
    notifClear: "すべて既読",
    authTitle: "Cloud9 アリーナ プレイヤーID",
    tabSignIn: "ログイン",
    tabSignUp: "アカウント作成",
    submitSignIn: "ゲーマータグ同期 →",
    footerCopy: "SKY PULSE · Cloud9 Event Arena · JetBrains WebStorm + HTML5 Canvas",
  },
  cn: {
    tickerLive: "直播 · CLOUD9 × JETBRAINS 黑客松 2026",
    tickerPatch: "线下展台竞技场 · 45秒极限反应挑战",
    switchApp: "⚔ 切换 StratOS 禁选台",
    brandSub: "Cloud9 线下赛事小游戏 · 45秒机甲对决",
    soundBtn: "🔊 音效 开",
    qrBtn: "📱 展台二维码",
    signInBtn: "登录账号",
    heroEyebrow: "CLOUD9 官方赛事互动游戏 · 2026",
    heroTitle: "SKY PULSE · <span>赛博女武神</span> 竞技场",
    heroDesc: "驾驶搭载自动双管等离子炮的赛博女武神机甲，击毁敌方无人机、触发子弹时间超载，支持 1×/1.5×/2× 战斗变速并冲击排行榜。",
    heroCtaPlay: "▶ 立即开启45秒对局",
    heroCtaQr: "📱 打开展台二维码",
    heroCtaProfile: "👤 玩家档案",
    hideBanner: "隐藏横幅",
    teleTitle: "实时攻防与胜率遥测",
    lbTitle: "展台实时排行榜",
    lbSub: "今日 Cloud9 粉丝竞技场最高分记录",
    phaseTitle: "对局阶段",
    playBtn: "开始 45秒 对局 →",
    notifTitle: "竞技场赛事通知",
    notifClear: "全部已读",
    authTitle: "Cloud9 竞技场玩家账号",
    tabSignIn: "登录",
    tabSignUp: "注册新账号",
    submitSignIn: "同步游戏ID并进入 →",
    footerCopy: "SKY PULSE · Cloud9 Event Arena · 由 JetBrains WebStorm + HTML5 Canvas 驱动",
  },
};

const STORAGE_USER = "c9_skypulse_user_v3";
const STORAGE_LANG = "c9_skypulse_lang_v3";

function showToast(msg) {
  const el = document.getElementById("pro-toast");
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(window.__spToast);
  window.__spToast = setTimeout(() => { el.hidden = true; }, 2800);
}

function getUser() {
  try { return JSON.parse(localStorage.getItem(STORAGE_USER) || "null"); } catch { return null; }
}
function setUser(u) {
  if (u) localStorage.setItem(STORAGE_USER, JSON.stringify(u));
  else localStorage.removeItem(STORAGE_USER);
}

function applyLang(lang) {
  const t = I18N[lang] || I18N.en;
  localStorage.setItem(STORAGE_LANG, lang);
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (t[key]) {
      if (key === "heroTitle") el.innerHTML = t[key];
      else el.textContent = t[key];
    }
  });
  renderAuthButton();
  if (typeof window.__renderSpAcademy === "function") window.__renderSpAcademy();
  translateFullDOM(lang);
}

function renderAuthButton() {
  const btn = document.getElementById("btn-auth-open");
  if (!btn) return;
  const user = getUser();
  const lang = localStorage.getItem(STORAGE_LANG) || "en";
  const t = I18N[lang] || I18N.en;
  if (user) {
    const initials = (user.name || "C9").slice(0, 2).toUpperCase();
    btn.innerHTML = `<span class="auth-avatar">${initials}</span><span>${user.name}</span>`;
    const tagInput = document.getElementById("player-tag");
    if (tagInput) tagInput.value = user.name.slice(0, 14);
  } else {
    btn.innerHTML = `👤 <span>${t.signInBtn}</span>`;
  }
}

function renderProfileDrawer() {
  const user = getUser();
  if (!user) return;
  document.getElementById("pd-avatar").textContent = (user.name || "C9").slice(0, 2).toUpperCase();
  document.getElementById("pd-name").textContent = user.name;
  document.getElementById("pd-role").textContent = `${user.role} · ${user.provider} · ARENA PASS`;
}

function initPlatform() {
  // 1. Language selector
  const langSelect = document.getElementById("lang-select");
  const savedLang = localStorage.getItem(STORAGE_LANG) || "en";
  if (langSelect) {
    langSelect.value = savedLang;
    langSelect.addEventListener("change", () => {
      applyLang(langSelect.value);
      showToast(`🌐 Language switched to ${langSelect.options[langSelect.selectedIndex].text}`);
    });
  }
  applyLang(savedLang);

  // 2. Notifications
  const notifBtn = document.getElementById("btn-notif");
  const notifPop = document.getElementById("notif-popover");
  const notifBadge = document.getElementById("notif-badge");
  notifBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    notifPop.hidden = !notifPop.hidden;
  });
  document.getElementById("btn-notif-clear")?.addEventListener("click", () => {
    if (notifBadge) notifBadge.hidden = true;
    notifPop.hidden = true;
    showToast("✓ All arena alerts marked as read");
  });
  document.addEventListener("click", (e) => {
    if (notifPop && !notifPop.hidden && !notifPop.contains(e.target) && e.target !== notifBtn) {
      notifPop.hidden = true;
    }
  });

  // 3. Hero banner actions
  document.getElementById("hero-close")?.addEventListener("click", () => {
    document.getElementById("hero-banner")?.classList.add("collapsed");
  });
  document.getElementById("hero-cta-play")?.addEventListener("click", () => {
    document.getElementById("btn-play")?.click();
    document.getElementById("game-canvas")?.scrollIntoView({ behavior: "smooth", block: "center" });
  });
  document.getElementById("hero-cta-qr")?.addEventListener("click", () => {
    document.getElementById("btn-qr")?.click();
  });
  document.getElementById("hero-cta-profile")?.addEventListener("click", () => {
    document.getElementById("btn-auth-open")?.click();
  });

  // 4. Auth Modal & Profile Drawer
  const authModal = document.getElementById("auth-modal");
  const drawer = document.getElementById("profile-drawer-backdrop");
  document.getElementById("btn-auth-open")?.addEventListener("click", () => {
    if (getUser()) {
      renderProfileDrawer();
      drawer.hidden = false;
    } else {
      authModal.hidden = false;
    }
  });
  document.getElementById("pm-close")?.addEventListener("click", () => { authModal.hidden = true; });
  authModal?.addEventListener("click", (e) => { if (e.target === authModal) authModal.hidden = true; });

  document.querySelectorAll(".pm-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".pm-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
    });
  });

  document.querySelectorAll(".sso-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const provider = btn.dataset.sso;
      const user = {
        name: provider === "Riot ID" ? "C9_CHRIS" : provider === "JetBrains" ? "JB_PILOT" : "SKY_CHRIS",
        role: "Challenger Pilot",
        provider,
      };
      setUser(user);
      authModal.hidden = true;
      renderAuthButton();
      showToast(`✓ Signed in as ${user.name} via ${provider}`);
    });
  });

  document.getElementById("pm-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = (document.getElementById("auth-name")?.value || "C9_CHRIS").trim().toUpperCase();
    const role = document.getElementById("auth-role")?.value || "Cloud9 Fan";
    setUser({ name, role, provider: "Cloud9 Arena ID" });
    authModal.hidden = true;
    renderAuthButton();
    showToast(`✓ Gamertag ${name} synced to Arena!`);
  });

  document.getElementById("pd-close")?.addEventListener("click", () => { drawer.hidden = true; });
  drawer?.addEventListener("click", (e) => { if (e.target === drawer) drawer.hidden = true; });
  document.getElementById("pd-logout")?.addEventListener("click", () => {
    setUser(null);
    drawer.hidden = true;
    renderAuthButton();
    showToast("Signed out of Sky Pulse Arena");
  });

  document.getElementById("footer-jb-btn")?.addEventListener("click", () => {
    showToast("⚡ Built with JetBrains WebStorm + HTML5 Canvas 60fps + Web Audio Synth");
  });

  // 5. Live 4v4 Simulated Battle Arena + Mode Switcher + 5 Elemental Themes + Pilot Training Academy
  const applyArenaTheme = (num) => {
    document.body.classList.remove("theme-a1", "theme-a2", "theme-a3", "theme-a4", "theme-a5");
    document.body.classList.add(`theme-a${num}`);
    document.querySelectorAll(".at-pill").forEach((p) => p.classList.toggle("active", Number(p.dataset.atheme) === num));
  };
  document.querySelectorAll(".at-pill").forEach((p) => {
    p.addEventListener("click", () => applyArenaTheme(Number(p.dataset.atheme) || 1));
  });
  applyArenaTheme(1);

  const simCanvas = document.getElementById("sim-canvas");
  const simWrap = document.getElementById("sim-stage-wrap");
  const playWrap = document.getElementById("play-stage-wrap");
  const trainWrap = document.getElementById("train-stage-wrap");
  const tabSim = document.getElementById("tab-mode-sim");
  const tabPlay = document.getElementById("tab-mode-play");
  const tabTrain = document.getElementById("tab-mode-train");

  if (simCanvas && simWrap && playWrap) {
    const sim = new TournamentArenaSim(simCanvas, {
      selBlue: document.getElementById("sim-sel-blue"),
      selRed: document.getElementById("sim-sel-red"),
      btnPlay: document.getElementById("sim-btn-play"),
      clock: document.getElementById("sim-clock"),
      score: document.getElementById("sim-score"),
      wpBlue: document.getElementById("sim-wp-blue"),
      wpRed: document.getElementById("sim-wp-red"),
      wpBarBlue: document.getElementById("sim-wp-bar-blue"),
      wpBarRed: document.getElementById("sim-wp-bar-red"),
      killFeed: document.getElementById("sim-kill-feed"),
    });

    const switchMode = (mode, pushHash = true) => {
      if (!["sim", "play", "train"].includes(mode)) mode = "sim";
      simWrap.hidden = mode !== "sim";
      playWrap.hidden = mode !== "play";
      if (trainWrap) trainWrap.hidden = mode !== "train";
      tabSim?.classList.toggle("active", mode === "sim");
      tabPlay?.classList.toggle("active", mode === "play");
      tabTrain?.classList.toggle("active", mode === "train");
      if (pushHash && location.hash !== `#${mode}`) history.replaceState(null, "", `#${mode}`);
      if (mode === "sim") sim.start();
      else sim.stop();
    };
    window.addEventListener("hashchange", () => {
      const h = location.hash.replace(/^#/, "");
      if (["sim", "play", "train"].includes(h)) switchMode(h, false);
    });

    tabSim?.addEventListener("click", () => switchMode("sim"));
    tabPlay?.addEventListener("click", () => switchMode("play"));
    tabTrain?.addEventListener("click", () => switchMode("train"));

    // Interactive Pilot Training Academy
    let spXp = Number(localStorage.getItem("c9_sp_xp_v4") || "40");
    let spMod = "controls";
    const addSpXp = (pts, msg) => {
      spXp = Math.min(300, spXp + pts);
      localStorage.setItem("c9_sp_xp_v4", String(spXp));
      const f = document.getElementById("sp-xp-fill");
      const v = document.getElementById("sp-xp-val");
      const r = document.getElementById("sp-xp-rank");
      if (f) f.style.width = `${Math.max(10, Math.round((spXp / 300) * 100))}%`;
      if (v) v.textContent = `${spXp} / 300 XP`;
      if (r) r.textContent = spXp >= 240 ? "RANK: CHALLENGER PILOT" : spXp >= 130 ? "RANK: ACE VALKYRIE" : "RANK: ROOKIE PILOT";
      showToast(`🎓 +${pts} XP · ${msg}`);
    };

    const SP_ACADEMY = {
      en: {
        m1H: "🕹️ Module 1 · Cyber-Valkyrie Flight & Sky Dash Mastery", m1S: "Click steps to expand",
        s1T: "Step 1 · Orbit Micro-Dodging Around Center", s1B: "Never hug arena corners. Fly in smooth figure-8 loops around center so your twin Auto-Blasters maintain constant lock on incoming Crimson Drones.",
        s2T: "Step 2 · Emergency Spacebar Sky Dash", s2B: "Press Spacebar (or tap ⚡ SKY DASH) to blink through Crimson waves and preserve your x8 combo streak.",
        q: "🧪 PILOT QUIZ (+60 XP): What happens when you collect an Overcharge Ring?",
        opts: ["A) Resets Combo to x1", "B) 4s Slow-Mo + Magnet Pull + Shield", "C) Ends Match Early"],
        ok: "✅ Spot on! Overcharge gives 4s Slow-Mo + Magnet Pull + Shield.", no: "❌ Try again! Overcharge activates Slow-Mo, Magnet Pull, and Shield.",
        m2H: "⚡ Module 2 · Reaching 8,500+ Points (x8 Combo Blueprint)", m2S: "Timing guide",
        c1: "Chain 6 Sky Orbs cleanly without taking a hit to lock x6–x8 multiplier early.",
        c2: "Grab Overcharge Rings to magnet-pull entire clusters while Auto-Blasters farm +120 KO bonuses.",
        c3: "Prioritize Gold Clutch Stars (+350 × 8 = +2,800 per star!) during Sky's The Limit phase.",
        m3H: "🤖 Module 3 · 4v4 Simulated Squad Roles & Ultimates", m3S: "Understand your AI squad",
        r1: "High HP frontline with Aegis Slam — absorbs enemy railgun volleys.",
        r2: "Backline Plasma Barrage & Railgun Beam DPS carries.",
        r3: "Casts Pulse Shield (+160 AOE Shield) across all surviving squadmates every 5s.",
        goSim: "🏆 Watch 4v4 Squads Live →",
        m4H: "🚀 Module 4 · 2× Hyper Speed Booth Finals", m4S: "Pro reflex drill",
        f1T: "Switch 1× → 1.5× → 2× Live Mid-Match", f1B: "Use the speed pills on the bottom bar to train reaction speed at 2× tempo before competing at live Cloud9 booth tournaments.",
        goPlay: "🎮 Launch 45s Reflex Practice →",
      },
      vi: {
        m1H: "🕹️ Mục 1 · Làm Chủ Bay Lượn & Lướt Né Sky Dash", m1S: "Bấm từng bước để xem chi tiết",
        s1T: "Bước 1 · Bay Vòng Số 8 Quanh Tâm Đấu Trường", s1B: "Không ép sát góc màn hình. Hãy bay vòng số 8 mượt quanh tâm để súng Plasma đôi tự khóa mục tiêu liên tục vào Drone Đỏ.",
        s2T: "Bước 2 · Lướt Né Khẩn Cấp Bằng Phím Space", s2B: "Nhấn Space (hoặc nút ⚡ LƯỚT TỐC ĐỘ) để lướt xuyên qua làn đạn địch và giữ nguyên chuỗi combo x8.",
        q: "🧪 BÀI QUIZ (+60 XP): Điều gì xảy ra khi bạn ăn Vòng Quá Tải (Overcharge Ring)?",
        opts: ["A) Mất chuỗi combo về x1", "B) 4 giây Làm Chậm + Hút Cầu + Khiên Bảo Vệ", "C) Kết thúc trận sớm"],
        ok: "✅ Chính xác! Vòng Quá Tải kích hoạt 4 giây Làm Chậm + Hút Cầu + Khiên Bảo Vệ.", no: "❌ Chưa đúng! Vòng Quá Tải cho Làm Chậm, Hút Cầu và Khiên. Thử lại đáp án B!",
        m2H: "⚡ Mục 2 · Công Thức Đạt 8.500+ Điểm (Chuỗi Combo x8)", m2S: "Hướng dẫn theo mốc thời gian",
        c1: "Ăn liên tiếp 6 Cầu Năng Lượng không dính đòn để lên nhanh hệ số x6–x8 ngay 15 giây đầu.",
        c2: "Ăn Vòng Quá Tải để hút trọn cụm cầu trong lúc súng tự động bắn hạ Drone lấy +120 điểm.",
        c3: "Ưu tiên ăn Sao Vàng (+350 × 8 = +2.800 điểm mỗi ngôi sao!) ở 15 giây cuối.",
        m3H: "🤖 Mục 3 · Vai Trò 4 Chiến Cơ Trong Sàn Đấu Giả Lập 4v4", m3S: "Hiểu rõ đội hình AI",
        r1: "Tuyến trước máu cao có chiêu Aegis Slam hứng toàn bộ đạn của đối thủ.",
        r2: "Cặp sát thương chủ lực tuyến sau với Plasma Barrage và tia Railgun tầm xa.",
        r3: "Bật Khiên Năng Lượng (+160 giáp diện rộng) cho toàn đội mỗi 5 giây.",
        goSim: "🏆 Xem Sàn Đấu 4v4 Trực Tiếp →",
        m4H: "🚀 Mục 4 · Luyện Phản Xạ Chế Độ Siêu Tốc 2×", m4S: "Bài tập thi đấu sự kiện",
        f1T: "Chuyển Tốc Độ 1× → 1.5× → 2× Ngay Trong Trận", f1B: "Dùng thanh tốc độ phía dưới sàn đấu để tập phản xạ ở tốc độ 2× trước khi thi đấu tranh hạng tại Booth sự kiện Cloud9.",
        goPlay: "🎮 Vào Tự Chơi Thực Hành 45s →",
      },
      cn: {
        m1H: "🕹️ 模块 1 · 赛博女武神飞行与冲刺精通", m1S: "点击步骤展开详情",
        s1T: "第 1 步 · 围绕场地中心 8 字微操走位", s1B: "切忌贴边卡角。围绕场地中心做平滑 8 字走位，让双管自动等离子炮持续锁定来袭红色无人机。",
        s2T: "第 2 步 · 空格键紧急极速冲刺", s2B: "按下空格键（或点击 ⚡ 极速冲刺）穿透敌方弹幕，稳保 x8 连击不断。",
        q: "🧪 机甲测验 (+60 XP)：拾取超载环 (Overcharge Ring) 会触发什么效果？",
        opts: ["A) 连击重置为 x1", "B) 4秒子弹时间 + 磁力吸附 + 能量护盾", "C) 提前结束对局"],
        ok: "✅ 完全正确！超载环提供 4 秒子弹时间、磁力吸附与无敌护盾。", no: "❌ 再试一次！超载环会激活子弹时间、磁力吸附与护盾，请选择 B！",
        m2H: "⚡ 模块 2 · 冲击 8,500+ 高分秘籍 (x8 连击蓝图)", m2S: "分阶段得分节奏",
        c1: "前 15 秒无伤连续拾取 6 颗能量球，迅速叠满 x6–x8 倍率。",
        c2: "拾取超载环磁吸整片能量球，同时自动双炮击毁无人机赚取 +120 额外分。",
        c3: "最后 15 秒优先抢夺金色决胜星（每颗 +350 × 8 = +2,800 分！）。",
        m3H: "🤖 模块 3 · 4v4 模拟竞技场机甲分工与大招", m3S: "了解你的 AI 战队",
        r1: "高血量前排先锋，释放圣盾猛击吸收敌方火力。",
        r2: "后排双核输出，释放等离子弹幕与超远电磁炮。",
        r3: "每 5 秒为全队施加 +160 群体脉冲护盾。",
        goSim: "🏆 观看 4v4 实时模拟对战 →",
        m4H: "🚀 模块 4 · 2× 极速展台决赛特训", m4S: "职业反应训练",
        f1T: "局内实时切换 1× → 1.5× → 2× 速度", f1B: "利用底部变速按钮在 2× 极速模式下磨炼反应神经，制霸 Cloud9 线下展台排行榜。",
        goPlay: "🎮 开启 45秒 手动实战训练 →",
      },
      kr: {
        m1H: "🕹️ 모듈 1 · 사이버 발키리 비행 및 스카이 대시", m1S: "단계를 클릭해 펼쳐보세요",
        s1T: "1단계 · 중앙 8자 궤도 마이크로 회피", s1B: "구석에 몰리지 말고 중앙을 중심으로 8자 기동을 유지해 자동 플라즈마 포가 드론을 계속 조준하게 하세요.",
        s2T: "2단계 · 스페이스바 긴급 스카이 대시", s2B: "스페이스바(또는 ⚡ 스카이 대시)로 위험 구간을 돌파해 x8 콤보를 유지하세요.",
        q: "🧪 파일럿 퀴즈 (+60 XP): 오버차지 링을 획득하면 어떤 효과가 발동되나요?",
        opts: ["A) 콤보 x1 초기화", "B) 4초 슬로우모션 + 자석 + 보호막", "C) 경기 조기 종료"],
        ok: "✅ 정답입니다! 4초 슬로우모션 + 자석 + 보호막이 동시 발동됩니다.", no: "❌ 다시 시도해보세요! 정답은 B입니다.",
        m2H: "⚡ 모듈 2 · 8,500점 돌파 x8 콤보 공식", m2S: "타이밍 가이드",
        c1: "초반 15초 동안 피격 없이 오브 6개를 연속 획득해 x8 배율을 확보하세요.",
        c2: "오버차지 링으로 오브를 한 번에 끌어당기며 +120 KO 보너스를 쌓으세요.",
        c3: "마지막 15초 골드 클러치 스타(+350×8)를 최우선으로 노리세요.",
        m3H: "🤖 모듈 3 · 4v4 스쿼드 역할 및 궁극기", m3S: "AI 팀 구성 이해",
        r1: "높은 체력의 선봉대로 적 화력을 흡수합니다.",
        r2: "후방 플라즈마 폭격 및 레일건 메인 딜러 조합입니다.",
        r3: "5초마다 아군 전체에 +160 펄스 보호막을 부여합니다.",
        goSim: "🏆 4v4 시뮬레이션 관전 →",
        m4H: "🚀 모듈 4 · 2× 하이퍼 스피드 결승 훈련", m4S: "프로 반사신경 드릴",
        f1T: "경기 중 1× → 1.5× → 2× 실시간 배속", f1B: "하단 배속 버튼으로 2× 속도에서 반응 속도를 단련하세요.",
        goPlay: "🎮 45초 직접 플레이 시작 →",
      },
      jp: {
        m1H: "🕹️ モジュール 1 · 飛行操作とスカイダッシュ習得", m1S: "ステップをクリックして展開",
        s1T: "Step 1 · 中央8の字マイクロ回避", s1B: "端に寄らず中央付近を8の字に飛ぶことで、オートプラズマ砲が常に敵ドローンをロックオンします。",
        s2T: "Step 2 · スペースキー緊急スカイダッシュ", s2B: "スペースキー（または⚡ボタン）で敵の波をすり抜けx8コンボを維持しましょう。",
        q: "🧪 パイロットクイズ (+60 XP): オーバーチャージリング取得時の効果は？",
        opts: ["A) コンボがx1に戻る", "B) 4秒スロー＋磁石吸引＋シールド", "C) 試合が即終了"],
        ok: "✅ 正解！4秒スローモーション＋磁石吸引＋シールドが発動します。", no: "❌ 惜しい！正解はBです。",
        m2H: "⚡ モジュール 2 · 8,500点突破 x8コンボ設計図", m2S: "タイミングガイド",
        c1: "序盤15秒で被弾せずオーブを6連続取得しx8倍率を確立。",
        c2: "オーバーチャージで密集オーブを回収しつつ+120 KOボーナスを獲得。",
        c3: "終盤15秒はゴールドスター(+350×8)を最優先で狙います。",
        m3H: "🤖 モジュール 3 · 4v4部隊ロールとアルティメット", m3S: "AI部隊の役割",
        r1: "高HP前衛タンク。敵の集中砲火を受け止めます。",
        r2: "後衛のプラズマ連射＆レールガン高火力アタッカー。",
        r3: "5秒ごとに味方全員へ+160パルスシールドを付与。",
        goSim: "🏆 4v4 シミュレーションを観戦 →",
        m4H: "🚀 モジュール 4 · 2× ハイパースピード決勝訓練", m4S: "プロ反射訓練",
        f1T: "1× → 1.5× → 2× リアルタイム変速", f1B: "下部スピードボタンで2×速度の反射神経を鍛えましょう。",
        goPlay: "🎮 45秒モードで実践練習 →",
      },
    };

    const renderSpAcademy = () => {
      const stage = document.getElementById("sp-mod-detail");
      if (!stage) return;
      document.querySelectorAll("#sp-academy-modules .mod-card").forEach((c) => c.classList.toggle("active", c.dataset.spmod === spMod));
      const L = SP_ACADEMY[localStorage.getItem(STORAGE_LANG) || "en"] || SP_ACADEMY.en;
      if (spMod === "controls") {
        stage.innerHTML = `
          <div class="md-head"><h4>${L.m1H}</h4><span>${L.m1S}</span></div>
          <div class="step-cards">
            <div class="step-accordion">
              <button class="step-acc-btn" type="button"><span>${L.s1T}</span><span>▾</span></button>
              <div class="step-acc-body">${L.s1B}</div>
            </div>
            <div class="step-accordion">
              <button class="step-acc-btn" type="button"><span>${L.s2T}</span><span>▸</span></button>
              <div class="step-acc-body" hidden>${L.s2B}</div>
            </div>
          </div>
          <div class="drill-box">
            <strong>${L.q}</strong>
            <div class="drill-opts">
              <button class="drill-opt-btn" data-ans="wrong" type="button">${L.opts[0]}</button>
              <button class="drill-opt-btn" data-ans="correct" type="button">${L.opts[1]}</button>
              <button class="drill-opt-btn" data-ans="wrong" type="button">${L.opts[2]}</button>
            </div>
            <div id="sp-quiz-fb" class="drill-feedback"></div>
          </div>`;
      } else if (spMod === "combo") {
        stage.innerHTML = `
          <div class="md-head"><h4>${L.m2H}</h4><span>${L.m2S}</span></div>
          <div class="step-cards">
            <label class="check-item"><input type="checkbox" class="sp-chk" /><div><strong>[0–15s]</strong><span>${L.c1}</span></div></label>
            <label class="check-item"><input type="checkbox" class="sp-chk" /><div><strong>[15–30s]</strong><span>${L.c2}</span></div></label>
            <label class="check-item"><input type="checkbox" class="sp-chk" /><div><strong>[30–45s]</strong><span>${L.c3}</span></div></label>
          </div>`;
      } else if (spMod === "squad") {
        stage.innerHTML = `
          <div class="md-head"><h4>${L.m3H}</h4><span>${L.m3S}</span></div>
          <div class="step-cards">
            <label class="check-item"><input type="checkbox" class="sp-chk" /><div><strong>[VANGUARD]</strong><span>${L.r1}</span></div></label>
            <label class="check-item"><input type="checkbox" class="sp-chk" /><div><strong>[STRIKER + SNIPER]</strong><span>${L.r2}</span></div></label>
            <label class="check-item"><input type="checkbox" class="sp-chk" /><div><strong>[SUPPORT]</strong><span>${L.r3}</span></div></label>
          </div>
          <button class="sim-btn primary" id="sp-go-sim" type="button" style="width:fit-content;">${L.goSim}</button>`;
      } else {
        stage.innerHTML = `
          <div class="md-head"><h4>${L.m4H}</h4><span>${L.m4S}</span></div>
          <div class="step-cards">
            <div class="step-accordion">
              <button class="step-acc-btn" type="button"><span>${L.f1T}</span><span>▾</span></button>
              <div class="step-acc-body">${L.f1B}</div>
            </div>
          </div>
          <button class="sim-btn primary" id="sp-go-play" type="button" style="width:fit-content;">${L.goPlay}</button>`;
      }
      stage.querySelectorAll(".step-acc-btn").forEach((b) => {
        b.addEventListener("click", () => { b.nextElementSibling.hidden = !b.nextElementSibling.hidden; });
      });
      stage.querySelectorAll(".drill-opt-btn").forEach((b) => {
        b.addEventListener("click", () => {
          const ok = b.dataset.ans === "correct";
          b.classList.add(ok ? "correct" : "wrong");
          const fb = stage.querySelector("#sp-quiz-fb");
          if (ok) { fb.textContent = L.ok; addSpXp(60, "Pilot Quiz"); }
          else { fb.textContent = L.no; }
        });
      });
      stage.querySelectorAll(".sp-chk").forEach((c) => c.addEventListener("change", () => { if (c.checked) addSpXp(30, "Pilot Drill"); }));
      stage.querySelector("#sp-go-sim")?.addEventListener("click", () => switchMode("sim"));
      stage.querySelector("#sp-go-play")?.addEventListener("click", () => switchMode("play"));
    };
    window.__renderSpAcademy = renderSpAcademy;

    document.querySelectorAll("#sp-academy-modules .mod-card").forEach((c) => {
      c.addEventListener("click", () => { spMod = c.dataset.spmod || "controls"; renderSpAcademy(); });
    });
    renderSpAcademy();
    let spObsTimer = 0;
    new MutationObserver(() => {
      clearTimeout(spObsTimer);
      spObsTimer = setTimeout(() => {
        const curLang = localStorage.getItem(STORAGE_LANG) || "en";
        if (curLang !== "en") translateFullDOM(curLang);
      }, 60);
    }).observe(document.body, { childList: true, subtree: true });
    document.getElementById("hero-cta-sim")?.addEventListener("click", () => {
      switchMode("sim");
      simWrap.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    document.getElementById("hero-cta-play")?.addEventListener("click", () => {
      switchMode("play");
    });

    document.getElementById("sim-sel-blue")?.addEventListener("change", () => {
      sim.setTeams(
        Number(document.getElementById("sim-sel-blue").value),
        Number(document.getElementById("sim-sel-red").value)
      );
    });
    document.getElementById("sim-sel-red")?.addEventListener("change", () => {
      sim.setTeams(
        Number(document.getElementById("sim-sel-blue").value),
        Number(document.getElementById("sim-sel-red").value)
      );
    });
    document.getElementById("sim-btn-swap")?.addEventListener("click", () => sim.swapTeams());
    document.getElementById("sim-btn-play")?.addEventListener("click", () => sim.togglePlay());
    document.getElementById("sim-btn-rematch")?.addEventListener("click", () => {
      sim.resetMatch();
      if (!sim.playing) sim.togglePlay();
    });
    document.querySelectorAll(".sim-spd").forEach((b) => {
      b.addEventListener("click", () => {
        document.querySelectorAll(".sim-spd").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        sim.setSpeed(Number(b.dataset.simspd) || 1);
      });
    });

    // Boot live 4v4 simulated arena (or deep-linked #play / #train tab!)
    const initMode = location.hash.replace(/^#/, "");
    switchMode(["sim", "play", "train"].includes(initMode) ? initMode : "sim", false);
  }
}

initPlatform();
