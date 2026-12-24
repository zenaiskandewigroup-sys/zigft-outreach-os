/* =========================================================================
   ZIGFT OUTREACH OS — STORAGE ENGINE + LEGACY LOCALSTORAGE RECOVERY
   ========================================================================= */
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
  const pipe = item.pipeline || "arsitektur";
  if (pipe === "closing-cepat") {
    if (item.ccCategory && CATEGORY_META[item.ccCategory]) return item.ccCategory;
    return "vf";
  }
  if (pipe === "vfwo") {
    if (item.vfwoSubtype === "vf") return "vf";
    if (item.vfwoSubtype === "interior") return "interior";
    return "wo";
  }
  if (item.arsitekturSubtype && CATEGORY_META[item.arsitekturSubtype]) {
    return item.arsitekturSubtype;
  }
  return "arsitektur";
}

function getDemoLinksMap() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.DEMO_LINKS);
    const parsed = raw ? JSON.parse(raw) : {};
    return {
      ...DEFAULT_DEMOS,
      ...parsed
    };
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
  localStorage.setItem(STORAGE_KEYS.DEMO_LINKS, JSON.stringify(map));
  if (cat === "wo") localStorage.setItem(STORAGE_KEYS.WO_DEMO, clean);
  if (cat === "vf") localStorage.setItem(STORAGE_KEYS.VF_DEMO, clean);
}

function getSupabaseConfig() {
  const raw = localStorage.getItem(STORAGE_KEYS.SB_CONFIG);
  return raw ? JSON.parse(raw) : { mode: "local", url: "", key: "" };
}

function saveStorageMeta(mode, url, key) {
  localStorage.setItem(STORAGE_KEYS.SB_CONFIG, JSON.stringify({ mode, url, key }));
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
    updateStorageIndicators("Local Storage", "#22C55E");
  } else {
    const hasCreds = Boolean(
      (sb.url || document.getElementById("sb-url").value.trim()) &&
      (sb.key || document.getElementById("sb-key").value.trim())
    );
    updateStorageIndicators(hasCreds ? "Supabase Cloud" : "Supabase (Isi URL & Key)", hasCreds ? "#22C55E" : "#F59E0B");
  }
}

/* Sapu jagat: memindai seluruh key localStorage jika ada riwayat dengan nama key lama */
function recoverLegacyLocalStorage(existingHistory) {
  const recovered = [...(existingHistory || [])];
  const seenKeys = new Set(
    recovered.map(item => `${(item.biro || "").toLowerCase().trim()}_${normalizeWaNumber(item.waNumber || "")}`)
  );
  let foundNew = false;

  for (let i = 0; i < localStorage.length; i++) {
    const storageKey = localStorage.key(i);
    if (!storageKey || Object.values(STORAGE_KEYS).includes(storageKey)) continue;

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

function loadState() {
  const savedTplV1 = localStorage.getItem(STORAGE_KEYS.TEMPLATES_V1);
  const savedTplV2 = localStorage.getItem(STORAGE_KEYS.TEMPLATES);
  const savedHist = localStorage.getItem(STORAGE_KEYS.HISTORY);

  const demoInput = document.getElementById("input-vfwo-demo");
  if (demoInput) demoInput.value = getSavedDemoBySubtype(state.vfwoSubtype);

  const rawHistory = savedHist ? JSON.parse(savedHist) : [];
  const normalizedHistory = rawHistory.map(item => ({
    ...item,
    sentBubbles: item && typeof item.sentBubbles === "object" && item.sentBubbles !== null ? item.sentBubbles : {}
  }));

  const recovery = recoverLegacyLocalStorage(normalizedHistory);
  state.history = recovery.list;
  if (recovery.foundNew) {
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(state.history));
  }

  const parsedV1 = savedTplV1 ? JSON.parse(savedTplV1) : [];
  const parsedV2 = savedTplV2 ? JSON.parse(savedTplV2) : [];

  state.templates = mergeTemplatesSafely(parsedV1, parsedV2);

  localStorage.setItem(STORAGE_KEYS.TEMPLATES, JSON.stringify(state.templates));
  localStorage.setItem(STORAGE_KEYS.TEMPLATES_V1, JSON.stringify(state.templates));
  ensureSelectedTemplateForPipeline();

  const sb = getSupabaseConfig();
  state.storageMode = sb.mode || (sb.url && sb.key ? "supabase" : "local");
  if (sb.url) document.getElementById("sb-url").value = sb.url;
  if (sb.key) document.getElementById("sb-key").value = sb.key;

  selectStorageMode(state.storageMode);
  if (state.storageMode === "supabase" && sb.url && sb.key) {
    pullFromSupabase(true);
  }
}

async function persistState() {
  localStorage.setItem(STORAGE_KEYS.TEMPLATES, JSON.stringify(state.templates));
  localStorage.setItem(STORAGE_KEYS.TEMPLATES_V1, JSON.stringify(state.templates));
  localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(state.history));
  renderAll();

  const sb = getSupabaseConfig();
  if (state.storageMode === "supabase" && sb.url && sb.key) {
    try {
      updateStorageIndicators("Syncing Cloud...", "#F59E0B");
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
          payload: { templates: state.templates, history: state.history }
        })
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      updateStorageIndicators("Supabase Synced", "#22C55E");
    } catch (err) {
      updateStorageIndicators("Cloud Error (Saved Local)", "#EF4444");
    }
  } else {
    updateStorageIndicators("Local Storage", "#22C55E");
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
  updateStorageIndicators("Menghubungkan...", "#F59E0B");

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
        payload: { templates: state.templates, history: state.history }
      })
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(errText || `HTTP ${res.status}`);
    }

    updateStorageIndicators("Supabase Connected", "#22C55E");
    alert("Berhasil terhubung ke Supabase Cloud! Seluruh riwayat chat & template sudah tersinkron.");
  } catch (err) {
    updateStorageIndicators("Koneksi Supabase Gagal", "#EF4444");
    alert("Gagal terhubung ke Supabase. Pastikan URL & Anon Key benar, serta tabel zigft_kv sudah dibuat di SQL Editor Supabase.");
  }
}

async function pullFromSupabase(silent = false) {
  const sb = getSupabaseConfig();
  const url = (document.getElementById("sb-url").value.trim() || sb.url || "").replace(/\/$/, "");
  const key = document.getElementById("sb-key").value.trim() || sb.key || "";

  if (!url || !key) {
    if (!silent) alert("Isi URL dan Anon Key Supabase terlebih dahulu.");
    return;
  }

  try {
    const res = await fetch(`${url}/rest/v1/zigft_kv?id=eq.zigft_main_store&select=payload`, {
      headers: { "apikey": key, "Authorization": `Bearer ${key}` }
    });
    if (!res.ok) throw new Error("Fetch failed");
    const rows = await res.json();

    if (rows && rows[0] && rows[0].payload) {
      if (rows[0].payload.templates) {
        state.templates = mergeTemplatesSafely(state.templates, rows[0].payload.templates);
      }
      if (rows[0].payload.history && rows[0].payload.history.length > 0) {
        const histMap = new Map();
        [...rows[0].payload.history, ...state.history].forEach(h => {
          if (h && h.id) {
            histMap.set(h.id, {
              ...h,
              sentBubbles: h.sentBubbles && typeof h.sentBubbles === "object" ? h.sentBubbles : {}
            });
          }
        });
        state.history = Array.from(histMap.values());
      }
      localStorage.setItem(STORAGE_KEYS.TEMPLATES, JSON.stringify(state.templates));
      localStorage.setItem(STORAGE_KEYS.TEMPLATES_V1, JSON.stringify(state.templates));
      localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(state.history));
      renderAll();
      updateStorageIndicators("Supabase Synced", "#22C55E");
      if (!silent) alert("Data berhasil ditarik dari Supabase Cloud!");
    } else if (!silent) {
      alert("Terhubung ke Supabase, tapi belum ada data tersimpan di tabel zigft_kv.");
    }
  } catch (e) {
    updateStorageIndicators("Cloud Sync Error", "#EF4444");
    if (!silent) alert("Gagal menarik data dari Supabase. Cek URL/Key & pastikan tabel zigft_kv tersedia.");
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
  const blob = new Blob([JSON.stringify({ templates: state.templates, history: state.history }, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `zigft-outreach-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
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
        state.history = parsed.history.map(h => ({
          ...h,
          sentBubbles: h.sentBubbles && typeof h.sentBubbles === "object" ? h.sentBubbles : {}
        }));
      }
      persistState();
      alert("Data backup berhasil dipulihkan!");
    } catch (err) {
      alert("Format file JSON tidak valid.");
    }
  };
  reader.readAsText(file);
}
