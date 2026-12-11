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
  renderAll();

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
    toggleNavDrawer(false);
    closeHistoryDetail();
  }
});
