/* =========================================================================
   ZIGFT OUTREACH OS — MESIN PEMBANGUN SCRIPT BUBBLE
   - High-Ticket Normal: 5 Bubble (Rp2.500.000 / Rp5.500.000 / Rp9.500.000)
   - High-Ticket Closing Cepat (Kontraktor/Dev/Arsitek/Interior): Rp1.700.000
   - Low-Ticket Closing Cepat (WO/VF) & VF/WO Pipeline: Tetap Rp800.000
   ========================================================================= */
const OFFICIAL_SITE_URL = "https://zigft.vercel.app/";

function sanitizeDomain(rawUrl) {
  return (rawUrl || "").trim().replace(/^https?:\/\//i, "").replace(/\/+$/, "");
}

function getHighTicketProfile(cat) {
  if (cat === "kontraktor") {
    return {
      bidang: "perusahaan kontraktor",
      layananLabel: "kontraktor",
      divisi: "management",
      istilah: "tim",
      karya: "rekam jejak proyeknya",
      tujuan: "calon klien",
      pujian: "pengerjaannya rapi",
      demoKonsep: "contoh konsep profil kontraktor (daftar proyek, layanan & tombol survey)",
      tanyaSpesifik: "biasanya calon klien dari IG lebih sering tanya bukti proyek selesai dulu atau rincian layanan bangun/renovasi?"
    };
  }
  if (cat === "developer") {
    return {
      bidang: "developer real estate",
      layananLabel: "developer real estate",
      divisi: "marketing",
      istilah: "pengembang",
      karya: "tipe unit dan lokasinya",
      tujuan: "calon pembeli",
      pujian: "konsepnya rapi",
      demoKonsep: "contoh konsep web developer real estate (katalog unit, lokasi & tombol survey)",
      tanyaSpesifik: "biasanya calon pembeli dari IG lebih sering tanya harga/KPR dulu atau ketersediaan unit & lokasi?"
    };
  }
  if (cat === "interior") {
    return {
      bidang: "design interior",
      layananLabel: "design interior",
      divisi: "management",
      istilah: "studio",
      karya: "portofolio interiornya",
      tujuan: "calon klien",
      pujian: "penataannya rapi",
      demoKonsep: "contoh konsep profil design interior (portofolio ruangan, layanan & tombol konsultasi)",
      tanyaSpesifik: "biasanya calon klien dari IG lebih sering tanya portofolio proyek dulu atau paket desain & pengerjaannya?"
    };
  }
  return {
    bidang: "biro arsitektur",
    layananLabel: "biro arsitektur",
    divisi: "management",
    istilah: "studio",
    karya: "portofolio karyanya",
    tujuan: "calon klien",
    pujian: "konsep desainnya rapi",
    demoKonsep: "contoh konsep profil biro arsitektur (portofolio karya, alur kerja & tombol konsultasi)",
    tanyaSpesifik: "biasanya calon klien dari IG lebih sering tanya portofolio karya dulu atau alur & estimasi jasa desain?"
  };
}

function fillPlaceholders(rawText, data, catOverride) {
  const cat = catOverride || getItemCategory(data);
  const prof = getHighTicketProfile(cat);
  const cleanWeb = sanitizeDomain(data.website);
  const jenisUsaha = data.vfwoSubtype === "vf"
    ? "vendor furniture dan interior custom"
    : (data.vfwoSubtype === "interior" ? "kontraktor dan studio design interior" : "vendor pernikahan dan wedding organizer");

  const tahun = (data.tahunBerdiri || "").trim();
  const sertifikat = (data.namaSertifikat || "").trim();
  let rekamJejakText = "";
  if (tahun && sertifikat) {
    rekamJejakText = `sejak ${tahun}, ${sertifikat}`;
  } else if (tahun) {
    rekamJejakText = `sejak ${tahun}`;
  } else if (sertifikat) {
    rekamJejakText = `berizin ${sertifikat}`;
  }

  let out = String(rawText || "");
  out = out.replace(/\[\s*nama\s*(?:biro|studio|target|usaha)(?:\/architect-nya)?\s*\]/gi, data.biro || "");
  out = out.replace(/\[\s*(?:tanggal|jam|waktu)(?:\s*\/?\s*(?:tanggal|jam|waktu))?\s*posting(?:an)?\s*\]/gi, data.postDate || "");
  out = out.replace(/\[\s*(?:isi|topik)\s*postingan\s*\]/gi, data.postTopic || "");
  out = out.replace(/\[\s*(?:link\s*)?website\s*\]/gi, cleanWeb || "website resmi");
  out = out.replace(/\[\s*jenis\s*usaha\s*\]/gi, jenisUsaha);
  out = out.replace(/\[\s*bidang\s*usaha\s*\]/gi, prof.bidang);
  out = out.replace(/\[\s*istilah\s*studio\s*\]/gi, prof.istilah);
  out = out.replace(/\[\s*karya\s*proyek\s*\]/gi, prof.karya);
  out = out.replace(/\[\s*tujuan\s*klien\s*\]/gi, prof.tujuan);
  out = out.replace(/\[\s*jam\s*\]/gi, data.time || "");
  out = out.replace(/\s*\[\s*rekam\s*jejak\s*\]/gi, rekamJejakText ? ` (${rekamJejakText})` : "");
  return out;
}

function stripTrailingPermissionQuestion(text) {
  return String(text || "")
    .replace(/\s*boleh saya tunjukkan contoh website demonya\??\s*$/i, "")
    .replace(/\s*boleh saya kirimkan contoh tampilannya\??\s*$/i, "")
    .trim();
}

function ensureEndingPeriod(text) {
  const clean = String(text || "").trim();
  if (!clean) return "";
  return /[.!?]$/.test(clean) ? clean : `${clean}.`;
}

function formatBubbleTitleWithLimit(label, text) {
  const len = String(text || "").length;
  return len > 450
    ? `${label} (${len}/450 - LEBIH)`
    : `${label} (${len}/450)`;
}

/* Harga 3 tier resmi — khusus pipeline High-Ticket NORMAL */
function buildHighTicketPricingBubble() {
  return `untuk rincian paketnya bisa dicek di ${OFFICIAL_SITE_URL} (aktif selamanya, estimasi 3-7 hari kerja, domain khusus terpisah):\n\n1. 1 halaman eksklusif: Rp2.500.000\n2. multi-page (5 halaman): Rp5.500.000\n3. full catalog (8 halaman): Rp9.500.000\n\npembayaran DP 50% di awal, pelunasan 50% setelah web selesai dicek. koordinasi 100% tertulis di WA agar rapi. kira-kira lebih pas opsi 1, 2, atau 3?`;
}

/* Harga terkunci Rp1.700.000 — khusus High-Ticket di CLOSING CEPAT */
function buildClosingCepatHighTicketPricingBubble(biro) {
  return `untuk biaya pembuatannya Rp1.700.000 terima beres (aktif selamanya, estimasi 3-7 hari kerja, domain khusus terpisah).\n\npembayaran DP 50% (Rp850.000) di awal, pelunasan 50% (Rp850.000) setelah web selesai dicek. koordinasi 100% tertulis di WA agar rapi.\n\nkira-kira mau langsung lanjut proses untuk ${biro}?`;
}

function buildClosingCepatBubbles(data) {
  const cat = data.ccCategory || getItemCategory(data) || "wo";
  const cond = data.ccCondition || "noweb";
  const timeWord = data.time || "pagi";
  const biro = data.biro || "";
  const contactNote = (data.ccContact || "").trim();
  const waNumber = normalizeWaNumber(data.waNumber || "");
  const demoLink = getDemoLink(cat);
  const demoMissing = !demoLink;
  const demoText = demoLink || "[LINK DEMO BELUM TERSEDIA]";

  const sapaanKhusus = contactNote
    ? (/^(admin|pak|bapak|bu|ibu)\b/i.test(contactNote) ? `${contactNote} tim ${biro}` : `bapak/ibu ${contactNote} tim ${biro}`)
    : `bapak/ibu tim ${biro}`;

  /* HIGH-TICKET CLOSING CEPAT (KONTRAKTOR / DEVELOPER / ARSITEKTUR / INTERIOR) — KUNCI RP1.700.000 */
  if (cat === "arsitektur" || cat === "kontraktor" || cat === "developer" || cat === "interior") {
    const prof = getHighTicketProfile(cat);
    const blockReason = demoMissing ? `Link demo ${CATEGORY_META[cat].shortTitle} belum diisi di menu Ubah/Tambah Link Demo.` : "";

    const bubble1Base = cond === "followup"
      ? "Bubble 1 — Ketuk Pintu (Lewati Jika Kemarin Sudah Dibalas)"
      : "Bubble 1 — Ketuk Pintu";
    const bubble1 = `selamat ${timeWord} ${sapaanKhusus}, saya idris dari ZIGFT studio. apakah saya terhubung dengan admin atau bagian ${prof.divisi} ${biro}?`;

    let diagLine = `namun di IG belum ada web resmi sehingga ${prof.tujuan} harus scroll manual untuk cek ${prof.karya}.`;
    if (cond === "biolink") {
      diagLine = `namun link di bio masih aggregator tanpa web resmi sehingga info ${prof.karya} masih terpisah.`;
    } else if (cond === "canva") {
      diagLine = `namun pricelist masih file canva/PDF terpisah sehingga ${prof.tujuan} kurang nyaman cek lewat HP.`;
    } else if (cond === "carrd") {
      diagLine = `namun link di bio masih ringkas sehingga belum memuat ${prof.karya} secara utuh.`;
    }

    const obsLine = cond === "followup"
      ? `kemarin sempat lihat profil IG ${biro}, ${prof.pujian}. namun belum ada web resmi sehingga ${prof.tujuan} harus scroll manual untuk cek ${prof.karya}.`
      : `tadi sempat lihat profil IG ${biro}, ${prof.pujian}. ${diagLine}`;

    const bubble2 = `terima kasih responsnya ${sapaanKhusus}. saya idris dari ZIGFT studio, fokus pembuatan web profil & katalog bisnis.\n\n${obsLine}\n\nkami bantu buatkan web khusus ${prof.layananLabel} (3-7 hari kerja). ini contoh tampilannya:`;

    const bubble3 = `${demoText}\n\ndi atas itu ${prof.demoKonsep}. nantinya isi dan warna disesuaikan penuh dengan ${biro}.\n\n${prof.tanyaSpesifik}`;

    const bubble4 = buildClosingCepatHighTicketPricingBubble(biro);

    const bubble5 = `selamat ${timeWord} ${sapaanKhusus}, izin menyapa singkat. apakah contoh web dan rincian biaya kemarin sudah sempat dicek? jika ada yang ingin dibahas atau memang belum jadi prioritas dulu, kabari saja ya. terima kasih.`;

    return [
      { title: formatBubbleTitleWithLimit(bubble1Base, bubble1), text: bubble1, highlight: false, waNumber, blockReason },
      { title: formatBubbleTitleWithLimit("Bubble 2 — Intro, Observasi & Solusi", bubble2), text: bubble2, highlight: true, waNumber, blockReason },
      { title: formatBubbleTitleWithLimit(`Bubble 3 — Demo ${CATEGORY_META[cat].shortTitle}`, bubble3), text: bubble3, highlight: true, waNumber, blockReason },
      { title: formatBubbleTitleWithLimit("Bubble 4 — Biaya Khusus Rp1.700.000", bubble4), text: bubble4, highlight: true, waNumber, blockReason },
      { title: formatBubbleTitleWithLimit("Bubble 5 — Follow Up Singkat", bubble5), text: bubble5, highlight: false, waNumber, blockReason }
    ];
  }

  /* LOW-TICKET CLOSING CEPAT (WO / VF) — TETAP RP800.000 */
  const bubble1Title = cond === "followup"
    ? "Bubble 1 — Ketuk Pintu (Lewati Jika Kemarin Sudah Dibalas)"
    : "Bubble 1 — Ketuk Pintu (Untuk Prospek Baru)";
  const bubble1 = `selamat ${timeWord} ${sapaanKhusus}, saya idris dari ZIGFT studio. apakah saya terhubung dengan admin atau bagian management ${biro}?`;

  let bubble2Title = "Bubble 2 — Skrip Demo & Katalog";
  let bubble2 = "";

  if (cond === "followup") {
    bubble2Title = "Bubble 2 — Follow-Up Singkat Kemarin + Link Demo";
    bubble2 = `selamat ${timeWord} ${sapaanKhusus}, izin menyusulkan contoh tampilan website katalog yang sempat kami sampaikan kemarin agar lebih mudah ditinjau:\n\n${demoText}\n\nkami biasa bantu buatkan website katalog terima beres dalam 24-48 jam dengan biaya Rp800.000 (sekali bayar, aktif selamanya). kira-kira model tampilan seperti ini sudah sesuai untuk ${biro}?`;
  } else {
    let gapObservation = "tapi belum ada halaman katalog webnya";
    if (cond === "biolink") {
      gapObservation = "tapi tautan di bio masih terpecah ke link aggregator dan belum ada halaman katalog web resminya";
    } else if (cond === "canva") {
      gapObservation = "tapi pricelist dan katalognya masih berupa file Canva/PDF terpisah";
    } else if (cond === "carrd") {
      gapObservation = "tapi tautan di bio masih ringkas dan belum memuat halaman katalog web lengkap";
    }

    if (cat === "wo") {
      bubble2 = `terima kasih responsnya ${sapaanKhusus}. saya idris dari ZIGFT studio, tadi sempat lihat IG ${biro} portofolionya bagus ${gapObservation} sehingga admin masih harus kirim foto dan pricelist satu per satu ke calon pengantin.\n\nkami biasa bantu buatkan website katalog terima beres dalam 24-48 jam dengan biaya Rp800.000 (sekali bayar, aktif selamanya). contoh tampilannya seperti ini:\n${demoText}\n\nkira-kira model tampilan seperti ini sudah sesuai untuk ${biro}?`;
    } else {
      bubble2 = `terima kasih responsnya ${sapaanKhusus}. saya idris dari ZIGFT studio, tadi sempat lihat IG ${biro} karyanya rapi ${gapObservation} sehingga admin masih harus kirim foto satu per satu ke penanya baru.\n\nkami biasa bantu buatkan website katalog terima beres dalam 24-48 jam dengan biaya Rp800.000 (sekali bayar, aktif selamanya). contoh tampilannya seperti ini:\n${demoText}\n\nkira-kira model tampilan seperti ini sudah sesuai untuk ${biro}?`;
    }
  }

  const bubble3 = `selamat ${timeWord} ${sapaanKhusus}, izin menyapa kembali secara singkat agar tautan contoh website yang kami kirimkan tadi tidak tertimbun chat masuk.\n\nkebetulan minggu ini masih tersedia 1 slot pengerjaan kilat 24-48 jam di biaya Rp800.000 (sekali bayar, aktif selamanya). agar tim ${biro} merasa aman di awal, kami bisa susunkan dulu draf tampilan awalnya—pembayaran DP 50% (Rp400.000) cukup dilakukan setelah draf awal kami kirimkan dan disetujui. apakah boleh kami bantu buatkan draf awalnya untuk ${biro}?`;

  const bubble4 = `siap ${sapaanKhusus}, terima kasih atas kepercayaannya. langsung kami susunkan pratinjau draf awalnya menggunakan identitas dan beberapa contoh karya ${biro} dalam 24-48 jam ke depan.\n\nuntuk pengamanan jadwal pengerjaan hari ini, kami hanya membutuhkan 3 data awal berikut:\n1. logo ${biro} (jika ada)\n2. rincian layanan / daftar paket harga\n3. 6-10 foto hasil pengerjaan terbaik\n\npembayaran dapat dilakukan melalui transfer penuh Rp800.000 atau DP 50% (Rp400.000) setelah draf awal ditinjau. apakah bahan-bahannya sudah siap untuk kami susunkan hari ini?`;

  return [
    { title: bubble1Title, text: bubble1, highlight: false, waNumber },
    { title: bubble2Title, text: bubble2, highlight: true, waNumber },
    { title: "Bubble 3 — Sapuan Sore / Anti-Ghosting (Opsi Draf Awal / DP Rp400rb)", text: bubble3, highlight: true, waNumber },
    { title: "Bubble 4 — Skrip Kunci Closing & Pengumpulan 3 Data Awal", text: bubble4, highlight: false, waNumber }
  ];
}

function buildOutreachBubbles(data) {
  if (data.pipeline === "closing-cepat") {
    return buildClosingCepatBubbles(data);
  }

  const pipeline = data.pipeline || "arsitektur";
  const waNumber = normalizeWaNumber(data.waNumber || "");
  const matchingTemplates = state.templates.filter(t => (t.pipeline || "arsitektur") === pipeline);
  const tplObj = state.templates.find(t => t.id === data.templateId) || matchingTemplates[0] || state.templates[0];

  /* PIPELINE VF / WO KILAT (4 BUBBLE — TIDAK DIUBAH) */
  if (pipeline === "vfwo") {
    const bubble1Vfwo = `selamat ${data.time} bapak atau ibu tim ${data.biro}, saya idris dari ZIGFT studio. apakah saya berbicara dengan admin atau perwakilan management terkait?`;
    const bubble2Vfwo = fillPlaceholders(tplObj ? tplObj.body : "", data);
    const sub = data.vfwoSubtype || "wo";
    const rawDemo = (data.vfwoDemo || getDemoLink(sub)).trim();
    const demoDisplay = rawDemo || "[LINK DEMO BELUM TERSEDIA]";
    const detailLine = data.vfwoDetail
      ? ` (termasuk penyajian layanan seperti ${data.vfwoDetail})`
      : "";

    const katalogHeading = sub === "wo"
      ? "contoh tampilan website profil dan katalog yang sudah kami siapkan sebagai bahan referensi:"
      : "contoh tampilan website profil dan katalog furniture/interior yang sudah kami siapkan sebagai bahan referensi:";
    const profilLabel = sub === "wo" ? "profil usaha" : "profil workshop";
    const rincianLabel = sub === "wo" ? "rincian paket layanan" : "rincian katalog layanan";
    const daftarLabel = sub === "wo" ? "daftar paket" : "daftar layanan";

    const bubble3Vfwo = `baik bapak/ibu tim ${data.biro}, ini dia ${katalogHeading}\n\n${demoDisplay}\n\ndi dalamnya bapak/ibu bisa melihat gambaran bagaimana ${profilLabel}, galeri hasil kerja${detailLine}, ${rincianLabel}, hingga tombol konsultasi langsung ke WhatsApp tersusun rapi dalam satu halaman.\n\nnantinya seluruh tampilan, foto, dan ${daftarLabel} akan kami sesuaikan 100% dengan identitas ${data.biro} dalam waktu 24-48 jam (biaya terima beres Rp800.000, aktif selamanya). apakah tampilannya sudah sesuai dengan gambaran yang bapak/ibu butuhkan?`;

    const bubble4Vfwo = `selamat ${data.time} bapak/ibu tim ${data.biro}, izin menyapa kembali secara singkat agar pesan kami kemarin tidak tertimbun chat masuk. terkait referensi website profil dan katalog paket yang kami sampaikan kemarin, apakah boleh kami kirimkan contoh tampilannya untuk bapak/ibu tinjau sebentar? terima kasih.`;

    return [
      { title: "Bubble 1 — Pembuka (Ketuk Pintu)", text: bubble1Vfwo, waNumber },
      { title: `Bubble 2 — Penawaran Singkat (${tplObj ? tplObj.label : "VF/WO"})`, text: bubble2Vfwo, waNumber },
      { title: "Bubble 3 — Kirim Website Demo & Paket Rp800rb", text: bubble3Vfwo, waNumber },
      { title: "Bubble 4 — Follow Up Singkat (H+1)", text: bubble4Vfwo, waNumber }
    ];
  }

  /* =========================================================================
     PIPELINE HIGH-TICKET (KONTRAKTOR / DEVELOPER / ARSITEKTUR / INTERIOR)
     STRUKTUR BARU B1–B5 GAYA IDRIS (<= 450 KARAKTER PER BUBBLE)
     ========================================================================= */
  const cat = getItemCategory(data);
  const prof = getHighTicketProfile(cat);
  const demoUrl = getDemoLink(cat);
  const demoMissing = !demoUrl;
  const demoDisplay = demoUrl || "[LINK DEMO BELUM TERSEDIA]";
  const blockReason = demoMissing ? `Link demo ${CATEGORY_META[cat].shortTitle} belum diisi di menu Ubah/Tambah Link Demo.` : "";

  /* B1: Ketuk pintu langsung */
  const bubble1 = `selamat ${data.time} bapak/ibu tim ${data.biro}, saya idris dari ZIGFT studio. apakah saya terhubung dengan admin atau bagian ${prof.divisi} ${data.biro}?`;

  /* B2: Intro singkat + observasi postingan + diagnosa study case + ajakan lihat contoh */
  const rawDiag = tplObj ? sanitizeArsitekturTemplateBody(tplObj.body) : "";
  const diagnosa = ensureEndingPeriod(stripTrailingPermissionQuestion(fillPlaceholders(rawDiag, data, cat)));

  const bubble2 = `terima kasih responsnya bapak/ibu tim ${data.biro}. saya idris dari ZIGFT studio, fokus pembuatan web profil & katalog bisnis.\n\ntadi sempat lihat postingan ${data.biro} ${data.postDate} soal ${data.postTopic}, ${prof.pujian}. ${diagnosa}\n\nkami bantu buatkan web khusus ${prof.layananLabel} (3-7 hari kerja). ini contoh tampilannya:`;

  /* B3: Link demo + penjelasan singkat + pertanyaan lanjutan */
  const bubble3 = `${demoDisplay}\n\ndi atas itu ${prof.demoKonsep}. nantinya isi dan warna disesuaikan penuh dengan ${data.biro}.\n\n${prof.tanyaSpesifik}`;

  /* B4: Paket & skema pembayaran resmi */
  const bubble4 = buildHighTicketPricingBubble();

  /* B5: Follow up singkat */
  const bubble5 = `selamat ${data.time} bapak/ibu tim ${data.biro}, izin menyapa singkat. apakah contoh web dan rincian paket kemarin sudah sempat dicek? jika ada yang ingin dibahas atau memang belum jadi prioritas dulu, kabari saja ya. terima kasih.`;

  return [
    { title: formatBubbleTitleWithLimit("Bubble 1 — Ketuk Pintu", bubble1), text: bubble1, highlight: false, waNumber, blockReason },
    { title: formatBubbleTitleWithLimit(`Bubble 2 — Intro & Observasi (${tplObj ? tplObj.label : CATEGORY_META[cat].shortTitle})`, bubble2), text: bubble2, highlight: true, waNumber, blockReason },
    { title: formatBubbleTitleWithLimit(`Bubble 3 — Demo ${CATEGORY_META[cat].shortTitle}`, bubble3), text: bubble3, highlight: true, waNumber, blockReason },
    { title: formatBubbleTitleWithLimit("Bubble 4 — Paket & Pembayaran", bubble4), text: bubble4, highlight: true, waNumber, blockReason },
    { title: formatBubbleTitleWithLimit("Bubble 5 — Follow Up Singkat", bubble5), text: bubble5, highlight: false, waNumber, blockReason }
  ];
}
