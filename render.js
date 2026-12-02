const $ = (id) => document.getElementById(id);
const fileInput = $("fileInput");
const audioPlayer = $("audioPlayer");
const nowPlaying = $("nowPlaying");
const playlistEl = $("playlistEl");
const daysEl = $("days");
const scheduleStatus = $("scheduleStatus");
const toggleScheduleBtn = $("toggleScheduleBtn");
const playBtn = $("playBtn");
const playIcon = $("playIcon");
const stopBtn = $("stopBtn");
const seek = $("seek");
const curTime = $("curTime");
const durTime = $("durTime");

const PLAY_PATH = "M8 5v14l11-7z";
const PAUSE_PATH = "M6 5h4v14H6zm8 0h4v14h-4z";
const STORAGE_KEY = "schedule-player-days";

const ICON_PLAY = `<svg viewBox="0 0 24 24"><path d="${PLAY_PATH}" /></svg>`;
const ICON_CLEAR = `<svg viewBox="0 0 24 24"><path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" /></svg>`;
const ICON_SETTINGS = `<svg viewBox="0 0 24 24"><path d="M19.14 12.94c.04-.31.06-.63.06-.94s-.02-.63-.06-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96a7.03 7.03 0 0 0-1.62-.94l-.36-2.54a.48.48 0 0 0-.48-.41h-3.84a.48.48 0 0 0-.48.41l-.36 2.54c-.59.24-1.13.56-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.87a.48.48 0 0 0 .12.61l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.48-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32a.48.48 0 0 0-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2z" /></svg>`;
// Up/down arrows: symmetric, so it sits visually in the middle of the button
const ICON_SHUFFLE = `<svg viewBox="0 0 24 24"><path d="M10.59 9.17 5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z" /></svg>`;
const ICON_GRIP = `<svg viewBox="0 0 24 24"><path d="M11 18c0 1.1-.9 2-2 2s-2-.9-2-2 .9-2 2-2 2 .9 2 2zm-2-8c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0-6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm6 4c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" /></svg>`;
const ICON_ANNOUNCE = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 11v2h4v-2h-4zm-2 6.61c.96.71 2.21 1.65 3.2 2.39.4-.53.8-1.07 1.2-1.6-.99-.74-2.24-1.68-3.2-2.4-.4.54-.8 1.08-1.2 1.61zM20.4 5.6c-.4-.53-.8-1.07-1.2-1.6-.99.74-2.24 1.68-3.2 2.4.4.53.8 1.07 1.2 1.6.96-.72 2.21-1.65 3.2-2.4zM4 9c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2h1v4h2v-4h1l5 3V6L8 9H4zm11.5 3c0-1.33-.58-2.53-1.5-3.35v6.69c.92-.81 1.5-2.01 1.5-3.34z" /></svg>`;
// Song list (details of a slot's songs: preview, order, take out)
const ICON_LIST = `<svg viewBox="0 0 24 24"><path d="M15 6H3v2h12V6zm0 4H3v2h12v-2zM3 16h8v-2H3v2zM17 6v8.18c-.31-.11-.65-.18-1-.18-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3V8h3V6h-5z" /></svg>`;
const ICON_FOLDER = `<svg viewBox="0 0 24 24"><path d="M10 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z" /></svg>`;
const ICON_BELL = `<svg viewBox="0 0 24 24"><path d="M12 22c1.1 0 2-.9 2-2h-4a2 2 0 0 0 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4a1.5 1.5 0 0 0-3 0v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" /></svg>`;
const ICON_MIC = `<svg viewBox="0 0 24 24"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z" /></svg>`;
const ICON_DELETE = `<svg viewBox="0 0 24 24"><path d="M6 19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" /></svg>`;

const DAYS = [
  { name: "월", dow: 1 },
  { name: "화", dow: 2 },
  { name: "수", dow: 3 },
  { name: "목", dow: 4 },
  { name: "금", dow: 5 },
  { name: "토", dow: 6 },
  { name: "일", dow: 0 },
];

// Talks to main.js (tray tooltip, start with Windows). null when opened in a plain browser.
let ipc = null;
try {
  ipc = require("electron").ipcRenderer;
} catch (e) {}

// Electron (28) exposes the local path on File, so songs survive a restart as file:// URLs.
function toFileUrl(path) {
  try {
    return require("url").pathToFileURL(path).href;
  } catch (e) {
    return null;
  }
}

/*
 * schedule[i] = { on, slots: [slot] }
 * slot = { h, m, eh, em, tracks: [{ name, path, src }] }; eh = null means no stop time.
 */
const newSlot = (h, m) => ({ h, m, eh: (h + 1) % 24, em: m, tracks: [] });

// A song can be played when its file is still there (missing) and could be read (broken)
const usable = (t) => !t.missing && !t.broken;
function fileExists(p) {
  try {
    return !p || require("fs").existsSync(p);
  } catch (e) {
    return true; // can't tell (plain browser): assume it's there
  }
}

function loadTracks(list) {
  return (list || [])
    .map((t) => ({
      name: t.name,
      path: t.path,
      src: toFileUrl(t.path),
      duration: typeof t.duration === "number" ? t.duration : null, // seconds, filled in by probeDurations()
      missing: !fileExists(t.path), // moved or deleted since it was picked
    }))
    .filter((t) => t.src);
}

function loadSlot(s) {
  return {
    h: Number(s.h) || 0,
    m: Number(s.m) || 0,
    eh: s.eh === null || s.eh === undefined ? null : Number(s.eh),
    em: Number(s.em) || 0,
    tracks: loadTracks(s.tracks),
    // Linked folder: songs put in or taken out of it show up in the slot (see syncFolder)
    folder: typeof s.folder === "string" && s.folder ? s.folder : null,
    excluded: Array.isArray(s.excluded) ? s.excluded.filter((p) => typeof p === "string") : [],
  };
}

let schedule = DAYS.map(() => ({ on: false, slots: [] }));
try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
  if (Array.isArray(saved) && saved.length === 7) {
    schedule = saved.map((d) => {
      let slots;
      if (Array.isArray(d.slots)) slots = d.slots.map(loadSlot);
      // Older saves kept one time and one song list per day: turn it into that day's only slot.
      else if (d.h !== undefined) slots = [loadSlot(d)];
      else slots = [];
      return { on: !!d.on, slots };
    });
  }
} catch (e) {}

let currentTracks = []; // 플레이어에 불러온 시간대의 곡 목록
let currentIndex = 0;
let currentLabel = null; // 예: "월요일 07:00~08:00"
let playingLabel = null; // 스케줄로 재생 중일 때 상태 배지에 표시할 문구
let stopAt = null; // 스케줄 재생을 멈출 시각 (ms), 종료 시간이 없으면 null
// The slot the schedule is playing and when it started (ms). The stop time is worked out from the
// slot every second, so changing its 종료 time while it plays takes effect right away.
let playingSlot = null;
let playingSince = null;
let loadedSlot = null; // the slot loaded in the player (schedule or preview)
// Outside its scheduled time a slot is only previewed: it plays for a short while, then stops.
const PREVIEW_SECONDS = 30;
let previewUntil = null; // ms when the preview stops, null when not previewing
let previewLoaded = false; // the player holds one song loaded for a preview (▶ again previews it again)
let wantsPlay = false; // true while the player is supposed to be playing (see the "error" listener)
let pickTarget = null; // 곡 선택 창을 연 { i: 요일, j: 시간대 }
let isScheduled = false;
let lastFired = null;

// OS 알림 권한 요청
if ("Notification" in window && Notification.permission !== "granted") {
  Notification.requestPermission();
}

const pad = (n) => String(n).padStart(2, "0");
// 75 -> "1:15", 4383 -> "1:13:03"
const fmt = (s) => {
  if (!isFinite(s)) return "0:00";
  const t = Math.floor(s);
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  return h > 0 ? `${h}:${pad(m)}:${pad(t % 60)}` : `${m}:${pad(t % 60)}`;
};
const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const startMin = (slot) => slot.h * 60 + slot.m;
// Same start and stop time: shown as an error and never played
const zeroLength = (slot) => slot.eh !== null && slot.eh * 60 + slot.em === startMin(slot);
// Has songs and a usable time window
const playable = (slot) => slot.tracks.some(usable) && !zeroLength(slot);

function save() {
  try {
    const data = schedule.map((d) => ({
      on: d.on,
      slots: d.slots.map((s) => ({
        h: s.h,
        m: s.m,
        eh: s.eh,
        em: s.em,
        tracks: s.tracks
          .filter((t) => t.path)
          .map((t) => ({ name: t.name, path: t.path, duration: t.duration ?? null })),
        folder: s.folder || null,
        excluded: s.folder ? s.excluded || [] : [],
      })),
    }));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {}
}

// withNone adds a "--" option (value "") that means "no stop time".
function options(count, selected, withNone) {
  let html = withNone ? `<option value=""${selected === null ? " selected" : ""}>--</option>` : "";
  for (let i = 0; i < count; i++) {
    html += `<option value="${i}"${i === selected ? " selected" : ""}>${pad(i)}</option>`;
  }
  return html;
}

// "07:00~08:30", or just "07:00" without a stop time
function rangeText(s) {
  const start = `${pad(s.h)}:${pad(s.m)}`;
  return s.eh === null ? start : `${start}~${pad(s.eh)}:${pad(s.em)}`;
}

/*
 * Time checks for slots on days that are on. Returns Map<slot, { level, msgs }>.
 *   error: start and stop are the same, or two slots overlap
 *   warn:  stop is earlier than start, so it ends the next day
 * Times are minutes in a Mon-first week; a slot without a stop time counts as its start minute.
 */
const WEEK_MIN = 7 * 1440;
const slotName = (i, s) => `${DAYS[i].name}요일 ${rangeText(s)}`;

function slotIssues() {
  const issues = new Map();
  const add = (slot, level, msg) => {
    const cur = issues.get(slot) || { level, msgs: [] };
    if (level === "error") cur.level = "error";
    if (!cur.msgs.includes(msg)) cur.msgs.push(msg);
    issues.set(slot, cur);
  };

  const spans = [];
  schedule.forEach((day, i) => {
    if (!day.on) return;
    day.slots.forEach((s) => {
      const base = i * 1440;
      const start = base + startMin(s);
      let end = start + 1;
      if (s.eh !== null) {
        const e = s.eh * 60 + s.em;
        if (e === startMin(s)) {
          add(s, "error", "시작과 종료 시간이 같아 재생되지 않습니다");
          return;
        }
        if (e < startMin(s)) {
          add(s, "warn", `종료가 시작보다 빨라 다음 날 ${pad(s.eh)}:${pad(s.em)}에 끝납니다`);
          end = base + 1440 + e;
        } else {
          end = base + e;
        }
      }
      spans.push({ i, s, start, end });
    });
  });

  for (let a = 0; a < spans.length; a++) {
    for (let b = a + 1; b < spans.length; b++) {
      const A = spans[a];
      const B = spans[b];
      // Sunday night can run into Monday morning, so also compare one week apart
      const hit = [-WEEK_MIN, 0, WEEK_MIN].some((shift) => A.start < B.end + shift && B.start + shift < A.end);
      if (hit) {
        add(A.s, "error", `${slotName(B.i, B.s)} 시간대와 겹칩니다`);
        add(B.s, "error", `${slotName(A.i, A.s)} 시간대와 겹칩니다`);
      }
    }
  }
  return issues;
}

// After an edit, point out a problem with the slot that was just changed
function toastSlotIssue(i, slot) {
  const issue = slotIssues().get(slot);
  if (issue) showToast(`${slotName(i, slot)}: ${issue.msgs.join(", ")}`);
}

// --- 곡 길이 ---
// Read each song's length once from its file metadata and keep it with the schedule.
// A file that is gone is marked missing; one that is there but can't be read
// (not audio, damaged, unsupported format, 0 seconds long) is marked broken.
const probing = new Set();
let probeRenderTimer = null;

// Resolves to the length in seconds, null when the length is unknown (e.g. a stream),
// or undefined when the file can't be played.
function probeDuration(src) {
  return new Promise((resolve) => {
    const a = new Audio();
    const done = (v) => {
      clearTimeout(timer);
      a.removeAttribute("src");
      a.load();
      resolve(v);
    };
    const timer = setTimeout(() => done(undefined), 10000); // never answered: treat as unreadable
    a.preload = "metadata";
    a.onloadedmetadata = () => {
      const d = a.duration;
      if (d === Infinity) done(null); // stream-like file: plays, length unknown
      else done(d > 0 ? d : undefined); // 0 seconds or NaN: nothing to play
    };
    a.onerror = () => done(undefined);
    a.src = src;
  });
}

// Why a song can't be played, for its path: gone, or there but unreadable
function markUnplayable(t) {
  if (fileExists(t.path)) t.broken = true;
  else t.missing = true;
}

// --- 폴더 연결: 시간대에 폴더를 연결하면 그 안의 곡을 넣고, 폴더에 곡을 넣거나 빼면 따라감 ---
const AUDIO_EXT = /\.(mp3|wav|m4a|aac|ogg|oga|opus|flac|webm)$/i;
const FOLDER_DEPTH = 3; // subfolders this deep are read too (e.g. artist / album)

// Music files in a folder and its subfolders, sorted by path; null when the folder can't be read
// (gone, renamed, a USB drive pulled out), so its songs are kept and shown as 파일 없음 instead.
function folderSongs(dir) {
  const fs = require("fs");
  const path = require("path");
  try {
    if (!fs.statSync(dir).isDirectory()) return null;
  } catch (e) {
    return null;
  }
  const out = [];
  const walk = (d, depth) => {
    let entries;
    try {
      entries = fs.readdirSync(d, { withFileTypes: true });
    } catch (e) {
      return;
    }
    for (const e of entries) {
      const full = path.join(d, e.name);
      if (e.isDirectory()) {
        if (depth < FOLDER_DEPTH) walk(full, depth + 1);
      } else if (AUDIO_EXT.test(e.name)) out.push(full);
    }
  };
  walk(dir, 0);
  return out.sort((a, b) => a.localeCompare(b, "ko", { numeric: true }));
}
const samePath = (a, b) => !!a && !!b && a.toLowerCase() === b.toLowerCase(); // Windows paths ignore case
function inFolder(file, dir) {
  if (!file || !dir) return false;
  const path = require("path");
  const rel = path.relative(dir, file);
  return !!rel && !rel.startsWith("..") && !path.isAbsolute(rel);
}
function songFromPath(file) {
  return { name: require("path").basename(file), path: file, src: toFileUrl(file), duration: null };
}
const folderName = (dir) => require("path").basename(dir) || dir;

// Bring a folder slot in line with its folder: drop songs that left it, add new ones at the end.
// Songs taken out by hand (slot.excluded) stay out. Returns { added, removed }, or null when not read.
function syncFolder(slot) {
  if (!slot.folder) return null;
  const files = folderSongs(slot.folder);
  if (!files) return null;
  const have = new Set(files.map((f) => f.toLowerCase()));
  const before = slot.tracks.length;
  slot.tracks = slot.tracks.filter((t) => !inFolder(t.path, slot.folder) || have.has(t.path.toLowerCase()));
  const removed = before - slot.tracks.length;
  const known = new Set(slot.tracks.map((t) => (t.path || "").toLowerCase()));
  slot.excluded = slot.excluded.filter((p) => have.has(p.toLowerCase())); // forget files that are gone
  const skip = new Set(slot.excluded.map((p) => p.toLowerCase()));
  const fresh = files.filter((f) => !known.has(f.toLowerCase()) && !skip.has(f.toLowerCase())).map(songFromPath);
  slot.tracks.push(...fresh);
  return { added: fresh.length, removed };
}

// Link slot j of weekday i to a folder: its songs become the folder's songs
function linkFolder(i, j, dir) {
  const slot = schedule[i].slots[j];
  const files = folderSongs(dir);
  if (!slot) return;
  if (!files) {
    showToast("폴더를 읽지 못했습니다.");
    return;
  }
  if (files.length === 0) {
    showToast(`'${folderName(dir)}' 폴더에 음악 파일이 없습니다.`);
    return;
  }
  slot.folder = dir;
  slot.excluded = [];
  slot.tracks = files.map(songFromPath);
  refresh();
  probeDurations();
  showToast(`'${folderName(dir)}' 폴더의 곡 ${files.length}개를 넣었습니다. 폴더에 곡을 넣거나 빼면 자동으로 반영됩니다.`);
}

// Files can go away while the app runs (deleted, moved, a USB drive pulled out) or come back.
// Check again now and then, and right before a slot plays. Returns true when something changed.
function recheckFiles() {
  let changed = false;
  const folderNews = [];
  schedule.forEach((d, i) =>
    d.slots.forEach((s) => {
      const r = syncFolder(s);
      if (!r || (!r.added && !r.removed)) return;
      changed = true;
      const parts = [r.added && `${r.added}곡 추가`, r.removed && `${r.removed}곡 빠짐`].filter(Boolean).join(", ");
      folderNews.push(`${slotName(i, s)} ${parts}`);
    }),
  );
  if (folderNews.length) {
    save();
    showToast(`폴더 변경 반영: ${folderNews.join(" · ")}`);
  }
  schedule.forEach((d) =>
    d.slots.forEach((s) =>
      s.tracks.forEach((t) => {
        const gone = !fileExists(t.path);
        if (gone === !!t.missing) return;
        t.missing = gone;
        if (!gone) t.broken = false; // back again: read it once more
        changed = true;
      }),
    ),
  );
  if (changed) {
    renderDays();
    renderCalendar();
    updateStatus();
    if (currentTracks.length) renderPlaylist();
    probeDurations();
  }
  return changed;
}
setInterval(recheckFiles, 15000);
window.addEventListener("focus", recheckFiles);

function probeDurations() {
  schedule.forEach((d) =>
    d.slots.forEach((s) =>
      s.tracks.forEach((t) => {
        if (t.duration != null || !usable(t) || probing.has(t)) return;
        probing.add(t);
        probeDuration(t.src).then((sec) => {
          probing.delete(t);
          if (sec === undefined) markUnplayable(t);
          else t.duration = sec;
          // Re-render once after a batch of files has been read
          clearTimeout(probeRenderTimer);
          probeRenderTimer = setTimeout(() => {
            save();
            renderDays();
            renderCalendar();
            if (currentTracks.length) renderPlaylist();
          }, 50);
        });
      }),
    ),
  );
}

// Total seconds of a slot's songs; null while some lengths are still unknown
function slotMusicSeconds(slot) {
  let total = 0;
  for (const t of slot.tracks) {
    if (!usable(t)) continue;
    if (t.duration == null) return null;
    total += t.duration;
  }
  return total;
}

// 754 -> "12분 34초", 3720 -> "1시간 2분", 45 -> "45초"
function lengthText(sec) {
  const s = Math.round(sec);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  if (h > 0) return m ? `${h}시간 ${m}분` : `${h}시간`;
  if (m > 0) return r ? `${m}분 ${r}초` : `${m}분`;
  return `${r}초`;
}

// 37272 -> "10시간 21분 12초": every part, for tooltips
function exactLengthText(sec) {
  const s = Math.round(sec);
  const parts = [];
  if (s >= 3600) parts.push(`${Math.floor(s / 3600)}시간`);
  if (s % 3600 >= 60) parts.push(`${Math.floor((s % 3600) / 60)}분`);
  if (s % 60 || !parts.length) parts.push(`${s % 60}초`);
  return parts.join(" ");
}
// How 곡 길이에 맞춤 lines up with the songs: stop times are whole minutes, so the leftover seconds are cut
function fitNote(slot) {
  const total = Math.round(slotMusicSeconds(slot));
  const target = fittedEnd(slot);
  if (!total || !target) return "";
  const at = `${pad(target.eh)}:${pad(target.em)}`;
  if (total < 60) return `곡 길이 ${exactLengthText(total)}. 종료는 1분 뒤 ${at}입니다.`;
  const cut = total % 60;
  return cut
    ? `곡 길이 ${exactLengthText(total)}. 종료는 분 단위라 ${at}에 멈추고, 마지막 ${cut}초는 재생되지 않습니다.`
    : `곡 길이 ${exactLengthText(total)}. 종료 ${at}에 딱 맞게 끝납니다.`;
}

// Stop time for the songs, in whole minutes rounded down (at least 1 minute):
// 10시간 21분 12초 of songs from 09:00 stops at 19:21
function fittedEnd(slot) {
  const total = slotMusicSeconds(slot);
  if (!total) return null;
  const end = (startMin(slot) + Math.max(1, Math.floor(Math.round(total) / 60))) % 1440;
  return { eh: Math.floor(end / 60), em: end % 60 };
}

function renderSlot(d, slot, j, issue) {
  const empty = slot.tracks.length === 0;
  const label = `${d.name}요일 시간대 ${j + 1}`;
  // Song lengths, total always first: "총 2분 30초 · a.mp3 2:30", "총 3분 · a.mp3 0:30, b.mp3 2:30"
  const total = slotMusicSeconds(slot);
  const names = slot.tracks
    .map((t) =>
      t.missing
        ? `${t.name} (파일 없음)`
        : t.broken
          ? `${t.name} (재생 불가)`
          : t.duration != null
            ? `${t.name} ${fmt(t.duration)}`
            : t.name,
    )
    .join(", ");
  const summary = empty
    ? "곡 없음"
    : escapeHtml(total ? `곡 ${lengthText(total)} · ${names}` : names); // songs' total, not the slot length
  // The names get cut off, so "+2" after them tells how many more songs there are
  const more = slot.tracks.length > 1 ? `<span class="more-tracks">+${slot.tracks.length - 1}</span>` : "";
  const note = issue
    ? `<p class="slot-issue" role="alert">${escapeHtml(issue.msgs.join(" · "))}</p>`
    : "";
  // Button that sets the stop time to start + total song length
  const target = empty ? null : fittedEnd(slot);
  // Always shown once the slot has songs; active only when the stop differs from the songs' end
  const fitted = target && slot.eh === target.eh && slot.em === target.em;
  const fitBtn = target
    ? `<button class="btn-mini" data-act="fit-end"${fitted ? " disabled" : ""} title="${fitted ? "종료가 곡 길이에 맞춰져 있습니다" : `종료를 ${pad(target.eh)}:${pad(target.em)}으로 맞춤 · ${fitNote(slot)}`}">곡 길이에 맞춤</button>`
    : "";
  // Song list: preview each song; with two or more songs also move them up/down. Taking one out works for any.
  const many = slot.tracks.length > 1;
  const listOpen = !empty && openTrackLists.has(slot);
  const listTip = many ? "곡 목록 보기 · 곡별 미리듣기, 순서 바꾸기" : "곡 목록 보기 · 미리듣기";
  const orderBtn = !empty
    ? `<button class="icon-mini${listOpen ? " on" : ""}" data-act="tracks-toggle" aria-expanded="${listOpen}" aria-label="${label} 곡 목록" title="${listTip}">${ICON_LIST}</button>`
    : "";
  const trackList = listOpen ? renderTrackList(slot, label) : "";
  // Shuffle: with two or more songs, put the slot's song list in a new random order (it plays in that order)
  const shuffleBtn = many
    ? `<button class="icon-mini" data-act="shuffle" aria-label="${label} 곡 순서 섞기" title="곡 순서 섞기 · 목록 순서를 무작위로 바꿉니다">${ICON_SHUFFLE}</button>`
    : "";
  return `
    <div class="slot${issue ? ` ${issue.level}` : ""}" data-j="${j}">
      <div class="day-time">
        <select data-k="h" aria-label="${label} 시작 시">${options(24, slot.h)}</select>
        <span>:</span>
        <select data-k="m" aria-label="${label} 시작 분">${options(60, slot.m)}</select>
        <span class="range-sep">~</span>
        <select data-k="eh" aria-label="${label} 종료 시">${options(24, slot.eh, true)}</select>
        <span>:</span>
        <select data-k="em" aria-label="${label} 종료 분"${slot.eh === null ? " disabled" : ""}>${options(60, slot.em)}</select>
        <button class="icon-mini danger" data-act="del-slot" aria-label="${label} 삭제" title="시간대 삭제">${ICON_DELETE}</button>
      </div>
      <div class="day-music">
        ${empty
          ? `<button class="btn-mini" data-act="pick">곡 선택</button>
             <button class="btn-mini" data-act="pick-folder" title="폴더 안의 곡을 모두 넣고, 나중에 폴더에 곡을 넣거나 빼면 자동으로 반영합니다">폴더 선택</button>`
          : `<button class="btn-mini" data-act="add-tracks" title="지금 곡 뒤에 이어서 추가">곡 추가</button>`}
        ${slot.folder
          ? `<button class="folder-tag" data-act="pick-folder" aria-label="${label} 연결된 폴더 ${escapeHtml(folderName(slot.folder))}" title="연결된 폴더: ${escapeHtml(slot.folder)} · 폴더에 곡을 넣거나 빼면 자동으로 반영됩니다 · 누르면 다른 폴더로 바꾸기">${ICON_FOLDER}<span>${escapeHtml(folderName(slot.folder))}</span></button>`
          : ""}
        <span class="day-tracks${empty ? " empty" : ""}" title="${summary}${empty ? "" : escapeHtml(" · " + fitNote(slot))}"><span class="day-tracks-text">${summary}</span>${more}</span>
        ${fitBtn}
        ${empty ? "" : `
        <span class="slot-tools">
          ${shuffleBtn}
          ${orderBtn}
          <button class="icon-mini" data-act="play-slot" aria-label="${label} 재생" title="이 시간대 재생">${ICON_PLAY}</button>
          <button class="icon-mini danger clear-tracks" data-act="clear" aria-label="${label} 곡 모두 빼기" title="이 시간대의 곡 모두 빼기">${ICON_CLEAR}</button>
        </span>`}
      </div>
      ${trackList}
      ${note}
    </div>`;
}

// 곡 순서 바꾸기: 시간대 안에서 재생 순서대로 곡을 나열하고 위/아래로 옮기거나 뺌
const openTrackLists = new Set(); // slots whose song list is open (not saved)

function renderTrackList(slot, label) {
  const last = slot.tracks.length - 1;
  const rows = slot.tracks
    .map((t, k) => {
      const info = t.missing ? "파일 없음" : t.broken ? "재생 불가" : t.duration != null ? fmt(t.duration) : "";
      const bad = t.missing || t.broken;
      const name = escapeHtml(t.name);
      // With two or more songs a row can be dragged to a new place (the ▲▼ buttons still work too)
      return `
        <li${last > 0 ? ` draggable="true" data-t="${k}" tabindex="0" aria-label="${k + 1}번 ${name}, 끌거나 Alt+↑↓로 순서 바꾸기" title="끌어서 순서 바꾸기 (키보드: Alt+↑↓)"` : ""}>
          ${last > 0 ? `<span class="tgrip" aria-hidden="true">${ICON_GRIP}</span>` : ""}
          <span class="tnum">${k + 1}</span>
          <span class="tname" title="${name}">${name}</span>
          <span class="tlen${bad ? " bad" : ""}">${info}</span>
          <button class="icon-mini" data-act="track-preview" data-t="${k}" aria-label="${label} ${k + 1}번 곡 미리듣기" title="미리듣기 (${PREVIEW_SECONDS}초)"${bad ? " disabled" : ""}>${ICON_PLAY}</button>

          <button class="icon-mini danger" data-act="track-remove" data-t="${k}" aria-label="${label} ${k + 1}번 곡 빼기">${ICON_CLEAR}</button>
        </li>`;
    })
    .join("");
  return `<ol class="track-list">${rows}</ol>`;
}

// 요일 접기: 켜진 요일도 접어서 한 줄로 볼 수 있음 (접은 상태는 저장)
const FOLD_KEY = "schedule-player-folded";
let folded = new Set();
try {
  folded = new Set(JSON.parse(localStorage.getItem(FOLD_KEY)) || []);
} catch (e) {}
function saveFolded() {
  try {
    localStorage.setItem(FOLD_KEY, JSON.stringify([...folded]));
  } catch (e) {}
}
function unfold(i) {
  if (folded.delete(i)) saveFolded();
}

const ICON_ADD = `<svg viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" /></svg>`;
const ICON_COPY = `<svg viewBox="0 0 24 24"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z" /></svg>`;
const ICON_CHEVRON = `<svg viewBox="0 0 24 24"><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z" /></svg>`;

// --- 다른 요일에 복사 ---
let copyFrom = null; // weekday whose copy panel is open
let copyTargets = new Set();

const dayNames = (list) => list.map((k) => DAYS[k].name).join("·");

// How the days are picked: 사용자 설정 (the default) picks them one by one below;
// 평일·주말·전체 pick that group at once. The day being copied is left out of each group.
const COPY_GROUPS = [
  { key: "weekdays", name: "평일", days: [0, 1, 2, 3, 4] },
  { key: "weekend", name: "주말", days: [5, 6] },
  { key: "all", name: "전체", days: [0, 1, 2, 3, 4, 5, 6] },
];
const copyGroupDays = (key, from) => COPY_GROUPS.find((g) => g.key === key).days.filter((k) => k !== from);
// The group the current pick is exactly, or "custom"
function copyMode(from) {
  const picked = [...copyTargets].sort((a, b) => a - b).join();
  const g = COPY_GROUPS.find((g) => picked && copyGroupDays(g.key, from).join() === picked);
  return g ? g.key : "custom";
}

function renderCopyPanel(i) {
  // A dot marks days that already have slots: copying replaces them
  const chips = DAYS.map((d, k) => {
    if (k === i) return "";
    const n = schedule[k].slots.length;
    const cls = `chip${copyTargets.has(k) ? " on" : ""}${n ? " has" : ""}`;
    const tip = n ? ` title="시간대 ${n}개 있음 · 복사하면 바뀝니다"` : "";
    return `<button class="${cls}" data-act="copy-pick" data-to="${k}" aria-pressed="${copyTargets.has(k)}"${tip}>${d.name}</button>`;
  }).join("");
  const mode = copyMode(i);
  const groups = [{ key: "custom", name: "사용자 설정" }, ...COPY_GROUPS]
    .map((g) => {
      const on = mode === g.key;
      const tip = g.key === "custom" ? ` title="아래에서 요일을 하나씩 고릅니다"` : "";
      return `<button class="chip quick${on ? " on" : ""}" data-act="copy-group" data-group="${g.key}" aria-pressed="${on}"${tip}>${g.name}</button>`;
    })
    .join("");
  // Say which picked days lose their slots
  const picked = [...copyTargets].sort((a, b) => a - b);
  const replaced = picked.filter((k) => schedule[k].slots.length);
  const lost = replaced.reduce((sum, k) => sum + schedule[k].slots.length, 0);
  const hint = !picked.length
    ? `${DAYS[i].name}요일 시간대를 넣을 요일을 고르세요. 점이 있는 요일은 이미 시간대가 있습니다.`
    : replaced.length
      ? `${dayNames(replaced)}요일의 기존 시간대 ${lost}개가 ${DAYS[i].name}요일 시간대로 바뀝니다.`
      : "고른 요일은 비어 있어 바뀌는 시간대가 없습니다.";
  return `
    <div class="copy-panel">
      <div class="copy-row">
        <span class="copy-label sub">선택 방식</span>
        <div class="chips">${groups}</div>
      </div>
      <div class="copy-row">
        <span class="copy-label">복사할 요일</span>
        <div class="chips">${chips}</div>
      </div>
      <p class="copy-hint${replaced.length ? " warn" : ""}">${hint}</p>
      <div class="copy-row end">
        <button class="btn-mini" data-act="copy-cancel">취소</button>
        <button class="btn-mini primary" data-act="copy-do"${copyTargets.size ? "" : " disabled"}>복사</button>
      </div>
    </div>`;
}

// Copy weekday `from`'s slots (and songs) onto each target, turning it on.
// A target whose copy would overlap another day's slots is left as it was.
function copyDay(from, targets) {
  const copied = [];
  const skipped = [];
  for (const k of targets) {
    const target = schedule[k];
    const old = { on: target.on, slots: target.slots };
    const before = new Map();
    schedule.forEach((d) => d.slots.forEach((s) => before.set(s, errorMsgs(s))));
    target.slots = schedule[from].slots.map((s) => ({ ...s, tracks: s.tracks.map((t) => ({ ...t })), excluded: [...(s.excluded || [])] }));
    target.on = true;
    let reason = null;
    for (const [owner, d] of schedule.entries()) {
      for (const s of d.slots) {
        const fresh = errorMsgs(s).filter((msg) => !(before.get(s) || []).includes(msg));
        if (fresh.length && !reason) reason = `${slotName(owner, s)} 시간대가 ${fresh[0]}`;
      }
    }
    if (reason) {
      Object.assign(target, old);
      skipped.push(`${DAYS[k].name}요일(${reason})`);
    } else {
      copied.push(k);
    }
  }
  return { copied, skipped };
}

// One line for a day that is off or folded: its time slots
function daySummary(day, isFolded) {
  const ranges = day.slots.map(rangeText).join(", ");
  if (!day.on) return day.slots.length ? `꺼짐 · ${ranges}` : "꺼짐";
  if (isFolded) return day.slots.length ? ranges : "시간대 없음";
  return "";
}

// 요일 목록 그리기 (켜져 있고 접지 않은 요일만 시간대를 펼쳐서 보여줌)
function renderDays() {
  const issues = slotIssues();
  daysEl.innerHTML = DAYS.map((d, i) => {
    const day = schedule[i];
    const isFolded = day.on && folded.has(i);
    const open = day.on && !isFolded;
    const hasIssue = day.slots.some((s) => issues.has(s));
    const body = open
      ? `<div class="slots">
          ${day.slots.map((slot, j) => renderSlot(d, slot, j, issues.get(slot))).join("")}
          ${day.slots.length ? "" : `<p class="slots-empty">시간대가 없습니다. 요일 오른쪽 + 버튼으로 추가하세요.</p>`}
          ${copyFrom === i ? renderCopyPanel(i) : ""}
        </div>`
      : "";
    const summary = daySummary(day, isFolded);
    // Fold button sits before the weekday name; off days keep an empty spot so names line up
    const foldBtn = day.on
      ? `<button class="icon-mini fold${open ? " open" : ""}" data-act="fold" aria-expanded="${open}" aria-label="${d.name}요일 ${open ? "접기" : "펼치기"}">${ICON_CHEVRON}</button>`
      : `<span class="fold-space"></span>`;
    return `
      <div class="day${day.on ? " on" : ""}${isFolded ? " folded" : ""}" data-i="${i}">
        <div class="day-main">
          ${foldBtn}
          <div class="day-name">${d.name}</div>
          <span class="day-summary${isFolded && hasIssue ? " warn" : ""}"${day.on ? ' data-act="fold"' : ""}>${escapeHtml(summary)}${isFolded && hasIssue ? " · 시간 확인 필요" : ""}</span>
          ${day.on ? `<span class="day-tools">
            <button class="icon-mini" data-act="add-slot" aria-label="${d.name}요일 시간대 추가" title="시간대 추가">${ICON_ADD}</button>
            ${day.slots.length ? `<button class="icon-mini${copyFrom === i ? " on" : ""}" data-act="${copyFrom === i ? "copy-cancel" : "copy-open"}" aria-label="${d.name}요일 다른 요일에 복사" aria-expanded="${copyFrom === i}" title="다른 요일에 복사">${ICON_COPY}</button>` : ""}
          </span>` : ""}
          <label class="switch">
            <input type="checkbox" data-k="on"${day.on ? " checked" : ""} aria-label="${d.name}요일 사용" />
            <span></span>
          </label>
        </div>
        ${body}
      </div>`;
  }).join("");
}

function refresh() {
  save();
  renderDays();
  updateStatus();
  renderCalendar();
  renderPresetState();
}

daysEl.addEventListener("change", (e) => {
  const row = e.target.closest(".day");
  if (!row) return;
  const i = Number(row.dataset.i);
  const day = schedule[i];
  const k = e.target.dataset.k;
  if (k === "on") {
    if (!e.target.checked) {
      day.on = false;
      refresh();
      return;
    }
    // 켜면 다른 요일 시간대와 겹치는 경우 막음 (자정을 넘는 시간대 등)
    const clash = tryTurnOn(i);
    if (!clash) unfold(i); // a day just turned on opens so its slots can be set
    refresh();
    if (clash) {
      showToast(`${DAYS[i].name}요일을 켤 수 없습니다. ${clash}`);
    } else {
      // Turned on: still point out problems inside the day (e.g. from an older save)
      const issues = slotIssues();
      const bad = day.slots.find((s) => issues.has(s));
      if (bad) toastSlotIssue(i, bad);
    }
    return;
  }
  const slot = day.slots[Number(e.target.closest(".slot").dataset.j)];
  const before = { h: slot.h, m: slot.m, eh: slot.eh, em: slot.em };
  const errorsBefore = errorMsgs(slot);

  if (k === "eh") {
    slot.eh = e.target.value === "" ? null : Number(e.target.value);
  } else {
    slot[k] = Number(e.target.value);
  }
  // Moving the start moves the stop with it, so the length stays the same
  if ((k === "h" || k === "m") && slot.eh !== null) {
    const delta = startMin(slot) - (before.h * 60 + before.m);
    const end = (((before.eh * 60 + before.em + delta) % 1440) + 1440) % 1440;
    slot.eh = Math.floor(end / 60);
    slot.em = end % 60;
  }

  // 겹치거나 시작·종료가 같아지는 변경은 막고 원래 시간으로 되돌림
  const newErrors = errorMsgs(slot).filter((msg) => !errorsBefore.includes(msg));
  if (newErrors.length > 0) {
    Object.assign(slot, before);
    day.slots.sort((a, b) => startMin(a) - startMin(b));
    refresh();
    const reasons = newErrors.map((msg) => msg.replace("같아 재생되지 않습니다", "같습니다"));
    showToast(`바꿀 수 없습니다. ${reasons.join(", ")}`);
    return;
  }

  // Keep slots in start-time order
  day.slots.sort((a, b) => startMin(a) - startMin(b));
  refresh();
  toastSlotIssue(i, slot); // remaining notices, e.g. a stop on the next day
});

// Turn weekday i on unless its slots would overlap another day's slots.
// Returns null when it is on, or the reason it was left off.
// Problems inside the day itself (old saves) don't block: the day has to be on to fix them.
function tryTurnOn(i) {
  const before = new Map();
  schedule.forEach((d) => d.slots.forEach((s) => before.set(s, errorMsgs(s))));
  schedule[i].on = true;
  const ownDay = `${DAYS[i].name}요일 `;
  for (const [owner, d] of schedule.entries()) {
    for (const s of d.slots) {
      const fresh = errorMsgs(s).filter((msg) => {
        if ((before.get(s) || []).includes(msg)) return false;
        if (owner !== i) return true; // another day's slot now clashes with day i
        return msg.endsWith("시간대와 겹칩니다") && !msg.startsWith(ownDay); // day i's slot vs another day
      });
      if (fresh.length > 0) {
        schedule[i].on = false;
        return `${slotName(owner, s)} 시간대가 ${fresh[0]}`;
      }
    }
  }
  return null;
}

// Error-level messages for one slot (overlap, same start and stop)
function errorMsgs(slot) {
  const issue = slotIssues().get(slot);
  return issue && issue.level === "error" ? issue.msgs.filter((m) => !m.startsWith("종료가 시작보다")) : [];
}

daysEl.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-act]");
  if (!btn) return;
  const i = Number(btn.closest(".day").dataset.i);
  const day = schedule[i];
  const act = btn.dataset.act;

  if (act === "fold") {
    if (folded.has(i)) folded.delete(i);
    else folded.add(i);
    saveFolded();
    renderDays();
    return;
  }

  if (act === "copy-open") {
    unfold(i); // the panel shows under the day's slots
    copyFrom = i;
    copyTargets = new Set();
    renderDays();
    return;
  }
  if (act === "copy-cancel") {
    copyFrom = null;
    renderDays();
    return;
  }
  if (act === "copy-group") {
    // 평일·주말·전체 pick exactly that group; 사용자 설정 clears the pick to choose days one by one
    const key = btn.dataset.group;
    copyTargets = new Set(key === "custom" ? [] : copyGroupDays(key, i));
    renderDays();
    return;
  }
  if (act === "copy-pick") {
    const k = Number(btn.dataset.to);
    if (copyTargets.has(k)) copyTargets.delete(k);
    else copyTargets.add(k);
    renderDays();
    return;
  }
  if (act === "copy-do") {
    // Keep what the target days had, so the copy can be undone from the notice
    const backup = [...copyTargets].map((k) => ({ k, on: schedule[k].on, slots: schedule[k].slots, folded: folded.has(k) }));
    const { copied, skipped } = copyDay(i, [...copyTargets].sort((a, b) => a - b));
    copyFrom = null;
    // Fold the days that received the copy so the list stays short
    copied.forEach((k) => folded.add(k));
    saveFolded();
    refresh();
    probeDurations();
    const names = copied.map((k) => DAYS[k].name).join("·");
    const msgs = [];
    if (copied.length) msgs.push(`${DAYS[i].name}요일 시간대를 ${names}요일에 복사했습니다.`);
    if (skipped.length) msgs.push(`겹쳐서 복사하지 않음: ${skipped.join(", ")}`);
    const undo = copied.length
      ? {
          label: "되돌리기",
          run: () => {
            backup
              .filter((b) => copied.includes(b.k))
              .forEach((b) => {
                Object.assign(schedule[b.k], { on: b.on, slots: b.slots });
                if (b.folded) folded.add(b.k);
                else folded.delete(b.k);
              });
            saveFolded();
            refresh();
            showToast(`${names}요일을 복사하기 전으로 되돌렸습니다.`);
          },
        }
      : null;
    showToast(msgs.join(" "), undo);
    return;
  }

  if (act === "add-slot") {
    unfold(i);
    // New slot starts where the last one ends (or an hour after it starts)
    const last = day.slots[day.slots.length - 1];
    const preferred = !last ? 7 * 60 : last.eh !== null ? last.eh * 60 + last.em : startMin(last) + 60;
    const wasOn = day.on;
    day.on = true;
    // 겹치지 않는 1시간짜리 빈 시간을 1시간 단위로 찾음
    let slot = null;
    for (let step = 0; step < 24 && !slot; step++) {
      const start = (preferred + step * 60) % 1440;
      const candidate = newSlot(Math.floor(start / 60), start % 60);
      day.slots.push(candidate);
      if (errorMsgs(candidate).length === 0) slot = candidate;
      else day.slots.pop();
    }
    if (!slot) {
      day.on = wasOn;
      showToast(`${DAYS[i].name}요일에는 1시간짜리 시간대를 넣을 빈 시간이 없습니다.`);
      return;
    }
    day.slots.sort((a, b) => startMin(a) - startMin(b));
    refresh();
    toastSlotIssue(i, slot);
    return;
  }

  const j = Number(btn.closest(".slot").dataset.j);

  if (act === "shuffle") {
    // Mix up the song list itself; 되돌리기 puts the old order back
    const slot = day.slots[j];
    const before = slot.tracks.slice();
    for (let tries = 0; tries < 5; tries++) {
      shuffleInPlace(slot.tracks);
      if (slot.tracks.some((t, k) => t !== before[k])) break; // a different order than before
    }
    refresh();
    showToast(`${slotName(i, slot)}: 곡 순서를 섞었습니다. 이 순서대로 재생합니다.`, {
      label: "되돌리기",
      run: () => {
        if (!day.slots.includes(slot)) return;
        // songs added or taken out since then keep their place at the end / stay out
        slot.tracks = before.filter((t) => slot.tracks.includes(t)).concat(slot.tracks.filter((t) => !before.includes(t)));
        refresh();
        showToast(`${slotName(i, slot)}: 곡 순서를 되돌렸습니다.`);
      },
    });
    return;
  }
  // 곡 순서: 목록 열기/닫기, 위·아래로 옮기기, 한 곡 빼기
  if (act === "tracks-toggle") {
    const slot = day.slots[j];
    if (openTrackLists.has(slot)) openTrackLists.delete(slot);
    else openTrackLists.add(slot);
    renderDays();
    return;
  }
  if (act === "track-preview") {
    // One song for PREVIEW_SECONDS, then it stops
    const slot = day.slots[j];
    const t = slot.tracks[Number(btn.dataset.t)];
    if (!t || !usable(t)) return;
    playingLabel = null;
    stopAt = null;
    playingSlot = null;
    loadedSlot = null;
    previewLoaded = true;
    currentTracks = [t];
    currentLabel = `${slotName(i, slot)} · ${Number(btn.dataset.t) + 1}번 곡`;
    renderPlaylist();
    loadTrack(0);
    playBtn.disabled = stopBtn.disabled = seek.disabled = false;
    startPreview();
    updateStatus();
    audioPlayer.play().catch(() => {});
    return;
  }
  // Moving songs is done by dragging the row (or Alt+↑↓), see the end of this file
  if (act === "track-remove") {
    const slot = day.slots[j];
    const [gone] = slot.tracks.splice(Number(btn.dataset.t), 1);
    // A song taken out of a folder slot stays out, even though the file is still in the folder
    if (gone && slot.folder && inFolder(gone.path, slot.folder)) slot.excluded.push(gone.path);
    if (slot.tracks.length === 0) openTrackLists.delete(slot);
    refresh();
    return;
  }

  if (act === "pick" || act === "add-tracks") {
    // 곡 변경: replace the list. 곡 추가: keep the songs and add the new ones after them.
    pickTarget = { i, j, append: act === "add-tracks" };
    fileInput.value = "";
    fileInput.click();
  } else if (act === "pick-folder") {
    if (!ipc) return;
    const slot = day.slots[j];
    ipc.invoke("dialog:folder", slot.folder).then((dir) => {
      const k = day.slots.indexOf(slot);
      if (dir && k >= 0) linkFolder(i, k, dir);
    });
  } else if (act === "play-slot") {
    // The slot that is on the schedule right now plays as scheduled (until its 종료 time)
    const cur = isScheduled ? currentSlot(new Date()) : null;
    if (cur && cur.i === i && cur.j === j) {
      startSlotPlayback(i, j, cur.stopAt);
      return;
    }
    // Otherwise the list plays once from the first song; it replaces whatever the schedule was playing
    playingLabel = null;
    stopAt = null;
    playingSlot = null;
    previewUntil = null;
    loadSlotToPlayer(i, j);
    updateStatus();
    audioPlayer.play().catch(() => {}); // a bad file is handled by the "error" listener
  } else if (act === "fit-end") {
    // 종료 시간을 곡 길이에 맞춤 (겹치면 막고 원래대로)
    const slot = day.slots[j];
    const target = fittedEnd(slot);
    if (!target) return;
    const before = { eh: slot.eh, em: slot.em };
    const errorsBefore = errorMsgs(slot);
    Object.assign(slot, target);
    const newErrors = errorMsgs(slot).filter((msg) => !errorsBefore.includes(msg));
    if (newErrors.length > 0) {
      Object.assign(slot, before);
      refresh();
      showToast(`곡 길이에 맞출 수 없습니다. ${newErrors.join(", ")}`);
      return;
    }
    refresh();
    {
      const total = Math.round(slotMusicSeconds(slot));
      const cut = total >= 60 ? total % 60 : 0;
      showToast(`${slotName(i, slot)}: 종료를 곡 길이에 맞췄습니다.${cut ? ` 종료는 분 단위라 마지막 ${cut}초는 재생되지 않습니다.` : ""}`);
    }
  } else if (act === "clear" || act === "del-slot") {
    // Both throw songs away, so ask first (a mis-click on ✕ or the bin used to wipe them silently)
    const slot = day.slots[j];
    const name = slotName(i, slot);
    const songs = slot.tracks.length;
    if (act === "del-slot" && songs === 0) {
      day.slots.splice(j, 1);
      refresh();
      return;
    }
    showConfirm({
      title: act === "clear" ? "곡을 모두 뺄까요?" : "시간대를 삭제할까요?",
      detail:
        act === "clear"
          ? `${name} 시간대의 곡 ${songs}개를 모두 뺍니다. 음악 파일은 지워지지 않습니다.`
          : `${name} 시간대와 곡 ${songs}개를 삭제합니다. 음악 파일은 지워지지 않습니다.`,
      buttons: [
        { id: "cancel", label: "취소", kind: "ghost", focus: true },
        { id: "ok", label: act === "clear" ? "모두 빼기" : "삭제", kind: "danger" },
      ],
    }).then(({ choice }) => {
      if (choice !== "ok" || !day.slots.includes(slot)) return;
      if (act === "clear") {
        slot.tracks = [];
        slot.folder = null; // also stops following the folder
        slot.excluded = [];
        openTrackLists.delete(slot);
      } else {
        day.slots.splice(day.slots.indexOf(slot), 1);
      }
      refresh();
    });
  }
});

document.querySelectorAll("[data-preset]").forEach((chip) => {
  chip.addEventListener("click", () => {
    const p = chip.dataset.preset;
    // A chosen 평일·주말·매일 clicked again is un-chosen: its days go off (되돌리기 brings them back)
    if (p !== "none" && chip.classList.contains("on")) {
      const before = schedule.map((d) => d.on);
      schedule.forEach((d) => (d.on = false));
      refresh();
      showToast(`${chip.textContent.trim()} 선택을 풀었습니다. 모든 요일이 꺼졌습니다.`, {
        label: "되돌리기",
        run: () => {
          schedule.forEach((d, i) => (d.on = before[i]));
          refresh();
          showToast(`${chip.textContent.trim()} 선택으로 되돌렸습니다.`);
        },
      });
      return;
    }
    const wanted = DAYS.map((d) => {
      const weekend = d.dow === 0 || d.dow === 6;
      return p === "all" || (p === "weekday" && !weekend) || (p === "weekend" && weekend);
    });
    // Turn days off first (never causes a clash), then turn days on one at a time
    // and leave off any day whose slots would overlap another day's
    wanted.forEach((on, i) => {
      if (!on) schedule[i].on = false;
    });
    const skipped = [];
    wanted.forEach((on, i) => {
      if (!on || schedule[i].on) return;
      const clash = tryTurnOn(i);
      if (clash) skipped.push(`${DAYS[i].name}요일(${clash})`);
    });
    refresh();
    // Say what changed, so a mis-click is noticed
    const onNames = DAYS.filter((d, i) => schedule[i].on).map((d) => d.name).join("·");
    let msg = p === "none" ? "모든 요일을 껐습니다." : `${chip.textContent.trim()}: ${onNames || "없음"}요일을 켰습니다.`;
    if (skipped.length > 0) msg += ` 시간대가 겹쳐서 켜지 않음: ${skipped.join(", ")}`;
    showToast(msg);
  });
});

// Highlight the preset chip that matches the days that are on right now (if any)
function renderPresetState() {
  const on = DAYS.map((d, i) => schedule[i].on);
  const isWeekend = (d) => d.dow === 0 || d.dow === 6;
  const match = {
    weekday: DAYS.every((d, i) => on[i] === !isWeekend(d)),
    weekend: DAYS.every((d, i) => on[i] === isWeekend(d)),
    all: on.every(Boolean),
    none: on.every((v) => !v),
  };
  document.querySelectorAll("[data-preset]").forEach((chip) => {
    const active = !!match[chip.dataset.preset];
    chip.classList.toggle("on", active);
    chip.setAttribute("aria-pressed", String(active));
    const name = chip.textContent.trim();
    chip.title =
      chip.dataset.preset === "none"
        ? "모든 요일 끄기"
        : active
          ? `${name} 선택됨 · 다시 누르면 선택 해제 (모든 요일 끄기)`
          : `${name} 요일만 켜기`;
  });
}

// 1. 시간대별 곡 선택: 곡 변경은 목록을 새로 채우고, 곡 추가는 지금 곡 뒤에 이어 붙임
// 재생할 수 없는 파일(음악이 아님, 손상, 지원하지 않는 형식, 0초)은 넣지 않고 알려줌
fileInput.addEventListener("change", async (event) => {
  const files = event.target.files;
  if (!pickTarget || !files || files.length === 0) return;
  const slot = schedule[pickTarget.i].slots[pickTarget.j];
  const append = pickTarget.append;
  pickTarget = null;
  if (!slot) return;
  const picked = Array.from(files).map((file) => {
    const src = file.path ? toFileUrl(file.path) : null;
    return src
      ? { name: file.name, path: file.path, src, duration: null }
      : { name: file.name, path: null, src: URL.createObjectURL(file), duration: null };
  });
  showToast(`곡 ${picked.length}개를 확인하는 중…`);
  const lengths = await Promise.all(picked.map((t) => probeDuration(t.src)));
  const good = [];
  const bad = [];
  picked.forEach((t, k) => {
    if (lengths[k] === undefined) {
      bad.push(t.name);
      if (!t.path) URL.revokeObjectURL(t.src);
    } else {
      t.duration = lengths[k];
      good.push(t);
    }
  });
  const why = "(음악 파일이 아니거나 손상, 지원하지 않는 형식)";
  if (good.length === 0) {
    // Keep the songs the slot already had
    showToast(`재생할 수 있는 파일이 없어 ${append ? "추가하지" : "곡을 바꾸지"} 않았습니다: ${bad.join(", ")} ${why}`);
    return;
  }
  slot.tracks = append ? slot.tracks.concat(good) : good;
  if (!append) {
    slot.folder = null; // songs picked one by one replace the folder link
    slot.excluded = [];
  }
  refresh();
  const done = append ? `곡 ${good.length}개를 뒤에 추가했습니다` : `곡 ${good.length}개를 넣었습니다`;
  showToast(bad.length ? `${done}. 재생할 수 없는 파일 ${bad.length}개는 뺐습니다: ${bad.join(", ")} ${why}` : `${done}.`);
});

// Earliest playable slot from now, within the coming week.
function nextSlot() {
  const now = new Date();
  const nowMin = now.getHours() * 60 + now.getMinutes();
  for (let offset = 0; offset < 8; offset++) {
    const dow = (now.getDay() + offset) % 7;
    const i = DAYS.findIndex((d) => d.dow === dow);
    const day = schedule[i];
    if (!day.on) continue;
    const slot = day.slots
      .filter((s) => playable(s) && (offset > 0 || startMin(s) > nowMin))
      .sort((a, b) => startMin(a) - startMin(b))[0];
    if (!slot) continue;
    const label =
      offset === 0 ? "오늘" : offset === 1 ? "내일" : offset === 7 ? `다음 주 ${DAYS[i].name}요일` : `${DAYS[i].name}요일`;
    return `${label} ${rangeText(slot)}`;
  }
  return null;
}

// Header status: dot colour + text (gray = off, green = waiting, blue = playing, amber = nothing to play)
function updateStatus() {
  // 켜기/끄기: it turns the automatic schedule on or off (the player's ▶ ■ only control the song)
  toggleScheduleBtn.textContent = isScheduled ? "스케줄 끄기" : "스케줄 켜기";
  toggleScheduleBtn.title = isScheduled
    ? "정해진 시각의 자동 재생을 끕니다. 스케줄로 재생 중인 음악도 멈춥니다."
    : "정해진 시각에 자동으로 재생합니다.";
  toggleScheduleBtn.className = isScheduled ? "btn btn-ghost" : "btn btn-primary";
  let text;
  let state;
  if (playingLabel) {
    text = `재생 중 · ${playingLabel}`;
    state = "playing";
  } else if (!isScheduled) {
    text = "스케줄 꺼짐";
    state = "off";
  } else {
    const next = nextSlot();
    text = next ? `대기 중 · 다음 재생 ${next}` : "재생할 시간대 없음";
    state = next ? "active" : "warn";
  }
  scheduleStatus.className = `status-pill ${state}`;
  scheduleStatus.title = text;
  $("scheduleText").textContent = text;
  if (ipc) ipc.send("status", text, isScheduled); // tray tooltip; main asks before quitting while on
}

// 2. 플레이어에 시간대의 곡 목록 불러오기
function loadSlotToPlayer(i, j) {
  recheckFiles(); // don't hand the player a file that has just gone
  const slot = schedule[i].slots[j];
  loadedSlot = slot;
  previewLoaded = false;
  currentTracks = slot.tracks.filter(usable); // skip files that are gone or unreadable
  currentLabel = `${DAYS[i].name}요일 ${rangeText(slot)}`;
  renderPlaylist();
  loadTrack(0);
  playBtn.disabled = stopBtn.disabled = seek.disabled = currentTracks.length === 0;
}

// Fisher–Yates
function shuffleInPlace(list) {
  for (let k = list.length - 1; k > 0; k--) {
    const r = Math.floor(Math.random() * (k + 1));
    [list[k], list[r]] = [list[r], list[k]];
  }
  return list;
}

function loadTrack(index) {
  if (currentTracks.length === 0) return;
  currentIndex = index;
  audioPlayer.src = currentTracks[currentIndex].src;
  audioPlayer.load();
  renderNowPlaying();
}

function renderPlaylist() {
  // textContent keeps file names from being parsed as HTML
  playlistEl.replaceChildren(
    ...currentTracks.map((t, idx) => {
      const li = document.createElement("li");
      // One line: name (cut with …) and its length on the right
      const row = document.createElement("div");
      const name = document.createElement("span");
      name.className = "name";
      name.textContent = t.name;
      name.title = t.name;
      row.append(name);
      if (t.duration != null) {
        const len = document.createElement("span");
        len.className = "len";
        len.textContent = fmt(t.duration);
        row.append(len);
      }
      li.append(row);
      if (idx === currentIndex) li.className = "current";
      return li;
    }),
  );
}

function startPreview() {
  previewUntil = Date.now() + PREVIEW_SECONDS * 1000;
  renderNowPlaying();
  syncProgress();
}

function renderNowPlaying() {
  const t = currentTracks[currentIndex];
  nowPlaying.textContent = t
    ? currentLabel + (previewUntil ? " · 미리듣기" : "") // which song is playing shows in the highlighted list below
    : "재생할 시간대의 미리듣기를 눌러주세요";
  Array.from(playlistEl.children).forEach((li, idx) => {
    li.classList.toggle("current", idx === currentIndex);
  });
}

// 3. 스케줄 켜기 / 끄기
toggleScheduleBtn.addEventListener("click", () => {
  if (!isScheduled) {
    const onDays = DAYS.map((d, i) => i).filter((i) => schedule[i].on);
    if (onDays.length === 0) {
      alert("재생할 요일을 하나 이상 켜주세요!");
      return;
    }
    const hasPlayable = onDays.some((i) => schedule[i].slots.some(playable));
    if (!hasPlayable) {
      alert("켜진 요일에 시간대를 추가하고 곡을 선택해주세요!");
      return;
    }
    const missing = [];
    onDays.forEach((i) => {
      if (schedule[i].slots.length === 0) missing.push(`${DAYS[i].name}요일(시간대 없음)`);
      schedule[i].slots.forEach((s) => {
        if (s.tracks.length === 0) missing.push(`${DAYS[i].name}요일 ${rangeText(s)}`);
      });
    });
    // 시간이 겹치거나 시작·종료가 맞지 않는 시간대
    const timeProblems = [];
    slotIssues().forEach((issue, slot) => {
      const i = schedule.findIndex((d) => d.slots.includes(slot));
      timeProblems.push({ order: i * 1440 + startMin(slot), text: `${slotName(i, slot)}: ${issue.msgs.join(", ")}` });
    });
    timeProblems.sort((a, b) => a.order - b.order);
    const sections = [];
    if (timeProblems.length > 0) sections.push(`시간을 확인해주세요.\n${timeProblems.map((p) => p.text).join("\n")}`);
    if (missing.length > 0) sections.push(`곡이 없어 재생되지 않는 시간대가 있습니다.\n${missing.join("\n")}`);
    if (sections.length > 0 && !confirm(`${sections.join("\n\n")}\n\n그래도 시작할까요?`)) {
      return;
    }
    if ("Notification" in window && Notification.permission !== "granted") {
      Notification.requestPermission();
    }
    enableSchedule(true);
  } else {
    disableSchedule();
  }
});

// 스케줄 켜기: 켜진 상태를 저장하고, 지금이 곡이 있는 시간대 안이면 바로 재생
// announce = true shows a notice when there is nothing to play right now.
function enableSchedule(announce) {
  isScheduled = true;
  saveScheduleOn(true);
  const now = new Date();
  lastFired = minuteKey(now); // the per-second check must not restart it within this minute
  const cur = currentSlot(now);
  if (cur) {
    startSlotPlayback(cur.i, cur.j, cur.stopAt);
  } else if (announce) {
    // 지금은 재생할 시간대가 아니면 알려주고 다음 재생을 기다림
    const next = nextSlot();
    showToast(
      next
        ? `지금은 재생할 시간대가 아닙니다. ${next}에 재생을 시작합니다.`
        : "지금은 재생할 시간대가 아니고, 예정된 재생도 없습니다.",
    );
  }
  updateStatus();
}

function disableSchedule() {
  isScheduled = false;
  saveScheduleOn(false);
  // 스케줄 끄기는 스케줄로 재생 중인 음악도 멈춤 (미리듣기는 그대로)
  if (playingLabel) finishScheduledPlay();
  updateStatus();
}

// 스케줄 켜짐 여부 저장 (앱을 다시 켜면 그대로 이어서 켜짐)
const SCHEDULE_ON_KEY = "schedule-player-on";
function saveScheduleOn(on) {
  try {
    if (on) localStorage.setItem(SCHEDULE_ON_KEY, "1");
    else localStorage.removeItem(SCHEDULE_ON_KEY);
  } catch (e) {}
}
function savedScheduleOn() {
  try {
    return localStorage.getItem(SCHEDULE_ON_KEY) === "1";
  } catch (e) {
    return false;
  }
}

// Short message at the bottom of the window that fades out on its own
let toastTimer = null;
// action: optional { label, run } shown as a button in the notice (e.g. 되돌리기); such a notice stays up longer
function showToast(message, action = null) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.toggle("has-action", !!action);
  if (action) {
    const btn = document.createElement("button");
    btn.className = "toast-action";
    btn.textContent = action.label;
    btn.addEventListener(
      "click",
      () => {
        toast.classList.remove("show", "has-action");
        action.run();
      },
      { once: true },
    );
    toast.append(btn);
  }
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show", "has-action"), action ? 8000 : 4000);
}

const minuteKey = (d) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;

// The slot whose start ~ stop window contains `now`, with its stop time in ms.
// Slots without a stop time play once from their start, so they are never resumed midway.
// A slot that runs past midnight (23:00~01:00) also counts on the next day before its stop time.
function currentSlot(now) {
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const at = (dayOffset, min) => {
    const d = new Date(now);
    d.setDate(d.getDate() + dayOffset);
    d.setHours(Math.floor(min / 60), min % 60, 0, 0);
    return d.getTime();
  };
  const check = (dayOffset) => {
    const date = new Date(now);
    date.setDate(date.getDate() + dayOffset);
    const i = dayIndexOf(date);
    const day = schedule[i];
    if (!day.on) return null;
    for (let j = 0; j < day.slots.length; j++) {
      const s = day.slots[j];
      if (!playable(s) || s.eh === null) continue;
      const start = startMin(s);
      const end = s.eh * 60 + s.em;
      const overnight = end <= start;
      if (dayOffset === 0) {
        if (!overnight && nowMin >= start && nowMin < end) return { i, j, stopAt: at(0, end) };
        if (overnight && nowMin >= start) return { i, j, stopAt: at(1, end) };
      } else if (overnight && nowMin < end) {
        return { i, j, stopAt: at(0, end) }; // yesterday's slot still running
      }
    }
    return null;
  };
  return check(0) || check(-1);
}

// When this slot last started at or before `ms` (today, or yesterday for a slot past midnight)
function slotStartBefore(slot, ms) {
  const d = new Date(ms);
  d.setHours(slot.h, slot.m, 0, 0);
  if (d.getTime() > ms) d.setDate(d.getDate() - 1);
  return d.getTime();
}
// The slot's stop time as it is set now: the first 종료 time after it started (null = no stop time)
function slotStopAfter(slot, since) {
  if (slot.eh === null) return null;
  const d = new Date(since);
  d.setHours(slot.eh, slot.em, 0, 0);
  if (d.getTime() <= since) d.setDate(d.getDate() + 1);
  return d.getTime();
}

// Load slot j of weekday i, play it from the first song, and stop at stopAtMs (null = play the list once)
function startSlotPlayback(i, j, stopAtMs) {
  const slot = schedule[i].slots[j];
  previewUntil = null;
  loadSlotToPlayer(i, j);
  playingLabel = currentLabel;
  stopAt = stopAtMs;
  playingSlot = slot;
  playingSince = slotStartBefore(slot, Date.now());
  const label = playingLabel;
  updateStatus();
  audioPlayer
    .play()
    .then(() => {
      updateStatus();
      sendSystemNotification(label, slot.tracks.length);
    })
    .catch((err) => {
      // A song that can't be decoded is handled by the "error" listener (skips to the next song)
      if (err.name === "NotSupportedError" || err.name === "AbortError") return;
      playingLabel = null;
      stopAt = null;
      playingSlot = null;
      updateStatus();
      console.error("재생 실패:", err);
    });
}

function sendSystemNotification(label, count) {
  if ("Notification" in window && Notification.permission === "granted") {
    new Notification(`${label} 스케줄 재생`, {
      body: `재생 목록 시작 (총 ${count}곡)`,
    });
  }
}

// 4. 매초 현재 요일·시각 확인
setInterval(() => {
  const now = new Date();
  // Follow edits to the playing slot's 종료 time (moved earlier, later, or removed)
  if (playingSlot) {
    stopAt = slotStopAfter(playingSlot, playingSince);
    const day = schedule.findIndex((d) => d.slots.includes(playingSlot));
    const label = day === -1 ? playingLabel : `${DAYS[day].name}요일 ${rangeText(playingSlot)}`;
    if (label !== playingLabel) {
      playingLabel = currentLabel = label;
      updateStatus();
    }
  }
  // A preview stops after PREVIEW_SECONDS
  if (previewUntil !== null && now.getTime() >= previewUntil) {
    finishScheduledPlay();
    showToast("미리듣기를 마쳤습니다.");
    return;
  }
  // 종료 시각이 되면 스케줄 재생 멈춤 (스케줄을 꺼도 이미 시작한 재생은 종료 시각에 멈춤)
  if (stopAt !== null && now.getTime() >= stopAt) {
    finishScheduledPlay();
    return;
  }
  if (!isScheduled) return;

  const i = DAYS.findIndex((d) => d.dow === now.getDay());
  const day = schedule[i];
  const key = minuteKey(now);
  const j = day.on
    ? day.slots.findIndex((s) => playable(s) && s.h === now.getHours() && s.m === now.getMinutes())
    : -1;

  if (j !== -1 && lastFired !== key) {
    lastFired = key; // 같은 분 안에서 중복 실행 방지
    const slot = day.slots[j];
    let stopAtMs = null;
    if (slot.eh !== null) {
      const end = new Date(now);
      end.setHours(slot.eh, slot.em, 0, 0);
      // A stop time at or before the start time means the next day (e.g. 23:00~01:00).
      if (end.getTime() <= now.getTime()) end.setDate(end.getDate() + 1);
      stopAtMs = end.getTime();
    }
    // 이전 시간대가 재생 중이어도 새 시간대 곡으로 바꿔서 첫 곡부터 재생
    startSlotPlayback(i, j, stopAtMs);
  } else if (audioPlayer.paused && now.getSeconds() === 0) {
    updateStatus(); // keep "다음 재생" fresh
  }
}, 1000);

// 5. 플레이어 컨트롤
playBtn.addEventListener("click", () => {
  if (currentTracks.length === 0) return;
  if (audioPlayer.paused) {
    // Resuming the slot that is on the schedule right now plays on as scheduled, so it still stops at its 종료 time
    const cur = isScheduled ? currentSlot(new Date()) : null;
    if (cur && schedule[cur.i].slots[cur.j] === loadedSlot) {
      playingLabel = currentLabel;
      playingSlot = loadedSlot;
      playingSince = slotStartBefore(loadedSlot, Date.now());
      stopAt = slotStopAfter(loadedSlot, playingSince);
      previewUntil = null;
      renderNowPlaying();
      syncProgress();
      updateStatus();
    } else if (previewLoaded) {
      startPreview(); // a previewed song: another short preview
    }
    audioPlayer.play().catch(() => {});
  } else {
    // A manual pause ends the scheduled play. Track switches and slot changes don't come through here.
    wantsPlay = false;
    playingLabel = null;
    stopAt = null;
    playingSlot = null;
    previewUntil = null;
    audioPlayer.pause();
    renderNowPlaying();
    syncProgress();
    updateStatus();
  }
});

// 스케줄 재생 끝내기: 종료 시각 도달, 목록 끝, 정지 버튼
function finishScheduledPlay() {
  wantsPlay = false;
  playingLabel = null;
  stopAt = null;
  playingSlot = null;
  previewUntil = null;
  syncProgress();
  audioPlayer.pause();
  loadTrack(0);
  updateStatus();
}

stopBtn.addEventListener("click", finishScheduledPlay);

seek.addEventListener("input", () => {
  audioPlayer.currentTime = Number(seek.value);
});

// 한 곡이 끝나면 그 시간대 목록의 다음 곡 재생
// 종료 시간이 있는 스케줄 재생은 종료 시각까지 목록을 처음부터 반복
audioPlayer.addEventListener("ended", () => {
  if (currentIndex < currentTracks.length - 1) {
    loadTrack(currentIndex + 1);
    audioPlayer.play().catch(() => {}); // a bad file is handled by the "error" listener
  } else if (stopAt !== null && Date.now() < stopAt) {
    loadTrack(0);
    audioPlayer.play().catch(() => {});
  } else {
    finishScheduledPlay();
  }
});

// 재생 중 오류 (재생 도중 파일이 지워짐, 파일 일부가 손상 등)
// 그 곡을 "파일 없음"/"재생 불가"로 표시하고 다음 곡으로 넘어감.
// 목록에 재생할 수 있는 곡이 하나도 없으면 멈추고 화면과 Windows 알림으로 알림.
audioPlayer.addEventListener("play", () => {
  wantsPlay = true;
});

audioPlayer.addEventListener("error", () => {
  const t = currentTracks[currentIndex];
  // Ignore errors from merely loading a song while stopped (e.g. resetting to the first song)
  if (!t || !wantsPlay) return;
  markUnplayable(t);
  save();
  renderDays();
  renderCalendar();
  renderPlaylist();

  const label = playingLabel || currentLabel;
  const next = nextUsableIndex(currentIndex);
  if (next === -1) {
    finishScheduledPlay();
    const msg = `${label}: 재생할 수 있는 곡이 없어 멈췄습니다. 곡을 다시 선택해주세요.`;
    showToast(msg);
    notifyProblem(msg);
    return;
  }
  showToast(`${t.name}을(를) 재생할 수 없어 다음 곡으로 넘어갑니다.`);
  loadTrack(next);
  audioPlayer.play().catch(() => {});
});

// Next playable song after `from`. Wraps to the top only while a stop time is still ahead;
// otherwise the list is over. -1 when there is none.
function nextUsableIndex(from) {
  const n = currentTracks.length;
  const canWrap = stopAt !== null && Date.now() < stopAt;
  for (let step = 1; step <= n; step++) {
    const k = from + step;
    if (k >= n && !canWrap) return -1;
    if (usable(currentTracks[k % n])) return k % n;
  }
  return -1;
}

function notifyProblem(message) {
  if ("Notification" in window && Notification.permission === "granted") {
    new Notification("스케줄 음악 재생 문제", { body: message });
  }
}

function syncProgress() {
  const d = audioPlayer.duration || 0;
  const t = audioPlayer.currentTime;
  seek.max = d;
  seek.value = t;
  seek.style.setProperty("--p", d ? `${(t / d) * 100}%` : "0%");
  curTime.textContent = fmt(t);
  // 미리듣기: band over the stretch the preview covers, and the seconds left instead of the song length
  const left = previewUntil === null ? null : Math.max(0, (previewUntil - Date.now()) / 1000);
  seek.classList.toggle("previewing", left !== null && d > 0);
  durTime.classList.toggle("previewing", left !== null);
  if (left !== null && d > 0) {
    const end = Math.min(d, t + left);
    const start = Math.max(0, end - PREVIEW_SECONDS);
    seek.style.setProperty("--w0", `${(start / d) * 100}%`);
    seek.style.setProperty("--w1", `${(end / d) * 100}%`);
  }
  durTime.textContent = left !== null ? `미리듣기 ${Math.ceil(left)}초` : fmt(d);
}

audioPlayer.addEventListener("timeupdate", syncProgress);
audioPlayer.addEventListener("loadedmetadata", syncProgress);

audioPlayer.addEventListener("play", () => {
  playIcon.setAttribute("d", PAUSE_PATH);
  playBtn.setAttribute("aria-label", "일시정지");
});

audioPlayer.addEventListener("pause", () => {
  playIcon.setAttribute("d", PLAY_PATH);
  playBtn.setAttribute("aria-label", "재생");
});

// 6. 달력: 스케줄이 잡힌 날짜를 점으로 표시 (요일 반복 확인용)
const calTitle = $("calTitle");
const calDays = $("calDays");
const calDetail = $("calDetail");

const startOfToday = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};
const dayIndexOf = (date) => DAYS.findIndex((d) => d.dow === date.getDay());
const sameDay = (a, b) => a.getTime() === b.getTime(); // both at local midnight

let calSelected = startOfToday();
let calView = { y: calSelected.getFullYear(), m: calSelected.getMonth() };
let calRenderedFor = calSelected.getTime();

// Dot colors: weekdays with the same schedule (times and songs) share a color, a different schedule
// gets the next color. With one schedule for every day, all dots stay blue. Red is kept for errors.
const DOT_COLORS = ["#2563eb", "#0d9488", "#7c3aed", "#d97706", "#db2777", "#0891b2", "#65a30d"];
function dayColors() {
  const seen = [];
  return schedule.map((day) => {
    if (!day.on || !day.slots.some(playable)) return null; // only filled dots get a color
    const sig = JSON.stringify(
      day.slots
        .map((sl) => [sl.h, sl.m, sl.eh, sl.em, sl.tracks.map((t) => t.path || t.name)])
        .sort((a, b) => a[0] * 60 + a[1] - (b[0] * 60 + b[1])),
    );
    let k = seen.indexOf(sig);
    if (k === -1) k = seen.push(sig) - 1;
    return DOT_COLORS[k % DOT_COLORS.length];
  });
}
const dotHtml = (slot, color) =>
  `<i class="dot${playable(slot) ? "" : " empty"}"${playable(slot) && color ? ` style="--dot: ${color}"` : ""}></i>`;

function renderCalendar() {
  const colors = dayColors();
  // Which weekdays each dot color stands for, when not every day has the same schedule
  const byColor = new Map();
  colors.forEach((c, k) => c && byColor.set(c, [...(byColor.get(c) || []), DAYS[k].name]));
  const note = $("calColorNote");
  note.hidden = byColor.size < 2;
  note.innerHTML = [...byColor]
    .map(([c, names]) => `<span><i class="dot" style="--dot: ${c}"></i>${names.join("·")}</span>`)
    .join("");
  note.title = "점 색이 같은 요일은 같은 스케줄입니다";
  const { y, m } = calView;
  const today = startOfToday();
  calRenderedFor = today.getTime();
  calTitle.textContent = `${y}년 ${m + 1}월`;

  // Monday-first grid, same order as the weekday list
  const lead = (new Date(y, m, 1).getDay() + 6) % 7;
  const cells = [];
  for (let k = 0; k < 42; k++) {
    const date = new Date(y, m, 1 - lead + k);
    // Stop after the week that holds the month's last day
    if (k % 7 === 0 && k > 0 && (date.getMonth() !== m)) break;
    const day = schedule[dayIndexOf(date)];
    // One dot per time slot (up to 3): filled = has songs, hollow = no songs.
    // Days of the previous/next month get no dots so this month's schedule stands out.
    const dots = day.on && date.getMonth() === m
      ? day.slots
          .slice(0, 3)
          .map((s) => dotHtml(s, colors[dayIndexOf(date)]))
          .join("")
      : "";
    const cls = ["cal-day"];
    if (date.getMonth() !== m) cls.push("out");
    if (date < today) cls.push("past");
    if (sameDay(date, today)) cls.push("today");
    if (sameDay(date, calSelected)) cls.push("selected");
    if (date.getDay() === 0) cls.push("sun");
    if (date.getDay() === 6) cls.push("sat");
    const count = day.on ? day.slots.length : 0;
    cells.push(
      `<button class="${cls.join(" ")}" data-date="${date.getTime()}" aria-label="${date.getMonth() + 1}월 ${date.getDate()}일${count ? `, 시간대 ${count}개` : ""}">` +
        `<span class="num">${date.getDate()}</span><span class="dots">${dots}</span></button>`,
    );
  }
  calDays.innerHTML = cells.join("");
  renderCalDetail();
}

function renderCalDetail() {
  const i = dayIndexOf(calSelected);
  const day = schedule[i];
  const color = dayColors()[i];
  const title = `${calSelected.getMonth() + 1}월 ${calSelected.getDate()}일 ${DAYS[i].name}요일`;
  let body;
  if (!day.on) body = `<p class="cal-empty">꺼진 요일이라 재생하지 않습니다</p>`;
  else if (day.slots.length === 0) body = `<p class="cal-empty">시간대가 없습니다</p>`;
  else
    body = `<ul>${day.slots
      .map(
        (s) =>
          // "곡 2시간 42분" is the songs' total length, not the length of the time range
          `<li>${dotHtml(s, color)}<b>${rangeText(s)}</b><span${slotMusicSeconds(s) ? ` title="${escapeHtml(fitNote(s))}"` : ""}>${!s.tracks.length ? "곡 없음" : slotMusicSeconds(s) ? `곡 ${lengthText(slotMusicSeconds(s))}` : ""}</span></li>`,
      )
      .join("")}</ul>`;
  // 안내 방송 on this weekday (they go out whenever the schedule is on, even if the day's music is off)
  let list = [];
  try {
    list = announces.filter((a) => announceReady(a) && a.days.includes(i));
  } catch (e) {} // first render runs before the announcements are loaded
  // Times only, on one line, so the left column doesn't need a scrollbar; hover a time for what it says
  const announceHtml = list.length
    ? `<div class="cal-announce">
        <h5>${ICON_ANNOUNCE}안내 방송</h5>
        <span class="cal-announce-times">${list
          .sort((a, b) => a.h * 60 + a.m - (b.h * 60 + b.m))
          .map((a) => `<span title="${escapeHtml(announceText(a))}">${pad(a.h)}:${pad(a.m)}</span>`)
          .join("")}</span>
      </div>`
    : "";
  calDetail.innerHTML = `
    <div class="cal-detail-head">
      <h4>${title}</h4>
      <button class="icon-mini" data-act="goto-day" data-i="${i}" aria-label="${DAYS[i].name}요일 설정" title="${DAYS[i].name}요일 설정">${ICON_SETTINGS}</button>
    </div>
    ${body}
    ${announceHtml}`;
}

calDays.addEventListener("click", (e) => {
  const cell = e.target.closest(".cal-day");
  if (!cell) return;
  calSelected = new Date(Number(cell.dataset.date));
  calView = { y: calSelected.getFullYear(), m: calSelected.getMonth() };
  renderCalendar();
});

// Jump to that weekday's settings in the list and briefly highlight it
calDetail.addEventListener("click", (e) => {
  const btn = e.target.closest('[data-act="goto-day"]');
  if (!btn) return;
  unfold(Number(btn.dataset.i)); // open a folded day before jumping to it
  renderDays();
  const row = daysEl.querySelector(`.day[data-i="${btn.dataset.i}"]`);
  if (!row) return;
  // Scroll only the weekday list (scrollIntoView would also shift the page layout)
  const list = daysEl;
  if (list.scrollHeight > list.clientHeight) {
    const top = row.getBoundingClientRect().top - list.getBoundingClientRect().top + list.scrollTop;
    list.scrollTo({ top: Math.max(0, top - 8), behavior: "smooth" });
  } else {
    row.scrollIntoView({ behavior: "smooth", block: "center" }); // narrow window: the page scrolls
  }
  row.classList.remove("flash");
  void row.offsetWidth; // restart the animation
  row.classList.add("flash");
});

$("calPrev").addEventListener("click", () => {
  calView = calView.m === 0 ? { y: calView.y - 1, m: 11 } : { y: calView.y, m: calView.m - 1 };
  renderCalendar();
});
$("calNext").addEventListener("click", () => {
  calView = calView.m === 11 ? { y: calView.y + 1, m: 0 } : { y: calView.y, m: calView.m + 1 };
  renderCalendar();
});
$("calToday").addEventListener("click", () => {
  calSelected = startOfToday();
  calView = { y: calSelected.getFullYear(), m: calSelected.getMonth() };
  renderCalendar();
});

// Past midnight, move the "today" mark
setInterval(() => {
  if (startOfToday().getTime() !== calRenderedFor) renderCalendar();
}, 60 * 1000);

// 7. 타이틀 수정 (저장해서 다음 실행에도 유지, 창 제목도 같이 변경)
const TITLE_KEY = "schedule-player-title";
const DEFAULT_TITLE = "스케줄 플레이어";
const appTitle = $("appTitle");
let savedTitle = DEFAULT_TITLE;
try {
  savedTitle = localStorage.getItem(TITLE_KEY) || DEFAULT_TITLE;
} catch (e) {}

function applyTitle(text) {
  savedTitle = text;
  appTitle.textContent = text;
  document.title = text;
}

function commitTitle() {
  // One line, trimmed, at most 40 characters; empty falls back to the default
  const text = appTitle.textContent.replace(/\s+/g, " ").trim().slice(0, 40) || DEFAULT_TITLE;
  applyTitle(text);
  try {
    if (text === DEFAULT_TITLE) localStorage.removeItem(TITLE_KEY);
    else localStorage.setItem(TITLE_KEY, text);
  } catch (e) {}
}

appTitle.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    appTitle.blur(); // blur commits
  } else if (e.key === "Escape") {
    appTitle.textContent = savedTitle;
    appTitle.blur();
  }
});
appTitle.addEventListener("blur", commitTitle);

$("editTitleBtn").addEventListener("click", () => {
  appTitle.focus();
  // Select the whole title so typing replaces it
  const range = document.createRange();
  range.selectNodeContents(appTitle);
  const sel = window.getSelection();
  sel.removeAllRanges();
  sel.addRange(range);
});

applyTitle(savedTitle);

// 8. PC 시작 시 자동 실행 스위치 (설치한 exe에서만 동작)
const autostartRow = $("autostartRow");
const autostartInput = $("autostartInput");
if (!ipc) {
  autostartRow.hidden = true; // plain browser preview
} else {
  ipc.invoke("autostart:get").then(({ available, on }) => {
    autostartInput.checked = on;
    autostartInput.disabled = !available;
    if (!available) autostartRow.title = "설치한 exe에서만 쓸 수 있습니다 (개발 실행 중)";
  });
  ipc.on("autostart-changed", (_e, on) => {
    autostartInput.checked = on;
  });
  autostartInput.addEventListener("change", () => {
    ipc.invoke("autostart:set", autostartInput.checked).then((on) => {
      autostartInput.checked = on;
      showToast(
        on
          ? "PC를 켜고 Windows에 로그인하면 트레이에서 자동으로 실행됩니다."
          : "PC 시작 시 자동 실행을 껐습니다.",
      );
    });
  });
}

renderDays();
renderPresetState();
updateStatus();
renderCalendar();
recheckFiles(); // 연결된 폴더에 그사이 넣거나 뺀 곡 반영
probeDurations(); // 저장된 곡 중 길이를 아직 모르는 곡 읽기

// 지난번에 스케줄을 켜둔 채 종료했으면 다시 켬 (PC 자동 실행 시에도 바로 스케줄 동작)
if (savedScheduleOn()) {
  const canPlay = schedule.some((d) => d.on && d.slots.some(playable));
  if (canPlay) enableSchedule(false);
  else saveScheduleOn(false);
}

// Wide window: the page itself never scrolls (only the weekday list does). Focus or
// scroll-into-view can still nudge it, which cuts off the header, so put it back.
window.addEventListener("scroll", () => {
  if (window.innerWidth > 760 && window.scrollY !== 0) window.scrollTo(0, 0);
});

// 9. 툴팁: 브라우저 기본 툴팁 대신 앱 스타일로 그림
// Elements keep using the title attribute. On hover it is moved to data-tip (so the browser's own
// tooltip never shows) and drawn in a styled box above the element, or below near the top edge.
const tip = document.createElement("div");
tip.className = "tooltip";
tip.setAttribute("role", "tooltip");
document.body.append(tip);
let tipTarget = null;
let tipTimer = null;

function tipTextOf(el) {
  if (el.hasAttribute("title")) {
    el.dataset.tip = el.getAttribute("title");
    el.removeAttribute("title");
  }
  return el.dataset.tip || "";
}

function placeTip(el) {
  const r = el.getBoundingClientRect();
  const w = tip.offsetWidth;
  const h = tip.offsetHeight;
  let top = r.top - h - 8;
  if (top < 4) top = r.bottom + 8; // no room above: show below
  const left = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), window.innerWidth - w - 8);
  tip.style.top = `${top}px`;
  tip.style.left = `${left}px`;
}

function showTip(el) {
  const text = tipTextOf(el);
  if (!text || el === document.activeElement && el.isContentEditable) return;
  tip.textContent = text;
  tip.classList.add("show");
  placeTip(el);
}

function hideTip() {
  clearTimeout(tipTimer);
  tipTarget = null;
  tip.classList.remove("show");
}

function tipTargetFrom(node) {
  return node && node.closest ? node.closest("[title], [data-tip]") : null;
}

document.addEventListener("mouseover", (e) => {
  const el = tipTargetFrom(e.target);
  if (el === tipTarget) return;
  hideTip();
  if (!el) return;
  tipTextOf(el); // take the title away right away so the browser tooltip doesn't start
  tipTarget = el;
  tipTimer = setTimeout(() => showTip(el), 350);
});
document.addEventListener("mouseout", (e) => {
  if (tipTarget && !tipTarget.contains(e.relatedTarget)) hideTip();
});
// Keyboard users get the same hint when a control gets focus
document.addEventListener("focusin", (e) => {
  const el = tipTargetFrom(e.target);
  if (el && el === e.target && e.target.matches(":focus-visible")) {
    tipTarget = el;
    showTip(el);
  }
});
document.addEventListener("focusout", hideTip);
document.addEventListener("mousedown", hideTip);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") hideTip();
});
window.addEventListener("scroll", hideTip, true);

// Titles set later from code (e.g. the status pill) are moved too, and the open tooltip follows
new MutationObserver((records) => {
  for (const rec of records) {
    const el = rec.target;
    if (!el.hasAttribute("title")) continue;
    tipTextOf(el);
    if (el === tipTarget && tip.classList.contains("show")) {
      tip.textContent = el.dataset.tip;
      placeTip(el);
    }
  }
}).observe(document.body, { subtree: true, attributes: true, attributeFilter: ["title"] });

// 10. 창 제목 표시줄: 앱 헤더가 제목 표시줄 자리를 쓰므로, 오른쪽 위 ─ □ ✕ 버튼과 겹치지 않게 헤더 오른쪽을 비움
function fitHeaderToCaption() {
  const header = document.querySelector(".app-header");
  if (!header) return;
  const wco = navigator.windowControlsOverlay;
  let buttonsLeft;
  if (wco && wco.visible) {
    const area = wco.getTitlebarAreaRect(); // the title bar part left of the buttons
    buttonsLeft = area.x + area.width;
    // The buttons sit in a strip at the very top; header items below that strip can use the full width
    const itemsTop = Math.min(...[...header.children].map((el) => el.getBoundingClientRect().top));
    if (area.height <= itemsTop) buttonsLeft = window.innerWidth;
  } else if (ipc) {
    buttonsLeft = window.innerWidth - 140; // Electron without the overlay API: about three caption buttons
  } else {
    buttonsLeft = window.innerWidth; // plain browser: nothing to avoid
  }
  const overlap = header.getBoundingClientRect().right - buttonsLeft + 8;
  header.style.setProperty("--header-pad-right", `${Math.max(0, Math.round(overlap))}px`);
}
fitHeaderToCaption();
window.addEventListener("resize", fitHeaderToCaption);
if (navigator.windowControlsOverlay) {
  navigator.windowControlsOverlay.addEventListener("geometrychange", fitHeaderToCaption);
}

// 11. 앱 안 확인 창: 창 닫기·종료를 메인 프로세스가 물어보면 Windows 기본 창 대신 앱 스타일로 물음
// buttons: [{ id, label, kind: "primary" | "danger" | "ghost", focus }]; Esc or a click outside = "cancel".
function showConfirm({ title, detail, buttons, checkbox }) {
  return new Promise((resolve) => {
    const back = document.createElement("div");
    back.className = "modal-backdrop";
    const box = document.createElement("div");
    box.className = "modal";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-labelledby", "modalTitle");
    const h = document.createElement("h2");
    h.id = "modalTitle";
    h.textContent = title;
    const p = document.createElement("p");
    p.textContent = detail;
    box.append(h, p);
    let check = null;
    if (checkbox) {
      const label = document.createElement("label");
      label.className = "modal-check";
      check = document.createElement("input");
      check.type = "checkbox";
      label.append(check, document.createTextNode(checkbox));
      box.append(label);
    }
    const actions = document.createElement("div");
    actions.className = "modal-actions";
    let focusBtn = null;
    const done = (choice) => {
      document.removeEventListener("keydown", onKey, true);
      back.remove();
      if (ipc) ipc.send("overlay-dim", false);
      resolve({ choice, remember: !!(check && check.checked) });
    };
    for (const b of buttons) {
      const btn = document.createElement("button");
      btn.className = `btn ${b.kind === "primary" ? "btn-primary" : b.kind === "danger" ? "btn-danger" : "btn-ghost"}`;
      btn.textContent = b.label;
      btn.addEventListener("click", () => done(b.id));
      if (b.focus) focusBtn = btn;
      actions.append(btn);
    }
    box.append(actions);
    back.append(box);
    back.addEventListener("mousedown", (e) => {
      if (e.target === back) done("cancel");
    });
    // Esc cancels; Tab stays inside the box
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        done("cancel");
      } else if (e.key === "Tab") {
        const items = [...box.querySelectorAll("button, input")];
        const k = items.indexOf(document.activeElement);
        const next = e.shiftKey ? (k <= 0 ? items.length - 1 : k - 1) : (k + 1) % items.length;
        e.preventDefault();
        items[next].focus();
      }
    };
    document.addEventListener("keydown", onKey, true);
    hideTip();
    document.body.append(back);
    if (ipc) ipc.send("overlay-dim", true); // dim the window buttons with the page
    (focusBtn || actions.lastChild).focus();
  });
}

if (ipc) {
  ipc.on("ask", async (_e, kind, info) => {
    let answer;
    if (kind === "close") {
      answer = await showConfirm({
        title: "창을 닫을까요?",
        detail: info.scheduleOn
          ? "트레이로 숨기면 스케줄이 계속 동작합니다.\n종료하면 예정된 음악이 재생되지 않습니다."
          : "트레이로 숨기면 앱이 계속 실행됩니다.",
        checkbox: "다시 묻지 않기",
        buttons: [
          { id: "cancel", label: "취소", kind: "ghost" },
          { id: "quit", label: "종료", kind: "ghost" },
          { id: "hide", label: "트레이로 숨기기", kind: "primary", focus: true },
        ],
      });
    } else {
      answer = await showConfirm({
        title: "종료할까요?",
        detail: "스케줄이 켜져 있습니다. 종료하면 예정된 음악이 재생되지 않습니다.",
        buttons: [
          { id: "cancel", label: "취소", kind: "ghost", focus: true },
          { id: "quit", label: "종료", kind: "danger" },
        ],
      });
    }
    ipc.send("ask-answer", answer);
  });
}

// 12. 초점 테두리는 키보드로 움직일 때만: 마우스로 누른 버튼·시간 선택에는 남지 않음
// body.pointer while the mouse is in use; Tab or arrow keys switch back to keyboard mode.
document.body.classList.add("pointer");
document.addEventListener("pointerdown", () => document.body.classList.add("pointer"), true);
document.addEventListener(
  "keydown",
  (e) => {
    const nav = ["Tab", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"];
    if (nav.includes(e.key) && !(e.target && e.target.isContentEditable)) {
      document.body.classList.remove("pointer");
    }
  },
  true,
);
// A select keeps focus after choosing with the mouse; let it go so nothing stays highlighted
document.addEventListener("change", (e) => {
  if (document.body.classList.contains("pointer") && e.target.tagName === "SELECT") e.target.blur();
});

// 13. 안내 방송: 정해진 요일·시각에 문장을 Windows 음성으로 읽어줌 (스케줄이 켜져 있을 때만)
// announce = { h, m, days: [weekday index], text, on, chime, file }
// file: a recorded sound played instead of reading the text; chime: "딩동" first.
// While it plays, the music is turned down and comes back after.
const ANNOUNCE_KEY = "schedule-player-announce";
const announceEl = $("announceEl");
let announces = [];
try {
  const saved = JSON.parse(localStorage.getItem(ANNOUNCE_KEY));
  if (Array.isArray(saved)) {
    announces = saved.map((a) => ({
      h: Number(a.h) || 0,
      m: Number(a.m) || 0,
      days: Array.isArray(a.days) ? a.days.filter((k) => k >= 0 && k < 7) : [],
      text: String(a.text || ""),
      on: a.on !== false,
      chime: a.chime !== false,
      file: typeof a.file === "string" && a.file ? a.file : null,
    }));
  }
} catch (e) {}
// Has something to play: a recording, or text to read
const announceHasSound = (a) => !!(a.file || a.text.trim());
const announceReady = (a) => a.on && a.days.length > 0 && announceHasSound(a);
// What it says, for lists and notices
const announceText = (a) => (a.file ? `녹음 파일 ${folderName(a.file)}` : a.text);
function saveAnnounces() {
  try {
    localStorage.setItem(ANNOUNCE_KEY, JSON.stringify(announces));
  } catch (e) {}
  updateAnnounceBadge();
  renderCalDetail();
}
// Number of announcements that will actually go out (on, with text and days) on the 안내 방송 tab
function updateAnnounceBadge() {
  const n = announces.filter(announceReady).length;
  const badge = $("announceBadge");
  badge.hidden = n === 0;
  badge.textContent = n;
  badge.title = `켜진 안내 방송 ${n}개`;
}
updateAnnounceBadge();
renderCalDetail(); // the calendar was drawn before the announcements were loaded

function renderAnnounces() {
  const intro = `<p class="announce-intro">정해진 시각에 문장을 Windows 음성으로 읽거나 녹음 파일을 틀어줍니다. 방송 전에 차임벨(딩동)이 울리고, 방송하는 동안 음악 소리는 작아졌다가 돌아옵니다. 스케줄이 켜져 있을 때만 방송합니다.</p>`;
  const items = announces
    .map((a, k) => {
      const label = `안내 방송 ${k + 1}`;
      const chips = DAYS.map(
        (d, i) =>
          `<button class="chip${a.days.includes(i) ? " on" : ""}" data-act="a-day" data-day="${i}" aria-pressed="${a.days.includes(i)}">${d.name}</button>`,
      ).join("");
      const problem = !announceHasSound(a)
        ? "읽을 문장을 입력하거나 녹음 파일을 고르세요."
        : a.file && !fileExists(a.file)
          ? "녹음 파일이 없습니다. 옮기거나 지웠다면 다시 고르세요."
          : !a.days.length
            ? "방송할 요일을 고르세요."
            : "";
      // Text to read, or the recording picked instead (✕ goes back to text)
      const sound = a.file
        ? `<span class="announce-file" title="${escapeHtml(a.file)}">${ICON_MIC}<span>${escapeHtml(folderName(a.file))}</span></span>
          <button class="icon-mini" data-act="a-file-clear" aria-label="${label} 녹음 파일 빼기" title="녹음 파일 빼고 문장 읽기로">${ICON_CLEAR}</button>`
        : `<input class="announce-text" data-k="text" maxlength="500" value="${escapeHtml(a.text)}" placeholder="예: 곧 영업을 마감합니다. 이용해 주셔서 감사합니다." aria-label="${label} 문장" />
          <button class="icon-mini" data-act="a-file" aria-label="${label} 녹음 파일" title="녹음 파일로 방송 (mp3, wav 등)">${ICON_MIC}</button>`;
      return `
      <div class="slot announce${a.on ? "" : " off"}" data-a="${k}">
        <div class="day-time">
          <select data-k="h" aria-label="${label} 시">${options(24, a.h)}</select>
          <span>:</span>
          <select data-k="m" aria-label="${label} 분">${options(60, a.m)}</select>
          <div class="chips announce-days">${chips}</div>
          <label class="switch">
            <input type="checkbox" data-k="on"${a.on ? " checked" : ""} aria-label="${label} 사용" />
            <span></span>
          </label>
        </div>
        <div class="day-music">
          ${sound}
          <button class="icon-mini toggle${a.chime ? " on" : ""}" data-act="a-chime" aria-pressed="${a.chime}" aria-label="${label} 차임벨" title="${a.chime ? "방송 전 차임벨(딩동) 켜짐 · 누르면 끄기" : "방송 전 차임벨(딩동) 꺼짐 · 누르면 켜기"}">${ICON_BELL}</button>
          <button class="icon-mini" data-act="a-preview" aria-label="${label} 미리듣기" title="미리듣기">${ICON_PLAY}</button>
          <button class="icon-mini danger" data-act="a-del" aria-label="${label} 삭제" title="안내 방송 삭제">${ICON_DELETE}</button>
        </div>
        ${problem && a.on ? `<p class="slot-issue">${problem}</p>` : ""}
      </div>`;
    })
    .join("");
  announceEl.innerHTML = `${intro}<div class="slots">${items}<div class="slot-actions"><button class="add-slot" data-act="a-add">+ 안내 방송 추가</button></div></div>`;
}

// Speak one announcement; several at once wait their turn
let announceQueue = Promise.resolve();
function speak(a) {
  const job = { text: a.text, file: a.file, chime: a.chime }; // as it is now, even if edited while waiting
  const run = announceQueue.then(() => speakNow(job));
  announceQueue = run.catch(() => {});
  return run;
}
let announcePlaying = null; // the Audio of the chime or announcement playing now (tests watch it)
function playSound(file) {
  return new Promise((resolve, reject) => {
    const sound = new Audio(toFileUrl(file));
    announcePlaying = sound;
    sound.addEventListener("ended", resolve);
    sound.addEventListener("error", () => reject(new Error("방송 소리를 재생하지 못했습니다.")));
    sound.play().catch(reject);
  }).finally(() => {
    announcePlaying = null;
  });
}
async function speakNow(a) {
  if (!ipc) throw new Error("앱에서만 방송할 수 있습니다.");
  let file;
  if (a.file) {
    if (!fileExists(a.file)) throw new Error(`녹음 파일이 없습니다: ${folderName(a.file)}`);
    file = a.file;
  } else {
    file = await ipc.invoke("tts:make", a.text);
  }
  const chime = a.chime ? await ipc.invoke("chime:file") : null;
  const musicOn = !audioPlayer.paused;
  const before = audioPlayer.volume;
  if (musicOn) audioPlayer.volume = Math.min(before, 0.15);
  try {
    if (chime) await playSound(chime);
    await playSound(file);
  } finally {
    audioPlayer.volume = before;
  }
}

// Tabs: 요일·시간대별 음악 / 안내 방송
document.querySelectorAll(".schedule-card .tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const announce = tab.dataset.tab === "announce";
    document.querySelectorAll(".schedule-card .tab").forEach((t) => {
      t.classList.toggle("on", t === tab);
      t.setAttribute("aria-selected", String(t === tab));
    });
    daysEl.hidden = announce;
    $("presetChips").hidden = announce;
    announceEl.hidden = !announce;
    if (announce) renderAnnounces();
  });
});

announceEl.addEventListener("click", async (e) => {
  const btn = e.target.closest("[data-act]");
  if (!btn) return;
  const act = btn.dataset.act;
  if (act === "a-add") {
    // A new one starts on today's weekday, an hour from now
    const now = new Date();
    const today = DAYS.findIndex((d) => d.dow === now.getDay());
    announces.push({ h: (now.getHours() + 1) % 24, m: 0, days: [today], text: "", on: true, chime: true, file: null });
    saveAnnounces();
    renderAnnounces();
    const inputs = announceEl.querySelectorAll(".announce-text");
    inputs[inputs.length - 1].focus();
    return;
  }
  const k = Number(btn.closest("[data-a]").dataset.a);
  const a = announces[k];
  if (act === "a-day") {
    const i = Number(btn.dataset.day);
    a.days = a.days.includes(i) ? a.days.filter((x) => x !== i) : [...a.days, i].sort((x, y) => x - y);
    saveAnnounces();
    renderAnnounces();
  } else if (act === "a-del") {
    announces.splice(k, 1);
    saveAnnounces();
    renderAnnounces();
  } else if (act === "a-chime") {
    a.chime = !a.chime;
    saveAnnounces();
    renderAnnounces();
  } else if (act === "a-file-clear") {
    a.file = null;
    saveAnnounces();
    renderAnnounces();
  } else if (act === "a-file") {
    if (!ipc) return;
    const file = await ipc.invoke("dialog:audio", a.file);
    if (!file || !announces.includes(a)) return;
    await setAnnounceFile(a, file);
  } else if (act === "a-preview") {
    if (!announceHasSound(a)) {
      showToast("읽을 문장을 입력하거나 녹음 파일을 먼저 고르세요.");
      return;
    }
    btn.disabled = true;
    showToast(a.file ? "방송을 들려드립니다." : "방송을 들려드립니다. 처음에는 음성을 만드느라 몇 초 걸립니다.");
    try {
      await speak(a);
    } catch (err) {
      showToast(err.message);
    }
    btn.disabled = false;
  }
});
// Use a recording for this announcement, if it can be played
async function setAnnounceFile(a, file) {
  const len = await probeDuration(toFileUrl(file));
  if (len === undefined) {
    showToast(`재생할 수 없는 파일입니다: ${folderName(file)} (소리 파일이 아니거나 손상, 지원하지 않는 형식)`);
    return;
  }
  a.file = file;
  saveAnnounces();
  renderAnnounces();
  showToast(`녹음 파일 ${folderName(file)}${len ? ` (${fmt(len)})` : ""}로 방송합니다.`);
}
announceEl.addEventListener("input", (e) => {
  if (e.target.dataset.k !== "text") return;
  announces[Number(e.target.closest("[data-a]").dataset.a)].text = e.target.value;
  saveAnnounces();
});
announceEl.addEventListener("change", (e) => {
  const k = e.target.dataset.k;
  const a = announces[Number(e.target.closest("[data-a]")?.dataset.a)];
  if (!a || !k) return;
  if (k === "on") a.on = e.target.checked;
  else if (k === "h" || k === "m") a[k] = Number(e.target.value);
  else if (k !== "text") return;
  saveAnnounces();
  renderAnnounces(); // shows or clears "문장을 입력하세요"
});

// Fire on the minute while the schedule is on; once per announcement per minute
const announceFired = new Map();
setInterval(() => {
  if (!isScheduled) return;
  const now = new Date();
  const i = DAYS.findIndex((d) => d.dow === now.getDay());
  const key = minuteKey(now);
  announces.forEach((a) => {
    if (!announceReady(a) || !a.days.includes(i)) return;
    if (a.h !== now.getHours() || a.m !== now.getMinutes() || announceFired.get(a) === key) return;
    announceFired.set(a, key);
    speak(a).catch((err) => notifyProblem(`안내 방송을 하지 못했습니다. ${err.message}`));
    showToast(`안내 방송: ${announceText(a)}`);
  });
}, 1000);

// 14. 곡 목록에서 끌어서 순서 바꾸기 (같은 시간대 안에서만)
let dragSong = null; // { slot, k } while a song row is being dragged
const songRow = (e) => (e.target instanceof Element ? e.target.closest(".track-list li[draggable]") : null);
const rowSlot = (li) => {
  const i = Number(li.closest(".day").dataset.i);
  return schedule[i].slots[Number(li.closest(".slot").dataset.j)];
};
function clearDropMarks() {
  daysEl.querySelectorAll(".track-list li.drop-before, .track-list li.drop-after, .track-list li.dragging").forEach((li) =>
    li.classList.remove("drop-before", "drop-after", "dragging"),
  );
}
daysEl.addEventListener("dragstart", (e) => {
  const li = songRow(e);
  if (!li) return;
  dragSong = { slot: rowSlot(li), k: Number(li.dataset.t) };
  e.dataTransfer.effectAllowed = "move";
  e.dataTransfer.setData("text/plain", "");
  li.classList.add("dragging");
});
daysEl.addEventListener("dragover", (e) => {
  const li = songRow(e);
  if (!li || !dragSong || rowSlot(li) !== dragSong.slot) return;
  e.preventDefault(); // allows the drop
  e.dataTransfer.dropEffect = "move";
  const r = li.getBoundingClientRect();
  const after = e.clientY > r.top + r.height / 2;
  daysEl.querySelectorAll(".track-list li.drop-before, .track-list li.drop-after").forEach((x) => {
    if (x !== li) x.classList.remove("drop-before", "drop-after");
  });
  li.classList.toggle("drop-after", after);
  li.classList.toggle("drop-before", !after);
});
daysEl.addEventListener("drop", (e) => {
  const li = songRow(e);
  if (!li || !dragSong || rowSlot(li) !== dragSong.slot) return;
  e.preventDefault();
  const { slot, k } = dragSong;
  const r = li.getBoundingClientRect();
  let to = Number(li.dataset.t) + (e.clientY > r.top + r.height / 2 ? 1 : 0);
  if (to > k) to -= 1; // the song leaves its old place first
  dragSong = null;
  clearDropMarks();
  if (to === k) return;
  const [song] = slot.tracks.splice(k, 1);
  slot.tracks.splice(to, 0, song);
  refresh();
});
daysEl.addEventListener("dragend", () => {
  dragSong = null;
  clearDropMarks();
});

// Keyboard: Alt+↑ / Alt+↓ on a focused song row moves it one place
daysEl.addEventListener("keydown", (e) => {
  if (!e.altKey || (e.key !== "ArrowUp" && e.key !== "ArrowDown")) return;
  const li = e.target instanceof Element && e.target.matches(".track-list li[draggable]") ? e.target : null;
  if (!li) return;
  e.preventDefault();
  const i = Number(li.closest(".day").dataset.i);
  const j = Number(li.closest(".slot").dataset.j);
  const slot = schedule[i].slots[j];
  const k = Number(li.dataset.t);
  const to = e.key === "ArrowUp" ? k - 1 : k + 1;
  if (to < 0 || to >= slot.tracks.length) return;
  [slot.tracks[k], slot.tracks[to]] = [slot.tracks[to], slot.tracks[k]];
  refresh();
  const again = daysEl.querySelector(`.day[data-i="${i}"] .slot[data-j="${j}"] .track-list li[data-t="${to}"]`);
  if (again) again.focus();
});
