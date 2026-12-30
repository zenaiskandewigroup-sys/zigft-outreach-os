/* =========================================================================
   ZIGFT OUTREACH OS — UI RENDERING, BUBBLE TRACKER, ADMIN/OWNER TOGGLE & BACKUP
   ========================================================================= */
const BUBBLE_VARIANT_MAP = {};
let _ownerModalCtx = { historyId: "", prefix: "pak", onDone: null };

function escapeHtml(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function mountBrandLogos() {
  const fallbackSVG = `
    <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="16" r="14" stroke="#C8A96B" stroke-width="1.5" stroke-opacity="0.55"/>
      <path d="M10 11H22L10 21H22" stroke="#F3F2EE" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;

  ["loader-logo-container", "header-logo-container"].forEach((id) => {
    const container = document.getElementById(id);
    if (!container) return;
    const img = new Image();
    img.src = ZIGFT_CONFIG.LOGO_PATH;
    img.alt = "ZIGFT Studio Logo";
    img.onload = () => {
      container.innerHTML = "";
      container.appendChild(img);
    };
    img.onerror = () => {
      container.innerHTML = fallbackSVG;
    };
  });
}

/* ================= NAVIGATION & DRAWER ================= */
function toggleNavDrawer(forceState) {
  const drawer = document.getElementById("nav-drawer");
  const backdrop = document.getElementById("nav-drawer-backdrop");
  const shouldOpen = typeof forceState === "boolean" ? forceState : !drawer.classList.contains("open");

  drawer.classList.toggle("open", shouldOpen);
  backdrop.classList.toggle("open", shouldOpen);
  document.body.style.overflow = shouldOpen ? "hidden" : "";
}

function switchView(viewName) {
  toggleNavDrawer(false);
  closeHistoryDetail();
  document.querySelectorAll(".view-panel").forEach(el => el.classList.remove("active"));
  document.querySelectorAll(".drawer-item").forEach(el => el.classList.remove("active"));

  const panel = document.getElementById(`view-${viewName}`);
  if (panel) panel.classList.add("active");

  const activeBtn = document.querySelector(`.drawer-item[data-view="${viewName}"]`);
  if (activeBtn) activeBtn.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function switchSettingsTab(tabName) {
  state.settingsTab = tabName === "backup" ? "backup" : "storage";
  const isBackup = state.settingsTab === "backup";

  const tabStorage = document.getElementById("settings-tab-storage");
  const tabBackup = document.getElementById("settings-tab-backup");
  const panelStorage = document.getElementById("settings-panel-storage");
  const panelBackup = document.getElementById("settings-panel-backup");

  if (tabStorage) tabStorage.classList.toggle("active", !isBackup);
  if (tabBackup) tabBackup.classList.toggle("active", isBackup);
  if (panelStorage) panelStorage.style.display = isBackup ? "none" : "block";
  if (panelBackup) panelBackup.style.display = isBackup ? "block" : "none";

  document.querySelectorAll(".drawer-item").forEach(el => el.classList.remove("active"));
  const navKey = isBackup ? "database-backup" : "settings";
  const activeBtn = document.querySelector(`.drawer-item[data-view="${navKey}"]`);
  if (activeBtn) activeBtn.classList.add("active");

  if (isBackup) renderDatabaseBackupView();
}

function openSettingsStorage() {
  switchView("settings");
  switchSettingsTab("storage");
}

function openDatabaseBackup() {
  switchView("settings");
  switchSettingsTab("backup");
}

function dismissArchiveBanner() {
  state.archiveMeta.bannerDismissedFor = state.archiveMeta.lastArchivedCycle;
  saveArchiveStateLocal();
  renderArchiveBanner();
  const sb = getSupabaseConfig();
  if (state.storageMode === "supabase" && sb.url && sb.key) {
    persistState();
  }
}

function renderArchiveBanner() {
  const banner = document.getElementById("archive-notice-banner");
  const textEl = document.getElementById("archive-notice-text");
  if (!banner || !textEl) return;

  const meta = state.archiveMeta || {};
  const shouldShow = Boolean(
    meta.lastArchivedCycle &&
    meta.lastArchivedCount > 0 &&
    meta.bannerDismissedFor !== meta.lastArchivedCycle
  );

  if (!shouldShow) {
    banner.style.display = "none";
    return;
  }

  textEl.innerHTML = `<strong>Auto-Archive Tanggal 24:</strong> ${meta.lastArchivedCount} prospek periode sebelumnya sudah diarsipkan ke <strong>Database Backup</strong> dan semua kategori di-reset ke 0 (${escapeHtml(meta.lastArchivedAt || "")}).`;
  banner.style.display = "flex";
}

function renderDatabaseBackupView() {
  const cycle = getCycleInfo(Date.now());
  const activeRangeEl = document.getElementById("backup-active-range");
  const activeCountEl = document.getElementById("backup-active-count");
  const nextDateEl = document.getElementById("backup-next-date");
  const countdownEl = document.getElementById("backup-countdown-pill");
  const totalArchEl = document.getElementById("backup-total-archives");
  const listEl = document.getElementById("archive-backup-list");

  if (activeRangeEl) activeRangeEl.textContent = cycle.activeRangeLabel;
  if (activeCountEl) activeCountEl.textContent = `${state.history.length} prospek aktif`;
  if (nextDateEl) nextDateEl.textContent = cycle.nextDateLabel;
  if (countdownEl) {
    countdownEl.textContent = cycle.daysUntilNext === 0
      ? "Hari Reset (< 24 jam)"
      : `${cycle.daysUntilNext} hari lagi`;
  }

  const totalArchivedItems = (state.archives || []).reduce((sum, a) => sum + (a.count || 0), 0);
  if (totalArchEl) {
    totalArchEl.textContent = `${state.archives.length} arsip tersimpan (${totalArchivedItems} prospek)`;
  }

  if (!listEl) return;
  if (!state.archives || state.archives.length === 0) {
    listEl.innerHTML = `<div class="empty-state">Belum ada arsip bulanan tersimpan. Saat tanggal <strong>24</strong> berikutnya tiba (atau kamu klik <strong>Arsipkan &amp; Reset Sekarang</strong>), seluruh riwayat aktif akan otomatis dipindahkan ke sini dan siap di-download dalam format <strong>.json</strong> maupun <strong>.csv</strong>.</div>`;
    return;
  }

  const catOrder = ["arsitektur", "interior", "kontraktor", "developer", "wo", "vf"];
  listEl.innerHTML = state.archives.map(arch => {
    const isAuto = arch.type === "auto";
    const bd = arch.breakdown || {};
    const chips = catOrder
      .filter(k => (bd[k] || 0) > 0)
      .map(k => `<span class="archive-cat-chip">${escapeHtml(CATEGORY_META[k].shortTitle)}: <strong>${bd[k]}</strong></span>`)
      .join("");

    return `
      <div class="history-card">
        <div class="hc-top">
          <div class="hc-studio">${escapeHtml(arch.label)}</div>
          <div class="hc-badges-wrap">
            <span class="hc-badge ${isAuto ? "vfwo" : "hot"}">${isAuto ? "AUTO TGL 24" : "MANUAL"}</span>
            <span class="hc-badge">${arch.count} prospek</span>
          </div>
        </div>
        <div class="hc-meta">Diarsipkan pada ${escapeHtml(arch.archivedAt || "-")} WIB</div>
        ${chips ? `<div class="archive-cat-chips">${chips}</div>` : ""}
        <div class="hc-actions">
          <button type="button" class="btn-primary" style="padding: 8px 14px; font-size: 12px;" onclick="downloadArchiveJSON('${escapeHtml(arch.id)}')">⬇ JSON</button>
          <button type="button" class="btn-secondary" style="padding: 8px 14px; font-size: 12px;" onclick="downloadArchiveCSV('${escapeHtml(arch.id)}')">⬇ CSV</button>
          <button type="button" class="btn-secondary" style="padding: 8px 13px; font-size: 12px;" onclick="restoreArchiveToActive('${escapeHtml(arch.id)}')">↺ Restore</button>
          <button type="button" class="btn-secondary btn-danger" style="padding: 8px 13px; font-size: 12px;" onclick="deleteArchive('${escapeHtml(arch.id)}')">Hapus</button>
        </div>
      </div>
    `;
  }).join("");
}

function openCategoryHistory(catKey) {
  const meta = CATEGORY_META[catKey] || CATEGORY_META.arsitektur;
  state.activeCategoryHistory = meta.key;
  state.catPipelineFilter = "all";

  toggleNavDrawer(false);
  closeHistoryDetail();

  document.querySelectorAll(".view-panel").forEach(el => el.classList.remove("active"));
  document.querySelectorAll(".drawer-item").forEach(el => el.classList.remove("active"));

  document.getElementById("view-category-history").classList.add("active");
  const navBtn = document.querySelector(`.drawer-item[data-view="cat-${meta.key}"]`);
  if (navBtn) navBtn.classList.add("active");

  document.getElementById("cat-hist-kicker").textContent = `RIWAYAT KATEGORI • ${meta.shortTitle.toUpperCase()}`;
  document.getElementById("cat-hist-title").textContent = `Riwayat ${meta.shortTitle}`;
  document.getElementById("cat-hist-sub").textContent = meta.subtitle;

  document.querySelectorAll("#cat-pipeline-pills .filter-pill").forEach(b => {
    b.classList.toggle("active", b.dataset.filter === "all");
  });

  renderCategoryHistoryList();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function quickCreateForActiveCategory() {
  const cat = state.activeCategoryHistory || "arsitektur";
  if (["arsitektur", "kontraktor", "developer"].includes(cat)) {
    openPipelineCreator("arsitektur");
    const btn = document.querySelector(`#arsitektur-subtype-grid .choice-btn[data-value="${cat}"]`);
    if (btn) selectArsitekturSubtype(cat, btn);
    return;
  }
  switchView("closing-cepat");
  const targetBtn = document.querySelector(`#cc-category-grid .choice-btn[data-value="${cat}"]`);
  if (targetBtn) selectCcCategory(cat, targetBtn);
}

function openPipelineCreator(pipeline) {
  toggleNavDrawer(false);
  closeHistoryDetail();
  document.querySelectorAll(".view-panel").forEach(el => el.classList.remove("active"));
  document.querySelectorAll(".drawer-item").forEach(el => el.classList.remove("active"));

  document.getElementById("view-create").classList.add("active");
  const navKey = pipeline === "vfwo" ? "create-vfwo" : "create-arsitektur";
  const activeBtn = document.querySelector(`.drawer-item[data-view="${navKey}"]`);
  if (activeBtn) activeBtn.classList.add("active");

  setActivePipeline(pipeline);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setActivePipeline(pipeline) {
  state.activePipeline = pipeline;
  const isVfwo = pipeline === "vfwo";

  document.getElementById("tab-pipe-arsitektur").classList.toggle("active", !isVfwo);
  document.getElementById("tab-pipe-vfwo").classList.toggle("active", isVfwo);

  document.getElementById("arsitektur-subtype-group").style.display = isVfwo ? "none" : "block";
  document.getElementById("vfwo-subtype-group").style.display = isVfwo ? "block" : "none";
  document.getElementById("arsitektur-post-fields").style.display = isVfwo ? "none" : "block";
  document.getElementById("vfwo-extra-fields").style.display = isVfwo ? "block" : "none";

  if (isVfwo) {
    const demoInput = document.getElementById("input-vfwo-demo");
    if (demoInput) demoInput.value = getSavedDemoBySubtype(state.vfwoSubtype);
  }

  document.getElementById("create-kicker").textContent = isVfwo
    ? "FAST-CASH PIPELINE • RP800.000"
    : "AGENCY PIPELINE • 5 BUBBLE SOFT";
  document.getElementById("create-heading").textContent = isVfwo ? "VF / WO Pipeline" : "High-Ticket Pipeline";
  document.getElementById("create-sub").textContent = isVfwo
    ? "Penawaran landing page & katalog kilat 24-48 jam (4 Bubble, tombol Kirim WA aktif)."
    : "Render penuh 5 Bubble soft non-sales (Sapaan, Observasi+Solusi+Transisi, Demo+Tanya, Harga Resmi, Follow Up).";

  document.getElementById("label-target-name").textContent = isVfwo
    ? "Nama Wedding Organizer / Vendor Furniture"
    : "Nama Biro Arsitektur / Interior / Kontraktor / Developer";
  document.getElementById("input-biro").placeholder = isVfwo
    ? "Contoh: Lentera Wedding Organizer atau KayuJati Furniture"
    : "Contoh: Natabumi Studio / PT Putra Bangun Indah";
  document.getElementById("label-study-case").textContent = isVfwo
    ? "Study Case (Pilih Template Bubble 2)"
    : "Study Case (Diagnosa & Solusi Bubble 2)";
  document.getElementById("label-website").textContent = isVfwo
    ? "Link Website / Linktree Target (Opsional)"
    : "Link Website / Domain Target (Jika Ada)";
  document.getElementById("input-website").placeholder = isVfwo
    ? "Contoh: linktr.ee/lenterawo (kosongkan jika tidak ada)"
    : "Contoh: natabumistudio.com";

  const genBtn = document.getElementById("btn-generate-standard");
  if (genBtn) genBtn.textContent = isVfwo ? "Create Chat & Render 4 Bubbles" : "Create Chat & Render 5 Bubbles";

  const outTitle = document.getElementById("generated-output-title");
  if (outTitle) outTitle.textContent = isVfwo ? "Hasil Render Chat (4 Bubble Kilat)" : "Hasil Render Chat (5 Bubble Lengkap)";

  document.getElementById("generated-output-wrapper").style.display = "none";
  ensureSelectedTemplateForPipeline();
  renderStudyCaseChoices();
}

function selectArsitekturSubtype(val, btnEl) {
  state.arsitekturSubtype = val;
  document.querySelectorAll("#arsitektur-subtype-grid .choice-btn").forEach(b => b.classList.remove("selected"));
  btnEl.classList.add("selected");
}

function selectVfwoSubtype(val, btnEl) {
  state.vfwoSubtype = val;
  document.querySelectorAll("#vfwo-subtype-grid .choice-btn").forEach(b => b.classList.remove("selected"));
  btnEl.classList.add("selected");
  const demoInput = document.getElementById("input-vfwo-demo");
  if (demoInput) demoInput.value = getSavedDemoBySubtype(val);
}

function ensureSelectedTemplateForPipeline() {
  const matching = state.templates.filter(t => (t.pipeline || "arsitektur") === state.activePipeline);
  if (matching.length > 0 && !matching.some(t => t.id === state.selectedTemplateId)) {
    state.selectedTemplateId = matching[0].id;
  }
}

/* ================= CLOSING CEPAT CONTROLS & DIAGNOSIS 1-KLIK ================= */
function isLowTicketCcCategory(cat) {
  return cat === "wo" || cat === "vf";
}

function normalizeCcDiagId(rawId) {
  const id = String(rawId || "").trim() || "no_link";
  if (typeof LOW_TICKET_DIAGNOSIS_ALIASES !== "undefined" && LOW_TICKET_DIAGNOSIS_ALIASES[id]) {
    return LOW_TICKET_DIAGNOSIS_ALIASES[id];
  }
  return id;
}

function syncCcConditionUI() {
  const cat = state.ccCategory || "wo";
  const isLow = isLowTicketCcCategory(cat);
  const diagGroup = document.getElementById("cc-diagnosis-group");
  const condGroup = document.getElementById("cc-condition-group");

  if (diagGroup) diagGroup.style.display = isLow ? "block" : "none";
  if (condGroup) condGroup.style.display = isLow ? "none" : "block";

  if (isLow) {
    renderCcDiagnosisChoices();
  }
}

function renderCcDiagnosisChoices() {
  const grid = document.getElementById("cc-diagnosis-grid");
  if (!grid) return;

  const cat = isLowTicketCcCategory(state.ccCategory) ? state.ccCategory : "wo";
  const presets = (typeof getLowTicketDiagnosisPresets === "function")
    ? getLowTicketDiagnosisPresets(cat)
    : [];
  const allOptions = [
    ...presets.map(p => ({ id: p.id, label: p.label })),
    { id: "followup", label: "Follow-Up Chat Kemarin" }
  ];

  let selected = normalizeCcDiagId(state.ccDiagnosis || "no_link");
  if (!allOptions.some(opt => opt.id === selected)) {
    selected = "no_link";
    state.ccDiagnosis = "no_link";
  }

  grid.innerHTML = allOptions.map(opt => `
    <button type="button"
      class="choice-btn ${opt.id === selected ? "selected" : ""}"
      data-diag="${escapeHtml(opt.id)}"
      onclick="selectCcDiagnosis('${escapeHtml(opt.id)}', this)">
      ${escapeHtml(opt.label)}
    </button>
  `).join("");

  updateCcDiagnosisPreview();
}

function updateCcDiagnosisPreview() {
  const previewEl = document.getElementById("cc-diagnosis-preview");
  if (!previewEl) return;

  const cat = isLowTicketCcCategory(state.ccCategory) ? state.ccCategory : "wo";
  const diagId = normalizeCcDiagId(state.ccDiagnosis || "no_link");
  const bizInput = document.getElementById("cc-input-biro");
  const bizName = (bizInput && bizInput.value.trim()) || (cat === "vf" ? "nama usaha" : "nama WO");

  if (diagId === "followup") {
    previewEl.innerHTML = `<span class="diag-preview-label">Preview Mode Follow-Up</span>Menyusulkan link contoh tampilan konsep yang sempat disampaikan kemarin (tetap mendukung toggle Admin / Owner).`;
    return;
  }

  const clause = (typeof resolveLowTicketDiagnosis === "function")
    ? resolveLowTicketDiagnosis(diagId, { biro: bizName, vfwoSubtype: cat }, cat)
    : "";

  previewEl.innerHTML = `<span class="diag-preview-label">Preview Diagnosis di Bubble 2 Admin</span>sempat lihat IG ${escapeHtml(bizName)}, <strong>${escapeHtml(clause)}</strong>.`;
}

function selectCcDiagnosis(diagId, btnEl) {
  state.ccDiagnosis = normalizeCcDiagId(diagId);
  document.querySelectorAll("#cc-diagnosis-grid .choice-btn").forEach(b => b.classList.remove("selected"));
  if (btnEl) btnEl.classList.add("selected");
  updateCcDiagnosisPreview();
}

function selectCcCategory(val, btnEl) {
  state.ccCategory = val;
  document.querySelectorAll("#cc-category-grid .choice-btn").forEach(b => b.classList.remove("selected"));
  if (btnEl) btnEl.classList.add("selected");
  syncCcConditionUI();
}

function selectCcTime(val, btnEl) {
  state.ccTime = val;
  document.querySelectorAll("#cc-time-grid .choice-btn").forEach(b => b.classList.remove("selected"));
  if (btnEl) btnEl.classList.add("selected");
}

function selectCcCondition(val, btnEl) {
  state.ccCondition = val;
  document.querySelectorAll("#cc-condition-grid .choice-btn").forEach(b => b.classList.remove("selected"));
  if (btnEl) btnEl.classList.add("selected");
}

function getCcConditionLabel(cond, cat) {
  const norm = normalizeCcDiagId(cond);
  if (norm === "followup") return "Follow-Up Chat Kemarin (Menyusulkan Contoh)";

  if (isLowTicketCcCategory(cat) && typeof getLowTicketDiagnosisPresets === "function") {
    const match = getLowTicketDiagnosisPresets(cat).find(p => p.id === norm || p.rawTemplateId === norm);
    if (match) return `Diagnosis: ${match.label}`;
  }

  const map = {
    noweb: "Prospek Baru — Belum Ada Website (Hanya WA)",
    no_link: "Prospek Baru — Belum Ada Website (Hanya WA)",
    bio_wa: "Diagnosis: Bio ke WA",
    linktree: "Diagnosis: Linktree / Biolink",
    biolink: "Prospek Baru — Pakai Linktree / Link.id / Desty / Beacons",
    ig_only: "Diagnosis: IG Only (Scroll)",
    sorotan_penuh: "Diagnosis: Sorotan Penuh",
    canva: "Prospek Baru — Pricelist Masih Canva.com / PDF",
    carrd: "Prospek Baru — Masih Carrd.co / Google Maps"
  };
  return map[norm] || "Direct Demo Drop";
}

function generateClosingCepatChat() {
  const biro = document.getElementById("cc-input-biro").value.trim();
  const rawWa = document.getElementById("cc-input-wa").value.trim();
  const rawIg = document.getElementById("cc-input-ig").value.trim();
  const ccContact = document.getElementById("cc-input-contact").value.trim();

  if (!biro) {
    alert("Isi Nama Usaha / Biro Target terlebih dahulu.");
    return;
  }

  const nowMs = Date.now();
  const waNumber = normalizeWaNumber(rawWa);
  const igUrl = normalizeIgUrl(rawIg);
  const cat = state.ccCategory || "wo";
  const isLow = isLowTicketCcCategory(cat);
  const chosenCond = isLow
    ? normalizeCcDiagId(state.ccDiagnosis || "no_link")
    : (state.ccCondition || "noweb");
  const condLabel = getCcConditionLabel(chosenCond, cat);

  const entry = {
    id: "chat_" + nowMs,
    createdAtMs: nowMs,
    pipeline: "closing-cepat",
    category: cat,
    ccCategory: cat,
    ccCondition: chosenCond,
    ccDiagnosis: isLow ? chosenCond : "",
    ccTargetRole: "admin",
    ccOwnerName: "",
    ccContact,
    waNumber,
    igUrl,
    biro,
    time: state.ccTime,
    studyCaseLabel: condLabel,
    sentBubbles: {},
    createdAt: new Date(nowMs).toLocaleString("id-ID", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })
  };

  state.history.unshift(entry);
  persistState();

  const bubbles = buildClosingCepatBubbles(entry);
  renderBubblesToContainer("cc-bubbles-output", bubbles, entry.id);
  document.getElementById("cc-rendered-badge").textContent = waNumber ? `${biro} • WA Siap` : `${biro} • Tersimpan`;
  document.getElementById("cc-output-wrapper").style.display = "block";

  document.getElementById("cc-input-biro").value = "";
  document.getElementById("cc-input-wa").value = "";
  document.getElementById("cc-input-ig").value = "";
  document.getElementById("cc-input-contact").value = "";
  updateCcDiagnosisPreview();
  document.getElementById("cc-output-wrapper").scrollIntoView({ behavior: "smooth" });
}

/* ================= MODAL OPSIONAL NAMA OWNER & TOGGLE ADMIN/OWNER ================= */
function selectOwnerPrefix(prefix, btnEl) {
  _ownerModalCtx.prefix = prefix === "bu" ? "bu" : "pak";
  document.querySelectorAll("#owner-name-modal .owner-prefix-chip").forEach(b => {
    b.classList.toggle("active", b === btnEl);
  });
}

function openOwnerNameModal(bizName, currentOwnerName, onDone) {
  const modal = document.getElementById("owner-name-modal");
  const bizEl = document.getElementById("owner-modal-biz-name");
  const inputEl = document.getElementById("owner-modal-input");
  if (!modal || !inputEl) return;

  const rawExisting = String(currentOwnerName || "").trim();
  const isBu = /^(bu|ibu)\b/i.test(rawExisting);
  _ownerModalCtx.prefix = isBu ? "bu" : "pak";
  _ownerModalCtx.onDone = onDone;

  modal.querySelectorAll(".owner-prefix-chip").forEach(b => {
    b.classList.toggle("active", b.dataset.prefix === _ownerModalCtx.prefix);
  });

  if (bizEl) bizEl.textContent = bizName || "nama usaha";
  inputEl.value = rawExisting.replace(/^(pak|bapak|bu|ibu)\s+/i, "").trim();

  modal.hidden = false;
  setTimeout(() => { inputEl.focus(); }, 40);
}

function closeOwnerNameModal() {
  const modal = document.getElementById("owner-name-modal");
  if (modal) modal.hidden = true;
  _ownerModalCtx.onDone = null;
}

function handleOwnerModalBackdrop(e) {
  if (e.target.id === "owner-name-modal") {
    closeOwnerNameModal();
  }
}

function submitOwnerNameModal(mode) {
  const inputEl = document.getElementById("owner-modal-input");
  const rawVal = inputEl ? inputEl.value.trim() : "";
  let finalOwnerName = "";

  if (mode === "confirm" && rawVal) {
    finalOwnerName = /^(pak|bapak|bu|ibu|mas|mbak|kak|bang|ko|ci|om|tante)\b/i.test(rawVal)
      ? rawVal
      : `${_ownerModalCtx.prefix} ${rawVal}`;
  }

  const cb = _ownerModalCtx.onDone;
  closeOwnerNameModal();
  if (typeof cb === "function") cb(mode, finalOwnerName);
}

function applyRoleToEntry(item, role, ownerName) {
  if (!item) return;
  const nextRole = role === "owner" ? "owner" : "admin";
  item.ccTargetRole = nextRole;
  if (nextRole === "owner") {
    item.ccOwnerName = ownerName || "";
  }

  const bubbles = buildOutreachBubbles(item);

  ["history-bubbles-output", "generated-bubbles-output", "cc-bubbles-output"].forEach(cid => {
    bubbles.forEach((b, idx) => {
      const cardEl = document.getElementById(`${cid}_card_${idx}`);
      if (!cardEl || cardEl.dataset.historyId !== item.id) return;

      const uid = `${cid}_b_${idx}`;
      const bodyEl = document.getElementById(uid);
      const tagEl = cardEl.querySelector(".bubble-tag");
      const activeText = (b.variants && b.variants[nextRole]) || b.text;

      BUBBLE_TEXT_MAP[uid] = activeText;
      if (b.variants) {
        BUBBLE_VARIANT_MAP[uid] = {
          admin: b.variants.admin,
          owner: b.variants.owner,
          titleAdmin: (b.titles && b.titles.admin) || b.title,
          titleOwner: (b.titles && b.titles.owner) || b.title
        };
      }

      if (bodyEl) {
        const adminPane = bodyEl.querySelector('.bubble-variant-pane[data-role="admin"]');
        const ownerPane = bodyEl.querySelector('.bubble-variant-pane[data-role="owner"]');
        if (adminPane && b.variants) {
          adminPane.textContent = b.variants.admin;
          adminPane.hidden = nextRole !== "admin";
        }
        if (ownerPane && b.variants) {
          ownerPane.textContent = b.variants.owner;
          ownerPane.hidden = nextRole !== "owner";
        }
      }

      if (tagEl) {
        tagEl.textContent = (b.titles && b.titles[nextRole]) || b.title;
      }

      cardEl.dataset.activeRole = nextRole;
      cardEl.querySelectorAll(".role-toggle-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.role === nextRole);
      });
    });
  });

  persistState();
}

function onClickBubbleRoleToggle(historyId, targetRole) {
  const item = state.history.find(h => h.id === historyId);
  if (!item) return;

  if (targetRole === "admin") {
    applyRoleToEntry(item, "admin", item.ccOwnerName || "");
    return;
  }

  openOwnerNameModal(item.biro, item.ccOwnerName || "", (mode, finalOwnerName) => {
    applyRoleToEntry(item, "owner", mode === "skip" ? "" : finalOwnerName);
  });
}

function getActiveBubbleText(uid) {
  if (BUBBLE_TEXT_MAP[uid]) return BUBBLE_TEXT_MAP[uid];
  const bodyEl = document.getElementById(uid);
  if (!bodyEl) return "";
  const visiblePane = bodyEl.querySelector(".bubble-variant-pane:not([hidden])");
  return visiblePane ? visiblePane.textContent : bodyEl.textContent;
}

/* ================= STANDARD PIPELINE CONTROLS ================= */
function selectTime(val, btnEl) {
  state.selectedTime = val;
  document.querySelectorAll("#time-choice-grid .choice-btn").forEach(b => b.classList.remove("selected"));
  btnEl.classList.add("selected");
}

function selectStudyCase(id) {
  state.selectedTemplateId = id;
  renderStudyCaseChoices();
}

function renderStudyCaseChoices() {
  const grid = document.getElementById("studycase-choice-grid");
  if (!grid) return;
  const filtered = state.templates.filter(t => (t.pipeline || "arsitektur") === state.activePipeline);
  grid.innerHTML = filtered.map(tpl => `
    <button type="button"
      class="choice-btn ${tpl.id === state.selectedTemplateId ? "selected" : ""}"
      onclick="selectStudyCase('${tpl.id}')">
      ${escapeHtml(tpl.label)}
    </button>
  `).join("");
}

function generateAndSaveChat() {
  const biro = document.getElementById("input-biro").value.trim();
  const rawWa = document.getElementById("input-wa").value.trim();
  const rawIg = document.getElementById("input-ig").value.trim();
  const website = sanitizeDomain(document.getElementById("input-website").value);
  const isVfwo = state.activePipeline === "vfwo";

  const postDate = document.getElementById("input-post-date").value.trim();
  const postTopic = document.getElementById("input-post-topic").value.trim();
  const vfwoDetail = document.getElementById("input-vfwo-detail").value.trim();
  const vfwoDemo = (document.getElementById("input-vfwo-demo").value.trim() || getSavedDemoBySubtype(state.vfwoSubtype));

  if (!biro) {
    alert(isVfwo ? "Isi Nama Wedding Organizer / Vendor Furniture terlebih dahulu." : "Isi Nama Target terlebih dahulu.");
    return;
  }

  if (!isVfwo && (!postDate || !postTopic)) {
    alert("Lengkapi Tanggal/Jam Postingan dan Isi Postingan yang dibahas terlebih dahulu.");
    return;
  }

  const nowMs = Date.now();
  const matchingTemplates = state.templates.filter(t => (t.pipeline || "arsitektur") === state.activePipeline);
  const tplObj = state.templates.find(t => t.id === state.selectedTemplateId) || matchingTemplates[0];
  const assignedCategory = isVfwo ? state.vfwoSubtype : state.arsitekturSubtype;

  const entry = {
    id: "chat_" + nowMs,
    createdAtMs: nowMs,
    pipeline: state.activePipeline,
    category: assignedCategory,
    arsitekturSubtype: state.arsitekturSubtype,
    vfwoSubtype: state.vfwoSubtype,
    waNumber: normalizeWaNumber(rawWa),
    igUrl: normalizeIgUrl(rawIg),
    biro,
    time: state.selectedTime,
    templateId: tplObj.id,
    studyCaseLabel: tplObj.label,
    website,
    postDate,
    postTopic,
    vfwoDetail,
    vfwoDemo,
    sentBubbles: {},
    createdAt: new Date(nowMs).toLocaleString("id-ID", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })
  };

  state.history.unshift(entry);
  persistState();

  const bubbles = buildOutreachBubbles(entry);
  renderBubblesToContainer("generated-bubbles-output", bubbles, entry.id);
  document.getElementById("rendered-label-badge").textContent = entry.waNumber ? `${biro} • WA Siap` : `${biro} • Tersimpan`;
  document.getElementById("generated-output-wrapper").style.display = "block";

  document.getElementById("input-biro").value = "";
  document.getElementById("input-wa").value = "";
  document.getElementById("input-ig").value = "";
  document.getElementById("input-website").value = "";
  document.getElementById("input-post-date").value = "";
  document.getElementById("input-post-topic").value = "";
  document.getElementById("input-vfwo-detail").value = "";

  document.getElementById("generated-output-wrapper").scrollIntoView({ behavior: "smooth" });
}

/* ================= BUBBLE RENDERER + CENTANG PROGRESS TRACKER ================= */
function markBubbleSent(historyId, bubbleIdx, forcedState = true) {
  if (!historyId) return;
  const idx = state.history.findIndex(h => h.id === historyId);
  if (idx === -1) return;

  if (!state.history[idx].sentBubbles || typeof state.history[idx].sentBubbles !== "object") {
    state.history[idx].sentBubbles = {};
  }

  state.history[idx].sentBubbles[bubbleIdx] = forcedState;
  persistState();

  ["history-bubbles-output", "generated-bubbles-output", "cc-bubbles-output"].forEach(cid => {
    const cardEl = document.getElementById(`${cid}_card_${bubbleIdx}`);
    const checkBtn = document.getElementById(`${cid}_chk_${bubbleIdx}`);
    if (cardEl && cardEl.dataset.historyId === historyId) {
      cardEl.classList.toggle("bubble-sent", forcedState);
      if (checkBtn) {
        checkBtn.classList.toggle("checked", forcedState);
        checkBtn.textContent = forcedState ? "☑ Terkirim" : "☐ Belum";
      }
    }
  });
}

function toggleBubbleSentManual(historyId, bubbleIdx) {
  if (!historyId) return;
  const item = state.history.find(h => h.id === historyId);
  if (!item) return;
  const current = Boolean(item.sentBubbles && item.sentBubbles[bubbleIdx]);
  markBubbleSent(historyId, bubbleIdx, !current);
}

function renderBubblesToContainer(containerId, bubbles, historyId = "") {
  const box = document.getElementById(containerId);
  if (!box) return;

  const histItem = historyId ? state.history.find(h => h.id === historyId) : null;
  const sentMap = (histItem && histItem.sentBubbles) ? histItem.sentBubbles : {};

  box.innerHTML = bubbles.map((b, idx) => {
    const uid = `${containerId}_b_${idx}`;
    const cardId = `${containerId}_card_${idx}`;
    const chkId = `${containerId}_chk_${idx}`;
    const isSent = Boolean(sentMap[idx]);
    const isBlocked = Boolean(b.blockReason);
    const hasToggle = Boolean(b.hasRoleToggle && b.variants && typeof b.variants.admin === "string" && typeof b.variants.owner === "string" && historyId);
    const activeRole = b.defaultRole === "owner" ? "owner" : "admin";
    const activeText = hasToggle ? b.variants[activeRole] : b.text;
    const activeTitle = hasToggle && b.titles ? (b.titles[activeRole] || b.title) : b.title;

    BUBBLE_TEXT_MAP[uid] = activeText;
    if (hasToggle) {
      BUBBLE_VARIANT_MAP[uid] = {
        admin: b.variants.admin,
        owner: b.variants.owner,
        titleAdmin: (b.titles && b.titles.admin) || b.title,
        titleOwner: (b.titles && b.titles.owner) || b.title
      };
    }

    const roleToggleHtml = hasToggle
      ? `<div class="role-toggle-group" role="group" aria-label="Pilih target penerima"><button type="button" class="role-toggle-btn ${activeRole === "admin" ? "active" : ""}" data-role="admin" onclick="onClickBubbleRoleToggle('${escapeHtml(historyId)}', 'admin')">Admin</button><button type="button" class="role-toggle-btn ${activeRole === "owner" ? "active" : ""}" data-role="owner" onclick="onClickBubbleRoleToggle('${escapeHtml(historyId)}', 'owner')">Owner</button></div>`
      : "";

    const checkBtnHtml = historyId
      ? `<button type="button" id="${chkId}" class="bubble-check-btn ${isSent ? "checked" : ""}" onclick="toggleBubbleSentManual('${escapeHtml(historyId)}', ${idx})" title="Klik untuk ubah status terkirim">${isSent ? "☑ Terkirim" : "☐ Belum"}</button>`
      : "";

    const copyBtnHtml = isBlocked
      ? `<button type="button" class="copy-btn" disabled title="${escapeHtml(b.blockReason)}">🔒 Demo Belum Ada</button>`
      : `<button type="button" class="copy-btn" onclick="copyBubbleText('${uid}', this, '${escapeHtml(historyId)}', ${idx})">Copy Text</button>`;

    const waBtnHtml = b.waNumber
      ? (isBlocked
          ? `<button type="button" class="btn-wa compact" disabled title="${escapeHtml(b.blockReason)}">🔒 WA Diblokir</button>`
          : `<button type="button" class="btn-wa compact" onclick="openWhatsAppDirect('${escapeHtml(b.waNumber)}', '${uid}', this, '${escapeHtml(historyId)}', ${idx})">💬 Kirim WA</button>`)
      : "";

    /* Dual-render: kedua varian Admin & Owner langsung terpasang di DOM tanpa baris kosong ekstra */
    const bodyHtml = hasToggle
      ? `<div class="bubble-body is-dual" id="${uid}"><div class="bubble-variant-pane" data-role="admin"${activeRole === "admin" ? "" : " hidden"}>${escapeHtml(b.variants.admin)}</div><div class="bubble-variant-pane" data-role="owner"${activeRole === "owner" ? "" : " hidden"}>${escapeHtml(b.variants.owner)}</div></div>`
      : `<div class="bubble-body" id="${uid}">${escapeHtml(activeText)}</div>`;

    return `
      <div id="${cardId}" data-history-id="${escapeHtml(historyId)}" data-active-role="${activeRole}" class="bubble-card ${b.highlight ? "highlight-bubble" : ""} ${isSent ? "bubble-sent" : ""}">
        <div class="bubble-head">
          <span class="bubble-tag">${escapeHtml(activeTitle)}</span>
          <div class="bubble-actions">
            ${roleToggleHtml}
            ${checkBtnHtml}
            ${copyBtnHtml}
            ${waBtnHtml}
          </div>
        </div>
        ${bodyHtml}
      </div>
    `;
  }).join("");
}

/* ================= COPY & DIRECT WHATSAPP LAUNCHER ================= */
function syncTextareaCopy(text) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.top = "0";
  ta.style.left = "-9999px";
  ta.style.fontSize = "16px";
  document.body.appendChild(ta);

  ta.focus();
  ta.select();
  ta.setSelectionRange(0, text.length);

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch (e) {
    copied = false;
  }
  document.body.removeChild(ta);
  return copied;
}

function animateCopiedButton(btn, labelText = "✓ Copied") {
  if (!btn) return;
  if (!btn.dataset.origLabel) {
    btn.dataset.origLabel = btn.textContent.trim();
  }
  btn.classList.add("copied");
  btn.textContent = labelText;
  clearTimeout(btn._copyTimer);
  btn._copyTimer = setTimeout(() => {
    btn.classList.remove("copied");
    btn.textContent = btn.dataset.origLabel;
  }, 1600);
}

function copyBubbleText(uid, btn, historyId = "", bubbleIdx = 0) {
  const text = getActiveBubbleText(uid);
  if (!text) return;

  if (historyId) {
    markBubbleSent(historyId, bubbleIdx, true);
  }

  if (syncTextareaCopy(text)) {
    animateCopiedButton(btn);
    return;
  }

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text)
      .then(() => animateCopiedButton(btn))
      .catch(() => alert("Browser memblokir salin otomatis. Tahan teks di dalam kotak untuk menyalin manual."));
  } else {
    alert("Browser memblokir salin otomatis. Tahan teks di dalam kotak untuk menyalin manual.");
  }
}

function launchWaUrl(waNumber, messageText) {
  const cleanWa = normalizeWaNumber(waNumber);
  if (!cleanWa) {
    alert("Nomor WhatsApp belum diisi untuk prospek ini.");
    return;
  }
  syncTextareaCopy(messageText);
  const waUrl = `https://wa.me/${cleanWa}?text=${encodeURIComponent(messageText)}`;
  const popup = window.open(waUrl, "_blank", "noopener");
  if (!popup) {
    window.location.href = waUrl;
  }
}

function openWhatsAppDirect(waNumber, uid, btn, historyId = "", bubbleIdx = 0) {
  const text = getActiveBubbleText(uid);
  if (!text) return;
  if (historyId) {
    markBubbleSent(historyId, bubbleIdx, true);
  }
  animateCopiedButton(btn, "✓ Membuka WA");
  launchWaUrl(waNumber, text);
}

function quickSendWaFromCard(id) {
  const item = state.history.find(h => h.id === id);
  if (!item || !item.waNumber) return;

  const bubbles = buildOutreachBubbles(item);
  const isFollowup = item.pipeline === "closing-cepat" && (item.ccDiagnosis === "followup" || item.ccCondition === "followup");
  const primaryIdx = isFollowup ? 1 : 0;
  const primaryBubble = bubbles[primaryIdx];

  if (primaryBubble && primaryBubble.blockReason) {
    alert(primaryBubble.blockReason);
    return;
  }

  markBubbleSent(id, primaryIdx, true);
  openHistoryDetail(id);
  if (primaryBubble && primaryBubble.text) {
    launchWaUrl(item.waNumber, primaryBubble.text);
  }
}

function copySqlSnippet(btn) {
  const sql = document.getElementById("sb-sql-snippet").textContent;
  if (syncTextareaCopy(sql)) {
    animateCopiedButton(btn);
  }
}

/* ================= OVERVIEW & CATEGORY HISTORY RENDERER ================= */
function updateOverviewAndMenuCounts() {
  document.getElementById("stat-total-chats").textContent = state.history.length;
  document.getElementById("stat-total-templates").textContent = state.templates.length;

  const navArch = document.getElementById("nav-count-archives");
  if (navArch) navArch.textContent = (state.archives || []).length;

  ["arsitektur", "interior", "kontraktor", "developer", "wo", "vf"].forEach(catKey => {
    const items = state.history.filter(item => getItemCategory(item) === catKey);
    const waReadyCount = items.filter(item => Boolean(normalizeWaNumber(item.waNumber))).length;

    const navBadge = document.getElementById(`nav-count-${catKey}`);
    if (navBadge) navBadge.textContent = items.length;

    const cardCount = document.getElementById(`card-count-${catKey}`);
    if (cardCount) cardCount.textContent = `${items.length} chat`;

    const cardWa = document.getElementById(`card-wa-${catKey}`);
    if (cardWa) cardWa.textContent = `${waReadyCount} WA`;
  });
}

function setCategoryPipeFilter(filter, btnEl) {
  state.catPipelineFilter = filter;
  document.querySelectorAll("#cat-pipeline-pills .filter-pill").forEach(b => b.classList.remove("active"));
  btnEl.classList.add("active");
  renderCategoryHistoryList();
}

function buildProgressStripHtml(item, totalBubbles) {
  const sentMap = (item && item.sentBubbles) ? item.sentBubbles : {};
  let sentCount = 0;
  const pills = [];

  for (let i = 0; i < totalBubbles; i++) {
    const isSent = Boolean(sentMap[i]);
    if (isSent) sentCount++;
    pills.push(`<span class="b-step-pill ${isSent ? "sent" : ""}">${isSent ? "✓ " : ""}B${i + 1}</span>`);
  }

  return `
    <div class="hc-progress-strip">
      <span class="hc-progress-label">Progress:</span>
      ${pills.join("")}
      <span class="hc-progress-ratio">${sentCount}/${totalBubbles}</span>
    </div>
  `;
}

function renderCategoryHistoryList() {
  const list = document.getElementById("category-history-list");
  if (!list) return;

  const targetCat = state.activeCategoryHistory || "arsitektur";
  const meta = CATEGORY_META[targetCat] || CATEGORY_META.arsitektur;

  const filteredHistory = state.history.filter(item => {
    if (getItemCategory(item) !== targetCat) return false;
    const pipe = item.pipeline || "arsitektur";
    if (state.catPipelineFilter === "all") return true;
    return pipe === state.catPipelineFilter;
  });

  if (filteredHistory.length === 0) {
    list.innerHTML = `<div class="empty-state">Belum ada riwayat chat pada kategori <strong>${escapeHtml(meta.shortTitle)}</strong> di siklus aktif ini. Klik tombol <strong>+ Tambah Target</strong> di kanan atas untuk membuat draf baru.</div>`;
    return;
  }

  list.innerHTML = filteredHistory.map(item => {
    const pipe = item.pipeline || "arsitektur";
    const isClosingCepat = pipe === "closing-cepat";
    const isVfwo = pipe === "vfwo";
    const itemCat = getItemCategory(item);
    const totalBubbles = getItemTotalBubbles(item);
    const waClean = normalizeWaNumber(item.waNumber || "");
    const igHref = normalizeIgUrl(item.igUrl || "");
    const igLabel = formatIgHandle(item.igUrl || "");

    let pipeBadge = `<span class="hc-badge">High-Ticket (5 Bubble)</span>`;
    if (isClosingCepat) pipeBadge = `<span class="hc-badge hot">Closing Cepat</span>`;
    else if (isVfwo) pipeBadge = `<span class="hc-badge vfwo">VF / WO Kilat</span>`;

    const roleBadge = (isClosingCepat && isLowTicketCcCategory(itemCat))
      ? (item.ccTargetRole === "owner"
          ? `<span class="hc-badge gold">Owner${item.ccOwnerName ? ": " + escapeHtml(item.ccOwnerName) : ""}</span>`
          : `<span class="hc-badge">Admin</span>`)
      : "";

    const waBadge = waClean
      ? `<span class="hc-badge vfwo">WA: +${escapeHtml(waClean)}</span>`
      : "";

    const igBadge = igLabel
      ? `<span class="hc-badge ig">IG: ${escapeHtml(igLabel)}</span>`
      : "";

    let metaLine = "";
    if (isClosingCepat) {
      metaLine = `${meta.fullTitle}${item.ccContact ? " • " + escapeHtml(item.ccContact) : ""} • Dibuat ${escapeHtml(item.createdAt)}`;
    } else if (isVfwo) {
      metaLine = `${meta.fullTitle}${item.vfwoDetail ? " • " + escapeHtml(item.vfwoDetail) : ""} • Dibuat ${escapeHtml(item.createdAt)}`;
    } else {
      metaLine = `${meta.fullTitle} • Post: ${escapeHtml(item.postDate)} (${escapeHtml(item.postTopic)}) • Dibuat ${escapeHtml(item.createdAt)}`;
    }

    const progressStrip = buildProgressStripHtml(item, totalBubbles);

    const quickWaBtn = waClean
      ? `<button type="button" class="btn-wa" onclick="quickSendWaFromCard('${item.id}')">💬 Kirim WA</button>`
      : "";

    const viewIgBtn = igHref
      ? `<a class="btn-ig" href="${escapeHtml(igHref)}" target="_blank" rel="noopener">📸 Lihat IG</a>`
      : "";

    return `
      <div class="history-card">
        <div class="hc-top">
          <div class="hc-studio">${escapeHtml(item.biro)}</div>
          <div class="hc-badges-wrap">
            ${pipeBadge}
            ${roleBadge}
            ${waBadge}
            ${igBadge}
            <span class="hc-badge">${escapeHtml(item.studyCaseLabel)}</span>
          </div>
        </div>
        <div class="hc-meta">${metaLine}</div>
        ${progressStrip}
        <div class="hc-actions">
          ${quickWaBtn}
          ${viewIgBtn}
          <button type="button" class="btn-secondary" onclick="openHistoryDetail('${item.id}')">Lihat ${totalBubbles} Bubble</button>
          <button type="button" class="btn-secondary btn-danger" onclick="deleteHistory('${item.id}')">Hapus</button>
        </div>
      </div>
    `;
  }).join("");
}

function openHistoryDetail(id) {
  const item = state.history.find(h => h.id === id);
  if (!item) return;

  state.activeDetailId = id;
  document.getElementById("detail-studio-heading").textContent = item.biro;
  document.getElementById("detail-studio-sub").textContent = `${item.studyCaseLabel} • ${item.createdAt}`;

  const waInput = document.getElementById("detail-wa-input");
  const igInput = document.getElementById("detail-ig-input");
  const igBtn = document.getElementById("detail-ig-link-btn");

  waInput.value = item.waNumber || "";
  igInput.value = item.igUrl || "";

  const igHref = normalizeIgUrl(item.igUrl || "");
  if (igHref) {
    igBtn.href = igHref;
    igBtn.style.display = "inline-flex";
  } else {
    igBtn.style.display = "none";
  }

  renderBubblesToContainer("history-bubbles-output", buildOutreachBubbles(item), item.id);

  const overlay = document.getElementById("history-overlay");
  overlay.classList.add("open");
  overlay.scrollTop = 0;
  document.body.style.overflow = "hidden";
}

function saveDetailContactInfo() {
  if (!state.activeDetailId) return;
  const idx = state.history.findIndex(h => h.id === state.activeDetailId);
  if (idx === -1) return;

  const rawWa = document.getElementById("detail-wa-input").value.trim();
  const rawIg = document.getElementById("detail-ig-input").value.trim();

  const normalizedWa = normalizeWaNumber(rawWa);
  const normalizedIg = normalizeIgUrl(rawIg);

  state.history[idx].waNumber = normalizedWa;
  state.history[idx].igUrl = normalizedIg;

  document.getElementById("detail-wa-input").value = normalizedWa;
  document.getElementById("detail-ig-input").value = normalizedIg;

  const igBtn = document.getElementById("detail-ig-link-btn");
  if (normalizedIg) {
    igBtn.href = normalizedIg;
    igBtn.style.display = "inline-flex";
  } else {
    igBtn.style.display = "none";
  }

  persistState();
  renderBubblesToContainer("history-bubbles-output", buildOutreachBubbles(state.history[idx]), state.history[idx].id);
  alert("Kontak WA & Instagram tersimpan! Tombol Kirim WA di semua bubble sudah diperbarui.");
}

function closeHistoryDetail() {
  const overlay = document.getElementById("history-overlay");
  if (!overlay) return;
  state.activeDetailId = null;
  overlay.classList.remove("open");
  document.body.style.overflow = "";
}

function handleOverlayBackdrop(e) {
  if (e.target.id === "history-overlay") {
    closeHistoryDetail();
  }
}

function deleteHistory(id) {
  if (!confirm("Hapus riwayat chat prospek ini?")) return;
  state.history = state.history.filter(h => h.id !== id);
  closeHistoryDetail();
  persistState();
}

/* ================= DEMO LINK MANAGER ================= */
function renderDemoLinksManager() {
  const box = document.getElementById("demo-links-form-list");
  if (!box) return;
  const order = ["arsitektur", "interior", "kontraktor", "developer", "wo", "vf"];
  box.innerHTML = order.map(catKey => {
    const meta = CATEGORY_META[catKey];
    const currentUrl = getDemoLink(catKey);
    const statusBadge = currentUrl
      ? `<span class="hc-badge vfwo">Aktif</span>`
      : `<span class="hc-badge" style="color:#F09898;border-color:rgba(223,102,102,0.38);">Belum Ada — Kirim Diblokir</span>`;
    return `
      <div class="form-card" style="margin-bottom:0;">
        <div class="hc-top" style="margin-bottom:10px;">
          <div class="hc-studio">${meta.icon} ${escapeHtml(meta.fullTitle)}</div>
          <div class="hc-badges-wrap">${statusBadge}</div>
        </div>
        <div class="form-group" style="margin-bottom:12px;">
          <input type="url" id="demo-input-${catKey}" class="form-input" value="${escapeHtml(currentUrl)}" placeholder="https://contoh-demo.vercel.app/" />
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn-primary" style="padding:9px 16px;" onclick="saveDemoLinkFromUI('${catKey}')">Simpan Link Demo</button>
          ${currentUrl ? `<a class="btn-secondary" href="${escapeHtml(currentUrl)}" target="_blank" rel="noopener">Buka Demo ↗</a>` : ""}
        </div>
      </div>
    `;
  }).join("");
}

function saveDemoLinkFromUI(catKey) {
  const input = document.getElementById(`demo-input-${catKey}`);
  if (!input) return;
  saveDemoLink(catKey, input.value.trim());
  renderDemoLinksManager();
  alert(`Link demo untuk ${CATEGORY_META[catKey].shortTitle} berhasil diperbarui!`);
}

/* ================= TEMPLATE CRUD ================= */
function selectTplPipeline(val, btnEl) {
  state.tplFormPipeline = val;
  document.querySelectorAll("#tpl-pipeline-grid .choice-btn").forEach(b => b.classList.remove("selected"));
  btnEl.classList.add("selected");
}

function insertToken(token) {
  const ta = document.getElementById("tpl-body");
  const start = ta.selectionStart;
  const end = ta.selectionEnd;
  ta.value = ta.value.substring(0, start) + token + ta.value.substring(end);
  ta.focus();
  ta.selectionStart = ta.selectionEnd = start + token.length;
}

function saveTemplate() {
  const editId = document.getElementById("edit-template-id").value;
  const label = document.getElementById("tpl-label").value.trim();
  const rawBody = document.getElementById("tpl-body").value.trim();

  if (!label || !rawBody) {
    alert("Isi Label Study Case dan Teks Template terlebih dahulu.");
    return;
  }

  const cleanBody = state.tplFormPipeline === "arsitektur"
    ? sanitizeArsitekturTemplateBody(rawBody)
    : rawBody;

  if (editId) {
    const idx = state.templates.findIndex(t => t.id === editId);
    if (idx !== -1) {
      state.templates[idx].pipeline = state.tplFormPipeline;
      state.templates[idx].label = label;
      state.templates[idx].body = cleanBody;
    }
  } else {
    const newTpl = { id: "tpl_" + Date.now(), pipeline: state.tplFormPipeline, label, body: cleanBody };
    state.templates.push(newTpl);
    if (state.activePipeline === state.tplFormPipeline) {
      state.selectedTemplateId = newTpl.id;
    }
  }

  resetTemplateForm();
  persistState();
  alert("Template Study Case berhasil disimpan ke database!");
}

function editTemplate(id) {
  const tpl = state.templates.find(t => t.id === id);
  if (!tpl) return;
  document.getElementById("edit-template-id").value = tpl.id;
  document.getElementById("tpl-label").value = tpl.label;
  document.getElementById("tpl-body").value = tpl.body;

  const pipe = tpl.pipeline || "arsitektur";
  state.tplFormPipeline = pipe;
  document.querySelectorAll("#tpl-pipeline-grid .choice-btn").forEach(b => {
    b.classList.toggle("selected", b.dataset.value === pipe);
  });

  document.getElementById("cancel-edit-tpl-btn").style.display = "inline-flex";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function resetTemplateForm() {
  document.getElementById("edit-template-id").value = "";
  document.getElementById("tpl-label").value = "";
  document.getElementById("tpl-body").value = "";
  document.getElementById("cancel-edit-tpl-btn").style.display = "none";
}

function deleteTemplate(id) {
  if (state.templates.length <= 1) return alert("Minimal harus tersisa 1 template aktif.");
  if (!confirm("Hapus template study case ini?")) return;
  state.templates = state.templates.filter(t => t.id !== id);
  ensureSelectedTemplateForPipeline();
  persistState();
}

function renderTemplateList() {
  const list = document.getElementById("template-list");
  if (!list) return;
  list.innerHTML = state.templates.map(tpl => {
    const isVfwo = (tpl.pipeline || "arsitektur") === "vfwo";
    return `
      <div class="history-card">
        <div class="hc-top">
          <div class="hc-studio">${escapeHtml(tpl.label)}</div>
          <div class="hc-badges-wrap">
            <span class="hc-badge ${isVfwo ? "vfwo" : ""}">${isVfwo ? "VF / WO" : "High-Ticket"}</span>
            <span class="hc-badge">Bubble 2</span>
          </div>
        </div>
        <div class="hc-meta" style="white-space: pre-wrap; max-height: 76px; overflow: hidden;">${escapeHtml(tpl.body)}</div>
        <div class="hc-actions">
          <button type="button" class="btn-secondary" onclick="editTemplate('${tpl.id}')">Edit</button>
          <button type="button" class="btn-secondary btn-danger" onclick="deleteTemplate('${tpl.id}')">Hapus</button>
        </div>
      </div>
    `;
  }).join("");
}

function renderAll() {
  updateOverviewAndMenuCounts();
  renderArchiveBanner();
  renderCategoryHistoryList();
  renderStudyCaseChoices();
  syncCcConditionUI();
  renderTemplateList();
  renderDemoLinksManager();
  renderDatabaseBackupView();
}
