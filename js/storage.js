/* =========================================================================
   ZIGFT OUTREACH OS — STORAGE ENGINE, AUTO-ARCHIVE TGL 24, & SUPABASE SYNC
   ========================================================================= */
const INDO_MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const INDO_MONTH_MAP = {
  jan: 0, feb: 1, mar: 2, apr: 3, mei: 4, may: 4,
  jun: 5, jul: 6, agu: 7, agt: 7, aug: 7, sep: 8,
  okt: 9, oct: 9, nov: 10, des: 11, dec: 11
};

function safeLocalSet(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch (err) {
    alert("Memori penyimpanan browser (localStorage) penuh! Download arsip lama di Settings > Database Backup lalu hapus arsip yang sudah tersimpan.");
    return false;
  }
}

function normalizeWaNumber(raw) {
  let digits = String(raw || "").replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("0")) {
    digits = "62" + digits.replace(/^0+/, "");
  } else if (digits.startsWith("8")) {
    digits = "62" + digits;
  }
  return digits;
}

function normalizeIgUrl(raw) {
  const val = String(raw || "").trim();
  if (!val) return "";
  if (/^https?:\/\//i.test(val)) return val;
  if (/^(www\.)?instagram\.com\//i.test(val)) return "https://" + val;
  const handle = val.replace(/^@+/, "").replace(/\s+/g, "");
  return handle ? `https://www.instagram.com/${handle}/` : "";
}

function formatIgHandle(raw) {
  const val = String(raw || "").trim();
  if (!val) return "";
  const match = val.match(/instagram\.com\/([^/?#]+)/i);
  if (match && match[1]) return "@" + match[1];
  const cleaned = val.replace(/^@+/, "").replace(/\s+/g, "");
  return cleaned ? "@" + cleaned : "";
}

function getItemCategory(item) {
  if (item && item.category && CATEGORY_META[item.category]) {
    return item.category;
  }
  const pipe = (item && item.pipeline) || "arsitektur";
  if (pipe === "closing-cepat") {
    if (item && item.ccCategory && CATEGORY_META[item.ccCategory]) return item.ccCategory;
    return "vf";
  }
  if (pipe === "vfwo") {
    if (item && item.vfwoSubtype === "vf") return "vf";
    if (item && item.vfwoSubtype === "interior") return "interior";
    return "wo";
  }
  if (item && item.arsitekturSubtype && CATEGORY_META[item.arsitekturSubtype]) {
    return item.arsitekturSubtype;
  }
  return "arsitektur";
}

function getItemTotalBubbles(item) {
  const pipe = (item && item.pipeline) || "arsitektur";
  const cat = getItemCategory(item);
  if (pipe === "arsitektur") return 5;
  if (pipe === "closing-cepat" && ["arsitektur", "kontraktor", "developer", "interior"].includes(cat)) return 5;
  return 4;
}

/* ================= DEMOS & SUPABASE CONFIG ================= */
function getDemoLinksMap() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.DEMO_LINKS);
    const parsed = raw ? JSON.parse(raw) : {};
    return { ...DEFAULT_DEMOS, ...parsed };
  } catch (e) {
    return { ...DEFAULT_DEMOS };
  }
}

function getDemoLink(cat) {
  const map = getDemoLinksMap();
  if (cat === "wo" && !localStorage.getItem(STORAGE_KEYS.DEMO_LINKS)) {
    const legacyWo = localStorage.getItem(STORAGE_KEYS.WO_DEMO);
    if (legacyWo && legacyWo.trim()) return legacyWo.trim();
  }
  if (cat === "vf" && !localStorage.getItem(STORAGE_KEYS.DEMO_LINKS)) {
    const legacyVf = localStorage.getItem(STORAGE_KEYS.VF_DEMO);
    if (legacyVf && legacyVf.trim()) return legacyVf.trim();
  }
  return (map[cat] || "").trim();
}

function saveDemoLink(cat, url) {
  const clean = (url || "").trim();
  const map = getDemoLinksMap();
  map[cat] = clean;
  safeLocalSet(STORAGE_KEYS.DEMO_LINKS, JSON.stringify(map));
  if (cat === "wo") safeLocalSet(STORAGE_KEYS.WO_DEMO, clean);
  if (cat === "vf") safeLocalSet(STORAGE_KEYS.VF_DEMO, clean);
}

function getSupabaseConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SB_CONFIG);
    return raw ? JSON.parse(raw) : { mode: "local", url: "", key: "" };
  } catch (e) {
    return { mode: "local", url: "", key: "" };
  }
}

function saveStorageMeta(mode, url, key) {
  safeLocalSet(STORAGE_KEYS.SB_CONFIG, JSON.stringify({ mode, url, key }));
}

function getSavedDemoBySubtype(subtype) {
  return getDemoLink(subtype);
}

function saveVfwoDemoUrl(val) {
  saveDemoLink(state.vfwoSubtype, val);
}

function updateStorageIndicators(label, colorHex) {
  const drawerLabel = document.getElementById("drawer-storage-label");
  const drawerDot = document.getElementById("drawer-sync-dot");
  const settingsText = document.getElementById("settings-conn-text");
  const settingsDot = document.getElementById("settings-conn-dot");

  if (drawerLabel) drawerLabel.textContent = label;
  if (drawerDot) drawerDot.style.background = colorHex;
  if (settingsText) settingsText.textContent = label;
  if (settingsDot) settingsDot.style.background = colorHex;
}

function selectStorageMode(mode) {
  state.storageMode = mode;
  document.getElementById("mode-card-local").classList.toggle("active", mode === "local");
  document.getElementById("mode-card-supabase").classList.toggle("active", mode === "supabase");

  const sb = getSupabaseConfig();
  saveStorageMeta(
    mode,
    sb.url || document.getElementById("sb-url").value.trim(),
    sb.key || document.getElementById("sb-key").value.trim()
  );

  if (mode === "local") {
    updateStorageIndicators("Local Storage", "#34B56C");
  } else {
    const hasCreds = Boolean(
      (sb.url || document.getElementById("sb-url").value.trim()) &&
      (sb.key || document.getElementById("sb-key").value.trim())
    );
    updateStorageIndicators(hasCreds ? "Supabase Cloud" : "Supabase (Isi URL & Key)", hasCreds ? "#34B56C" : "#D9A441");
  }
}

/* ================= SIKLUS TANGGAL 24 (WIB / UTC+7) & AUTO-ARCHIVE ================= */
function formatIndoDateObj(year, monthIdx, day) {
  return `${day} ${INDO_MONTHS_SHORT[monthIdx]} ${year}`;
}

function formatWibDateTime(ms) {
  return new Date(ms).toLocaleString("id-ID", {
    timeZone: "Asia/Jakarta",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function getWibParts(ms = Date.now()) {
  const offsetMs = (ZIGFT_CONFIG.WIB_OFFSET_HOURS || 7) * 60 * 60 * 1000;
  const wib = new Date(ms + offsetMs);
  return {
    year: wib.getUTCFullYear(),
    month: wib.getUTCMonth(),
    day: wib.getUTCDate()
  };
}

function getCycleCutoffMs(cycleKey) {
  const match = String(cycleKey || "").match(/^(\d{4})-(\d{2})$/);
  if (!match) return 0;
  const year = Number(match[1]);
  const monthIdx = Number(match[2]) - 1;
  const resetDay = ZIGFT_CONFIG.ARCHIVE_RESET_DAY || 24;
  const offsetHours = ZIGFT_CONFIG.WIB_OFFSET_HOURS || 7;
  return Date.UTC(year, monthIdx, resetDay, -offsetHours, 0, 0, 0);
}

function getCycleInfo(nowMs = Date.now()) {
  const resetDay = ZIGFT_CONFIG.ARCHIVE_RESET_DAY || 24;
  const offsetHours = ZIGFT_CONFIG.WIB_OFFSET_HOURS || 7;
  const parts = getWibParts(nowMs);

  let cycleYear = parts.year;
  let cycleMonth = parts.month;
  if (parts.day < resetDay) {
    const prev = new Date(Date.UTC(parts.year, parts.month - 1, 1));
    cycleYear = prev.getUTCFullYear();
    cycleMonth = prev.getUTCMonth();
  }

  const cycleKey = `${cycleYear}-${String(cycleMonth + 1).padStart(2, "0")}`;
  const cutoffMs = Date.UTC(cycleYear, cycleMonth, resetDay, -offsetHours, 0, 0, 0);

  const prevStart = new Date(Date.UTC(cycleYear, cycleMonth - 1, resetDay));
  const prevEnd = new Date(Date.UTC(cycleYear, cycleMonth, resetDay - 1));
  const nextCutoffDate = new Date(Date.UTC(cycleYear, cycleMonth + 1, resetDay, -offsetHours, 0, 0, 0));
  const nextEnd = new Date(Date.UTC(cycleYear, cycleMonth + 1, resetDay - 1));

  const nextParts = getWibParts(nextCutoffDate.getTime());
  const nextCutoffMs = nextCutoffDate.getTime();
  const diffMs = nextCutoffMs - nowMs;
  const daysUntilNext = Math.max(0, Math.floor(diffMs / 86400000));

  return {
    cycleKey,
    cutoffMs,
    periodLabel: `${formatIndoDateObj(prevStart.getUTCFullYear(), prevStart.getUTCMonth(), prevStart.getUTCDate())} – ${formatIndoDateObj(prevEnd.getUTCFullYear(), prevEnd.getUTCMonth(), prevEnd.getUTCDate())}`,
    activeRangeLabel: `${formatIndoDateObj(cycleYear, cycleMonth, resetDay)} – ${formatIndoDateObj(nextEnd.getUTCFullYear(), nextEnd.getUTCMonth(), nextEnd.getUTCDate())}`,
    nextDateLabel: formatIndoDateObj(nextParts.year, nextParts.month, nextParts.day),
    nextCutoffMs,
    daysUntilNext
  };
}

function parseHistoryItemTimestamp(item) {
  if (!item || typeof item !== "object") return 0;
  if (Number.isFinite(item.createdAtMs) && item.createdAtMs > 0) {
    return item.createdAtMs;
  }

  const idMatch = String(item.id || "").match(/^chat_(\d{10,})$/);
  if (idMatch) return Number(idMatch[1]);

  const createdStr = String(item.createdAt || "").trim();
  const dMatch = createdStr.match(/(\d{1,2})\s+([a-zA-Z]{3,})\.?\s+(\d{4})(?:[, ]+(\d{1,2})[.:](\d{2}))?/);
  if (dMatch) {
    const day = Number(dMatch[1]);
    const monKey = dMatch[2].slice(0, 3).toLowerCase();
    const year = Number(dMatch[3]);
    const hour = dMatch[4] ? Number(dMatch[4]) : 0;
    const min = dMatch[5] ? Number(dMatch[5]) : 0;
    if (monKey in INDO_MONTH_MAP) {
      const offsetHours = ZIGFT_CONFIG.WIB_OFFSET_HOURS || 7;
      return Date.UTC(year, INDO_MONTH_MAP[monKey], day, hour - offsetHours, min, 0, 0);
    }
  }
  return 0;
}

function buildCategoryBreakdown(items) {
  const counts = { arsitektur: 0, interior: 0, kontraktor: 0, developer: 0, wo: 0, vf: 0 };
  (items || []).forEach(it => {
    const cat = getItemCategory(it);
    counts[cat] = (counts[cat] || 0) + 1;
  });
  return counts;
}

function normalizeArchiveMeta(raw) {
  const base = {
    lastArchivedCycle: null,
    lastArchivedAt: null,
    lastArchivedAtMs: 0,
    lastArchivedCount: 0,
    bannerDismissedFor: null
  };
  if (!raw || typeof raw !== "object") return base;
  return { ...base, ...raw };
}

function mergeArchiveItems(itemsA, itemsB) {
  const map = new Map();
  [...(itemsA || []), ...(itemsB || [])].forEach(h => {
    if (h && h.id) {
      map.set(h.id, {
        ...h,
        sentBubbles: h.sentBubbles && typeof h.sentBubbles === "object" ? h.sentBubbles : {}
      });
    }
  });
  return Array.from(map.values());
}

function mergeArchivesSafely(listA, listB) {
  const map = new Map();
  [...(listA || []), ...(listB || [])].forEach(arch => {
    if (!arch || !arch.id) return;
    const key = arch.type === "auto" && arch.cycleKey ? `auto:${arch.cycleKey}` : `id:${arch.id}`;
    if (!map.has(key)) {
      const items = mergeArchiveItems([], arch.items);
      map.set(key, {
        ...arch,
        items,
        count: items.length,
        breakdown: buildCategoryBreakdown(items)
      });
    } else {
      const existing = map.get(key);
      const items = mergeArchiveItems(existing.items, arch.items);
      map.set(key, {
        ...existing,
        archivedAtMs: Math.max(existing.archivedAtMs || 0, arch.archivedAtMs || 0),
        archivedAt: (arch.archivedAtMs || 0) > (existing.archivedAtMs || 0) ? arch.archivedAt : existing.archivedAt,
        items,
        count: items.length,
        breakdown: buildCategoryBreakdown(items)
      });
    }
  });

  return Array.from(map.values()).sort((a, b) => (b.archivedAtMs || 0) - (a.archivedAtMs || 0));
}

function saveArchiveStateLocal() {
  safeLocalSet(STORAGE_KEYS.ARCHIVES, JSON.stringify(state.archives));
  safeLocalSet(STORAGE_KEYS.ARCHIVE_META, JSON.stringify(state.archiveMeta));
}

function upsertAutoArchive(cycleInfo, itemsToArchive, nowMs) {
  const newRecord = {
    id: `arch_${cycleInfo.cycleKey}`,
    type: "auto",
    cycleKey: cycleInfo.cycleKey,
    label: `Siklus ${cycleInfo.periodLabel}`,
    archivedAt: formatWibDateTime(nowMs),
    archivedAtMs: nowMs,
    count: itemsToArchive.length,
    breakdown: buildCategoryBreakdown(itemsToArchive),
    items: itemsToArchive
  };
  state.archives = mergeArchivesSafely(state.archives, [newRecord]);
}

function checkAndRunAutoArchive(skipPersistIfUnchanged = true) {
  const nowMs = Date.now();
  const cycle = getCycleInfo(nowMs);
  const lastCycle = state.archiveMeta.lastArchivedCycle;

  if (lastCycle && lastCycle >= cycle.cycleKey) {
    return false;
  }

  const isFirstMigration = !lastCycle;
  const toArchive = [];
  const toKeep = [];

  (state.history || []).forEach(item => {
    const ts = parseHistoryItemTimestamp(item);
    /* Pada migrasi pertama (24 Des 2026), arsipkan seluruh data yang sudah ada agar semua card kembali ke 0.
       Pada siklus berikutnya, hanya arsipkan data sebelum cutoff tanggal 24 pukul 00:00 WIB. */
    if (isFirstMigration || ts < cycle.cutoffMs) {
      toArchive.push(item);
    } else {
      toKeep.push(item);
    }
  });

  if (toArchive.length > 0) {
    upsertAutoArchive(cycle, toArchive, nowMs);
  }

  state.history = toKeep;
  state.archiveMeta = {
    lastArchivedCycle: cycle.cycleKey,
    lastArchivedAt: formatWibDateTime(nowMs),
    lastArchivedAtMs: nowMs,
    lastArchivedCount: toArchive.length,
    bannerDismissedFor: toArchive.length > 0 ? null : cycle.cycleKey
  };

  if (toArchive.length > 0 || !skipPersistIfUnchanged) {
    persistState();
  } else {
    saveArchiveStateLocal();
    persistState();
  }
  return toArchive.length > 0;
}

function archiveAndResetManual() {
  if (!state.history || state.history.length === 0) {
    alert("Tidak ada riwayat chat aktif untuk diarsipkan.");
    return;
  }
  const total = state.history.length;
  if (!confirm(`Arsipkan ${total} prospek aktif sekarang ke Database Backup dan reset semua card kategori ke 0?`)) {
    return;
  }

  const nowMs = Date.now();
  const parts = getWibParts(nowMs);
  const manualRecord = {
    id: `arch_manual_${nowMs}`,
    type: "manual",
    cycleKey: null,
    label: `Backup Manual (${formatIndoDateObj(parts.year, parts.month, parts.day)})`,
    archivedAt: formatWibDateTime(nowMs),
    archivedAtMs: nowMs,
    count: total,
    breakdown: buildCategoryBreakdown(state.history),
    items: state.history.map(h => ({ ...h }))
  };

  state.archives = mergeArchivesSafely(state.archives, [manualRecord]);
  state.history = [];
  persistState();
  alert(`Berhasil! ${total} prospek dipindahkan ke Database Backup dan seluruh card kategori kembali ke 0.`);
}

/* ================= DOWNLOAD, RESTORE, & HAPUS ARSIP ================= */
function triggerFileDownload(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function csvCell(val) {
  let str = String(val == null ? "" : val).replace(/\r?\n/g, " ");
  if (/^[=+\-@\t\r]/.test(str)) {
    str = "'" + str;
  }
  return `"${str.replace(/"/g, '""')}"`;
}

function downloadArchiveJSON(archiveId) {
  const arch = state.archives.find(a => a.id === archiveId);
  if (!arch) return;
  const slug = (arch.cycleKey || arch.id).replace(/[^a-zA-Z0-9_-]/g, "-");
  const payload = {
    archiveMeta: {
      id: arch.id,
      type: arch.type,
      cycleKey: arch.cycleKey,
      label: arch.label,
      archivedAt: arch.archivedAt,
      count: arch.count,
      breakdown: arch.breakdown
    },
    history: arch.items,
    templates: state.templates
  };
  triggerFileDownload(JSON.stringify(payload, null, 2), `zigft-arsip-${slug}.json`, "application/json");
}

function downloadArchiveCSV(archiveId) {
  const arch = state.archives.find(a => a.id === archiveId);
  if (!arch) return;
  const slug = (arch.cycleKey || arch.id).replace(/[^a-zA-Z0-9_-]/g, "-");

  const headers = [
    "ID", "Kategori", "Pipeline", "Nama Usaha", "Nomor WA", "Link Instagram",
    "Study Case", "Website", "Jam Chat", "Progress", "Bubble Terkirim",
    "Catatan / Postingan", "Dibuat"
  ];

  const rows = (arch.items || []).map(item => {
    const cat = getItemCategory(item);
    const catName = (CATEGORY_META[cat] && CATEGORY_META[cat].shortTitle) || cat;
    const totalB = getItemTotalBubbles(item);
    const sentMap = item.sentBubbles && typeof item.sentBubbles === "object" ? item.sentBubbles : {};
    const sentLabels = [];
    for (let i = 0; i < totalB; i++) {
      if (sentMap[i]) sentLabels.push(`B${i + 1}`);
    }

    let note = "";
    if (item.pipeline === "closing-cepat") {
      note = item.ccContact || "";
    } else if (item.pipeline === "vfwo") {
      note = item.vfwoDetail || "";
    } else {
      note = [item.postDate, item.postTopic].filter(Boolean).join(" — ");
    }

    return [
      item.id || "",
      catName,
      item.pipeline || "arsitektur",
      item.biro || "",
      normalizeWaNumber(item.waNumber || ""),
      normalizeIgUrl(item.igUrl || ""),
      item.studyCaseLabel || "",
      item.website || "",
      item.time || "",
      `${sentLabels.length}/${totalB}`,
      sentLabels.join(", "),
      note,
      item.createdAt || ""
    ].map(csvCell).join(",");
  });

  const csvBody = "\uFEFF" + [headers.map(csvCell).join(","), ...rows].join("\r\n");
  triggerFileDownload(csvBody, `zigft-arsip-${slug}.csv`, "text/csv;charset=utf-8;");
}

function restoreArchiveToActive(archiveId) {
  const arch = state.archives.find(a => a.id === archiveId);
  if (!arch) return;
  if (!confirm(`Pulihkan ${arch.count} prospek dari "${arch.label}" ke daftar aktif? Data aktif sekarang tetap digabung (anti-duplikat).`)) {
    return;
  }

  state.history = mergeArchiveItems(arch.items, state.history);
  persistState();
  alert(`Berhasil memulihkan ${arch.count} prospek ke daftar aktif. Arsip asli tetap tersimpan di Database Backup.`);
}

function deleteArchive(archiveId) {
  const arch = state.archives.find(a => a.id === archiveId);
  if (!arch) return;
  if (!confirm(`Hapus permanen arsip "${arch.label}" (${arch.count} prospek)? Pastikan kamu sudah download file JSON atau CSV-nya.`)) {
    return;
  }

  state.archives = state.archives.filter(a => a.id !== archiveId);
  persistState();
}

/* ================= LEGACY LOCALSTORAGE RECOVERY (HANYA SEBELUM ARSIP PERTAMA) ================= */
function recoverLegacyLocalStorage(existingHistory) {
  const recovered = [...(existingHistory || [])];
  const seenKeys = new Set(
    recovered.map(item => `${(item.biro || "").toLowerCase().trim()}_${normalizeWaNumber(item.waNumber || "")}`)
  );
  let foundNew = false;
  const knownKeys = Object.values(STORAGE_KEYS);

  for (let i = 0; i < localStorage.length; i++) {
    const storageKey = localStorage.key(i);
    if (!storageKey || knownKeys.includes(storageKey) || /archive/i.test(storageKey)) continue;

    try {
      const parsed = JSON.parse(localStorage.getItem(storageKey));
      const candidateList = Array.isArray(parsed)
        ? parsed
        : (parsed && Array.isArray(parsed.history) ? parsed.history : null);

      if (!candidateList) continue;

      candidateList.forEach((rawItem, idx) => {
        if (!rawItem || typeof rawItem !== "object") return;
        const name = (rawItem.biro || rawItem.nama || rawItem.name || rawItem.studio || "").trim();
        const wa = normalizeWaNumber(rawItem.waNumber || rawItem.wa || rawItem.phone || rawItem.nomor || "");
        if (!name && !wa) return;

        const dedupSig = `${name.toLowerCase()}_${wa}`;
        if (seenKeys.has(dedupSig)) return;
        seenKeys.add(dedupSig);
        foundNew = true;

        recovered.push({
          id: rawItem.id || `recovered_${Date.now()}_${idx}`,
          pipeline: rawItem.pipeline || "arsitektur",
          category: rawItem.category || "arsitektur",
          arsitekturSubtype: rawItem.arsitekturSubtype || "arsitektur",
          vfwoSubtype: rawItem.vfwoSubtype || "wo",
          waNumber: wa,
          igUrl: normalizeIgUrl(rawItem.igUrl || rawItem.ig || rawItem.instagram || ""),
          biro: name || `Prospek ${wa}`,
          time: rawItem.time || "siang",
          templateId: rawItem.templateId || "tpl_no_web",
          studyCaseLabel: rawItem.studyCaseLabel || "Tidak Ada Website",
          website: rawItem.website || "",
          postDate: rawItem.postDate || "kemarin",
          postTopic: rawItem.postTopic || "karya desain arsitektur",
          sentBubbles: rawItem.sentBubbles && typeof rawItem.sentBubbles === "object" ? rawItem.sentBubbles : {},
          createdAt: rawItem.createdAt || "Dipulihkan Otomatis"
        });
      });
    } catch (e) {
      // Abaikan key non-JSON
    }
  }

  return { list: recovered, foundNew };
}

/* ================= LOAD & PERSIST ================= */
function loadState() {
  const savedTplV1 = localStorage.getItem(STORAGE_KEYS.TEMPLATES_V1);
  const savedTplV2 = localStorage.getItem(STORAGE_KEYS.TEMPLATES);
  const savedHist = localStorage.getItem(STORAGE_KEYS.HISTORY);
  const savedArchives = localStorage.getItem(STORAGE_KEYS.ARCHIVES);
  const savedArchiveMeta = localStorage.getItem(STORAGE_KEYS.ARCHIVE_META);

  const demoInput = document.getElementById("input-vfwo-demo");
  if (demoInput) demoInput.value = getSavedDemoBySubtype(state.vfwoSubtype);

  try {
    state.archives = savedArchives ? mergeArchivesSafely([], JSON.parse(savedArchives)) : [];
  } catch (e) {
    state.archives = [];
  }

  try {
    state.archiveMeta = savedArchiveMeta ? normalizeArchiveMeta(JSON.parse(savedArchiveMeta)) : normalizeArchiveMeta(null);
  } catch (e) {
    state.archiveMeta = normalizeArchiveMeta(null);
  }

  let rawHistory = [];
  try {
    rawHistory = savedHist ? JSON.parse(savedHist) : [];
  } catch (e) {
    rawHistory = [];
  }

  const normalizedHistory = (Array.isArray(rawHistory) ? rawHistory : []).map(item => ({
    ...item,
    sentBubbles: item && typeof item.sentBubbles === "object" && item.sentBubbles !== null ? item.sentBubbles : {}
  }));

  /* Hanya jalankan sapu jagat legacy jika belum pernah melewati auto-archive pertama */
  if (!state.archiveMeta.lastArchivedCycle) {
    const recovery = recoverLegacyLocalStorage(normalizedHistory);
    state.history = recovery.list;
    if (recovery.foundNew) {
      safeLocalSet(STORAGE_KEYS.HISTORY, JSON.stringify(state.history));
    }
  } else {
    state.history = normalizedHistory;
  }

  let parsedV1 = [];
  let parsedV2 = [];
  try { parsedV1 = savedTplV1 ? JSON.parse(savedTplV1) : []; } catch (e) { parsedV1 = []; }
  try { parsedV2 = savedTplV2 ? JSON.parse(savedTplV2) : []; } catch (e) { parsedV2 = []; }

  state.templates = mergeTemplatesSafely(parsedV1, parsedV2);
  safeLocalSet(STORAGE_KEYS.TEMPLATES, JSON.stringify(state.templates));
  safeLocalSet(STORAGE_KEYS.TEMPLATES_V1, JSON.stringify(state.templates));
  ensureSelectedTemplateForPipeline();

  const sb = getSupabaseConfig();
  state.storageMode = sb.mode || (sb.url && sb.key ? "supabase" : "local");
  if (sb.url) document.getElementById("sb-url").value = sb.url;
  if (sb.key) document.getElementById("sb-key").value = sb.key;

  selectStorageMode(state.storageMode);

  if (state.storageMode === "supabase" && sb.url && sb.key) {
    /* Tarik cloud dulu agar tidak terjadi reset ganda / kebangkitan data lama lintas perangkat */
    pullFromSupabase(true, true);
  } else {
    checkAndRunAutoArchive(true);
  }
}

async function persistState() {
  safeLocalSet(STORAGE_KEYS.TEMPLATES, JSON.stringify(state.templates));
  safeLocalSet(STORAGE_KEYS.TEMPLATES_V1, JSON.stringify(state.templates));
  safeLocalSet(STORAGE_KEYS.HISTORY, JSON.stringify(state.history));
  saveArchiveStateLocal();
  renderAll();

  const sb = getSupabaseConfig();
  if (state.storageMode === "supabase" && sb.url && sb.key) {
    try {
      updateStorageIndicators("Syncing Cloud...", "#D9A441");
      const res = await fetch(`${sb.url.replace(/\/$/, "")}/rest/v1/zigft_kv`, {
        method: "POST",
        headers: {
          "apikey": sb.key,
          "Authorization": `Bearer ${sb.key}`,
          "Content-Type": "application/json",
          "Prefer": "resolution=merge-duplicates"
        },
        body: JSON.stringify({
          id: "zigft_main_store",
          payload: {
            templates: state.templates,
            history: state.history,
            archives: state.archives,
            archiveMeta: state.archiveMeta
          }
        })
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      updateStorageIndicators("Supabase Synced", "#34B56C");
    } catch (err) {
      updateStorageIndicators("Cloud Error (Saved Local)", "#DF6666");
    }
  } else {
    updateStorageIndicators("Local Storage", "#34B56C");
  }
}

async function connectAndTestSupabase() {
  const url = document.getElementById("sb-url").value.trim().replace(/\/$/, "");
  const key = document.getElementById("sb-key").value.trim();

  if (!url || !key) {
    alert("Masukkan Supabase Project URL dan Anon Public Key terlebih dahulu.");
    return;
  }

  selectStorageMode("supabase");
  saveStorageMeta("supabase", url, key);
  updateStorageIndicators("Menghubungkan...", "#D9A441");

  try {
    const res = await fetch(`${url}/rest/v1/zigft_kv`, {
      method: "POST",
      headers: {
        "apikey": key,
        "Authorization": `Bearer ${key}`,
        "Content-Type": "application/json",
        "Prefer": "resolution=merge-duplicates"
      },
      body: JSON.stringify({
        id: "zigft_main_store",
        payload: {
          templates: state.templates,
          history: state.history,
          archives: state.archives,
          archiveMeta: state.archiveMeta
        }
      })
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(errText || `HTTP ${res.status}`);
    }

    updateStorageIndicators("Supabase Connected", "#34B56C");
    alert("Berhasil terhubung ke Supabase Cloud! Riwayat aktif, arsip bulanan, dan template sudah tersinkron.");
  } catch (err) {
    updateStorageIndicators("Koneksi Supabase Gagal", "#DF6666");
    alert("Gagal terhubung ke Supabase. Pastikan URL & Anon Key benar, serta tabel zigft_kv sudah dibuat di SQL Editor Supabase.");
  }
}

async function pullFromSupabase(silent = false, runArchiveAfter = false) {
  const sb = getSupabaseConfig();
  const url = (document.getElementById("sb-url").value.trim() || sb.url || "").replace(/\/$/, "");
  const key = document.getElementById("sb-key").value.trim() || sb.key || "";

  if (!url || !key) {
    if (!silent) alert("Isi URL dan Anon Key Supabase terlebih dahulu.");
    if (runArchiveAfter) checkAndRunAutoArchive(true);
    return;
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);

  try {
    const res = await fetch(`${url}/rest/v1/zigft_kv?id=eq.zigft_main_store&select=payload`, {
      headers: { "apikey": key, "Authorization": `Bearer ${key}` },
      signal: controller.signal
    });
    clearTimeout(timeoutId);
    if (!res.ok) throw new Error("Fetch failed");
    const rows = await res.json();

    if (rows && rows[0] && rows[0].payload) {
      const cloud = rows[0].payload;
      if (cloud.templates) {
        state.templates = mergeTemplatesSafely(state.templates, cloud.templates);
      }

      const cloudArchives = Array.isArray(cloud.archives) ? cloud.archives : [];
      state.archives = mergeArchivesSafely(state.archives, cloudArchives);

      const cloudMeta = normalizeArchiveMeta(cloud.archiveMeta);
      const localCycle = state.archiveMeta.lastArchivedCycle || "";
      const cloudCycle = cloudMeta.lastArchivedCycle || "";

      if (cloudCycle && cloudCycle > localCycle) {
        /* Cloud sudah menutup buku siklus lebih baru — jangan hidupkan lagi data lama lokal */
        const archivedIds = new Set();
        state.archives.forEach(a => (a.items || []).forEach(it => { if (it && it.id) archivedIds.add(it.id); }));

        const boundaryMs = cloudMeta.lastArchivedAtMs || getCycleCutoffMs(cloudCycle);
        const keptLocal = [];
        const rescuedLocal = [];

        (state.history || []).forEach(item => {
          if (!item || !item.id || archivedIds.has(item.id)) return;
          const ts = parseHistoryItemTimestamp(item);
          if (ts >= boundaryMs) {
            keptLocal.push(item);
          } else {
            rescuedLocal.push(item);
          }
        });

        if (rescuedLocal.length > 0) {
          const targetArch = state.archives.find(a => a.type === "auto" && a.cycleKey === cloudCycle);
          if (targetArch) {
            const merged = mergeArchiveItems(targetArch.items, rescuedLocal);
            targetArch.items = merged;
            targetArch.count = merged.length;
            targetArch.breakdown = buildCategoryBreakdown(merged);
          }
        }

        state.history = mergeArchiveItems(cloud.history || [], keptLocal);
        state.archiveMeta = cloudMeta;
      } else if (localCycle && localCycle > cloudCycle) {
        /* Lokal sudah menutup buku lebih baru dari cloud */
        persistState();
      } else {
        /* Siklus sama: gabung normal */
        state.history = mergeArchiveItems(cloud.history || [], state.history);
      }

      safeLocalSet(STORAGE_KEYS.TEMPLATES, JSON.stringify(state.templates));
      safeLocalSet(STORAGE_KEYS.TEMPLATES_V1, JSON.stringify(state.templates));
      safeLocalSet(STORAGE_KEYS.HISTORY, JSON.stringify(state.history));
      saveArchiveStateLocal();
      renderAll();
      updateStorageIndicators("Supabase Synced", "#34B56C");
      if (!silent) alert("Data & arsip berhasil ditarik dari Supabase Cloud!");
    } else if (!silent) {
      alert("Terhubung ke Supabase, tapi belum ada data tersimpan di tabel zigft_kv.");
    }
  } catch (e) {
    clearTimeout(timeoutId);
    updateStorageIndicators("Cloud Sync Error (Mode Offline)", "#DF6666");
    if (!silent) alert("Gagal menarik data dari Supabase. Cek URL/Key & pastikan tabel zigft_kv tersedia.");
  } finally {
    if (runArchiveAfter) {
      checkAndRunAutoArchive(true);
    }
  }
}

function disconnectSupabase() {
  if (!confirm("Putuskan koneksi Supabase dan kembali ke Local Browser Storage?")) return;
  document.getElementById("sb-url").value = "";
  document.getElementById("sb-key").value = "";
  saveStorageMeta("local", "", "");
  selectStorageMode("local");
}

function exportBackupJSON() {
  const payload = {
    templates: state.templates,
    history: state.history,
    archives: state.archives,
    archiveMeta: state.archiveMeta
  };
  triggerFileDownload(
    JSON.stringify(payload, null, 2),
    `zigft-outreach-full-backup-${new Date().toISOString().slice(0, 10)}.json`,
    "application/json"
  );
}

function importBackupJSON(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const parsed = JSON.parse(e.target.result);
      if (parsed.templates) state.templates = mergeTemplatesSafely(state.templates, parsed.templates);
      if (parsed.history) {
        state.history = mergeArchiveItems([], parsed.history);
      }
      if (Array.isArray(parsed.archives)) {
        state.archives = mergeArchivesSafely(state.archives, parsed.archives);
      }
      if (parsed.archiveMeta) {
        const incomingMeta = normalizeArchiveMeta(parsed.archiveMeta);
        if (!state.archiveMeta.lastArchivedCycle || (incomingMeta.lastArchivedCycle && incomingMeta.lastArchivedCycle > state.archiveMeta.lastArchivedCycle)) {
          state.archiveMeta = incomingMeta;
        }
      }
      persistState();
      alert("Data backup berhasil dipulihkan!");
    } catch (err) {
      alert("Format file JSON tidak valid.");
    } finally {
      event.target.value = "";
    }
  };
  reader.readAsText(file);
}
