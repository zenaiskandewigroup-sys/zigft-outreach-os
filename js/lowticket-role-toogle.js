/* =========================================================================
   ZIGFT OUTREACH OS — LOW-TICKET ROLE TOGGLE (ADMIN / OWNER) & DIAGNOSIS
   ========================================================================= */
let _ownerModalCallback = null;
let _ownerPrefixChoice = "pak";

function escapeHtmlSafe(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function ensureOwnerNameModalDOM() {
  if (document.getElementById("zigft-owner-modal")) return;

  const modal = document.createElement("div");
  modal.id = "zigft-owner-modal";
  modal.className = "zigft-modal-backdrop";
  modal.hidden = true;
  modal.innerHTML = `
    <div class="zigft-modal-card" role="dialog" aria-modal="true" aria-labelledby="zigft-owner-modal-title">
      <div class="zigft-modal-header">
        <h3 id="zigft-owner-modal-title">Masukkan Nama Owner (Opsional)</h3>
        <button type="button" class="zigft-modal-close" data-owner-action="cancel" aria-label="Tutup">&times;</button>
      </div>
      <p class="zigft-modal-desc">
        Kosongkan atau tekan <strong>Lewati</strong> jika belum tahu namanya — teks otomatis memakai <em>"pak owner dari <span id="zigft-owner-modal-biz">usaha</span>"</em>.
      </p>
      <div class="zigft-prefix-row">
        <button type="button" class="zigft-prefix-chip is-active" data-prefix="pak">Pak</button>
        <button type="button" class="zigft-prefix-chip" data-prefix="bu">Bu</button>
      </div>
      <input
        type="text"
        id="zigft-owner-name-input"
        class="zigft-modal-input"
        placeholder="Contoh: william / pak william / bu rina"
        autocomplete="off"
      />
      <div class="zigft-modal-actions">
        <button type="button" class="zigft-btn-ghost" data-owner-action="skip">Lewati</button>
        <button type="button" class="zigft-btn-primary" data-owner-action="confirm">Pakai &amp; Ganti ke Owner</button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  modal.querySelectorAll(".zigft-prefix-chip").forEach(btn => {
    btn.addEventListener("click", () => {
      _ownerPrefixChoice = btn.dataset.prefix || "pak";
      modal.querySelectorAll(".zigft-prefix-chip").forEach(b => b.classList.toggle("is-active", b === btn));
    });
  });

  const finish = (mode) => {
    const inputEl = document.getElementById("zigft-owner-name-input");
    const rawVal = inputEl ? inputEl.value.trim() : "";
    let finalName = "";

    if (mode === "confirm" && rawVal) {
      finalName = /^(pak|bapak|bu|ibu|mas|mbak|kak|bang|ko|ci|om|tante)\b/i.test(rawVal)
        ? rawVal
        : `${_ownerPrefixChoice} ${rawVal}`;
    }

    modal.hidden = true;
    const cb = _ownerModalCallback;
    _ownerModalCallback = null;
    if (cb) cb(mode, finalName);
  };

  modal.querySelector('[data-owner-action="cancel"]').addEventListener("click", () => finish("cancel"));
  modal.querySelector('[data-owner-action="skip"]').addEventListener("click", () => finish("skip"));
  modal.querySelector('[data-owner-action="confirm"]').addEventListener("click", () => finish("confirm"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) finish("cancel");
  });

  modal.querySelector("#zigft-owner-name-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      finish("confirm");
    } else if (e.key === "Escape") {
      finish("cancel");
    }
  });
}

function openOwnerNameModal({ bizName = "", currentOwnerName = "", onDone }) {
  ensureOwnerNameModalDOM();
  const modal = document.getElementById("zigft-owner-modal");
  const bizEl = document.getElementById("zigft-owner-modal-biz");
  const inputEl = document.getElementById("zigft-owner-name-input");

  _ownerPrefixChoice = /^bu|ibu/i.test(currentOwnerName) ? "bu" : "pak";
  modal.querySelectorAll(".zigft-prefix-chip").forEach(b => {
    b.classList.toggle("is-active", b.dataset.prefix === _ownerPrefixChoice);
  });

  if (bizEl) bizEl.textContent = bizName || "nama bisnis";
  if (inputEl) inputEl.value = currentOwnerName || "";

  _ownerModalCallback = onDone;
  modal.hidden = false;
  setTimeout(() => { if (inputEl) inputEl.focus(); }, 30);
}

/* Menerapkan role admin/owner ke seluruh bubble dual-render milik 1 prospek */
function applyRoleToHistoryAndDOM(itemData, role, ownerName, containerEl) {
  itemData.ccTargetRole = role;
  if (role === "owner") {
    itemData.ccOwnerName = ownerName || "";
  }

  const bubbles = buildOutreachBubbles(itemData);
  const scope = containerEl || document;

  bubbles.forEach((b, idx) => {
    const card = scope.querySelector(`[data-bubble-idx="${idx}"]`);
    if (!card || !b.variants) return;

    const adminPane = card.querySelector('.bubble-variant-pane[data-role="admin"]');
    const ownerPane = card.querySelector('.bubble-variant-pane[data-role="owner"]');
    if (adminPane) {
      adminPane.textContent = b.variants.admin;
      adminPane.hidden = role !== "admin";
    }
    if (ownerPane) {
      ownerPane.textContent = b.variants.owner;
      ownerPane.hidden = role !== "owner";
    }

    const titleEl = card.querySelector(".bubble-title");
    if (titleEl && b.titles) {
      titleEl.textContent = b.titles[role] || b.title;
    }

    card.dataset.activeRole = role;
    card.dataset.activeText = b.variants[role] || b.text;

    card.querySelectorAll(".role-toggle-btn").forEach(btn => {
      btn.classList.toggle("is-active", btn.dataset.role === role);
    });
  });

  if (typeof persistState === "function" && itemData.id) {
    persistState();
  }
}

/* Dipanggil saat tombol Admin / Owner di sebelah tombol Copy diklik */
function handleLowTicketRoleToggle(itemData, targetRole, containerEl) {
  if (!itemData) return;

  if (targetRole === "admin") {
    applyRoleToHistoryAndDOM(itemData, "admin", itemData.ccOwnerName || "", containerEl);
    return;
  }

  openOwnerNameModal({
    bizName: itemData.biro || "",
    currentOwnerName: itemData.ccOwnerName || "",
    onDone: (mode, finalOwnerName) => {
      if (mode === "cancel") return;
      applyRoleToHistoryAndDOM(itemData, "owner", mode === "skip" ? "" : finalOwnerName, containerEl);
    }
  });
}

/* Membuat HTML dual-render Admin & Owner + tombol toggle untuk 1 bubble */
function buildBubbleDualRenderHTML(bubble, idx) {
  const activeRole = bubble.defaultRole === "owner" ? "owner" : "admin";
  const adminText = bubble.variants ? bubble.variants.admin : bubble.text;
  const ownerText = bubble.variants ? bubble.variants.owner : bubble.text;
  const activeText = activeRole === "owner" ? ownerText : adminText;

  if (!bubble.hasRoleToggle) {
    return `
      <div class="bubble-variant-pane" data-role="admin">${escapeHtmlSafe(activeText)}</div>
    `;
  }

  return `
    <div class="role-toggle-bar" role="group" aria-label="Pilih target penerima">
      <button type="button" class="role-toggle-btn ${activeRole === "admin" ? "is-active" : ""}" data-role="admin" data-bubble-idx="${idx}">Admin</button>
      <button type="button" class="role-toggle-btn ${activeRole === "owner" ? "is-active" : ""}" data-role="owner" data-bubble-idx="${idx}">Owner</button>
    </div>
    <div class="bubble-variant-pane" data-role="admin" ${activeRole === "admin" ? "" : "hidden"}>${escapeHtmlSafe(adminText)}</div>
    <div class="bubble-variant-pane" data-role="owner" ${activeRole === "owner" ? "" : "hidden"}>${escapeHtmlSafe(ownerText)}</div>
  `;
}

/* Ambil teks aktif saat tombol Copy atau Kirim WA diklik */
function getActiveBubbleText(cardEl, fallbackText) {
  if (!cardEl) return fallbackText || "";
  if (cardEl.dataset.activeText) return cardEl.dataset.activeText;
  const role = cardEl.dataset.activeRole || "admin";
  const pane = cardEl.querySelector(`.bubble-variant-pane[data-role="${role}"]`)
    || cardEl.querySelector(".bubble-variant-pane:not([hidden])");
  return pane ? pane.textContent : (fallbackText || "");
}

/* Render seluruh chip diagnosis 1-klik (5 preset gambar + canva/carrd + study case VF/WO standar) */
function renderLowTicketDiagnosisChips(containerId, cat, selectedId, onSelect) {
  const wrap = document.getElementById(containerId);
  if (!wrap) return;

  const presets = getLowTicketDiagnosisPresets(cat || "wo");
  const normalizedSelected = LOW_TICKET_DIAGNOSIS_ALIASES[selectedId] || selectedId || "no_link";

  wrap.innerHTML = presets.map(p => `
    <button type="button"
      class="diagnosis-chip ${p.id === normalizedSelected ? "is-active" : ""}"
      data-diag-id="${escapeHtmlSafe(p.id)}">
      ${escapeHtmlSafe(p.label)}
    </button>
  `).join("");

  wrap.querySelectorAll(".diagnosis-chip").forEach(btn => {
    btn.addEventListener("click", () => {
      const diagId = btn.dataset.diagId;
      wrap.querySelectorAll(".diagnosis-chip").forEach(b => b.classList.toggle("is-active", b === btn));
      if (typeof onSelect === "function") onSelect(diagId);
    });
  });
}

