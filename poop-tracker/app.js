const STORAGE_KEY = "stool-log-v1";

/** @typedef {{ id: string; date: string; startedAt: string; endedAt: string; durationSec: number; wipes: number; bristol: number }} PoopLog */

const BRISTOL_TYPES = [
  { type: 1, label: "Type 1 — Constipation", desc: "Separate hard lumps, like nuts (hard to pass)" },
  { type: 2, label: "Type 2 — Mild constipation", desc: "Sausage-shaped but lumpy" },
  { type: 3, label: "Type 3 — Normal", desc: "Like a sausage, but with cracks on the surface" },
  { type: 4, label: "Type 4 — Normal", desc: "Like a sausage or a snake, smooth and soft" },
  { type: 5, label: "Type 5 — Lacking fibre", desc: "Soft blobs with clear-cut edges (passed easily)" },
  { type: 6, label: "Type 6 — Mild diarrhoea", desc: "Fluffy pieces with ragged edges, a mushy stool" },
  { type: 7, label: "Type 7 — Severe diarrhoea", desc: "Watery, no solid pieces (entirely liquid)" },
];

const BRISTOL_COLORS = {
  1: "#92400e",
  2: "#a16207",
  3: "#059669",
  4: "#34d399",
  5: "#eab308",
  6: "#fb923c",
  7: "#38bdf8",
};

/** Tiny chart-style illustrations (not medical imagery — simplified shapes). */
function bristolSnippetSvg(type) {
  const vb = 'viewBox="0 0 64 48" xmlns="http://www.w3.org/2000/svg"';
  switch (type) {
    case 1:
      return `<svg ${vb} aria-hidden="true"><circle cx="14" cy="28" r="6" fill="#5c3d2e"/><circle cx="28" cy="22" r="5" fill="#4a3728"/><circle cx="42" cy="30" r="6" fill="#5c3d2e"/><circle cx="52" cy="20" r="4" fill="#3d2a1f"/></svg>`;
    case 2:
      return `<svg ${vb} aria-hidden="true"><path fill="#5c4030" d="M10 26c0-8 10-12 22-10s20 6 20 14-8 14-22 12S10 36 10 26z"/><circle cx="22" cy="24" r="3" fill="#3d2a1f" opacity="0.35"/><circle cx="36" cy="22" r="2.5" fill="#3d2a1f" opacity="0.3"/><circle cx="44" cy="28" r="2" fill="#3d2a1f" opacity="0.35"/></svg>`;
    case 3:
      return `<svg ${vb} aria-hidden="true"><path fill="#6b5344" d="M8 28c4-14 36-16 48-2 2 10-12 16-28 14S6 38 8 28z"/><path stroke="#3d2a1f" stroke-width="1.2" fill="none" d="M16 26c8-2 16-1 24 2M20 32c10 0 20-1 28 2" opacity="0.5"/></svg>`;
    case 4:
      return `<svg ${vb} aria-hidden="true"><path fill="#7d6b5a" d="M6 30c6-18 44-20 52-4 2 8-10 14-28 14C14 40 4 36 6 30z"/></svg>`;
    case 5:
      return `<svg ${vb} aria-hidden="true"><rect x="8" y="22" width="12" height="10" rx="4" fill="#a8987a"/><rect x="24" y="18" width="11" height="9" rx="3" fill="#9a8a72"/><rect x="38" y="24" width="10" height="8" rx="3" fill="#b5a68e"/><rect x="50" y="20" width="8" height="7" rx="2" fill="#9a8a72"/></svg>`;
    case 6:
      return `<svg ${vb} aria-hidden="true"><path fill="#c4a882" d="M10 32c4-8 14-12 28-10 8 1 14 6 12 12-2 6-12 8-22 6S6 40 10 32z"/><path fill="#a89070" d="M18 28c6-4 16-2 22 4-4 4-12 4-18 2s-6-4-4-6z" opacity="0.7"/></svg>`;
    case 7:
      return `<svg ${vb} aria-hidden="true"><path fill="#7eb8c9" opacity="0.85" d="M4 36c8-4 18-6 28-4s20 4 28 8v8H4z"/><path fill="#c9a66b" opacity="0.35" d="M12 34c10-2 20 0 32 4-8 2-18 1-32-4z"/></svg>`;
    default:
      return `<svg ${vb} aria-hidden="true"><circle cx="32" cy="24" r="8" fill="#64748b"/></svg>`;
  }
}

const ENTERTAINMENT = [
  { badge: "Joke", text: "Why did the toilet paper roll down the hill? To get to the bottom." },
  { badge: "Joke", text: "I used to hate maths, but then I realised decimals have a point." },
  { badge: "Joke", text: "My therapist says I have a fear of speed bumps. I’m slowly getting over it." },
  { badge: "Joke", text: "Parallel lines have so much in common. It’s a shame they’ll never meet." },
  { badge: "Fact", text: "Honey never spoils. Archaeologists have eaten 3,000-year-old honey. (Please do not eat archaeology.)" },
  { badge: "Fact", text: "Octopuses have three hearts. You have one. You’re still doing great." },
  { badge: "Fact", text: "Wombat poop is cube-shaped. Nature’s little inventory system." },
  { badge: "Fact", text: "Bananas are berries, but strawberries aren’t. Botany is a prank." },
  { badge: "Would you rather", text: "Would you rather fight one horse-sized duck or one hundred duck-sized horses? There is no wrong answer, only chaos." },
  { badge: "Would you rather", text: "Would you rather always have wet socks or always have a pebble in your shoe? Choose wisely; neither is a Bristol type." },
  { badge: "Deep thought", text: "If you’re reading this, you are statistically more hydrated than a cactus. Celebrate small wins." },
  { badge: "Deep thought", text: "Every “quick trip” is a journey if you believe in yourself and ignore the clock." },
  { badge: "Tiny game", text: "Count backwards from 47 by threes. If you mess up, the universe forgives you. Try again." },
  { badge: "Tiny game", text: "Name five things you can see without moving. That’s mindfulness with zero subscription fees." },
  { badge: "Tiny game", text: "Try to touch your nose with your elbow. Spoiler: you can’t. Science wins again." },
  { badge: "Joke", text: "I told my suitcase there will be no vacation this year. Now I’m dealing with emotional baggage." },
  { badge: "Joke", text: "Velcro: what a rip-off." },
  { badge: "Joke", text: "I only know 25 letters of the alphabet. I don’t know y." },
  { badge: "Fact", text: "Sloths can hold their breath longer than dolphins—up to 40 minutes. Pace yourself; you’re not in a competition." },
  { badge: "Fact", text: "Hot water freezes faster than cold water under some conditions. It’s called the Mpemba effect, not the “rush hour” effect." },
  { badge: "Affirmation", text: "You showed up, you sat down, you’re doing the thing. That’s executive function with flair." },
  { badge: "Affirmation", text: "Your phone battery is probably fine. You are also fine. Deep breaths." },
  { badge: "Affirmation", text: "Progress isn’t always linear. Sometimes it’s… logistical." },
  { badge: "Riddle", text: "What has keys but can’t open locks? A piano. (If you said keyboard warrior, partial credit.)" },
  { badge: "Riddle", text: "What gets wetter as it dries? A towel. If you said “my plans,” mood." },
  { badge: "Joke", text: "I’m reading a book about anti-gravity. I can’t put it down." },
  { badge: "Joke", text: "Why don’t scientists trust atoms? Because they make up everything." },
  { badge: "Fact", text: "A group of flamingos is called a flamboyance. Lead with that energy today." },
  { badge: "Fact", text: "Sharks predate trees. Sharks have seen some stuff." },
  { badge: "Micro quest", text: "Stretch your ankles in tiny circles. Your future self sends thanks." },
  { badge: "Micro quest", text: "Relax your jaw. Unclench your shoulders. You were holding a meeting without inviting yourself." },
  { badge: "Would you rather", text: "Would you rather sneeze every time you hear your name or hiccup every time you laugh?" },
  { badge: "Deep thought", text: "If time is money, consider this session a very small IPO." },
  { badge: "Joke", text: "I used to play piano by ear. Now I use my hands like everyone else." },
  { badge: "Fact", text: "You are traveling ~1,000 mph right now because Earth rotates. Motion sickness not included." },
  { badge: "Tiny game", text: "Think of a word that rhymes with “orange.” If you succeeded, you’re a wizard." },
  { badge: "Affirmation", text: "You remembered to open this app. That’s already a win streak of one." },
];

function loadLogs() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/** @param {PoopLog[]} logs */
function saveLogs(logs) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
}

function uid() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function pad2(n) {
  return String(n).padStart(2, "0");
}

function formatDuration(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${pad2(s)}`;
}

function dateKey(d) {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function parseDateKey(key) {
  const [y, m, day] = key.split("-").map(Number);
  return new Date(y, m - 1, day);
}

// --- State ---
let view = "calendar";
let calendarMonth = new Date();
/** Wall-clock start of this session (ISO), set when user taps Start */
let sessionStartedAtIso = null;
/** Seconds counted before the current running segment (pauses on “Finish & log”) */
let accumulatedSec = 0;
/** When non-null, timer is running and adds (now - segmentStart) to accumulatedSec */
let segmentStart = null;
let sessionTimerId = null;
let entertainmentTimerId = null;
let entertainmentIndex = 0;
let pendingSession = { startedAt: null, endedAt: null, durationSec: 0 };

function currentSessionSeconds() {
  if (!segmentStart) return accumulatedSec;
  return accumulatedSec + Math.floor((Date.now() - segmentStart) / 1000);
}

// --- DOM ---
const views = {
  calendar: document.getElementById("view-calendar"),
  session: document.getElementById("view-session"),
};

const calGrid = document.getElementById("calendar-grid");
const calTitle = document.getElementById("cal-title");
const calPrev = document.getElementById("cal-prev");
const calNext = document.getElementById("cal-next");

const phaseStart = document.getElementById("session-phase-start");
const phaseActive = document.getElementById("session-phase-active");
const phaseLog = document.getElementById("session-phase-log");
const btnStart = document.getElementById("btn-start-session");
const btnFinish = document.getElementById("btn-finish-session");
const sessionTimerEl = document.getElementById("session-timer");
const entertainmentBadge = document.getElementById("entertainment-badge");
const entertainmentText = document.getElementById("entertainment-text");

const wipesInput = document.getElementById("wipes-input");
const wipesMinus = document.getElementById("wipes-minus");
const wipesPlus = document.getElementById("wipes-plus");
const bristolGrid = document.getElementById("bristol-grid");
const logDurationSummary = document.getElementById("log-duration-summary");
const btnCancelLog = document.getElementById("btn-cancel-log");
const btnSaveLog = document.getElementById("btn-save-log");

const dayModal = document.getElementById("day-modal");
const dayModalTitle = document.getElementById("day-modal-title");
const dayModalBody = document.getElementById("day-modal-body");

const navBtns = document.querySelectorAll(".nav__btn");

const ghostCelebration = document.getElementById("ghost-celebration");
const ghostConfetti = document.getElementById("ghost-confetti");
const ghostDismiss = document.getElementById("ghost-dismiss");

let ghostAutoCloseTimer = null;
let ghostDismissHandler = null;
/** @type {((e: KeyboardEvent) => void) | null} */
let ghostKeyHandler = null;

function setView(next) {
  view = next;
  Object.entries(views).forEach(([k, el]) => {
    el.classList.toggle("view--active", k === next);
  });
  navBtns.forEach((btn) => {
    btn.classList.toggle("nav__btn--active", btn.dataset.view === next);
  });
}

function showSessionPhase(phase) {
  phaseStart.classList.toggle("is-hidden", phase !== "start");
  phaseActive.classList.toggle("is-hidden", phase !== "active");
  phaseLog.classList.toggle("is-hidden", phase !== "log");
}

function stopSessionTimers() {
  if (sessionTimerId) {
    clearInterval(sessionTimerId);
    sessionTimerId = null;
  }
  if (entertainmentTimerId) {
    clearInterval(entertainmentTimerId);
    entertainmentTimerId = null;
  }
}

function tickEntertainment() {
  const item = ENTERTAINMENT[entertainmentIndex % ENTERTAINMENT.length];
  entertainmentIndex += 1;
  entertainmentBadge.textContent = item.badge;
  entertainmentText.textContent = item.text;
  entertainmentText.animate([{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "translateY(0)" }], {
    duration: 280,
    easing: "ease-out",
  });
}

function startSession() {
  stopSessionTimers();
  sessionStartedAtIso = new Date().toISOString();
  accumulatedSec = 0;
  segmentStart = Date.now();
  showSessionPhase("active");
  sessionTimerEl.textContent = "0:00";
  entertainmentIndex = Math.floor(Math.random() * ENTERTAINMENT.length);
  tickEntertainment();

  sessionTimerId = setInterval(() => {
    sessionTimerEl.textContent = formatDuration(currentSessionSeconds());
  }, 500);

  entertainmentTimerId = setInterval(tickEntertainment, 7000);
}

function finishSession() {
  if (!segmentStart && accumulatedSec === 0) return;
  stopSessionTimers();
  const durationSec = currentSessionSeconds();
  accumulatedSec = durationSec;
  segmentStart = null;
  const endedAt = new Date().toISOString();
  pendingSession = {
    startedAt: sessionStartedAtIso || endedAt,
    endedAt,
    durationSec,
  };
  logDurationSummary.textContent = `Duration: ${formatDuration(durationSec)} (${durationSec}s)`;
  wipesInput.value = "1";
  showSessionPhase("log");
  const first = bristolGrid.querySelector('input[name="bristol"]');
  if (first) first.checked = true;
}

function cancelLogBackToTimer() {
  accumulatedSec = pendingSession.durationSec;
  segmentStart = Date.now();
  showSessionPhase("active");
  sessionTimerEl.textContent = formatDuration(currentSessionSeconds());
  sessionTimerId = setInterval(() => {
    sessionTimerEl.textContent = formatDuration(currentSessionSeconds());
  }, 500);
  entertainmentTimerId = setInterval(tickEntertainment, 7000);
}

function finalizeAfterSave() {
  stopSessionTimers();
  sessionStartedAtIso = null;
  accumulatedSec = 0;
  segmentStart = null;
  showSessionPhase("start");
  setView("calendar");
  renderCalendar();
}

function spawnGhostConfetti() {
  ghostConfetti.innerHTML = "";
  const colors = ["#fde68a", "#fbbf24", "#f59e0b", "#fcd34d", "#fef9c3", "#fff", "#facc15"];
  const n = 48;
  for (let i = 0; i < n; i += 1) {
    const el = document.createElement("span");
    el.className = "ghost-confetti-piece";
    el.style.left = `${Math.random() * 100}%`;
    el.style.background = colors[i % colors.length];
    el.style.animationDuration = `${2.2 + Math.random() * 2}s`;
    el.style.animationDelay = `${Math.random() * 0.6}s`;
    el.style.width = `${6 + Math.random() * 8}px`;
    el.style.height = `${5 + Math.random() * 7}px`;
    el.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
    ghostConfetti.appendChild(el);
  }
}

function hideGhostCelebration() {
  if (ghostAutoCloseTimer) {
    clearTimeout(ghostAutoCloseTimer);
    ghostAutoCloseTimer = null;
  }
  if (ghostDismissHandler) {
    ghostDismiss.removeEventListener("click", ghostDismissHandler);
    ghostDismissHandler = null;
  }
  if (ghostKeyHandler) {
    document.removeEventListener("keydown", ghostKeyHandler);
    ghostKeyHandler = null;
  }
  ghostCelebration.hidden = true;
  ghostConfetti.innerHTML = "";
}

/**
 * @param {() => void} onDone
 */
function showGhostWipeCelebration(onDone) {
  let settled = false;
  spawnGhostConfetti();
  ghostCelebration.hidden = false;
  requestAnimationFrame(() => {
    ghostDismiss.focus();
  });

  const done = () => {
    if (settled) return;
    settled = true;
    hideGhostCelebration();
    onDone();
  };

  ghostDismissHandler = () => done();
  ghostDismiss.addEventListener("click", ghostDismissHandler);
  ghostKeyHandler = (e) => {
    if (e.key === "Escape") done();
  };
  document.addEventListener("keydown", ghostKeyHandler);
  ghostAutoCloseTimer = window.setTimeout(done, 4500);
}

function saveLog() {
  const wipes = Math.max(0, Math.min(99, Number(wipesInput.value) || 0));
  const selected = bristolGrid.querySelector('input[name="bristol"]:checked');
  const bristol = selected ? Number(selected.value) : 4;
  const day = dateKey(new Date(pendingSession.endedAt));

  /** @type {PoopLog} */
  const log = {
    id: uid(),
    date: day,
    startedAt: pendingSession.startedAt,
    endedAt: pendingSession.endedAt,
    durationSec: pendingSession.durationSec,
    wipes,
    bristol,
  };

  const logs = loadLogs();
  logs.push(log);
  saveLogs(logs);

  if (wipes === 1) {
    showGhostWipeCelebration(finalizeAfterSave);
    return;
  }

  finalizeAfterSave();
}

function logsForDay(key) {
  return loadLogs().filter((l) => l.date === key);
}

function renderCalendar() {
  const y = calendarMonth.getFullYear();
  const m = calendarMonth.getMonth();
  calTitle.textContent = calendarMonth.toLocaleString("en", { month: "long", year: "numeric" });

  const firstDow = new Date(y, m, 1).getDay();
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const today = new Date();
  const todayKey = dateKey(today);

  calGrid.innerHTML = "";

  for (let i = 0; i < firstDow; i += 1) {
    const cell = document.createElement("div");
    cell.className = "cal-day cal-day--muted";
    calGrid.appendChild(cell);
  }

  for (let d = 1; d <= daysInMonth; d += 1) {
    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = "cal-day";
    const key = `${y}-${pad2(m + 1)}-${pad2(d)}`;
    if (key === todayKey) cell.classList.add("cal-day--today");

    const num = document.createElement("span");
    num.className = "cal-day__num";
    num.textContent = String(d);
    cell.appendChild(num);

    const dayLogs = logsForDay(key);
    if (dayLogs.length) {
      const dots = document.createElement("div");
      dots.className = "cal-day__dots";
      dayLogs.forEach((lg) => {
        const dot = document.createElement("span");
        dot.className = "cal-dot";
        dot.style.background = BRISTOL_COLORS[lg.bristol] || "#64748b";
        dot.title = `Type ${lg.bristol}`;
        dots.appendChild(dot);
      });
      cell.appendChild(dots);
    }

    cell.addEventListener("click", () => openDayModal(key));
    calGrid.appendChild(cell);
  }
}

function openDayModal(dateKeyStr) {
  const logs = logsForDay(dateKeyStr).sort((a, b) => a.startedAt.localeCompare(b.startedAt));
  const pretty = parseDateKey(dateKeyStr).toLocaleDateString("en", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });
  dayModalTitle.textContent = pretty;

  if (!logs.length) {
    dayModalBody.innerHTML = '<p class="empty-day">No logs this day. The chart stays mysterious.</p>';
  } else {
    dayModalBody.innerHTML = logs
      .map((lg) => {
        const t = new Date(lg.startedAt);
        const timeStr = t.toLocaleTimeString("en", { hour: "numeric", minute: "2-digit" });
        const b = BRISTOL_TYPES.find((x) => x.type === lg.bristol);
        const label = b ? b.label : `Type ${lg.bristol}`;
        return `<div class="log-row">
          <div class="log-row__time">${timeStr} · ${formatDuration(lg.durationSec)}</div>
          <div class="log-row__detail"><strong style="color:${BRISTOL_COLORS[lg.bristol]}">${label}</strong> · ${lg.wipes} wipe${lg.wipes === 1 ? "" : "s"}</div>
        </div>`;
      })
      .join("");
  }
  dayModal.showModal();
}

function buildBristolOptions() {
  bristolGrid.innerHTML = "";
  BRISTOL_TYPES.forEach((b, i) => {
    const id = `bristol-${b.type}`;
    const label = document.createElement("label");
    label.className = "bristol-option";
    const thumb = bristolSnippetSvg(b.type);
    label.innerHTML = `
      <input type="radio" name="bristol" value="${b.type}" id="${id}" ${i === 3 ? "checked" : ""} />
      <span class="bristol-option__thumb">${thumb}</span>
      <span class="bristol-option__meta">
        <p class="bristol-option__title">${b.label}</p>
        <p class="bristol-option__desc">${b.desc}</p>
      </span>
    `;
    bristolGrid.appendChild(label);
  });
}

// --- Events ---
navBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    setView(btn.dataset.view);
    if (btn.dataset.view === "calendar") renderCalendar();
  });
});

calPrev.addEventListener("click", () => {
  calendarMonth.setMonth(calendarMonth.getMonth() - 1);
  renderCalendar();
});

calNext.addEventListener("click", () => {
  calendarMonth.setMonth(calendarMonth.getMonth() + 1);
  renderCalendar();
});

btnStart.addEventListener("click", startSession);
btnFinish.addEventListener("click", finishSession);
btnCancelLog.addEventListener("click", cancelLogBackToTimer);
btnSaveLog.addEventListener("click", saveLog);

wipesMinus.addEventListener("click", () => {
  const v = Math.max(0, Number(wipesInput.value) - 1);
  wipesInput.value = String(v);
});

wipesPlus.addEventListener("click", () => {
  const v = Math.min(99, Number(wipesInput.value) + 1);
  wipesInput.value = String(v);
});

// init
buildBristolOptions();
showSessionPhase("start");
renderCalendar();
setView("calendar");
