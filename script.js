// सर्व निमंत्रण तपशील येथे बदला. बदल केल्यानंतर फाइल सेव्ह करा.
const INVITATION = {
  groom: "आदित्य",
  bride: "सायली",
  groomPrefix: "चि.",
  bridePrefix: "चि. सौ. कां.",
  groomParents: "सौ. व श्री. [वराच्या आई-वडिलांची नावे]",
  brideParents: "सौ. व श्री. [वधूच्या आई-वडिलांची नावे]",
  dateISO: "2026-12-20T11:00:00+05:30",
  dateText: "२० डिसेंबर २०२६",
  timeText: "सकाळी ११:०० वाजता",
  venue: "[मंगल कार्यालयाचे नाव]",
  address: "[संपूर्ण पत्ता, परिसर, शहर]",
  mapUrl: "https://maps.google.com/?q=Pune",
  familySignature: "आदित्य व सायली यांचे परिवार",
  websiteUrl: "https://clasherprayas.github.io/wedding-invite/",
  schedule: [
    ["🌼", "सकाळी ०९:३०", "हळद व स्वागत", "मंगलमय वातावरणात पाहुण्यांचे स्वागत"],
    ["🥁", "सकाळी १०:३०", "वरात व आगमन", "उत्साहात वराचे आगमन व सत्कार"],
    ["☸", "सकाळी ११:००", "मंगल परिणय सोहळा", "बौद्ध पद्धतीने शुभविवाह विधी"],
    ["🍽️", "दुपारी १२:३०", "स्नेहभोजन", "आपल्या सहवासात आनंदाचे स्नेहभोजन"]
  ],
  gallery: [
    { src: "groom.jpg", caption: "चि. आदित्य — मंगल परिणय" },
    { src: "bride.jpg", caption: "चि. सौ. कां. सायली — मंगल परिणय" },
    { src: "hero-bg.jpg", caption: "॥ नमो बुद्धाय ॥ मंगलमयी सोहळा" },
    { src: "footer-palace.jpg", caption: "शुभसंध्या — आनंदाचे क्षण" },
    { src: "preview.png?v=2", caption: "सस्नेह निमंत्रण पत्रिका" }
  ]
};

const $ = id => document.getElementById(id);
const marathiDigits = n => String(n).replace(/\d/g, d => "०१२३४५६७८९"[Number(d)]);

// Populate text
$("groomHero").textContent = `${INVITATION.groomPrefix} ${INVITATION.groom}`;
$("brideHero").textContent = `${INVITATION.bridePrefix} ${INVITATION.bride}`;
$("groomName").textContent = INVITATION.groom;
$("brideName").textContent = INVITATION.bride;
$("groomFamily").textContent = INVITATION.groomParents;
$("brideFamily").textContent = INVITATION.brideParents;
$("venueName").textContent = INVITATION.venue;
$("venueAddress").textContent = INVITATION.address;
$("mapLink").href = INVITATION.mapUrl;
$("familySignature").textContent = INVITATION.familySignature;

const date = new Date(INVITATION.dateISO);
const weekdays = ["रविवार", "सोमवार", "मंगळवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार"];
$("heroDate").textContent = `${weekdays[date.getDay()]}, ${INVITATION.dateText}`;

$("schedule").innerHTML = INVITATION.schedule.map(item =>
  `<article class="timeline-item">
    <div class="timeline-icon" aria-hidden="true">${item[0]}</div>
    <span>${item[1]}</span>
    <h3>${item[2]}</h3>
    <p>${item[3]}</p>
  </article>`
).join("");

// Live Countdown
function updateCountdown() {
  const diff = date.getTime() - Date.now();
  if (diff <= 0) {
    ["days", "hours", "minutes", "seconds"].forEach(id => $(id).textContent = "००");
    return;
  }
  const values = [
    Math.floor(diff / 86400000),
    Math.floor((diff % 86400000) / 3600000),
    Math.floor((diff % 3600000) / 60000),
    Math.floor((diff % 60000) / 1000)
  ];
  ["days", "hours", "minutes", "seconds"].forEach((id, i) => {
    $(id).textContent = marathiDigits(String(values[i]).padStart(2, "0"));
  });
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Music: Official YouTube Player ("नांदणं नांदणं रमाचं नांदणं") + Buddhist Meditation Fallback
let ytPlayer = null;
let ytReady = false;
let ytFailed = false;
let wantPlay = false;

let audioCtx = null;
let bowlTimer = null;
let fluteTimer = null;
let droneNodes = null;
let isPlaying = false;

function initYouTubePlayer() {
  if (ytPlayer || !window.YT || !window.YT.Player) return;
  try {
    ytPlayer = new YT.Player("ytPlayer", {
      height: "200",
      width: "200",
      videoId: "UiEqOWwy778",
      playerVars: {
        autoplay: 0,
        loop: 1,
        playlist: "UiEqOWwy778",
        playsinline: 1,
        controls: 0,
        origin: location.origin
      },
      events: {
        onReady: () => {
          ytReady = true;
          if (wantPlay) playYouTube();
        },
        onError: () => {
          ytFailed = true;
          if (wantPlay) startFallbackMusic();
        }
      }
    });
  } catch {
    ytFailed = true;
  }
}
window.onYouTubeIframeAPIReady = initYouTubePlayer;
if (window.YT && window.YT.Player) initYouTubePlayer();

function playYouTube() {
  if (!ytPlayer || !ytReady) return;
  try {
    ytPlayer.unMute();
    ytPlayer.setVolume(75);
    ytPlayer.playVideo();
    isPlaying = true;
    $("musicToggle").classList.add("playing");
    $("musicLabel").textContent = "संगीत चालू";
  } catch {
    ytFailed = true;
    startFallbackMusic();
  }
}

// Raag Bhupali (C D E G A C' D' E') — serene Indian Buddhist devotional scale (fallback)
const bhupali = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25];
const flutePhrase = [4, 3, 2, 1, 0, 2, 3, 5, 4, 3, 2, 0];
let fluteIdx = 0;

function startDrone() {
  if (!audioCtx || droneNodes) return;
  const master = audioCtx.createGain();
  master.gain.setValueAtTime(0.0001, audioCtx.currentTime);
  master.gain.exponentialRampToValueAtTime(0.035, audioCtx.currentTime + 2.0);
  master.connect(audioCtx.destination);
  const filter = audioCtx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 340;
  filter.connect(master);
  const osc1 = audioCtx.createOscillator();
  osc1.type = "triangle";
  osc1.frequency.value = 130.81;
  const osc2 = audioCtx.createOscillator();
  osc2.type = "sine";
  osc2.frequency.value = 196.00;
  osc1.connect(filter);
  osc2.connect(filter);
  osc1.start();
  osc2.start();
  droneNodes = { master, osc1, osc2 };
}

function stopDrone() {
  if (!droneNodes) return;
  try { droneNodes.osc1.stop(); droneNodes.osc2.stop(); droneNodes.master.disconnect(); } catch {}
  droneNodes = null;
}

function playSingingBowl() {
  if (!audioCtx || !isPlaying) return;
  const now = audioCtx.currentTime;
  [{ ratio: 1, gain: 0.04, dur: 5.2 }, { ratio: 2.756, gain: 0.018, dur: 3.8 }, { ratio: 5.404, gain: 0.007, dur: 2.4 }].forEach(p => {
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(220 * p.ratio, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(p.gain, now + 0.12);
    g.gain.exponentialRampToValueAtTime(0.0001, now + p.dur);
    osc.connect(g);
    g.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + p.dur + 0.1);
  });
}

function playBansuriNote() {
  if (!audioCtx || !isPlaying) return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const lfo = audioCtx.createOscillator();
  const lfoGain = audioCtx.createGain();
  const filter = audioCtx.createBiquadFilter();
  const g = audioCtx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(bhupali[flutePhrase[fluteIdx++ % flutePhrase.length]], now);
  lfo.frequency.value = 4.5;
  lfoGain.gain.value = 2.2;
  lfo.connect(lfoGain);
  lfoGain.connect(osc.frequency);
  filter.type = "lowpass";
  filter.frequency.value = 950;
  g.gain.setValueAtTime(0.0001, now);
  g.gain.exponentialRampToValueAtTime(0.032, now + 0.45);
  g.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);
  osc.connect(filter);
  filter.connect(g);
  g.connect(audioCtx.destination);
  osc.start(now);
  lfo.start(now);
  osc.stop(now + 2.5);
  lfo.stop(now + 2.5);
}

function startFallbackMusic() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    if (isPlaying) return;
    isPlaying = true;
    $("musicToggle").classList.add("playing");
    $("musicLabel").textContent = "संगीत चालू";
    startDrone();
    playSingingBowl();
    setTimeout(playBansuriNote, 700);
    bowlTimer = setInterval(playSingingBowl, 5200);
    fluteTimer = setInterval(playBansuriNote, 2100);
  } catch {}
}

function startMusic() {
  wantPlay = true;
  if (ytReady && !ytFailed) {
    playYouTube();
  } else if (ytFailed) {
    startFallbackMusic();
  } else {
    $("musicToggle").classList.add("playing");
    $("musicLabel").textContent = "संगीत चालू";
    isPlaying = true;
    setTimeout(() => { if (wantPlay && !ytReady && !ytFailed) startFallbackMusic(); }, 6000);
  }
}

function stopMusic() {
  wantPlay = false;
  isPlaying = false;
  if (ytPlayer && ytReady) { try { ytPlayer.pauseVideo(); } catch {} }
  clearInterval(bowlTimer);
  clearInterval(fluteTimer);
  stopDrone();
  $("musicToggle").classList.remove("playing");
  $("musicLabel").textContent = "संगीत बंद";
}

$("musicToggle").addEventListener("click", () => (isPlaying ? stopMusic() : startMusic()));

// 3D Carved Gates Opening
function openInvitation() {
  const overlay = $("envelopeOverlay");
  if (overlay.classList.contains("opening")) return;
  overlay.classList.add("opening");
  startMusic();
  setTimeout(() => overlay.classList.add("opened"), 1050);
}
$("openInviteBtn").addEventListener("click", openInvitation);
$("openInviteCta").addEventListener("click", openInvitation);
$("openInviteBtn").addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openInvitation(); }
});

// Scroll Reveal
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// Save The Date Calendar Grid (Dec 2026: Dec 1 is Tuesday -> 2 blank cells Sun, Mon)
(function buildCalendar() {
  const grid = $("calDaysGrid");
  const cells = [];
  for (let i = 0; i < 2; i++) cells.push("<span></span>");
  for (let d = 1; d <= 31; d++) {
    const cls = d === 20 ? ' class="highlight"' : "";
    cells.push(`<span${cls}>${marathiDigits(d)}</span>`);
  }
  grid.innerHTML = cells.join("");
})();

function toggleStdEnvelope() {
  const env = $("stdEnvelope");
  env.classList.toggle("open");
  $("envCalHint").textContent = env.classList.contains("open")
    ? "२० डिसेंबर २०२६ — शुभमुहूर्त जतन करा!"
    : "लिफाफा उघडण्यासाठी खाली क्लिक करा";
}
$("stdEnvelope").addEventListener("click", toggleStdEnvelope);
$("stdEnvelope").addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleStdEnvelope(); }
});

// 3D Photo Memories Coverflow + Lightbox
let cfIndex = 0;
const cfStage = $("coverflowStage");
const cfDots = $("cfDots");

function renderCoverflow() {
  const items = INVITATION.gallery;
  cfStage.innerHTML = items.map((item, i) => `
    <div class="cf-card" data-idx="${i}">
      <img src="${item.src}" alt="${item.caption}" loading="lazy">
      <div class="cf-caption">${item.caption}</div>
    </div>
  `).join("");
  cfDots.innerHTML = items.map((_, i) =>
    `<button type="button" data-idx="${i}" aria-label="फोटो ${i + 1}"></button>`
  ).join("");
  updateCoverflow();
}

function updateCoverflow() {
  const cards = cfStage.querySelectorAll(".cf-card");
  const dots = cfDots.querySelectorAll("button");
  const total = cards.length;
  cards.forEach((card, i) => {
    let offset = i - cfIndex;
    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;
    const abs = Math.abs(offset);
    const tx = offset * 155;
    const tz = -abs * 110;
    const ry = offset * -22;
    const scale = Math.max(0.68, 1 - abs * 0.14);
    card.style.transform = `translate(-50%, -50%) translateX(${tx}px) translateZ(${tz}px) rotateY(${ry}deg) scale(${scale})`;
    card.style.zIndex = String(20 - abs);
    card.style.opacity = abs > 2 ? "0" : String(Math.max(0.45, 1 - abs * 0.25));
    card.style.filter = abs === 0 ? "none" : "brightness(0.72)";
  });
  dots.forEach((d, i) => d.classList.toggle("active", i === cfIndex));
}

renderCoverflow();
$("cfPrev").addEventListener("click", () => {
  cfIndex = (cfIndex - 1 + INVITATION.gallery.length) % INVITATION.gallery.length;
  updateCoverflow();
});
$("cfNext").addEventListener("click", () => {
  cfIndex = (cfIndex + 1) % INVITATION.gallery.length;
  updateCoverflow();
});
cfDots.addEventListener("click", e => {
  if (e.target.dataset.idx !== undefined) {
    cfIndex = Number(e.target.dataset.idx);
    updateCoverflow();
  }
});
cfStage.addEventListener("click", e => {
  const card = e.target.closest(".cf-card");
  if (!card) return;
  const idx = Number(card.dataset.idx);
  if (idx !== cfIndex) {
    cfIndex = idx;
    updateCoverflow();
  } else {
    openLightbox(idx);
  }
});

// Lightbox
let lbIndex = 0;
function openLightbox(idx) {
  lbIndex = idx;
  const item = INVITATION.gallery[lbIndex];
  $("lbImg").src = item.src;
  $("lbImg").alt = item.caption;
  $("lbCaption").textContent = item.caption;
  $("lightbox").classList.add("open");
}
$("lbClose").addEventListener("click", () => $("lightbox").classList.remove("open"));
$("lightbox").addEventListener("click", e => { if (e.target === $("lightbox")) $("lightbox").classList.remove("open"); });
$("lbPrev").addEventListener("click", () => openLightbox((lbIndex - 1 + INVITATION.gallery.length) % INVITATION.gallery.length));
$("lbNext").addEventListener("click", () => openLightbox((lbIndex + 1) % INVITATION.gallery.length));

// Floating Golden Petals & Sky Lanterns Canvas
const canvas = $("petalsCanvas");
const ctx = canvas.getContext("2d");
function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const particles = Array.from({ length: 34 }, (_, i) => ({
  x: Math.random() * window.innerWidth,
  y: Math.random() * window.innerHeight,
  r: 2 + Math.random() * 4.5,
  vx: -0.3 + Math.random() * 0.6,
  vy: 0.35 + Math.random() * 0.7,
  rot: Math.random() * Math.PI * 2,
  vrot: (Math.random() - 0.5) * 0.02,
  isPetal: i % 3 === 0,
  alpha: 0.22 + Math.random() * 0.45
}));

function animatePetals() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const p of particles) {
    p.x += p.vx + Math.sin(p.y * 0.01) * 0.25;
    p.y += p.vy;
    p.rot += p.vrot;
    if (p.y > canvas.height + 20) { p.y = -15; p.x = Math.random() * canvas.width; }
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = p.isPetal ? "#f0ca6e" : "#fff1bd";
    ctx.beginPath();
    if (p.isPetal) ctx.ellipse(0, 0, p.r * 1.5, p.r * 0.75, 0, 0, Math.PI * 2);
    else ctx.arc(0, 0, p.r * 0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  requestAnimationFrame(animatePetals);
}
animatePetals();

// Subtle Golden Fireworks behind Couple Section
(function initFireworks() {
  const fw = $("fireworksCanvas");
  const fctx = fw.getContext("2d");
  const sparks = [];
  function sizeFw() {
    fw.width = fw.parentElement.offsetWidth;
    fw.height = fw.parentElement.offsetHeight;
  }
  sizeFw();
  window.addEventListener("resize", sizeFw);

  function burst() {
    const cx = Math.random() * fw.width;
    const cy = 60 + Math.random() * (fw.height * 0.45);
    for (let i = 0; i < 18; i++) {
      const ang = (Math.PI * 2 * i) / 18;
      const spd = 1 + Math.random() * 1.8;
      sparks.push({ x: cx, y: cy, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, life: 1 });
    }
  }
  setInterval(burst, 2200);
  function drawFw() {
    fctx.clearRect(0, 0, fw.width, fw.height);
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx; s.y += s.vy; s.vy += 0.02; s.life -= 0.018;
      if (s.life <= 0) { sparks.splice(i, 1); continue; }
      fctx.globalAlpha = s.life * 0.65;
      fctx.fillStyle = "#ffe596";
      fctx.beginPath();
      fctx.arc(s.x, s.y, 2, 0, Math.PI * 2);
      fctx.fill();
    }
    requestAnimationFrame(drawFw);
  }
  drawFw();
})();

// Add to Calendar (.ics download)
function downloadICS() {
  const pad = n => String(n).padStart(2, "0");
  const start = new Date(INVITATION.dateISO);
  const end = new Date(start.getTime() + 3 * 3600000);
  const fmt = d => `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00Z`;
  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Wedding Invite//MR//EN", "BEGIN:VEVENT",
    `DTSTART:${fmt(start)}`, `DTEND:${fmt(end)}`,
    `SUMMARY:शुभविवाह: ${INVITATION.groom} आणि ${INVITATION.bride}`,
    `DESCRIPTION:॥ नमो बुद्धाय ॥ मंगल परिणय सोहळा - ${INVITATION.websiteUrl}`,
    `LOCATION:${INVITATION.venue}, ${INVITATION.address}`,
    "END:VEVENT", "END:VCALENDAR"
  ].join("\r\n");
  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "wedding-invitation.ics";
  a.click();
  URL.revokeObjectURL(a.href);
}
$("calendarBtn").addEventListener("click", downloadICS);
$("calendarBtn2").addEventListener("click", downloadICS);

// RSVP Attendance Toggle + Stepper + Wishes Wall
let guestCountNum = 2;
document.querySelectorAll(".attend-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".attend-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const val = btn.dataset.val;
    $("guestStatus").value = val;
    const attending = val === "सहकुटुंब नक्की येऊ";
    $("eventChecksWrap").style.display = attending ? "block" : "none";
    $("guestStepperWrap").style.display = attending ? "block" : "none";
  });
});

$("decGuest").addEventListener("click", () => {
  if (guestCountNum > 1) {
    guestCountNum--;
    $("guestCount").value = guestCountNum;
    $("guestCountDisplay").textContent = marathiDigits(guestCountNum);
  }
});
$("incGuest").addEventListener("click", () => {
  if (guestCountNum < 15) {
    guestCountNum++;
    $("guestCount").value = guestCountNum;
    $("guestCountDisplay").textContent = marathiDigits(guestCountNum);
  }
});

const STORAGE_KEY = "buddhist_wedding_wishes_v1";
const defaultWishes = [
  { name: "श्री. प्रवीण व सौ. सुनीता गायकवाड", count: "४", status: "सहकुटुंब नक्की येऊ", wish: "आदित्य आणि सायली यांना नवीन सहजीवनाच्या मंगलमय शुभेच्छा! ॥ नमो बुद्धाय ॥" },
  { name: "अमित व नेहा कांबळे", count: "२", status: "सहकुटुंब नक्की येऊ", wish: "तुमचा हा नवीन प्रवास प्रेम, सुख आणि आनंदाने भरलेला जावो!" }
];

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function renderWishes() {
  let saved = [];
  try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); } catch {}
  const list = [...saved, ...defaultWishes];
  $("wishesList").innerHTML = list.map(w => `
    <div class="wish-item">
      <div class="wish-head">
        <strong>${escapeHtml(w.name)}</strong>
        <span>${escapeHtml(w.status)} (${escapeHtml(w.count)})</span>
      </div>
      <p>${escapeHtml(w.wish)}</p>
    </div>
  `).join("");
}
renderWishes();

$("rsvpForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("guestName").value.trim();
  const status = $("guestStatus").value;
  const count = status === "सहकुटुंब नक्की येऊ" ? marathiDigits(guestCountNum) : "—";
  const wish = $("guestWish").value.trim();
  if (!name || !wish) return;
  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    existing.unshift({ name, count, status, wish });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existing.slice(0, 20)));
  } catch {}
  renderWishes();
  $("rsvpForm").reset();
  $("rsvpStatus").textContent = "आपले शुभाशीर्वाद नोंदवले गेले आहेत. धन्यवाद! ✦";
});

$("rsvpWhatsappBtn").addEventListener("click", () => {
  const name = $("guestName").value.trim() || "आपले स्नेही";
  const status = $("guestStatus").value;
  const events = Array.from(document.querySelectorAll(".pill-chk input:checked")).map(c => c.value).join(", ");
  const wish = $("guestWish").value.trim() || "आदित्य आणि सायली यांना मंगलमय शुभेच्छा!";
  const detail = status === "सहकुटुंब नक्की येऊ"
    ? `${status} (${marathiDigits(guestCountNum)} सदस्य | कार्यक्रम: ${events || "सर्व"})`
    : status;
  const msg = `॥ नमो बुद्धाय ॥\n${name} — ${detail}\nशुभेच्छा: ${wish}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, "_blank");
});

// Clean 3-line WhatsApp Share
function shareText() {
  return `॥ नमो बुद्धाय ॥\n${INVITATION.groom} आणि ${INVITATION.bride} यांच्या शुभविवाहाचे सस्नेह निमंत्रण (${INVITATION.dateText}).\nनिमंत्रण पाहण्यासाठी खालील लिंक उघडा:\n${INVITATION.websiteUrl}`;
}

$("shareBtn").addEventListener("click", async () => {
  const text = shareText();
  if (navigator.share) {
    try { await navigator.share({ title: "सस्नेह निमंत्रण", text }); }
    catch (e) { if (e.name !== "AbortError") window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank"); }
  } else {
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
  }
});

$("copyBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(INVITATION.websiteUrl);
    $("shareStatus").textContent = "लिंक कॉपी झाली आहे.";
  } catch {
    $("shareStatus").textContent = "लिंक कॉपी करण्यासाठी ब्राउझरमधील पत्ता निवडा.";
  }
});
