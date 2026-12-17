/* BoothFlow — CC2 Group 5 booth shift management.
   Vanilla JS, no dependencies. Single centralized state object; every mutation
   saves to localStorage and re-renders all views.
   Persistence: localStorage always; plus optional Firebase Realtime
   Database live sync (see the Live sync section and firebase-config.js)
   so every phone sees the same state. Without a configured databaseURL
   the app is local-only. */
"use strict";

/* ---------- Original dataset (extracted programmatically from the
   CC2_Group5 sheet snapshot, 13 Dec 2026). Ticked checkbox = available.
   The sheet had no legend and no separate preferred timings, so a tick is
   treated as available/preferred combined. Names keep the sheet spelling
   (including "WILLAIMS"); originalName is exact, name drops the trailing
   " ." every sheet name carried. ---------- */
const ORIGINAL_MEMBERS = [
 {
  "id": "m01",
  "originalName": "ADAWIYAH BINTI MUHAMMAD IZUMI .",
  "name": "ADAWIYAH BINTI MUHAMMAD IZUMI",
  "availability": {
   "2026-12-14": [
    10,
    15
   ],
   "2026-12-15": [
    10
   ],
   "2026-12-16": [
    12,
    13,
    14
   ],
   "2026-12-17": [
    11,
    12
   ]
  }
 },
 {
  "id": "m02",
  "originalName": "FELIX TANNOTO .",
  "name": "FELIX TANNOTO",
  "availability": {
   "2026-12-14": [],
   "2026-12-15": [
    12
   ],
   "2026-12-16": [],
   "2026-12-17": [
    11,
    13
   ]
  }
 },
 {
  "id": "m03",
  "originalName": "GHULAM MOHIUDDIN .",
  "name": "GHULAM MOHIUDDIN",
  "availability": {
   "2026-12-14": [
    11,
    12,
    13
   ],
   "2026-12-15": [
    13,
    14
   ],
   "2026-12-16": [
    13,
    14
   ],
   "2026-12-17": [
    14
   ]
  }
 },
 {
  "id": "m04",
  "originalName": "INSHA SHUEB KHAN .",
  "name": "INSHA SHUEB KHAN",
  "availability": {
   "2026-12-14": [],
   "2026-12-15": [
    14
   ],
   "2026-12-16": [
    13,
    14
   ],
   "2026-12-17": []
  }
 },
 {
  "id": "m05",
  "originalName": "JASMINE GABRIELLA WILLAIMS .",
  "name": "JASMINE GABRIELLA WILLAIMS",
  "availability": {
   "2026-12-14": [
    12
   ],
   "2026-12-15": [
    14
   ],
   "2026-12-16": [
    15
   ],
   "2026-12-17": []
  }
 },
 {
  "id": "m06",
  "originalName": "JOHN FUNG WAI LOK .",
  "name": "JOHN FUNG WAI LOK",
  "availability": {
   "2026-12-14": [],
   "2026-12-15": [
    13
   ],
   "2026-12-16": [
    12,
    13,
    14
   ],
   "2026-12-17": [
    15
   ]
  }
 },
 {
  "id": "m07",
  "originalName": "LIM ZHENG JIA .",
  "name": "LIM ZHENG JIA",
  "availability": {
   "2026-12-14": [
    9,
    10,
    11
   ],
   "2026-12-15": [
    12,
    13,
    15
   ],
   "2026-12-16": [
    9,
    10,
    11,
    12
   ],
   "2026-12-17": [
    11,
    12
   ]
  }
 },
 {
  "id": "m08",
  "originalName": "LIN HTET LIN .",
  "name": "LIN HTET LIN",
  "availability": {
   "2026-12-14": [
    10,
    11
   ],
   "2026-12-15": [
    13,
    14,
    15
   ],
   "2026-12-16": [
    11,
    12,
    13,
    14
   ],
   "2026-12-17": [
    13,
    14,
    15
   ]
  }
 },
 {
  "id": "m09",
  "originalName": "LUCY MAGIGE KAZIMIRI .",
  "name": "LUCY MAGIGE KAZIMIRI",
  "availability": {
   "2026-12-14": [
    15
   ],
   "2026-12-15": [
    11
   ],
   "2026-12-16": [
    10
   ],
   "2026-12-17": [
    10
   ]
  }
 },
 {
  "id": "m10",
  "originalName": "MAHAM AHMED SIDDIQUI .",
  "name": "MAHAM AHMED SIDDIQUI",
  "availability": {
   "2026-12-14": [
    12,
    13
   ],
   "2026-12-15": [],
   "2026-12-16": [
    14
   ],
   "2026-12-17": [
    14
   ]
  }
 },
 {
  "id": "m11",
  "originalName": "MOHAMMED SADIQ BHALEEM .",
  "name": "MOHAMMED SADIQ BHALEEM",
  "availability": {
   "2026-12-14": [],
   "2026-12-15": [],
   "2026-12-16": [],
   "2026-12-17": []
  }
 },
 {
  "id": "m12",
  "originalName": "MUHAMMAD ALFAIM BIN MOHD. HASSAN .",
  "name": "MUHAMMAD ALFAIM BIN MOHD. HASSAN",
  "availability": {
   "2026-12-14": [],
   "2026-12-15": [
    12
   ],
   "2026-12-16": [],
   "2026-12-17": [
    11,
    13
   ]
  }
 },
 {
  "id": "m13",
  "originalName": "MUHAMMAD ZAKI ULLAH KHAN .",
  "name": "MUHAMMAD ZAKI ULLAH KHAN",
  "availability": {
   "2026-12-14": [],
   "2026-12-15": [],
   "2026-12-16": [],
   "2026-12-17": []
  }
 },
 {
  "id": "m14",
  "originalName": "MYSHA TASIM SIMKY .",
  "name": "MYSHA TASIM SIMKY",
  "availability": {
   "2026-12-14": [
    13
   ],
   "2026-12-15": [
    15
   ],
   "2026-12-16": [
    10
   ],
   "2026-12-17": []
  }
 },
 {
  "id": "m15",
  "originalName": "YONG ZHONG RU .",
  "name": "YONG ZHONG RU",
  "availability": {
   "2026-12-14": [
    9,
    10
   ],
   "2026-12-15": [
    13,
    14
   ],
   "2026-12-16": [
    9,
    10
   ],
   "2026-12-17": [
    12
   ]
  }
 }
];

const EVENT = {
  name: "CC2_Group5_Event",
  dates: ["2026-12-14", "2026-12-15", "2026-12-16", "2026-12-17"],
  dayNames: { "2026-12-14": "Monday", "2026-12-15": "Tuesday", "2026-12-16": "Wednesday", "2026-12-17": "Thursday" },
  startHour: 9, endHour: 16, targetPerSlot: 2
};
const STORAGE_KEY = "boothflow.v2";
const LEGACY_STORAGE_KEY = "boothflow.v1";
const STATE_VERSION = 2;
/* Exclusive-pair rule (user instruction, 13 Dec 2026): "Pair us together
   whenever we overlap, just us two." MAHAM AHMED SIDDIQUI (m10) and
   GHULAM MOHIUDDIN (m03) are paired together in every slot where both
   ticked availability, and no third person may ever be assigned to a
   period where both of them are assigned. */
const EXCLUSIVE_PAIR = ["m03", "m10"];
const EXCLUSIVE_PAIR_LABEL = "GHULAM MOHIUDDIN + MAHAM AHMED SIDDIQUI";

/* ---------- Small helpers ---------- */
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pad = n => String(n).padStart(2, "0");
const toMin = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const toTime = mins => pad(Math.floor(mins / 60)) + ":" + pad(mins % 60);
function fmtTime(t) {
  let [h, m] = t.split(":").map(Number);
  const ap = h >= 12 ? "PM" : "AM"; h = h % 12 || 12;
  return h + ":" + pad(m) + " " + ap;
}
const fmtHour = h => fmtTime(pad(h) + ":00");
function fmtDate(d) {
  const dt = new Date(d + "T00:00:00");
  return dt.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}
const dayLabel = d => (EVENT.dayNames[d] ? EVENT.dayNames[d] + " " : "") + fmtDate(d);
const uid = p => p + "-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
const initials = name => name.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join("").toUpperCase();
const shiftHours = s => Math.max(0, (toMin(s.end) - toMin(s.start)) / 60);
const overlaps = (aStart, aEnd, bStart, bEnd) => toMin(aStart) < toMin(bEnd) && toMin(bStart) < toMin(aEnd);
function toast(msg, isError) {
  const el = document.createElement("div");
  el.className = "toast" + (isError ? " error" : "");
  el.textContent = msg;
  $("#toasts").appendChild(el);
  setTimeout(() => el.remove(), 4200);
}

/* ---------- State ---------- */
let state = null;
const ui = { view: "dashboard", ttMode: "weekly", ttDate: EVENT.dates[0], profileId: null, lbMode: "completedHours", registrySearch: "", editingRegistryId: null };
const PAYMENT_METHODS = ["Touch 'n Go", "Cash"];

function freshState() {
  const s = {
    version: STATE_VERSION,
    members: JSON.parse(JSON.stringify(ORIGINAL_MEMBERS)),
    shifts: [],
    exceptions: [],
    registry: [],
    registryUpdatedAt: 0,
    locked: false,
    lockedAt: 0,
    createdAt: new Date().toISOString(),
    source: "CC2_Group5 sheet snapshot 2026-12-13"
  };
  s.shifts = generateSchedule(s, []);
  return s;
}
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.members) && Array.isArray(parsed.shifts)) {
        parsed.exceptions = Array.isArray(parsed.exceptions) ? parsed.exceptions : [];
        parsed.registry = Array.isArray(parsed.registry) ? parsed.registry : [];
        parsed.registryUpdatedAt = typeof parsed.registryUpdatedAt === "number" ? parsed.registryUpdatedAt : 0;
        parsed.locked = !!parsed.locked;
        parsed.lockedAt = typeof parsed.lockedAt === "number" ? parsed.lockedAt : 0;
        return parsed;
      }
    }
    /* Migration from boothflow.v1 (pre exclusive-pair rule): preserve the
       user's members, exceptions and every manual / completed / cancelled
       shift, and regenerate only the auto-generated scheduled shifts so the
       new pairing rule takes effect. The old v1 entry is left untouched as
       a fallback; v2 takes precedence from now on. */
    const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacyRaw) {
      const legacy = JSON.parse(legacyRaw);
      if (legacy && Array.isArray(legacy.members) && Array.isArray(legacy.shifts)) {
        const kept = legacy.shifts.filter(s => !(s.source === "auto" && s.status === "scheduled"));
        const migrated = {
          version: STATE_VERSION,
          members: legacy.members,
          shifts: kept,
          exceptions: Array.isArray(legacy.exceptions) ? legacy.exceptions : [],
          registry: Array.isArray(legacy.registry) ? legacy.registry : [],
          registryUpdatedAt: typeof legacy.registryUpdatedAt === "number" ? legacy.registryUpdatedAt : 0,
          locked: false, lockedAt: 0,
          createdAt: legacy.createdAt || new Date().toISOString(),
          source: (legacy.source || "CC2_Group5 sheet snapshot 2026-12-13") +
            " · migrated from boothflow.v1 (auto schedule regenerated)"
        };
        migrated.shifts = kept.concat(generateSchedule(migrated, kept));
        saveState(migrated);
        return migrated;
      }
    }
  } catch (e) { /* corrupted storage falls through to a fresh dataset */ }
  const s = freshState();
  saveState(s);
  return s;
}
function saveState(s) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s || state)); }
  catch (e) { toast("Could not save to localStorage: " + e.message, true); }
}
const memberById = id => state.members.find(m => m.id === id);
const activeShifts = () => state.shifts.filter(s => s.status !== "cancelled");
/* Event lock: once locked, every mutating action is blocked for everyone
   (viewing, search, filters and exports keep working). The lock flag is
   part of the synced state, so it applies on every phone that has the
   current app version. Unlocking stays possible from Manage & Data with
   a confirmation, as a safety valve against locking by mistake. */
const isLocked = () => !!(state && state.locked);
function guardLocked() {
  if (!isLocked()) return false;
  toast("BoothFlow is locked. The event is closed, so no more editing can be done. Viewing and exports still work.", true);
  return true;
}

/* ---------- Availability ----------
   A member is available for a period if every hourly slot it touches was
   ticked in the sheet, OR a recorded one-time exception covers the period. */
function tickedFor(member, date, start, end) {
  const hours = (member.availability && member.availability[date]) || [];
  for (let t = toMin(start); t < toMin(end); t += 30) {
    if (!hours.includes(Math.floor(t / 60))) return false;
  }
  return true;
}
function exceptionCovers(memberId, date, start, end, pool) {
  return (pool || state.exceptions).some(x =>
    x.memberId === memberId && x.date === date && toMin(x.start) <= toMin(start) && toMin(x.end) >= toMin(end));
}
function isAvailable(member, date, start, end, pool) {
  return tickedFor(member, date, start, end) || exceptionCovers(member.id, date, start, end, pool);
}
const totalAvailability = m => EVENT.dates.reduce((n, d) => n + (((m.availability || {})[d] || []).length), 0);

/* ---------- Auto-scheduler ----------
   Phase 1 (exclusive pair): in every slot where both EXCLUSIVE_PAIR members
   ticked availability, they are assigned together, just the two of them.
   Kept shifts can only prevent this if they already occupy the slot with a
   third person or one of the pair cancelled that slot (kept records are
   never overridden).
   Phase 2: remaining slots are filled scarcest-first. Target =
   min(2, available candidates). Candidate score (lower wins): assigned
   hours dominate (fairness), then a back-to-back penalty, then shift
   count, then total availability (scarce members preferred so their few
   slots are used). Kept shifts (manual / completed / cancelled) are
   respected: coverage they already provide is counted, overlapping members
   are excluded, and a member who cancelled a slot is not silently re-added
   to it. Never assigns outside ticked availability, and never adds a third
   person to a period where both exclusive-pair members are assigned. */
function generateSchedule(st, keptShifts) {
  const kept = keptShifts || [];
  const assigned = {}; // memberId -> {hours, shifts, slots:Set "date|hour"}
  st.members.forEach(m => assigned[m.id] = { hours: 0, shifts: 0, slots: new Set() });
  kept.filter(s => s.status !== "cancelled").forEach(s => {
    const a = assigned[s.memberId]; if (!a) return;
    a.hours += shiftHours(s); a.shifts += 1;
    for (let t = toMin(s.start); t < toMin(s.end); t += 60) a.slots.add(s.date + "|" + Math.floor(t / 60));
  });

  const slots = [];
  EVENT.dates.forEach(date => {
    for (let h = EVENT.startHour; h < EVENT.endHour; h++) {
      const start = pad(h) + ":00", end = pad(h + 1) + ":00";
      const candidates = st.members.filter(m => tickedFor(m, date, start, end));
      slots.push({ date, hour: h, start, end, candidates });
    }
  });
  const generated = [];
  const addGenerated = (m, slot) => {
    generated.push({
      id: uid("shift"), memberId: m.id, date: slot.date, start: slot.start, end: slot.end,
      status: "scheduled", source: "auto", notes: "", exception: false, exceptionReason: ""
    });
    const a = assigned[m.id];
    a.hours += 1; a.shifts += 1; a.slots.add(slot.date + "|" + slot.hour);
  };
  const coveringKept = slot => kept.filter(s => s.status !== "cancelled" && s.date === slot.date &&
    overlaps(s.start, s.end, slot.start, slot.end));
  const blockedFor = slot => new Set(kept.filter(s => s.date === slot.date &&
    overlaps(s.start, s.end, slot.start, slot.end)).map(s => s.memberId));

  /* Phase 1: exclusive pair together in every overlapping-availability slot. */
  const pairDone = new Set();
  slots.forEach(slot => {
    const pairMembers = EXCLUSIVE_PAIR.map(id => slot.candidates.find(m => m.id === id));
    if (pairMembers.some(m => !m)) return; // both must have ticked this slot
    const covering = coveringKept(slot);
    const coveringIds = new Set(covering.map(s => s.memberId));
    const blocked = blockedFor(slot);
    const thirdPresent = covering.some(s => !EXCLUSIVE_PAIR.includes(s.memberId));
    if (thirdPresent) return; // kept manual/completed shift occupies the slot; never override it
    const missing = pairMembers.filter(m => !coveringIds.has(m.id));
    if (missing.some(m => blocked.has(m.id))) return; // one of them cancelled this slot; respect it
    missing.forEach(m => addGenerated(m, slot));
    pairDone.add(slot.date + "|" + slot.hour);
  });

  /* Phase 2: fair fill of the remaining slots, scarcest first. */
  slots.filter(slot => !pairDone.has(slot.date + "|" + slot.hour))
    .sort((a, b) => a.candidates.length - b.candidates.length ||
      a.date.localeCompare(b.date) || a.hour - b.hour)
    .forEach(slot => {
      const covering = coveringKept(slot);
      let need = Math.min(EVENT.targetPerSlot, slot.candidates.length) - covering.length;
      if (need <= 0) return;
      const blocked = blockedFor(slot);
      const coveringIds = new Set(covering.map(s => s.memberId));
      const pool = slot.candidates.filter(m => {
        if (blocked.has(m.id) || assigned[m.id].slots.has(slot.date + "|" + slot.hour)) return false;
        /* Exclusive-pair guard: adding this candidate must not create a
           period containing both pair members plus a third person. */
        const resulting = new Set(coveringIds); resulting.add(m.id);
        if (resulting.size > 2 && EXCLUSIVE_PAIR.every(id => resulting.has(id))) return false;
        return true;
      });
      const score = m => {
        const a = assigned[m.id];
        const backToBack = (a.slots.has(slot.date + "|" + (slot.hour - 1)) ||
          a.slots.has(slot.date + "|" + (slot.hour + 1))) ? 1 : 0;
        return a.hours * 10 + backToBack * 3 + a.shifts * 0.5 + totalAvailability(m) * 0.1;
      };
      pool.sort((x, y) => score(x) - score(y) || x.name.localeCompare(y.name));
      pool.slice(0, need).forEach(m => addGenerated(m, slot));
    });
  return generated.sort((a, b) => a.date.localeCompare(b.date) ||
    a.start.localeCompare(b.start) || a.memberId.localeCompare(b.memberId));
}

/* ---------- Derived statistics (always from shift records) ---------- */
function memberStats(memberId) {
  const mine = state.shifts.filter(s => s.memberId === memberId);
  const sched = mine.filter(s => s.status === "scheduled");
  const done = mine.filter(s => s.status === "completed");
  const now = new Date();
  const upcoming = sched.filter(s => new Date(s.date + "T" + s.end + ":00") > now);
  return {
    scheduledShifts: sched.length, completedShifts: done.length,
    scheduledHours: sched.reduce((n, s) => n + shiftHours(s), 0),
    completedHours: done.reduce((n, s) => n + shiftHours(s), 0),
    upcomingShifts: upcoming.length,
    cancelledShifts: mine.filter(s => s.status === "cancelled").length
  };
}
function slotCoverage(date, hour) {
  const start = pad(hour) + ":00", end = pad(hour + 1) + ":00";
  const covering = activeShifts().filter(s => s.date === date && overlaps(s.start, s.end, start, end));
  const available = state.members.filter(m => isAvailable(m, date, start, end));
  return { date, hour, start, end, covering, available, count: covering.length };
}
function allSlots() {
  const out = [];
  EVENT.dates.forEach(d => { for (let h = EVENT.startHour; h < EVENT.endHour; h++) out.push(slotCoverage(d, h)); });
  return out;
}
/* Would assigning memberId for date/start-end create a period where both
   exclusive-pair members AND at least one other person are assigned?
   Checks partial overlaps, not just identical slots; cancelled shifts are
   ignored. Returns the other members involved, or null if fine. */
function exclusivePairViolation(memberId, date, start, end, excludeShiftId) {
  const others = activeShifts().filter(s => s.id !== excludeShiftId && s.date === date &&
    overlaps(s.start, s.end, start, end));
  /* Check every sub-period bounded by shift start/end times inside the
     proposed period, so partial overlaps are caught exactly. */
  const points = new Set([toMin(start), toMin(end)]);
  others.forEach(s => {
    points.add(Math.max(toMin(start), toMin(s.start)));
    points.add(Math.min(toMin(end), toMin(s.end)));
  });
  const sorted = Array.from(points).sort((a, b) => a - b);
  for (let i = 0; i < sorted.length - 1; i++) {
    const t = sorted[i];
    if (t >= sorted[i + 1]) continue;
    const present = new Set([memberId]);
    others.forEach(s => { if (toMin(s.start) <= t && t < toMin(s.end)) present.add(s.memberId); });
    if (present.size > 2 && EXCLUSIVE_PAIR.every(id => present.has(id)))
      return Array.from(present);
  }
  return null;
}
function findConflicts() {
  const conflicts = [];
  state.members.forEach(m => {
    const mine = activeShifts().filter(s => s.memberId === m.id)
      .sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));
    for (let i = 0; i < mine.length; i++) for (let j = i + 1; j < mine.length; j++) {
      if (mine[i].date === mine[j].date && overlaps(mine[i].start, mine[i].end, mine[j].start, mine[j].end))
        conflicts.push({ type: "overlap", member: m, a: mine[i], b: mine[j] });
    }
  });
  activeShifts().forEach(s => {
    const m = memberById(s.memberId);
    if (m && !s.exception && !isAvailable(m, s.date, s.start, s.end))
      conflicts.push({ type: "unavailable", member: m, a: s });
  });
  /* Exclusive-pair violations (can only exist via imported data, since the
     form blocks creating them): flag each date/period once. */
  const seenPair = new Set();
  activeShifts().forEach(s => {
    if (EXCLUSIVE_PAIR.includes(s.memberId)) return;
    /* A completed shift records who actually worked; three people having
       worked a finished slot is history, not a scheduling conflict. */
    if (s.status === "completed") return;
    const present = exclusivePairViolation(s.memberId, s.date, s.start, s.end, s.id);
    if (!present) return;
    const key = s.date + "|" + present.slice().sort().join(",");
    if (seenPair.has(key)) return;
    seenPair.add(key);
    conflicts.push({ type: "exclusive-pair", member: memberById(s.memberId), a: s, present });
  });
  return conflicts;
}
function currentCoverage() {
  const now = new Date();
  const today = now.getFullYear() + "-" + pad(now.getMonth() + 1) + "-" + pad(now.getDate());
  const mins = now.getHours() * 60 + now.getMinutes();
  if (EVENT.dates.includes(today) && mins >= EVENT.startHour * 60 && mins < EVENT.endHour * 60) {
    const cov = slotCoverage(today, Math.floor(mins / 60));
    return { live: true, cov, label: cov.count + " at booth now" };
  }
  const next = allSlots().find(s => new Date(s.date + "T" + s.start + ":00") > now);
  return { live: false, next, label: next ? "Booth closed now · next slot " + dayLabel(next.date) + " " + fmtTime(next.start) : "Event finished" };
}

/* ---------- Rendering ---------- */
function statusBadge(s) {
  let h = '<span class="badge badge-' + s.status + '">' + s.status + "</span> " +
    '<span class="badge badge-' + s.source + '">' + s.source + "</span>";
  if (s.exception) h += ' <span class="badge badge-exception">exception</span>';
  return h;
}
function shiftRow(s, showMember) {
  const m = memberById(s.memberId);
  return "<tr data-shift-row=\"" + s.id + "\">" +
    (showMember ? "<td><strong>" + esc(m ? m.name : "?") + "</strong></td>" : "") +
    "<td>" + esc(dayLabel(s.date)) + "</td>" +
    "<td>" + fmtTime(s.start) + " – " + fmtTime(s.end) + "</td>" +
    "<td>" + shiftHours(s) + "h</td>" +
    "<td>" + statusBadge(s) + (s.notes ? "<br><span class=\"hint\">" + esc(s.notes) + "</span>" : "") +
    (s.exception && s.exceptionReason ? "<br><span class=\"hint\">Exception: " + esc(s.exceptionReason) + "</span>" : "") + "</td>" +
    "<td><div class=\"row-actions\">" +
    (isLocked() ? '<span class="hint">Locked</span>' :
    "<button class=\"btn btn-ghost btn-sm\" data-action=\"edit\" data-id=\"" + s.id + "\">Edit / reassign</button>" +
    (s.status === "scheduled" ? "<button class=\"btn btn-ghost btn-sm\" data-action=\"complete\" data-id=\"" + s.id + "\">Mark completed</button>" +
      "<button class=\"btn btn-ghost btn-sm\" data-action=\"cancel\" data-id=\"" + s.id + "\">Cancel shift</button>" : "") +
    (s.status !== "scheduled" ? "<button class=\"btn btn-ghost btn-sm\" data-action=\"reopen\" data-id=\"" + s.id + "\">Back to scheduled</button>" : "") +
    "<button class=\"btn btn-ghost btn-sm\" data-action=\"delete\" data-id=\"" + s.id + "\">Delete</button>") +
    "</div></td></tr>";
}
function shiftTable(shifts, showMember) {
  if (!shifts.length) return '<div class="empty">No shifts match. Add one with “+ Add shift”, or clear the filters.</div>';
  const sorted = shifts.slice().sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));
  return '<div class="table-wrap"><table><thead><tr>' + (showMember ? "<th>Member</th>" : "") +
    "<th>Date</th><th>Time</th><th>Hours</th><th>Status</th><th>Actions</th></tr></thead><tbody>" +
    sorted.map(s => shiftRow(s, showMember)).join("") + "</tbody></table></div>";
}

function slotCell(cov) {
  const allDone = cov.count > 0 && cov.covering.every(s => s.status === "completed");
  const cls = allDone ? "all-completed" : cov.count >= 2 ? "covered" : cov.count === 1 ? "insufficient" : "uncovered";
  const isExclusivePair = cov.count === 2 &&
    EXCLUSIVE_PAIR.every(id => cov.covering.some(s => s.memberId === id));
  const statusText = allDone ? "Completed" : cov.count >= 2 ? "Covered" : cov.count === 1 ? "Insufficient" : "Uncovered";
  const people = cov.covering.length
    ? cov.covering.map(s => {
        const m = memberById(s.memberId);
        return '<span class="person' + (s.status === "completed" ? " done" : "") + '">' +
          esc(m ? m.name : "?") + (s.exception ? " ★" : "") + (s.status === "completed" ? " ✓" : "") + "</span>";
      }).join("")
    : '<span class="none">Nobody assigned</span>';
  const cancelled = state.shifts.filter(s => s.status === "cancelled" && s.date === cov.date &&
    overlaps(s.start, s.end, cov.start, cov.end));
  const cancelledHtml = cancelled.map(s => {
    const m = memberById(s.memberId);
    return '<span class="person cancelled">' + esc(m ? m.name : "?") + " (cancelled)</span>";
  }).join("");
  return '<button type="button" class="slot ' + cls + '" data-slot="' + cov.date + "|" + cov.hour +
    '" data-testid="slot-' + cov.date + "-" + cov.hour + '">' +
    '<span class="slot-top"><span class="slot-status">' + statusText + '</span>' +
    '<span class="count">' + cov.count + " / 2</span></span>" + people + cancelledHtml + "</button>";
}
function timetableGrid(dates) {
  const daily = dates.length === 1;
  let h = '<div class="tt-wrap"><div class="tt-grid' + (daily ? " daily" : "") + '">';
  h += '<div class="tt-head">Time</div>' + dates.map(d =>
    '<div class="tt-head">' + esc(EVENT.dayNames[d] || "") + "<small>" + fmtDate(d) + "</small></div>").join("");
  for (let hour = EVENT.startHour; hour < EVENT.endHour; hour++) {
    h += '<div class="tt-time">' + fmtHour(hour) + " –<br>" + fmtHour(hour + 1) + "</div>";
    dates.forEach(d => { h += slotCell(slotCoverage(d, hour)); });
  }
  return h + "</div></div>" +
    '<p class="hint" style="margin-top:10px">★ = assigned via a one-time availability exception · ✓ = completed. Click a slot for details and actions.</p>';
}
function monthlyOverview() {
  // December 2026: 1 Dec 2026 is a Tuesday (verified from the event dates:
  // 14 Dec 2026 is a Monday, so 1 Dec is a Tuesday).
  const firstDow = 2; // 0=Sun ... 2=Tue
  let h = '<div class="month-grid">' +
    ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(d => '<div class="month-dow">' + d + "</div>").join("");
  for (let i = 0; i < firstDow; i++) h += '<div class="month-day"></div>';
  for (let day = 1; day <= 31; day++) {
    const date = "2026-12-" + pad(day);
    if (EVENT.dates.includes(date)) {
      const slots = allSlots().filter(s => s.date === date);
      const covered = slots.filter(s => s.count >= 2).length;
      h += '<button type="button" class="month-day event" data-month-day="' + date + '">' + day +
        "<small>Booth day · " + covered + "/7 slots covered</small></button>";
    } else h += '<div class="month-day">' + day + "</div>";
  }
  return h + '</div><p class="hint" style="margin-top:10px">Only 14–17 December are booth days. Click one to see its daily timetable.</p>';
}

function renderDashboard() {
  const slots = allSlots();
  const uncovered = slots.filter(s => s.count === 0);
  const insufficient = slots.filter(s => s.count === 1);
  const conflicts = findConflicts();
  const sched = state.shifts.filter(s => s.status === "scheduled");
  const done = state.shifts.filter(s => s.status === "completed");
  const now = new Date();
  const upcoming = sched.filter(s => new Date(s.date + "T" + s.end + ":00") > now)
    .sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));
  const cur = currentCoverage();
  const ranked = state.members.map(m => ({ m, st: memberStats(m.id) }))
    .sort((a, b) => (b.st.scheduledHours + b.st.completedHours) - (a.st.scheduledHours + a.st.completedHours));
  const top = ranked[0];

  const stats = [
    ["Team members", state.members.length, state.members.filter(m => totalAvailability(m) === 0).length + " ticked no availability", ""],
    ["Scheduled shifts", sched.length, sched.reduce((n, s) => n + shiftHours(s), 0) + " scheduled hours", ""],
    ["Completed hours", done.reduce((n, s) => n + shiftHours(s), 0), done.length + " completed shifts", "good"],
    ["Uncovered slots", uncovered.length, insufficient.length + " more with only 1 person", uncovered.length ? "warn" : "good"],
    ["Scheduling conflicts", conflicts.length, conflicts.length ? "See warnings below" : "No overlaps or invalid assignments", conflicts.length ? "warn" : "good"],
    ["Current coverage", cur.live ? cur.cov.count + " / 2" : "—", cur.label, cur.live && cur.cov.count < 2 ? "warn" : ""],
    ["Upcoming shifts", upcoming.length, upcoming.length ? "Next: " + esc(memberById(upcoming[0].memberId).name) + ", " + dayLabel(upcoming[0].date) + " " + fmtTime(upcoming[0].start) : "None upcoming", ""],
    ["Highest hours", top ? (top.st.scheduledHours + top.st.completedHours) + "h" : "0h", top ? esc(top.m.name) + " (scheduled + completed)" : "", ""]
  ];
  $("#statGrid").innerHTML = stats.map(([label, value, sub, cls]) =>
    '<div class="stat ' + cls + '"><div class="stat-label">' + label + '</div><div class="stat-value" data-stat="' +
    label.toLowerCase().replace(/[^a-z]+/g, "-") + '">' + value + '</div><div class="stat-sub">' + sub + "</div></div>").join("");

  const banner = $("#alertBanner");
  if (isLocked()) {
    banner.innerHTML = '<div class="alert alert-locked" data-testid="locked-banner"><strong>Locked.</strong> ' +
      "The event is closed and no more editing can be done. Viewing, search and exports still work. " +
      '<button type="button" class="btn btn-ghost btn-sm" data-action="view-summary" data-testid="btn-view-summary">View closing summary</button></div>';
  } else if (uncovered.length || insufficient.length) {
    banner.innerHTML = '<div class="alert" data-testid="alert-banner"><strong>Coverage gaps from the original sheet:</strong> ' +
      uncovered.length + " slot(s) have nobody available and " + insufficient.length +
      " slot(s) have only one person available, so full two-person coverage is impossible from ticked availability alone. " +
      "Use Manage &amp; Data to record one-time exceptions when someone confirms they can cover a gap.</div>";
  } else banner.innerHTML = "";

  renderFilteredShifts();
  $("#dashboardTimetable").innerHTML = timetableGrid(EVENT.dates);

  const warnHtml = [];
  slots.filter(s => s.count < 2).forEach(s => {
    warnHtml.push('<button type="button" class="warning-item' + (s.count === 0 ? " uncovered" : "") +
      '" data-slot="' + s.date + "|" + s.hour + '"><span>' + (s.count === 0 ? "🔴" : "🟠") + "</span><span><strong>" +
      dayLabel(s.date) + ", " + fmtTime(s.start) + " – " + fmtTime(s.end) + "</strong>: " +
      (s.count === 0 ? "uncovered" : "only 1 person assigned") + ". " + s.available.length +
      " member(s) ticked available for this slot.</span></button>");
  });
  conflicts.forEach(c => {
    warnHtml.push('<div class="warning-item uncovered"><span>⚠️</span><span><strong>Conflict:</strong> ' +
      esc(c.member.name) + (c.type === "overlap"
        ? " has overlapping shifts on " + dayLabel(c.a.date) + " (" + fmtTime(c.a.start) + "–" + fmtTime(c.a.end) +
          " and " + fmtTime(c.b.start) + "–" + fmtTime(c.b.end) + ")."
        : c.type === "exclusive-pair"
        ? " is assigned on " + dayLabel(c.a.date) + " " + fmtTime(c.a.start) + "–" + fmtTime(c.a.end) +
          " at a time that is already fully covered by two people. Edit, reassign or cancel one of these shifts."
        : " is assigned " + dayLabel(c.a.date) + " " + fmtTime(c.a.start) + "–" + fmtTime(c.a.end) +
          " outside ticked availability with no exception recorded.") + "</span></div>");
  });
  $("#warningsList").innerHTML = warnHtml.length ? warnHtml.join("") :
    '<div class="empty">No coverage warnings. Every slot has at least two people.</div>';

  $("#upcomingList").innerHTML = upcoming.length
    ? upcoming.slice(0, 8).map(s =>
      '<div class="list-item"><span><strong>' + esc(memberById(s.memberId).name) + "</strong></span><span>" +
      dayLabel(s.date) + " · " + fmtTime(s.start) + " – " + fmtTime(s.end) + "</span></div>").join("")
    : '<div class="empty">No upcoming scheduled shifts.</div>';

  $("#memberChips").innerHTML = state.members.map(m => {
    const st = memberStats(m.id);
    return '<button type="button" class="chip" data-profile="' + m.id + '">' + esc(m.name) +
      " <small>" + (st.scheduledHours + st.completedHours) + "h</small></button>";
  }).join("");
}

function renderFilteredShifts() {
  const q = ($("#filterSearch").value || "").toLowerCase();
  const fm = $("#filterMember").value, fd = $("#filterDate").value, fs = $("#filterStatus").value;
  const list = state.shifts.filter(s => {
    const m = memberById(s.memberId);
    if (fm && s.memberId !== fm) return false;
    if (fd && s.date !== fd) return false;
    if (fs && s.status !== fs) return false;
    if (q && !(m.name.toLowerCase().includes(q) || s.status.includes(q) ||
      (s.notes || "").toLowerCase().includes(q) || s.date.includes(q))) return false;
    return true;
  });
  $("#filteredShifts").innerHTML =
    '<p class="hint" data-testid="filtered-count">' + list.length + " shift(s) shown</p>" + shiftTable(list, true);
}

function renderTimetable() {
  $$("[data-ttmode]").forEach(b => b.classList.toggle("active", b.dataset.ttmode === ui.ttMode));
  $("#ttDate").value = ui.ttDate;
  $("#timetableBody").innerHTML = ui.ttMode === "weekly" ? timetableGrid(EVENT.dates)
    : ui.ttMode === "daily" ? timetableGrid([ui.ttDate]) : monthlyOverview();
}

function renderMembers() {
  const maxHours = Math.max(1, ...state.members.map(m => {
    const st = memberStats(m.id); return st.scheduledHours + st.completedHours;
  }));
  $("#memberGrid").innerHTML = state.members.map(m => {
    const st = memberStats(m.id);
    const total = st.scheduledHours + st.completedHours;
    return '<button type="button" class="member-card" data-profile="' + m.id + '" data-testid="member-card-' + m.id + '">' +
      '<span class="avatar">' + initials(m.name) + '</span>' +
      '<span class="mname">' + esc(m.name) + "</span>" +
      '<span class="mmeta" style="display:block">Ticked available: ' + totalAvailability(m) + " slot(s)<br>" +
      "Scheduled: " + st.scheduledHours + "h (" + st.scheduledShifts + " shifts) · Completed: " +
      st.completedHours + "h</span>" +
      '<span class="bar" style="display:block"><span style="display:block;height:100%;width:' +
      Math.round(total / maxHours * 100) + '%;background:linear-gradient(90deg,var(--primary),var(--accent))"></span></span>' +
      "</button>";
  }).join("");
  if (ui.profileId) renderProfile(ui.profileId);
}

function renderProfile(memberId) {
  const m = memberById(memberId);
  if (!m) return;
  ui.profileId = memberId;
  $("#membersHome").hidden = true;
  const home = $("#profileHome");
  home.hidden = false;
  const idx = state.members.findIndex(x => x.id === memberId);
  const prev = state.members[(idx - 1 + state.members.length) % state.members.length];
  const next = state.members[(idx + 1) % state.members.length];
  const st = memberStats(memberId);
  const mine = state.shifts.filter(s => s.memberId === memberId);
  const now = new Date();
  const upcoming = mine.filter(s => s.status === "scheduled" && new Date(s.date + "T" + s.end + ":00") > now);
  const completed = mine.filter(s => s.status === "completed");
  const maxHours = Math.max(1, ...state.members.map(x => {
    const s2 = memberStats(x.id); return s2.scheduledHours + s2.completedHours;
  }));
  const total = st.scheduledHours + st.completedHours;
  const availTotal = totalAvailability(m);

  let avail = '<div class="tt-wrap"><div class="avail-grid"><div class="avail-head">Day</div>' +
    Array.from({ length: 7 }, (_, i) => '<div class="avail-head">' + fmtHour(9 + i) + "</div>").join("");
  EVENT.dates.forEach(d => {
    avail += '<div class="avail-day">' + EVENT.dayNames[d].slice(0, 3) + " " + fmtDate(d).replace(/ \d{4}$/, "") + "</div>";
    for (let h = 9; h < 16; h++) {
      const ticked = (((m.availability || {})[d]) || []).includes(h);
      const assigned = activeShifts().some(s => s.memberId === m.id && s.date === d &&
        overlaps(s.start, s.end, pad(h) + ":00", pad(h + 1) + ":00"));
      avail += '<div class="avail-cell' + (ticked ? " yes" : "") + (assigned ? " assigned" : "") + '">' +
        (ticked ? "✓ available" : "—") + (assigned ? "<br>assigned" : "") + "</div>";
    }
  });
  avail += "</div></div>";

  home.innerHTML =
    '<div class="card"><div class="btn-row" style="justify-content:space-between;margin-top:0">' +
    '<button class="btn btn-ghost btn-sm" data-action="back-members">← All members</button>' +
    '<span class="btn-row" style="margin:0"><button class="btn btn-ghost btn-sm" data-profile="' + prev.id + '">← ' + esc(prev.name) + "</button>" +
    '<select id="profileSwitcher" data-testid="profile-switcher" style="width:auto">' +
    state.members.map(x => '<option value="' + x.id + '"' + (x.id === m.id ? " selected" : "") + ">" + esc(x.name) + "</option>").join("") +
    "</select>" +
    '<button class="btn btn-ghost btn-sm" data-profile="' + next.id + '">' + esc(next.name) + " →</button></span></div>" +
    '<div class="profile-head"><span class="avatar lg">' + initials(m.name) + '</span><div class="grow">' +
    "<h2 data-testid=\"profile-name\">" + esc(m.name) + "</h2>" +
    '<p class="hint" style="margin:3px 0">Original sheet name: “' + esc(m.originalName) + "” · Member " + (idx + 1) + " of 15</p>" +
    '<div class="bar" style="max-width:420px"><div style="width:' + Math.round(total / maxHours * 100) + '%"></div></div>' +
    '<p class="hint" style="margin:5px 0 0">Participation: ' + total + "h assigned of " + availTotal +
    " ticked-available slot(s)" + (availTotal ? " (" + Math.round(total / availTotal * 100) + "% of their availability used)" : "; this member ticked no availability in the sheet") + "</p>" +
    '</div><button class="btn btn-primary" data-action="add-for-member" data-id="' + m.id + '"' + (isLocked() ? " disabled" : "") + '>+ Add shift for this member</button></div>' +
    '<div class="stat-grid" style="margin-top:16px">' +
    [["Scheduled shifts", st.scheduledShifts], ["Completed shifts", st.completedShifts],
     ["Scheduled hours", st.scheduledHours + "h"], ["Completed hours", st.completedHours + "h"],
     ["Upcoming shifts", st.upcomingShifts], ["Cancelled shifts", st.cancelledShifts]]
      .map(([l, v]) => '<div class="stat"><div class="stat-label">' + l + '</div><div class="stat-value">' + v + "</div></div>").join("") +
    "</div></div>" +
    '<div class="card"><div class="card-head"><h2>Original availability / preferred timings</h2></div>' +
    '<p class="hint">The sheet had one checkbox grid with no separate preference column, so ticked slots below are this member\'s available/preferred times combined. Blue outline = currently assigned.</p>' +
    avail + "</div>" +
    '<div class="card"><div class="card-head"><h2>Assigned shifts (' + mine.length + ')</h2></div>' + shiftTable(mine, false) + "</div>" +
    '<div class="grid-2"><div class="card"><div class="card-head"><h2>Upcoming (' + upcoming.length + ')</h2></div>' +
    (upcoming.length ? shiftTable(upcoming, false) : '<div class="empty">No upcoming shifts.</div>') + "</div>" +
    '<div class="card"><div class="card-head"><h2>Completed (' + completed.length + ')</h2></div>' +
    (completed.length ? shiftTable(completed, false) : '<div class="empty">No completed shifts yet. A shift can be marked completed after it ends.</div>') +
    "</div></div>";
  const sw = $("#profileSwitcher");
  if (sw) sw.addEventListener("change", () => renderProfile(sw.value));
}

function leaderboardRows() {
  const key = ui.lbMode;
  return state.members.map(m => ({ m, st: memberStats(m.id) }))
    .sort((a, b) => b.st[key] - a.st[key] ||
      (b.st.scheduledHours + b.st.completedHours) - (a.st.scheduledHours + a.st.completedHours) ||
      a.m.name.localeCompare(b.m.name));
}
function renderLeaderboard() {
  $$("[data-lbmode]").forEach(b => b.classList.toggle("active", b.dataset.lbmode === ui.lbMode));
  const medals = ["🥇", "🥈", "🥉"];
  const rows = leaderboardRows();
  $("#leaderboardBody").innerHTML = '<div class="table-wrap"><table data-testid="leaderboard-table"><thead><tr>' +
    "<th>Rank</th><th>Member</th><th>Scheduled hours</th><th>Completed hours</th><th>Scheduled shifts</th><th>Completed shifts</th><th>Upcoming</th></tr></thead><tbody>" +
    rows.map((r, i) =>
      '<tr class="' + (i < 3 ? "top" + (i + 1) : "") + '"><td><span class="rank-num">' + (i + 1) + "</span> " +
      (i < 3 ? '<span class="medal">' + medals[i] + "</span>" : "") + "</td>" +
      '<td><button type="button" class="chip" data-profile="' + r.m.id + '">' + esc(r.m.name) + "</button></td>" +
      "<td>" + r.st.scheduledHours + "h</td><td>" + r.st.completedHours + "h</td><td>" + r.st.scheduledShifts +
      "</td><td>" + r.st.completedShifts + "</td><td>" + r.st.upcomingShifts + "</td></tr>").join("") +
    "</tbody></table></div>";
}

function renderManage() {
  $("#exceptionsList").innerHTML = state.exceptions.length
    ? state.exceptions.map(x => {
        const m = memberById(x.memberId);
        return '<div class="list-item"><span><span class="badge badge-exception">exception</span> <strong>' +
          esc(m ? m.name : "?") + "</strong> · " + dayLabel(x.date) + " " + fmtTime(x.start) + " – " + fmtTime(x.end) +
          '<br><span class="hint">' + esc(x.reason) + '</span></span>' +
          '<button class="btn btn-ghost btn-sm" data-action="delete-exception" data-id="' + x.id + '">Delete</button></div>';
      }).join("")
    : '<div class="empty">No availability exceptions recorded yet.</div>';
  $("#allShifts").innerHTML = shiftTable(state.shifts, true);
}

function renderLockState() {
  const locked = isLocked();
  ["btnAddShiftTop", "btnAddShiftManage", "btnRegenerateTop", "btnRegenerateManage", "btnReset", "importFile"]
    .forEach(id => { const el = document.getElementById(id); if (el) el.disabled = locked; });
  $$("#exceptionForm input, #exceptionForm select, #exceptionForm button").forEach(el => el.disabled = locked);
  $$("#registryForm input, #registryForm select, #registryForm button").forEach(el => el.disabled = locked);
  $$('[data-action="delete-exception"], [data-action="add-for-member"], [data-action="edit-registry"], [data-action="delete-registry"]')
    .forEach(el => el.disabled = locked);
  const status = $("#lockStatus"), lockBtn = $("#btnLock"), unlockBtn = $("#btnUnlock");
  if (status) status.textContent = locked
    ? "BoothFlow is locked. Shifts, exceptions and registry entries can no longer be added, edited or deleted by anyone. Viewing and exports still work."
    : "BoothFlow is open for editing. Lock it when the event is finished and every record is final.";
  if (lockBtn) lockBtn.hidden = locked;
  if (unlockBtn) unlockBtn.hidden = !locked;
}
function renderAll() {
  renderDashboard();
  renderTimetable();
  renderMembers();
  renderLeaderboard();
  renderRegistry();
  renderManage();
  renderLockState();
}
function commit(msg) {
  saveState();
  renderAll();
  if (sync.dbUrl) {
    sync.lastLocalEditAt = Date.now();
    scheduleSyncPush();
  }
  if (msg) toast(msg);
}

/* ---------- Live sync (Firebase Realtime Database, REST + SSE) ----------
   No SDK dependency: reads/writes use the RTDB REST API
   (GET/PUT <databaseURL>/boothflow/state.json) and realtime updates use
   Server-Sent Events (EventSource on the same URL), which is Firebase's
   documented REST streaming protocol. This keeps the app dependency-free,
   works on GitHub Pages, and is testable against a local mock server.

   Semantics: whole-state envelope {state, updatedAt, clientId},
   last-write-wins. For a 15-person, 4-day event that is a deliberate
   trade-off: simultaneous edits within the same second can overwrite each
   other, but every edit is visible to everyone within ~a second and the
   localStorage copy always remains as a fallback. When no databaseURL is
   configured the app runs local-only, exactly as before. */
const SYNC_META_KEY = "boothflow.syncMeta.v1";
const sync = {
  dbUrl: "", clientId: "", status: "local", // local|connecting|live|offline
  lastUpdatedAt: 0,      // updatedAt of the newest state we have applied/pushed
  lastLocalEditAt: 0,    // when this device last mutated state via commit()
  dirty: false,          // local state not yet confirmed on the server
  pendingRemote: null,   // remote envelope deferred while a modal is open
  presence: {},          // clientId -> {ts}
  pushTimer: null, retryTimer: null, heartbeatTimer: null,
  stateSource: null, presenceSource: null
};
function syncConfigUrl() {
  let url = "";
  try {
    const q = new URLSearchParams(location.search).get("db");
    if (q) url = q;
  } catch (e) { /* file:// without query */ }
  if (!url && window.BOOTHFLOW_FIREBASE) url = window.BOOTHFLOW_FIREBASE.databaseURL || "";
  url = String(url || "").trim().replace(/\/+$/, "");
  if (!url) return "";
  // Only https, except loopback http for local testing.
  if (/^https:\/\//i.test(url)) return url;
  if (/^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?(\/|$)/i.test(url)) return url;
  return "";
}
function syncClientId() {
  try {
    let id = sessionStorage.getItem("boothflow.clientId");
    if (!id) {
      id = "c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
      sessionStorage.setItem("boothflow.clientId", id);
    }
    return id;
  } catch (e) {
    return "c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
  }
}
function syncMetaLoad() {
  try { return JSON.parse(localStorage.getItem(SYNC_META_KEY)) || {}; }
  catch (e) { return {}; }
}
function syncMetaSave() {
  try {
    localStorage.setItem(SYNC_META_KEY, JSON.stringify({
      updatedAt: sync.lastUpdatedAt, dirty: sync.dirty
    }));
  } catch (e) { /* storage full/blocked: sync still works in-memory */ }
}
function setSyncStatus(status) {
  sync.status = status;
  renderSyncPill();
}
function renderSyncPill() {
  const dot = $("#syncDot"), text = $("#syncText"), meta = $("#syncMeta");
  if (!dot || !text || !meta) return;
  const labels = {
    local: "Local only",
    connecting: "Connecting…",
    live: "Live synced",
    offline: "Offline, saved on this device"
  };
  dot.className = "sync-dot " + sync.status;
  text.textContent = labels[sync.status] || sync.status;
  const bits = [];
  if (sync.dbUrl) {
    const now = Date.now();
    const online = Object.values(sync.presence).filter(p => p && now - p.ts < 35000).length;
    if (sync.status === "live" || online > 0) bits.push(online + " online now");
    if (sync.pendingRemote) bits.push("update waiting");
    if (sync.lastUpdatedAt) {
      const d = new Date(sync.lastUpdatedAt);
      bits.push("updated " + d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    }
  }
  meta.textContent = bits.length ? "· " + bits.join(" · ") : "";
}
/* Firebase may return dense arrays as objects with numeric keys; normalise. */
function asArray(v) {
  if (Array.isArray(v)) return v;
  if (v && typeof v === "object") {
    return Object.keys(v).sort((a, b) => Number(a) - Number(b)).map(k => v[k]);
  }
  return [];
}
function normalizeRemoteState(s) {
  if (!s || typeof s !== "object") return null;
  const members = asArray(s.members), shifts = asArray(s.shifts);
  if (!members.length || !Array.isArray(shifts)) return null;
  members.forEach(m => {
    if (!m) return;
    /* Firebase drops empty arrays/objects: a member who ticked nothing
       comes back with no availability field at all. Restore the shape. */
    if (!m.availability || typeof m.availability !== "object") m.availability = {};
    EVENT.dates.forEach(d => { m.availability[d] = asArray(m.availability[d]); });
  });
  return {
    version: s.version || STATE_VERSION,
    members, shifts,
    exceptions: asArray(s.exceptions),
    /* Firebase drops empty arrays, so a registry with no entries comes
       back absent; asArray restores []. registryUpdatedAt survives as a
       number and tells "all entries deleted" apart from an old app copy
       that does not know about the registry at all. */
    registry: asArray(s.registry).filter(e => e && typeof e === "object" && e.id),
    registryUpdatedAt: typeof s.registryUpdatedAt === "number" ? s.registryUpdatedAt : 0,
    locked: !!s.locked,
    lockedAt: typeof s.lockedAt === "number" ? s.lockedAt : 0,
    createdAt: s.createdAt || new Date().toISOString(),
    source: s.source || "live sync"
  };
}
function anyModalOpen() {
  return $$(".modal-backdrop").some(m => !m.hidden);
}
function applyRemoteEnvelope(env, opts) {
  opts = opts || {};
  if (!env || typeof env.updatedAt !== "number") return false;
  if (env.clientId === sync.clientId && env.updatedAt <= sync.lastUpdatedAt) {
    setSyncStatus("live"); return false; // own echo
  }
  if (!opts.force && env.updatedAt <= sync.lastUpdatedAt) return false; // stale
  const next = normalizeRemoteState(env.state);
  if (!next) return false;
  if (anyModalOpen() && !opts.force) {
    // Never clobber an open form: hold the update until the modal closes.
    sync.pendingRemote = env;
    renderSyncPill();
    return false;
  }
  /* An old cached copy of the app (from before the registry existed)
     pushes whole state with no registry field. That must not wipe the
     team's entries: keep the local registry and push it back. A real
     "delete every entry" from a current copy carries registryUpdatedAt,
     so it is accepted as an empty registry instead. */
  let restoreRegistry = false;
  if (env.state && !env.state.registry && !(next.registryUpdatedAt > 0) &&
      state && Array.isArray(state.registry) && state.registry.length) {
    next.registry = state.registry;
    next.registryUpdatedAt = state.registryUpdatedAt || 0;
    restoreRegistry = true;
  }
  /* Same protection for the lock: an old cached copy that does not know
     about locking must not silently unlock a closed event. */
  let restoreLock = false;
  if (env.state && !("locked" in env.state) && state && state.locked) {
    next.locked = true;
    next.lockedAt = state.lockedAt || 0;
    restoreLock = true;
  }
  state = next;
  sync.lastUpdatedAt = env.updatedAt;
  sync.dirty = false;
  sync.pendingRemote = null;
  saveState();
  syncMetaSave();
  buildSelects();
  renderAll();
  setSyncStatus("live");
  if (restoreRegistry || restoreLock) { sync.dirty = true; scheduleSyncPush(); }
  maybeShowClosingPopup();
  return true;
}
function maybeApplyPendingRemote() {
  if (!sync.pendingRemote) return;
  const env = sync.pendingRemote;
  // Give a just-submitted form a moment to commit; if this device edited
  // after the remote update arrived, last-write-wins keeps the local edit
  // and pushes it instead of applying the older remote state.
  setTimeout(() => {
    if (anyModalOpen()) return;
    if (sync.pendingRemote !== env) return;
    sync.pendingRemote = null;
    if (sync.lastLocalEditAt > env.updatedAt) { scheduleSyncPush(); renderSyncPill(); return; }
    applyRemoteEnvelope(env, { force: true });
  }, 600);
}
function scheduleSyncPush() {
  if (!sync.dbUrl) return;
  sync.dirty = true;
  syncMetaSave();
  clearTimeout(sync.pushTimer);
  sync.pushTimer = setTimeout(pushSyncState, 400);
}
async function pushSyncState() {
  if (!sync.dbUrl || !state) return;
  const env = {
    state: JSON.parse(JSON.stringify(state)),
    updatedAt: Math.max(Date.now(), sync.lastLocalEditAt || 0),
    clientId: sync.clientId
  };
  try {
    const r = await fetch(sync.dbUrl + "/boothflow/state.json", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(env)
    });
    if (!r.ok) throw new Error("HTTP " + r.status);
    sync.lastUpdatedAt = Math.max(sync.lastUpdatedAt, env.updatedAt);
    sync.dirty = false;
    syncMetaSave();
    setSyncStatus("live");
  } catch (e) {
    sync.dirty = true;
    syncMetaSave();
    setSyncStatus("offline");
    clearTimeout(sync.retryTimer);
    sync.retryTimer = setTimeout(pushSyncState, 5000);
  }
}
function handleStreamEvent(kind, raw) {
  let payload;
  try { payload = JSON.parse(raw); } catch (e) { return; }
  if (!payload) return;
  if (kind === "state") {
    // Firebase REST streaming: {path, data}; path "/" = whole envelope.
    if (payload.path === "/" && payload.data) applyRemoteEnvelope(payload.data);
    else if (payload.path && payload.data && typeof payload.data === "object") {
      // Partial patch: refetch the envelope to stay correct.
      fetchRemoteState();
    }
  } else if (kind === "presence") {
    if (payload.path === "/") sync.presence = payload.data || {};
    else if (payload.path && payload.path.startsWith("/")) {
      const id = payload.path.slice(1).split("/")[0];
      if (payload.data === null) delete sync.presence[id];
      else if (payload.path.split("/").length === 2) sync.presence[id] = payload.data;
      else if (sync.presence[id]) sync.presence[id].ts = payload.data;
    }
    renderSyncPill();
  }
}
async function fetchRemoteState() {
  const r = await fetch(sync.dbUrl + "/boothflow/state.json", { cache: "no-store" });
  if (!r.ok) throw new Error("HTTP " + r.status);
  return r.json();
}
async function presenceBeat() {
  if (!sync.dbUrl) return;
  try {
    await fetch(sync.dbUrl + "/boothflow/presence/" + sync.clientId + ".json", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ts: Date.now() })
    });
    sync.presence[sync.clientId] = { ts: Date.now() };
    renderSyncPill();
  } catch (e) { /* presence is best-effort */ }
}
async function initSync() {
  sync.dbUrl = syncConfigUrl();
  sync.clientId = syncClientId();
  if (!sync.dbUrl) { setSyncStatus("local"); return; }
  const meta = syncMetaLoad();
  sync.lastUpdatedAt = meta.updatedAt || 0;
  sync.dirty = !!meta.dirty;
  setSyncStatus("connecting");
  try {
    const remote = await fetchRemoteState();
    if (!remote || !remote.state) {
      // First device to connect seeds the shared state.
      sync.lastLocalEditAt = Date.now();
      await pushSyncState();
    } else if (sync.dirty && sync.lastUpdatedAt > (remote.updatedAt || 0)) {
      // This device edited offline after the last server update: push ours.
      await pushSyncState();
    } else {
      applyRemoteEnvelope(remote, { force: true });
    }
    setSyncStatus(sync.dirty ? "offline" : "live");
  } catch (e) {
    setSyncStatus("offline");
    clearTimeout(sync.retryTimer);
    sync.retryTimer = setTimeout(() => { if (sync.dirty) pushSyncState(); }, 5000);
  }
  // Realtime listeners (auto-reconnecting EventSource).
  try {
    sync.stateSource = new EventSource(sync.dbUrl + "/boothflow/state.json");
    ["put", "patch"].forEach(ev =>
      sync.stateSource.addEventListener(ev, e => handleStreamEvent("state", e.data)));
    sync.stateSource.onopen = () => { if (sync.status !== "live") setSyncStatus("live"); };
    sync.stateSource.onerror = () => {
      if (navigator.onLine === false) setSyncStatus("offline");
    };
    sync.presenceSource = new EventSource(sync.dbUrl + "/boothflow/presence.json");
    ["put", "patch"].forEach(ev =>
      sync.presenceSource.addEventListener(ev, e => handleStreamEvent("presence", e.data)));
  } catch (e) { /* EventSource unavailable: initial fetch + pushes still work */ }
  presenceBeat();
  sync.heartbeatTimer = setInterval(() => { presenceBeat(); renderSyncPill(); }, 10000);
  window.addEventListener("online", () => { if (sync.dirty) pushSyncState(); presenceBeat(); });
  window.addEventListener("offline", () => setSyncStatus("offline"));
  window.addEventListener("beforeunload", () => {
    try {
      fetch(sync.dbUrl + "/boothflow/presence/" + sync.clientId + ".json",
        { method: "DELETE", keepalive: true });
    } catch (e) { /* stale presence expires after 35s anyway */ }
  });
}


/* ---------- Navigation ---------- */
const PAGE_META = {
  dashboard: ["Dashboard", "Coverage, timetable and warnings"],
  timetable: ["Timetable", "Daily, weekly and December views. Click a slot for details"],
  members: ["Members", "All 15 profiles, synced with the timetable and leaderboard"],
  leaderboard: ["Leaderboard", "Participation rankings from actual shift records"],
  registry: ["Registry", "Customer payments, recorded with time and synced live"],
  manage: ["Manage & Data", "Last-minute changes, exceptions, exports and backups"]
};
function showView(view) {
  ui.view = view;
  $$(".view").forEach(v => v.classList.toggle("active", v.id === "view-" + view));
  $$(".nav-item").forEach(n => n.classList.toggle("active", n.dataset.view === view));
  $("#pageTitle").textContent = PAGE_META[view][0];
  $("#pageSub").textContent = PAGE_META[view][1];
  $("#sidebar").classList.remove("open");
  $("#scrim").hidden = true;
  window.scrollTo({ top: 0 });
}
function openProfile(id) {
  showView("members");
  renderProfile(id);
}

/* ---------- Modals ---------- */
function openModal(id) { $("#" + id).hidden = false; }
function closeModal(id) { $("#" + id).hidden = true; maybeApplyPendingRemote(); }
let confirmCallback = null;
function askConfirm(title, body, yesLabel, cb) {
  $("#confirmTitle").textContent = title;
  $("#confirmBody").textContent = body;
  $("#confirmYes").textContent = yesLabel || "Confirm";
  confirmCallback = cb;
  openModal("confirmModal");
}

function openSlotDetail(date, hour) {
  const cov = slotCoverage(date, hour);
  $("#detailTitle").textContent = dayLabel(date) + " · " + fmtTime(cov.start) + " – " + fmtTime(cov.end);
  const assignedIds = new Set(cov.covering.map(s => s.memberId));
  const availableFree = cov.available.filter(m => !assignedIds.has(m.id));
  const statusText = cov.count >= 2 ? "✅ Covered (" + cov.count + " people)"
    : cov.count === 1 ? "🟠 Insufficient: only 1 person (target 2)"
    : "🔴 Uncovered: nobody assigned";
  $("#detailBody").innerHTML =
    "<p><strong>" + statusText + "</strong></p>" +
    "<h3>Assigned</h3>" + (cov.covering.length ? shiftTable(cov.covering, true) : '<div class="empty">Nobody assigned to this slot.</div>') +
    "<h3>Ticked available but not assigned (" + availableFree.length + ")</h3>" +
    (availableFree.length
      ? (isLocked() ? '<div class="member-chips">' + availableFree.map(m =>
          '<span class="chip">' + esc(m.name) + "</span>").join("") + "</div>"
        : '<div class="member-chips">' + availableFree.map(m =>
          '<button type="button" class="chip" data-action="add-slot-member" data-member="' + m.id +
          '" data-date="' + date + '" data-start="' + cov.start + '" data-end="' + cov.end + '">+ ' + esc(m.name) + "</button>").join("") + "</div>")
      : '<p class="hint">No other member ticked this slot. To cover it, add a shift with a one-time availability exception after the member confirms.</p>') +
    '<div class="btn-row end"><button class="btn btn-ghost" data-close="detailModal">Close</button>' +
    (isLocked() ? '<span class="hint">Locked. No more editing can be done.</span>'
      : '<button class="btn btn-primary" data-action="add-slot" data-date="' + date + '" data-start="' + cov.start +
        '" data-end="' + cov.end + '">+ Add shift in this slot</button>') + '</div>';
  openModal("detailModal");
}

/* ---------- Shift form (add / edit / reassign) ---------- */
function openShiftForm(prefill) {
  if (guardLocked()) return;
  prefill = prefill || {};
  $("#sfId").value = prefill.id || "";
  $("#shiftModalTitle").textContent = prefill.id ? "Edit / reassign shift" : "Add shift";
  $("#sfMember").value = prefill.memberId || state.members[0].id;
  $("#sfDate").value = prefill.date || EVENT.dates[0];
  $("#sfStart").value = prefill.start || "09:00";
  $("#sfEnd").value = prefill.end || "10:00";
  $("#sfStatus").value = prefill.status || "scheduled";
  $("#sfNotes").value = prefill.notes || "";
  $("#sfException").checked = !!prefill.exception;
  $("#sfExceptionReason").value = prefill.exceptionReason || "";
  $("#sfExceptionReasonWrap").hidden = !prefill.exception;
  $("#sfError").hidden = true;
  updateCoverageNote();
  closeModal("detailModal");
  openModal("shiftModal");
}
function formValues() {
  return {
    id: $("#sfId").value, memberId: $("#sfMember").value, date: $("#sfDate").value,
    start: $("#sfStart").value, end: $("#sfEnd").value, status: $("#sfStatus").value,
    notes: $("#sfNotes").value.trim(), exception: $("#sfException").checked,
    exceptionReason: $("#sfExceptionReason").value.trim()
  };
}
function validateShift(v) {
  const errors = [];
  const m = memberById(v.memberId);
  if (!m) errors.push("Choose a member.");
  if (!v.date) errors.push("Choose a date.");
  if (!v.start || !v.end) errors.push("Choose start and end times.");
  if (v.start && v.end && toMin(v.end) <= toMin(v.start)) errors.push("End time must be after start time.");
  if (errors.length) return errors;

  const clash = state.shifts.find(s => s.id !== v.id && s.memberId === v.memberId &&
    s.status !== "cancelled" && v.status !== "cancelled" && s.date === v.date &&
    overlaps(s.start, s.end, v.start, v.end));
  if (clash) errors.push(m.name + " already has a shift overlapping this time (" +
    fmtTime(clash.start) + " – " + fmtTime(clash.end) + " on " + dayLabel(clash.date) + "). Overlapping shifts for the same person are not allowed.");

  const ticked = tickedFor(m, v.date, v.start, v.end);
  const coveredByException = exceptionCovers(m.id, v.date, v.start, v.end);
  if (!ticked && !coveredByException && !v.exception) {
    errors.push(m.name + " did not tick availability for " + dayLabel(v.date) + " " + fmtTime(v.start) +
      " – " + fmtTime(v.end) + ". If they have confirmed they can do it, tick “One-time availability exception” and give a reason.");
  }
  if (!ticked && !coveredByException && v.exception && !v.exceptionReason)
    errors.push("Give a reason for the availability exception (e.g. who confirmed it).");

  /* The two person staffing rule applies to scheduled shifts. A completed
     shift records who actually worked, so it may be added even when two
     other people already completed that slot. */
  if (v.status === "scheduled" && exclusivePairViolation(v.memberId, v.date, v.start, v.end, v.id || null)) {
    errors.push("That time on " + dayLabel(v.date) + " " + fmtTime(v.start) + " – " + fmtTime(v.end) +
      " is already fully covered by two people, so " + m.name +
      " cannot be added then. Choose a different time or member, or first move/cancel an existing shift.");
  }

  if (v.status === "completed" && new Date(v.date + "T" + v.end + ":00") > new Date())
    errors.push("This shift has not ended yet, so it cannot be marked completed. A future shift never counts as completed; mark it completed after " +
      fmtTime(v.end) + " on " + dayLabel(v.date) + ".");
  return errors;
}
function updateCoverageNote() {
  const v = formValues();
  const note = $("#sfCoverage");
  if (!v.date || !v.start || !v.end || toMin(v.end) <= toMin(v.start)) { note.textContent = ""; return; }
  const others = activeShifts().filter(s => s.id !== v.id && s.date === v.date &&
    overlaps(s.start, s.end, v.start, v.end) && s.memberId !== v.memberId);
  const m = memberById(v.memberId);
  const ticked = m && tickedFor(m, v.date, v.start, v.end);
  note.textContent = "Coverage impact: " + others.length + " other person(s) already cover this period" +
    (v.status === "cancelled" ? "; a cancelled shift adds no coverage."
      : "; saving this shift makes it " + (others.length + 1) + " (target 2).") +
    (m ? (ticked ? " " + m.name + " ticked this time as available."
      : " " + m.name + " did NOT tick this time; an exception is required.") : "") +
    (v.status === "scheduled" && exclusivePairViolation(v.memberId, v.date, v.start, v.end, v.id || null)
      ? " ⚠️ That time is already fully covered by two people; this will be blocked on save."
      : "");
}
function submitShiftForm(e) {
  e.preventDefault();
  if (guardLocked()) return;
  const v = formValues();
  const errors = validateShift(v);
  const errBox = $("#sfError");
  if (errors.length) {
    errBox.innerHTML = errors.map(esc).join("<br>");
    errBox.hidden = false;
    return;
  }
  errBox.hidden = true;
  const m = memberById(v.memberId);
  const isException = !tickedFor(m, v.date, v.start, v.end);
  if (v.id) {
    const s = state.shifts.find(x => x.id === v.id);
    const reassigned = s.memberId !== v.memberId;
    Object.assign(s, {
      memberId: v.memberId, date: v.date, start: v.start, end: v.end, status: v.status,
      notes: v.notes, exception: isException, exceptionReason: isException ? v.exceptionReason : "",
      source: s.source === "auto" && (reassigned || v.status !== "scheduled") ? "manual" : s.source
    });
    closeModal("shiftModal");
    commit(reassigned ? "Shift reassigned to " + m.name + ". All views updated." : "Shift updated. All views updated.");
  } else {
    state.shifts.push({
      id: uid("shift"), memberId: v.memberId, date: v.date, start: v.start, end: v.end,
      status: v.status, source: "manual", notes: v.notes,
      exception: isException, exceptionReason: isException ? v.exceptionReason : ""
    });
    closeModal("shiftModal");
    commit("Shift added for " + m.name + (isException ? " (availability exception recorded)." : "."));
  }
}

/* ---------- Shift actions ---------- */
function handleShiftAction(action, id) {
  if (guardLocked()) return;
  const s = state.shifts.find(x => x.id === id);
  if (!s) return;
  const m = memberById(s.memberId);
  if (action === "edit") openShiftForm(s);
  else if (action === "delete") {
    askConfirm("Delete this shift?",
      m.name + " · " + dayLabel(s.date) + " " + fmtTime(s.start) + " – " + fmtTime(s.end) +
      " (" + s.status + "). This cannot be undone.", "Delete shift", () => {
        state.shifts = state.shifts.filter(x => x.id !== id);
        closeModal("detailModal");
        commit("Shift deleted. Statistics recalculated.");
      });
  } else if (action === "complete") {
    if (new Date(s.date + "T" + s.end + ":00") > new Date()) {
      toast("This shift has not ended yet (" + dayLabel(s.date) + " " + fmtTime(s.end) +
        "), so it cannot be marked completed. Future shifts never count as completed.", true);
      return;
    }
    s.status = "completed"; if (s.source === "auto") s.source = "manual";
    commit("Marked completed for " + m.name + ". Completed hours updated.");
  } else if (action === "cancel") {
    askConfirm("Cancel this shift?",
      m.name + " · " + dayLabel(s.date) + " " + fmtTime(s.start) + " – " + fmtTime(s.end) +
      ". Cancelled shifts count towards neither scheduled nor completed hours, and the slot may become uncovered.",
      "Cancel shift", () => {
        s.status = "cancelled"; if (s.source === "auto") s.source = "manual";
        commit("Shift cancelled. Coverage warnings updated.");
      });
  } else if (action === "reopen") {
    if (exclusivePairViolation(s.memberId, s.date, s.start, s.end, s.id)) {
      toast("That time is already fully covered by two people, so this shift stays cancelled.", true);
      return;
    }
    s.status = "scheduled";
    commit("Shift moved back to scheduled.");
  }
}

function regenerate() {
  if (guardLocked()) return;
  askConfirm("Regenerate auto schedule?",
    "Auto-generated scheduled shifts will be replaced with a fresh fair schedule from ticked availability. " +
    "Manual, completed and cancelled shifts are kept and the scheduler works around them.",
    "Regenerate", () => {
      const kept = state.shifts.filter(s => !(s.source === "auto" && s.status === "scheduled"));
      state.shifts = kept.concat(generateSchedule(state, kept));
      commit("Schedule regenerated: " + state.shifts.filter(s => s.status === "scheduled").length + " scheduled shifts.");
    });
}


/* ---------- Registry (customer payments) ----------
   Entries live in state.registry, so the existing localStorage +
   whole-state Firebase sync carries them to every phone live. Anyone
   with the app open can add, edit and delete entries. createdAt is set
   once at save time and never changes; edits stamp updatedAt. */
const fmtRM = n => "RM " + Number(n || 0).toFixed(2);
function fmtRegistryTime(iso) {
  const d = new Date(iso);
  if (isNaN(d)) return String(iso || "");
  return d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }) +
    ", " + d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}
const registryEntries = () => (Array.isArray(state.registry) ? state.registry : [])
  .slice().sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
function registryTotals() {
  const entries = registryEntries();
  const today = new Date();
  const sameDay = iso => { const d = new Date(iso);
    return d.getFullYear() === today.getFullYear() && d.getMonth() === today.getMonth() && d.getDate() === today.getDate(); };
  const byMethod = {};
  PAYMENT_METHODS.forEach(m => { byMethod[m] = { count: 0, total: 0 }; });
  entries.forEach(e => {
    if (!byMethod[e.method]) byMethod[e.method] = { count: 0, total: 0 };
    byMethod[e.method].count++;
    byMethod[e.method].total += Number(e.amount) || 0;
  });
  return {
    count: entries.length,
    total: entries.reduce((n, e) => n + (Number(e.amount) || 0), 0),
    todayCount: entries.filter(e => sameDay(e.createdAt)).length,
    todayTotal: entries.filter(e => sameDay(e.createdAt)).reduce((n, e) => n + (Number(e.amount) || 0), 0),
    byMethod
  };
}
function renderRegistry() {
  const statsEl = $("#registryStats");
  if (!statsEl) return;
  const t = registryTotals();
  const stat = (label, value, sub, testid) =>
    '<div class="stat"><div class="stat-label">' + label + '</div><div class="stat-value" data-testid="' +
    testid + '">' + value + '</div><div class="stat-sub">' + sub + "</div></div>";
  statsEl.innerHTML =
    stat("Registry entries", t.count, "All recorded payments", "reg-stat-count") +
    stat("Total collected", fmtRM(t.total), "All entries", "reg-stat-total") +
    stat("Collected today", fmtRM(t.todayTotal), t.todayCount + " entr" + (t.todayCount === 1 ? "y" : "ies") + " today", "reg-stat-today");
  $("#registryByMethod").innerHTML = PAYMENT_METHODS.map(m =>
    '<div class="list-item"><span><span class="badge badge-method">' + esc(m) + '</span> ' +
    t.byMethod[m].count + ' entr' + (t.byMethod[m].count === 1 ? "y" : "ies") +
    '</span><span class="reg-amount">' + fmtRM(t.byMethod[m].total) + "</span></div>").join("");
  const q = ui.registrySearch.trim().toLowerCase();
  const rows = registryEntries().filter(e => !q ||
    String(e.customerName || "").toLowerCase().includes(q) ||
    String(e.tpNumber || "").toLowerCase().includes(q));
  $("#registryList").innerHTML = rows.length
    ? '<div class="table-wrap"><table data-testid="registry-table"><thead><tr>' +
      "<th>Time</th><th>Customer</th><th>TP number</th><th>Amount</th><th>Method</th><th>Recorded by</th><th></th></tr></thead><tbody>" +
      rows.map(e => {
        const by = e.recordedBy ? memberById(e.recordedBy) : null;
        return "<tr><td class=\"reg-time\">" + esc(fmtRegistryTime(e.createdAt)) + "</td>" +
          "<td>" + (e.customerName ? "<strong>" + esc(e.customerName) + "</strong>" : '<span class="hint">Not given</span>') +
          (e.notes ? '<br><span class="hint">' + esc(e.notes) + "</span>" : "") + "</td>" +
          "<td>" + (e.tpNumber ? esc(e.tpNumber) : '<span class="hint">Not given</span>') + "</td>" +
          '<td class="reg-amount">' + fmtRM(e.amount) + "</td>" +
          '<td><span class="badge badge-method">' + esc(e.method) + "</span></td>" +
          "<td>" + (by ? esc(by.name) : '<span class="hint">Not specified</span>') + "</td>" +
          '<td><div class="row-actions">' +
          (isLocked() ? '<span class="hint">Locked</span>' :
          '<button class="btn btn-ghost btn-sm" data-action="edit-registry" data-id="' + e.id + '">Edit</button>' +
          '<button class="btn btn-ghost btn-sm" data-action="delete-registry" data-id="' + e.id + '">Delete</button>') +
          "</div></td></tr>";
      }).join("") + "</tbody></table></div>"
    : '<div class="empty">' + (q
        ? "No registry entries match that search."
        : "No registry entries yet. Add the first payment with the form above.") + "</div>";
}
function resetRegistryForm() {
  ui.editingRegistryId = null;
  $("#registryForm").reset();
  $("#regId").value = "";
  $("#registryFormTitle").textContent = "Add registry entry";
  $("#regSave").textContent = "Save entry";
  $("#regCancelEdit").hidden = true;
  $("#regCreatedNote").hidden = true;
  $("#regError").hidden = true;
}
function openRegistryEdit(id) {
  if (guardLocked()) return;
  const e = (state.registry || []).find(x => x.id === id);
  if (!e) return;
  ui.editingRegistryId = id;
  $("#regId").value = e.id;
  $("#regName").value = e.customerName || "";
  $("#regTp").value = e.tpNumber || "";
  $("#regAmount").value = Number(e.amount).toFixed(2);
  $("#regMethod").value = e.method || "";
  $("#regRecordedBy").value = e.recordedBy || "";
  $("#regNotes").value = e.notes || "";
  $("#registryFormTitle").textContent = "Edit registry entry";
  $("#regSave").textContent = "Save changes";
  $("#regCancelEdit").hidden = false;
  const note = $("#regCreatedNote");
  note.textContent = "Recorded " + fmtRegistryTime(e.createdAt) + ". The recorded time does not change when you edit.";
  note.hidden = false;
  $("#regError").hidden = true;
  $("#registryForm").scrollIntoView({ behavior: "smooth", block: "start" });
  $("#regName").focus();
}
function submitRegistryForm(ev) {
  ev.preventDefault();
  if (guardLocked()) return;
  const customerName = $("#regName").value.trim();
  const tpNumber = $("#regTp").value.trim();
  const amount = Math.round(Number($("#regAmount").value) * 100) / 100;
  const method = $("#regMethod").value;
  const err = $("#regError");
  const fail = msg => { err.textContent = msg; err.hidden = false; };
  if (!customerName && !tpNumber) return fail("Enter the customer name or the TP number. At least one is required.");
  if (!isFinite(amount) || amount <= 0) return fail("Enter a payment amount above RM 0.00.");
  if (!PAYMENT_METHODS.includes(method)) return fail("Select a payment method.");
  err.hidden = true;
  if (!Array.isArray(state.registry)) state.registry = [];
  const now = new Date().toISOString();
  if (ui.editingRegistryId) {
    const e = state.registry.find(x => x.id === ui.editingRegistryId);
    if (!e) { resetRegistryForm(); return fail("That entry no longer exists. It may have been deleted on another phone."); }
    e.customerName = customerName; e.tpNumber = tpNumber; e.amount = amount;
    e.method = method; e.recordedBy = $("#regRecordedBy").value || "";
    e.notes = $("#regNotes").value.trim(); e.updatedAt = now;
    state.registryUpdatedAt = Date.now();
    resetRegistryForm();
    commit("Registry entry updated: " + fmtRM(amount) + " by " + method + ".");
  } else {
    state.registry.push({
      id: uid("reg"), customerName, tpNumber, amount, method,
      recordedBy: $("#regRecordedBy").value || "", notes: $("#regNotes").value.trim(),
      createdAt: now, updatedAt: now
    });
    state.registryUpdatedAt = Date.now();
    const keepBy = $("#regRecordedBy").value;
    resetRegistryForm();
    $("#regRecordedBy").value = keepBy;
    commit("Registry entry saved: " + fmtRM(amount) + " by " + method + ".");
  }
}
function handleRegistryAction(action, id) {
  if (guardLocked()) return;
  const e = (state.registry || []).find(x => x.id === id);
  if (!e) return;
  if (action === "edit-registry") { openRegistryEdit(id); return; }
  if (action === "delete-registry") {
    askConfirm("Delete this registry entry?",
      (e.customerName || e.tpNumber || "Entry") + ", " + fmtRM(e.amount) + " by " + e.method +
      ", recorded " + fmtRegistryTime(e.createdAt) + ". This removes it for everyone.",
      "Delete entry", () => {
        state.registry = state.registry.filter(x => x.id !== id);
        state.registryUpdatedAt = Date.now();
        if (ui.editingRegistryId === id) resetRegistryForm();
        commit("Registry entry deleted.");
      });
  }
}
function registryCsv() {
  const rows = [["Recorded at", "Customer name", "TP number", "Amount (RM)", "Payment method", "Recorded by", "Notes", "Last edited"]];
  registryEntries().forEach(e => {
    const by = e.recordedBy ? memberById(e.recordedBy) : null;
    rows.push([e.createdAt, e.customerName || "", e.tpNumber || "", Number(e.amount).toFixed(2),
      e.method, by ? by.name : "", e.notes || "", e.updatedAt || ""]);
  });
  return rows.map(r => r.map(csvCell).join(",")).join("\r\n");
}

/* ---------- Closing summary and lock ---------- */
const CLOSING_SEEN_KEY = "boothflow.closingSeen.v1";
function closingSummary() {
  const hours = state.members.map(m => ({ m, hours: memberStats(m.id).completedHours }));
  const maxHours = hours.reduce((n, x) => Math.max(n, x.hours), 0);
  const topHours = hours.filter(x => x.hours === maxHours && maxHours > 0);
  const sales = {};
  let noRecordedBy = 0;
  (state.registry || []).forEach(e => {
    const by = e.recordedBy ? memberById(e.recordedBy) : null;
    if (!by) { noRecordedBy++; return; }
    if (!sales[by.id]) sales[by.id] = { m: by, total: 0, count: 0 };
    sales[by.id].total = Math.round((sales[by.id].total + (Number(e.amount) || 0)) * 100) / 100;
    sales[by.id].count++;
  });
  const sellers = Object.values(sales).sort((a, b) => b.total - a.total);
  const bestTotal = sellers.length ? sellers[0].total : 0;
  const bestSellers = sellers.filter(x => x.total === bestTotal);
  const totals = registryTotals();
  const done = state.shifts.filter(s => s.status === "completed");
  return {
    maxHours, topHours, bestSellers, bestTotal, noRecordedBy,
    entries: totals.count, collected: totals.total,
    completedHours: done.reduce((n, s) => n + shiftHours(s), 0),
    completedShifts: done.length
  };
}
function showClosingSummary() {
  const c = closingSummary();
  const nameList = list => list.map(x => "<strong>" + esc(x.m.name) + "</strong>").join(", ");
  const hoursLine = c.topHours.length
    ? nameList(c.topHours) + " with " + c.maxHours + " completed hour" + (c.maxHours === 1 ? "" : "s") + "."
    : "No completed shift hours were recorded.";
  let salesLine;
  if (c.bestSellers.length) {
    salesLine = nameList(c.bestSellers) + " with " + fmtRM(c.bestTotal) + " sold" +
      c.bestSellers.map(x => " (" + x.count + " entr" + (x.count === 1 ? "y" : "ies") + ")").join("") + ".";
    if (c.noRecordedBy) salesLine += " " + c.noRecordedBy + " entr" + (c.noRecordedBy === 1 ? "y" : "ies") +
      " had no recorded by name and " + (c.noRecordedBy === 1 ? "was" : "were") + " not counted here.";
  } else {
    salesLine = "Best salesman could not be determined because the registry entries had no recorded by name.";
  }
  $("#closingBody").innerHTML =
    '<p class="closing-lead">Our booth event has come to a close. Here is how the team did.</p>' +
    '<div class="closing-block" data-testid="closing-hours"><h3>Highest completed shift hours</h3><p>' + hoursLine + "</p></div>" +
    '<div class="closing-block" data-testid="closing-sales"><h3>Best salesman</h3><p>' + salesLine + "</p></div>" +
    '<div class="closing-block" data-testid="closing-totals"><h3>Team totals</h3><p>' +
      c.completedHours + " completed shift hours across " + c.completedShifts + " shifts, and " +
      fmtRM(c.collected) + " collected from " + c.entries + " registry entr" + (c.entries === 1 ? "y" : "ies") + ".</p></div>" +
    '<p class="closing-thanks" data-testid="closing-thanks">Thank you to every member of CC2 Group 5 for showing up, ' +
      "helping each other, and making this booth a success. Thank you as well to everyone who visited and supported us. " +
      "We could not have done it without you.</p>" +
    '<div class="btn-row end"><button class="btn btn-primary" data-close="closingModal" data-testid="closing-close">Close</button></div>';
  openModal("closingModal");
}
function maybeShowClosingPopup() {
  if (!isLocked() || !state.lockedAt) return;
  let seen = "";
  try { seen = localStorage.getItem(CLOSING_SEEN_KEY) || ""; } catch (e) { /* ignore */ }
  if (seen === String(state.lockedAt)) return;
  if (anyModalOpen()) return; // will show on a later load or via the summary button
  try { localStorage.setItem(CLOSING_SEEN_KEY, String(state.lockedAt)); } catch (e) { /* ignore */ }
  showClosingSummary();
}
function lockTimetable() {
  if (isLocked()) return;
  askConfirm("Lock BoothFlow?",
    "This closes the event for everyone. No more shifts, exceptions or registry entries can be added, edited or deleted on any phone. " +
    "Viewing, search and exports will still work, and everyone will see the closing summary. " +
    "Only lock once every record is final. Unlocking is possible from Manage and Data if this was a mistake.",
    "Lock now", () => {
      state.locked = true;
      state.lockedAt = Date.now();
      commit("BoothFlow is now locked. No more editing can be done.");
      maybeShowClosingPopup();
    });
}
function unlockTimetable() {
  if (!isLocked()) return;
  askConfirm("Unlock BoothFlow?",
    "Editing will open again for everyone with the link. Only do this if a final record still needs correcting, and lock it again afterwards.",
    "Unlock", () => {
      state.locked = false;
      state.lockedAt = 0;
      commit("BoothFlow unlocked. Editing is open again.");
    });
}

/* ---------- Export / import / reset ---------- */
function download(filename, content, type) {
  const blob = new Blob([content], { type: type || "text/plain;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 400);
}
const csvCell = v => '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"';
function timetableCsv() {
  const rows = [["Date", "Day", "Start", "End", "Member", "Status", "Source", "Hours", "Exception", "Exception reason", "Notes"]];
  state.shifts.slice().sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start)).forEach(s => {
    const m = memberById(s.memberId);
    rows.push([s.date, EVENT.dayNames[s.date] || "", s.start, s.end, m ? m.name : s.memberId,
      s.status, s.source, shiftHours(s), s.exception ? "yes" : "no", s.exceptionReason || "", s.notes || ""]);
  });
  rows.push([]);
  rows.push(["Slot coverage summary"]);
  rows.push(["Date", "Day", "Slot", "Assigned", "Target", "Status", "Members ticked available"]);
  allSlots().forEach(c => rows.push([c.date, EVENT.dayNames[c.date], c.start + "-" + c.end, c.count, 2,
    c.count >= 2 ? "covered" : c.count === 1 ? "insufficient" : "uncovered", c.available.length]));
  return rows.map(r => r.map(csvCell).join(",")).join("\r\n");
}
function leaderboardCsv() {
  const rows = [["Rank (" + ui.lbMode + ")", "Member", "Scheduled hours", "Completed hours",
    "Scheduled shifts", "Completed shifts", "Upcoming shifts", "Ticked available slots"]];
  leaderboardRows().forEach((r, i) => rows.push([i + 1, r.m.name, r.st.scheduledHours, r.st.completedHours,
    r.st.scheduledShifts, r.st.completedShifts, r.st.upcomingShifts, totalAvailability(r.m)]));
  return rows.map(r => r.map(csvCell).join(",")).join("\r\n");
}
function validateImported(data) {
  if (!data || typeof data !== "object") return "File does not contain a BoothFlow backup object.";
  if (!Array.isArray(data.members) || !data.members.length) return "Backup has no members list.";
  if (!Array.isArray(data.shifts)) return "Backup has no shifts list.";
  for (const m of data.members) if (!m.id || !m.name || !m.availability) return "A member record is missing id, name or availability.";
  const ids = new Set(data.members.map(m => m.id));
  for (const s of data.shifts) {
    if (!s.id || !ids.has(s.memberId) || !s.date || !s.start || !s.end ||
      !["scheduled", "completed", "cancelled"].includes(s.status))
      return "A shift record is invalid (unknown member, missing time, or bad status). Nothing was imported.";
  }
  if (data.registry != null) {
    if (!Array.isArray(data.registry)) return "Backup registry is not a list. Nothing was imported.";
    for (const e of data.registry) {
      if (!e || !e.id || !e.createdAt || typeof e.amount !== "number" || !(e.amount > 0) ||
          !e.method || (!e.customerName && !e.tpNumber))
        return "A registry entry is invalid (missing time, amount, method, or name/TP number). Nothing was imported.";
    }
  }
  return null;
}
function importJsonText(text) {
  if (guardLocked()) return;
  let data;
  try { data = JSON.parse(text); } catch (e) { toast("Import failed: file is not valid JSON.", true); return; }
  const problem = validateImported(data);
  if (problem) { toast("Import failed: " + problem, true); return; }
  askConfirm("Import this backup?",
    "It contains " + data.members.length + " members and " + data.shifts.length +
    " shifts and will overwrite the schedule in this browser. " +
    (Array.isArray(data.registry)
      ? "Its " + data.registry.length + " registry entries will replace the current registry. "
      : "This backup has no registry, so the current registry entries are kept. ") +
    "Export a JSON backup first if you need the current data.",
    "Import and overwrite", () => {
      state = {
        version: STATE_VERSION, members: data.members, shifts: data.shifts,
        exceptions: Array.isArray(data.exceptions) ? data.exceptions : [],
        registry: Array.isArray(data.registry) ? data.registry : (state.registry || []),
        registryUpdatedAt: Array.isArray(data.registry)
          ? (typeof data.registryUpdatedAt === "number" ? data.registryUpdatedAt : Date.now())
          : (state.registryUpdatedAt || 0),
        locked: !!data.locked,
        lockedAt: typeof data.lockedAt === "number" ? data.lockedAt : 0,
        createdAt: data.createdAt || new Date().toISOString(),
        source: data.source || "Imported backup"
      };
      ui.profileId = null;
      $("#membersHome").hidden = false; $("#profileHome").hidden = true;
      buildSelects();
      commit("Backup imported. All views updated.");
    });
}
function resetData() {
  if (guardLocked()) return;
  askConfirm("Reset to original sheet data?",
    "All manual shift changes, exceptions and completed/cancelled records will be lost, and the " +
    "auto-schedule will be regenerated from the original CC2_Group5 sheet snapshot (13 Dec 2026). " +
    "Registry entries are kept.",
    "Reset schedule", () => {
      const keptRegistry = state.registry || [];
      const keptRegistryUpdatedAt = state.registryUpdatedAt || 0;
      state = freshState();
      state.registry = keptRegistry;
      state.registryUpdatedAt = keptRegistryUpdatedAt;
      ui.profileId = null;
      $("#membersHome").hidden = false; $("#profileHome").hidden = true;
      buildSelects();
      commit("Reset done. Original schedule restored. Registry entries kept.");
    });
}

/* ---------- Wiring ---------- */
function buildSelects() {
  const memberOptions = state.members.map(m => '<option value="' + m.id + '">' + esc(m.name) + "</option>").join("");
  $("#sfMember").innerHTML = memberOptions;
  $("#excMember").innerHTML = memberOptions;
  $("#filterMember").innerHTML = '<option value="">All members</option>' + memberOptions;
  $("#filterDate").innerHTML = '<option value="">All dates</option>' +
    EVENT.dates.map(d => '<option value="' + d + '">' + dayLabel(d) + "</option>").join("");
  $("#ttDate").innerHTML = EVENT.dates.map(d => '<option value="' + d + '">' + dayLabel(d) + "</option>").join("");
  const regBy = $("#regRecordedBy");
  if (regBy) {
    const prev = regBy.value;
    regBy.innerHTML = '<option value="">Not specified</option>' + memberOptions;
    if (prev) regBy.value = prev;
  }
  $("#ttDate").value = ui.ttDate;
  $("#excDate").value = EVENT.dates[0];
  $("#excStart").value = "09:00"; $("#excEnd").value = "10:00";
}
function init() {
  state = loadState();
  buildSelects();
  renderAll();
  maybeShowClosingPopup();
  initSync();

  $$(".nav-item").forEach(n => n.addEventListener("click", () => showView(n.dataset.view)));
  $("#menuBtn").addEventListener("click", () => { $("#sidebar").classList.add("open"); $("#scrim").hidden = false; });
  $("#sidebarClose").addEventListener("click", () => { $("#sidebar").classList.remove("open"); $("#scrim").hidden = true; });
  $("#scrim").addEventListener("click", () => { $("#sidebar").classList.remove("open"); $("#scrim").hidden = true; });

  ["filterSearch", "filterMember", "filterDate", "filterStatus"].forEach(id =>
    $("#" + id).addEventListener("input", renderFilteredShifts));
  $("#filterClear").addEventListener("click", () => {
    $("#filterSearch").value = ""; $("#filterMember").value = "";
    $("#filterDate").value = ""; $("#filterStatus").value = "";
    renderFilteredShifts();
  });

  $$("[data-ttmode]").forEach(b => b.addEventListener("click", () => { ui.ttMode = b.dataset.ttmode; renderTimetable(); }));
  $("#ttDate").addEventListener("change", e => { ui.ttDate = e.target.value; if (ui.ttMode !== "daily") ui.ttMode = "daily"; renderTimetable(); });
  $$("[data-lbmode]").forEach(b => b.addEventListener("click", () => { ui.lbMode = b.dataset.lbmode; renderLeaderboard(); }));

  $("#btnAddShiftTop").addEventListener("click", () => openShiftForm());
  $("#btnAddShiftManage").addEventListener("click", () => openShiftForm());
  $("#btnRegenerateTop").addEventListener("click", regenerate);
  $("#btnRegenerateManage").addEventListener("click", regenerate);
  $("#shiftForm").addEventListener("submit", submitShiftForm);
  ["sfMember", "sfDate", "sfStart", "sfEnd", "sfStatus"].forEach(id =>
    $("#" + id).addEventListener("change", updateCoverageNote));
  $("#sfException").addEventListener("change", e => { $("#sfExceptionReasonWrap").hidden = !e.target.checked; });

  $("#exceptionForm").addEventListener("submit", e => {
    e.preventDefault();
    if (guardLocked()) return;
    const x = {
      id: uid("exc"), memberId: $("#excMember").value, date: $("#excDate").value,
      start: $("#excStart").value, end: $("#excEnd").value, reason: $("#excReason").value.trim()
    };
    const err = $("#excError");
    if (!x.date || !x.start || !x.end || toMin(x.end) <= toMin(x.start) || !x.reason) {
      err.textContent = "Fill in member, date, a valid start/end (end after start) and a reason.";
      err.hidden = false; return;
    }
    err.hidden = true;
    state.exceptions.push(x);
    $("#excReason").value = "";
    commit("Availability exception recorded for " + memberById(x.memberId).name +
      ". You can now add a shift for that time, or regenerate to let the scheduler use ticked availability only.");
  });

  $("#btnExportTimetable").addEventListener("click", () => { download("boothflow-timetable.csv", timetableCsv(), "text/csv;charset=utf-8"); toast("Timetable CSV exported."); });
  const exportLb = () => { download("boothflow-leaderboard.csv", leaderboardCsv(), "text/csv;charset=utf-8"); toast("Leaderboard CSV exported."); };
  $("#btnExportLeaderboard").addEventListener("click", exportLb);
  $("#btnExportLeaderboard2").addEventListener("click", exportLb);
  $("#btnExportJson").addEventListener("click", () => {
    download("boothflow-backup.json", JSON.stringify(state, null, 2), "application/json");
    toast("JSON backup exported.");
  });
  $("#importFile").addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;
    file.text().then(importJsonText).catch(() => toast("Could not read that file.", true));
    e.target.value = "";
  });
  $("#btnReset").addEventListener("click", resetData);
  $("#btnLock").addEventListener("click", lockTimetable);
  $("#btnUnlock").addEventListener("click", unlockTimetable);
  $("#btnViewSummaryManage").addEventListener("click", showClosingSummary);
  $("#registryForm").addEventListener("submit", submitRegistryForm);
  $("#regCancelEdit").addEventListener("click", resetRegistryForm);
  $("#registrySearch").addEventListener("input", e => { ui.registrySearch = e.target.value; renderRegistry(); });
  $("#btnExportRegistry").addEventListener("click", () => { download("boothflow-registry.csv", registryCsv(), "text/csv;charset=utf-8"); toast("Registry CSV exported."); });

  $("#confirmYes").addEventListener("click", () => {
    closeModal("confirmModal");
    if (confirmCallback) { const cb = confirmCallback; confirmCallback = null; cb(); }
  });
  $("#confirmNo").addEventListener("click", () => { confirmCallback = null; closeModal("confirmModal"); });

  document.addEventListener("click", e => {
    const closer = e.target.closest("[data-close]");
    if (closer) { closeModal(closer.dataset.close); return; }
    if (e.target.classList && e.target.classList.contains("modal-backdrop")) { e.target.hidden = true; maybeApplyPendingRemote(); return; }
    const slot = e.target.closest("[data-slot]");
    if (slot) { const [d, h] = slot.dataset.slot.split("|"); openSlotDetail(d, Number(h)); return; }
    const monthDay = e.target.closest("[data-month-day]");
    if (monthDay) { ui.ttDate = monthDay.dataset.monthDay; ui.ttMode = "daily"; renderTimetable(); return; }
    const profile = e.target.closest("[data-profile]");
    if (profile) { openProfile(profile.dataset.profile); return; }
    const act = e.target.closest("[data-action]");
    if (!act) return;
    const a = act.dataset.action;
    if (a === "back-members") {
      ui.profileId = null; $("#profileHome").hidden = true; $("#membersHome").hidden = false; renderMembers();
    } else if (a === "add-for-member") openShiftForm({ memberId: act.dataset.id });
    else if (a === "add-slot") openShiftForm({ date: act.dataset.date, start: act.dataset.start, end: act.dataset.end });
    else if (a === "add-slot-member") openShiftForm({
      memberId: act.dataset.member, date: act.dataset.date, start: act.dataset.start, end: act.dataset.end
    });
    else if (a === "view-summary") showClosingSummary();
    else if (a === "delete-exception") {
      if (guardLocked()) return;
      askConfirm("Delete this exception?", "Shifts already created using it stay, but will be flagged as conflicts until edited.", "Delete exception", () => {
        state.exceptions = state.exceptions.filter(x => x.id !== act.dataset.id);
        commit("Exception deleted.");
      });
    }
    else if (a === "edit-registry" || a === "delete-registry") handleRegistryAction(a, act.dataset.id);
    else handleShiftAction(a, act.dataset.id);
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { $$(".modal-backdrop").forEach(m => m.hidden = true); maybeApplyPendingRemote(); }
  });
}
document.addEventListener("DOMContentLoaded", init);

/* Small public API: used by the automated browser tests, and handy for a
   future backend integration. */
window.BoothFlow = {
  getState: () => JSON.parse(JSON.stringify(state)),
  memberStats, slotCoverage, allSlots, findConflicts, timetableCsv, leaderboardCsv, registryCsv, registryTotals,
  exclusivePairViolation, closingSummary, isLocked,
  generateSchedule: () => generateSchedule(state, []),
  EVENT, STORAGE_KEY, EXCLUSIVE_PAIR,
  syncStatus: () => ({ status: sync.status, dbUrl: sync.dbUrl, clientId: sync.clientId,
    lastUpdatedAt: sync.lastUpdatedAt, dirty: sync.dirty,
    online: Object.values(sync.presence).filter(p => p && Date.now() - p.ts < 35000).length,
    pendingRemote: !!sync.pendingRemote })
};
