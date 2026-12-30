/* =========================================================================
   ZIGFT OUTREACH OS — BOOTSTRAP & INISIALISASI APLIKASI
   ========================================================================= */
window.addEventListener("DOMContentLoaded", () => {
  mountBrandLogos();

  const now = new Date();
  const kicker = document.getElementById("live-date-kicker");
  if (kicker) {
    kicker.textContent = now.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric"
    }).toUpperCase();
  }

  loadState();

  if (!state.ccCategory) state.ccCategory = "wo";
  if (!state.ccDiagnosis) state.ccDiagnosis = "no_link";
  if (!state.ccTargetRole) state.ccTargetRole = "admin";
  if (typeof state.ccOwnerName !== "string") state.ccOwnerName = "";

  renderAll();

  const ccBizInput = document.getElementById("cc-input-biro");
  if (ccBizInput) {
    ccBizInput.addEventListener("input", () => {
      if (isLowTicketCcCategory(state.ccCategory)) {
        updateCcDiagnosisPreview();
      }
    });
  }

  const ownerInput = document.getElementById("owner-modal-input");
  if (ownerInput) {
    ownerInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        submitOwnerNameModal("confirm");
      }
    });
  }

  setTimeout(() => {
    const loader = document.getElementById("zigft-loader");
    if (loader) loader.classList.add("hidden");
  }, 1050);

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const ownerModal = document.getElementById("owner-name-modal");
    if (ownerModal && !ownerModal.hidden) {
      closeOwnerNameModal();
      return;
    }
    toggleNavDrawer(false);
    closeHistoryDetail();
  }
});
