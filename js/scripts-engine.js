/* =========================================================================
   ZIGFT OUTREACH OS — MESIN PEMBANGUN SCRIPT BUBBLE
   - High-Ticket Normal: 5 Bubble (Rp2.500.000 / Rp5.500.000 / Rp9.500.000)
   - VF/WO Pipeline Normal: 4 Bubble (Rp800.000)
   - Closing Cepat (Semua Kategori): 4 Bubble (B1–B4)
       • WO & VF                  : Rp800.000 (24-48 jam, DP Rp400.000)
       • Arsitektur & Interior    : Rp1.700.000 (3-5 hari kerja, DP Rp850.000)
       • Kontraktor & Developer   : Rp9.500.000 (5-7 hari kerja, DP Rp4.750.000)
   ========================================================================= */
const OFFICIAL_SITE_URL = "https://zigft.vercel.app/";
const WO_ACTIVE_CLIENT_URL = "https://uniq-wedding-organizer.vercel.app/";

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
      pengambilKeputusan: "owner/direktur"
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
      pengambilKeputusan: "manajemen/owner"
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
      pengambilKeputusan: "owner/principal"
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
    pengambilKeputusan: "owner/principal"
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

function formatBubbleTitleWithLen(label, text) {
  const len = String(text || "").length;
  return `${label} (${len} kar)`;
}

/* Harga 3 tier resmi — khusus pipeline High-Ticket NORMAL */
function buildHighTicketPricingBubble() {
  return `untuk rincian paketnya bisa dicek di ${OFFICIAL_SITE_URL} (aktif selamanya, estimasi 3-7 hari kerja, domain khusus terpisah):\n\n1. 1 halaman eksklusif: Rp2.500.000\n2. multi-page (5 halaman): Rp5.500.000\n3. full catalog (8 halaman): Rp9.500.000\n\npembayaran DP 50% di awal, pelunasan 50% setelah web selesai dicek. koordinasi 100% tertulis di WA agar rapi. kira-kira lebih pas opsi 1, 2, atau 3?`;
}

function buildClosingCepatBubbles(data) {
  const cat = data.ccCategory || getItemCategory(data) || "wo";
  const cond = data.ccCondition || "noweb";
  const timeWord = data.time || "pagi";
  const biro = data.biro || "";
  const contactNote = (data.ccContact || "").trim();
  const waNumber = normalizeWaNumber(data.waNumber || "");
  const isFollowup = cond === "followup";

  const sapaanKhusus = contactNote
    ? (/^(admin|pak|bapak|bu|ibu)\b/i.test(contactNote) ? `${contactNote} tim ${biro}` : `bapak/ibu ${contactNote} tim ${biro}`)
    : `bapak/ibu tim ${biro}`;
  const sapaanSingkat = contactNote || "bapak/ibu";

  const obsPrefix = isFollowup ? "kemarin sempat lihat IG" : "sempat lihat IG";
  const b1Label = isFollowup
    ? "Bubble 1 — Ketuk Pintu (Lewati Jika Kemarin Sudah Dibalas)"
    : "Bubble 1 — Ketuk Pintu";

  const demoLink = getDemoLink(cat);
  const demoMissing = !demoLink;
  const demoText = demoLink || "[LINK DEMO BELUM TERSEDIA]";
  const demoBlockReason = (cat !== "wo" && demoMissing)
    ? `Link demo ${CATEGORY_META[cat].shortTitle} belum diisi di menu Ubah/Tambah Link Demo.`
    : "";

  /* ================= 1. WEDDING ORGANIZER (Rp800.000) ================= */
  if (cat === "wo") {
    let woGap = "tapi belum ada link web katalog";
    if (cond === "biolink") {
      woGap = "tapi tautan di bio masih terpecah ke link aggregator";
    } else if (cond === "canva") {
      woGap = "tapi pricelist dan katalognya masih berupa file canva/PDF terpisah";
    } else if (cond === "carrd") {
      woGap = "tapi tautan di bio masih ringkas dan belum memuat web katalog lengkap";
    }

    const bubble1 = `selamat ${timeWord} ${sapaanKhusus}, saya idris dari ZIGFT studio. apakah saya terhubung dengan admin atau bagian management ${biro}?`;

    const bubble2 = isFollowup
      ? `selamat ${timeWord} ${sapaanKhusus}, izin menyusulkan contoh web klien aktif yang sudah selesai kami kerjakan agar lebih mudah ditinjau:\n\n${WO_ACTIVE_CLIENT_URL}\n\nkami bantu buatkan web katalog WO siap pakai (24-48 jam, Rp800.000 sekali bayar, aktif selamanya, DP 50% di awal). isi, warna, dan paket disesuaikan penuh. di ${biro}, calon pengantin lebih sering tanya pricelist atau cek foto dekor dulu?`
      : `terima kasih responsnya ${sapaanKhusus}. saya idris dari ZIGFT studio. ${obsPrefix} ${biro}, portofolio acaranya rapi ${woGap} sehingga admin masih harus kirim pricelist dan foto satu per satu ke calon pengantin.\n\nkami bantu buatkan web katalog WO siap pakai (24-48 jam, Rp800.000 sekali bayar, aktif selamanya, DP 50% di awal). ini contoh klien aktif yang sudah selesai kami kerjakan:\n${WO_ACTIVE_CLIENT_URL}\n\nisi, warna, dan paket disesuaikan penuh. di ${biro}, calon pengantin lebih sering tanya pricelist atau cek foto dekor dulu?`;

    const bubble3 = `siap, terima kasih infonya ${sapaanSingkat}. berarti bagian itu memang pas ditaruh di halaman depan supaya admin tinggal kirim 1 link rapi ke calon pengantin.\n\nuntuk pengerjaannya cukup kirim pricelist dan foto portofolio saja, sisanya kami susun sampai online dalam 24-48 jam (Rp800.000 sekali bayar, DP 50% = Rp400.000 di awal).\n\nrencana ini mau dicek dulu atau diteruskan ke pemilik untuk dibahas?`;

    const bubble4 = `selamat ${timeWord} ${sapaanKhusus}, izin menyapa singkat. apakah contoh web klien aktif dan rincian biaya Rp800.000 kemarin sudah sempat dicek atau diteruskan ke pemilik? jika ada yang ingin dibahas atau belum jadi prioritas dulu, kabari saja ya. terima kasih.`;

    return [
      { title: formatBubbleTitleWithLen(b1Label, bubble1), text: bubble1, highlight: false, waNumber },
      { title: formatBubbleTitleWithLen(isFollowup ? "Bubble 2 — Follow-Up + Klien Aktif WO" : "Bubble 2 — Penawaran & Klien Aktif WO (Rp800rb)", bubble2), text: bubble2, highlight: true, waNumber },
      { title: formatBubbleTitleWithLen("Bubble 3 — Closing WO (DP Rp400rb)", bubble3), text: bubble3, highlight: true, waNumber },
      { title: formatBubbleTitleWithLen("Bubble 4 — Follow Up Singkat", bubble4), text: bubble4, highlight: false, waNumber }
    ];
  }

  /* ================= 2. VENDOR FURNITURE (Rp800.000) ================= */
  if (cat === "vf") {
    let vfGap = "tapi belum ada link web katalog";
    if (cond === "biolink") {
      vfGap = "tapi tautan di bio masih terpecah ke link aggregator";
    } else if (cond === "canva") {
      vfGap = "tapi pricelist dan katalognya masih berupa file canva/PDF terpisah";
    } else if (cond === "carrd") {
      vfGap = "tapi tautan di bio masih ringkas dan belum memuat web katalog lengkap";
    }

    const bubble1 = `selamat ${timeWord} ${sapaanKhusus}, saya idris dari ZIGFT studio. apakah saya terhubung dengan admin atau bagian management ${biro}?`;

    const bubble2 = isFollowup
      ? `selamat ${timeWord} ${sapaanKhusus}, izin menyusulkan contoh tampilan web katalog yang sempat kami sampaikan agar lebih mudah ditinjau:\n\n${demoText}\n\nkami bantu buatkan web katalog siap pakai (24-48 jam, Rp800.000 sekali bayar, aktif selamanya, DP 50% di awal). isi, warna, dan daftar layanan disesuaikan penuh. di ${biro}, calon klien lebih sering tanya kisaran harga atau cek foto hasil pengerjaan dulu?`
      : `terima kasih responsnya ${sapaanKhusus}. saya idris dari ZIGFT studio. ${obsPrefix} ${biro}, hasil pengerjaannya rapi ${vfGap} sehingga admin masih harus kirim foto dan rincian harga satu per satu ke penanya baru.\n\nkami bantu buatkan web katalog siap pakai (24-48 jam, Rp800.000 sekali bayar, aktif selamanya, DP 50% di awal). ini contoh tampilannya:\n${demoText}\n\nisi, warna, dan daftar layanan disesuaikan penuh. di ${biro}, calon klien lebih sering tanya kisaran harga atau cek foto hasil pengerjaan dulu?`;

    const bubble3 = `siap, terima kasih infonya ${sapaanSingkat}. berarti bagian itu memang pas ditaruh di halaman depan supaya admin tinggal kirim 1 link rapi ke calon klien.\n\nuntuk pengerjaannya cukup kirim rincian layanan dan foto portofolio saja, sisanya kami susun sampai online dalam 24-48 jam (Rp800.000 sekali bayar, DP 50% = Rp400.000 di awal).\n\nrencana ini mau dicek dulu atau diteruskan ke pemilik untuk dibahas?`;

    const bubble4 = `selamat ${timeWord} ${sapaanKhusus}, izin menyapa singkat. apakah contoh web katalog dan rincian biaya Rp800.000 kemarin sudah sempat dicek atau diteruskan ke pemilik? jika ada yang ingin dibahas atau belum jadi prioritas dulu, kabari saja ya. terima kasih.`;

    return [
      { title: formatBubbleTitleWithLen(b1Label, bubble1), text: bubble1, highlight: false, waNumber },
      { title: formatBubbleTitleWithLen(isFollowup ? "Bubble 2 — Follow-Up + Demo VF" : "Bubble 2 — Penawaran & Demo VF (Rp800rb)", bubble2), text: bubble2, highlight: true, waNumber, blockReason: demoBlockReason },
      { title: formatBubbleTitleWithLen("Bubble 3 — Closing VF (DP Rp400rb)", bubble3), text: bubble3, highlight: true, waNumber },
      { title: formatBubbleTitleWithLen("Bubble 4 — Follow Up Singkat", bubble4), text: bubble4, highlight: false, waNumber }
    ];
  }

  /* ================= 3. ARSITEKTUR (Rp1.700.000) ================= */
  if (cat === "arsitektur") {
    let arsGap = "tapi belum ada web portofolio resmi agar calon klien bisa menilai kualitas karya tanpa scroll feed satu per satu.";
    if (cond === "biolink") {
      arsGap = "tapi tautan di bio masih aggregator tanpa web portofolio resmi sehingga calon klien sulit menilai kualitas karya secara utuh.";
    } else if (cond === "canva") {
      arsGap = "tapi portofolio masih berupa file canva/PDF terpisah sehingga calon klien kurang nyaman menilai karya lewat HP.";
    } else if (cond === "carrd") {
      arsGap = "tapi tautan di bio masih ringkas sehingga belum menampilkan kualitas karya studio secara utuh.";
    }

    const bubble1 = `selamat ${timeWord} ${sapaanKhusus}, saya idris dari ZIGFT studio. apakah saya terhubung dengan admin atau bagian management ${biro}?`;

    const bubble2 = `terima kasih responsnya ${sapaanKhusus}. saya idris dari ZIGFT studio. ${obsPrefix} ${biro}, hasil desainnya kuat ${arsGap}\n\nkami bantu buatkan web profil & portofolio arsitektur (3-5 hari kerja, Rp1.700.000 sekali bayar, subdomain aktif selamanya, domain khusus terpisah, DP 50% di awal). contoh konsep:\n${demoText}\n\nisi, foto proyek, dan warna disesuaikan penuh. calon klien di ${biro} lebih sering tanya portofolio rumah tinggal atau rincian jasa desain dulu?`;

    const bubble3 = `siap, terima kasih infonya ${sapaanSingkat}. alur karya dan konsultasi memang jadi penentu utama sebelum klien percaya ke studio arsitektur.\n\nkami hanya butuh foto proyek pilihan dan profil singkat studio, sisanya kami rapikan sampai tayang dalam 3-5 hari kerja (Rp1.700.000 sekali bayar, DP 50% = Rp850.000 di awal).\n\nuntuk kebutuhan ini, baiknya dicek dulu atau diteruskan ke prinsipal/pemilik?`;

    const bubble4 = `selamat ${timeWord} ${sapaanKhusus}, izin menyapa singkat. apakah contoh konsep web dan rincian biaya Rp1.700.000 kemarin sudah sempat dicek atau diteruskan ke prinsipal/pemilik? jika ada yang ingin dibahas atau belum jadi prioritas dulu, kabari saja ya. terima kasih.`;

    return [
      { title: formatBubbleTitleWithLen(b1Label, bubble1), text: bubble1, highlight: false, waNumber },
      { title: formatBubbleTitleWithLen("Bubble 2 — Penawaran & Konsep Arsitektur (Rp1,7jt)", bubble2), text: bubble2, highlight: true, waNumber, blockReason: demoBlockReason },
      { title: formatBubbleTitleWithLen("Bubble 3 — Closing Arsitektur (DP Rp850rb)", bubble3), text: bubble3, highlight: true, waNumber },
      { title: formatBubbleTitleWithLen("Bubble 4 — Follow Up Singkat", bubble4), text: bubble4, highlight: false, waNumber }
    ];
  }

  /* ================= 4. DESIGN INTERIOR (Rp1.700.000) ================= */
  if (cat === "interior") {
    let intGap = "tapi belum ada web portofolio resmi agar calon klien bisa menilai kualitas karya tanpa scroll feed satu per satu.";
    if (cond === "biolink") {
      intGap = "tapi tautan di bio masih aggregator tanpa web portofolio resmi sehingga calon klien sulit menilai kualitas karya secara utuh.";
    } else if (cond === "canva") {
      intGap = "tapi portofolio masih berupa file canva/PDF terpisah sehingga calon klien kurang nyaman menilai karya lewat HP.";
    } else if (cond === "carrd") {
      intGap = "tapi tautan di bio masih ringkas sehingga belum menampilkan kualitas karya studio secara utuh.";
    }

    const bubble1 = `selamat ${timeWord} ${sapaanKhusus}, saya idris dari ZIGFT studio. apakah saya terhubung dengan admin atau bagian management ${biro}?`;

    const bubble2 = `terima kasih responsnya ${sapaanKhusus}. saya idris dari ZIGFT studio. ${obsPrefix} ${biro}, hasil penataannya rapi ${intGap}\n\nkami bantu buatkan web profil & portofolio design interior (3-5 hari kerja, Rp1.700.000 sekali bayar, subdomain aktif selamanya, domain khusus terpisah, DP 50% di awal). contoh konsep:\n${demoText}\n\nisi, foto proyek, dan warna disesuaikan penuh. calon klien di ${biro} lebih sering tanya portofolio ruangan atau rincian paket desain & pengerjaan dulu?`;

    const bubble3 = `siap, terima kasih infonya ${sapaanSingkat}. alur karya dan konsultasi memang jadi penentu utama sebelum klien percaya ke studio design interior.\n\nkami hanya butuh foto proyek pilihan dan profil singkat studio, sisanya kami rapikan sampai tayang dalam 3-5 hari kerja (Rp1.700.000 sekali bayar, DP 50% = Rp850.000 di awal).\n\nuntuk kebutuhan ini, baiknya dicek dulu atau diteruskan ke prinsipal/pemilik?`;

    const bubble4 = `selamat ${timeWord} ${sapaanKhusus}, izin menyapa singkat. apakah contoh konsep web dan rincian biaya Rp1.700.000 kemarin sudah sempat dicek atau diteruskan ke prinsipal/pemilik? jika ada yang ingin dibahas atau belum jadi prioritas dulu, kabari saja ya. terima kasih.`;

    return [
      { title: formatBubbleTitleWithLen(b1Label, bubble1), text: bubble1, highlight: false, waNumber },
      { title: formatBubbleTitleWithLen("Bubble 2 — Penawaran & Konsep Interior (Rp1,7jt)", bubble2), text: bubble2, highlight: true, waNumber, blockReason: demoBlockReason },
      { title: formatBubbleTitleWithLen("Bubble 3 — Closing Interior (DP Rp850rb)", bubble3), text: bubble3, highlight: true, waNumber },
      { title: formatBubbleTitleWithLen("Bubble 4 — Follow Up Singkat", bubble4), text: bubble4, highlight: false, waNumber }
    ];
  }

  /* ================= 5. KONTRAKTOR (Rp9.500.000) ================= */
  if (cat === "kontraktor") {
    let kontGap = "tapi belum ada web resmi yang menyusun rekam jejak proyek dan mengarahkan calon klien ke form survey.";
    if (cond === "biolink") {
      kontGap = "tapi tautan di bio masih aggregator tanpa web resmi yang menyusun rekam jejak proyek dan form survey.";
    } else if (cond === "canva") {
      kontGap = "tapi profil dan rincian proyek masih berupa file canva/PDF terpisah tanpa alur form survey.";
    } else if (cond === "carrd") {
      kontGap = "tapi tautan di bio masih ringkas sehingga belum memuat rekam jejak proyek dan form survey secara utuh.";
    }

    const bubble1 = `selamat ${timeWord} ${sapaanKhusus}, saya idris dari ZIGFT studio. apakah saya terhubung dengan admin atau bagian management ${biro}?`;

    const bubble2 = `terima kasih responsnya ${sapaanKhusus}. saya idris dari ZIGFT studio. ${obsPrefix} ${biro}, hasil pengerjaannya rapi ${kontGap}\n\nkami fokus 1 paket sistem web kredibilitas & akuisisi kontraktor (5-7 hari kerja, Rp9.500.000 sekali bayar, multi-halaman + setup SEO teknis, domain khusus terpisah, DP 50% di awal). contoh struktur:\n${demoText}\n\nisi dan warna disesuaikan penuh. untuk kebutuhan profil perusahaan seperti ini, baiknya diteruskan ke pemilik dulu?`;

    const bubble3 = `siap ${sapaanSingkat}, berikut ringkasan singkat untuk diteruskan ke pemilik ${biro}:\n\npaket web kredibilitas & akuisisi kontraktor (multi-halaman, struktur portofolio proyek selesai, alur form survey lokasi, setup SEO dasar & teknis + Google Search Console). investasi Rp9.500.000 sekali bayar (DP 50% = Rp4.750.000 di awal, pelunasan setelah selesai; domain khusus terpisah). contoh: ${demoText}\n\njika pemilik berkenan, saya siap diskusi singkat mengenai rancangan kedepannya melalui sebuah grup WhatsApp atau melalui chat ini.`;

    const bubble4 = `selamat ${timeWord} ${sapaanKhusus}, izin menyapa singkat. apakah ringkasan paket web kontraktor kemarin sudah sempat diteruskan ke pemilik ${biro}? jika ada yang ingin dibahas atau memang belum jadi prioritas dulu, kabari saja ya. terima kasih.`;

    return [
      { title: formatBubbleTitleWithLen(b1Label, bubble1), text: bubble1, highlight: false, waNumber },
      { title: formatBubbleTitleWithLen("Bubble 2 — Sistem Web Kontraktor (Rp9,5jt)", bubble2), text: bubble2, highlight: true, waNumber, blockReason: demoBlockReason },
      { title: formatBubbleTitleWithLen("Bubble 3 — Ringkasan Forward ke Pemilik (DP Rp4,75jt)", bubble3), text: bubble3, highlight: true, waNumber, blockReason: demoBlockReason },
      { title: formatBubbleTitleWithLen("Bubble 4 — Follow Up Singkat", bubble4), text: bubble4, highlight: false, waNumber }
    ];
  }

  /* ================= 6. DEVELOPER REAL ESTATE (Rp9.500.000) ================= */
  let devGap = "tapi belum ada web resmi yang merangkum tipe unit, siteplan, dan alur survey lokasi calon pembeli.";
  if (cond === "biolink") {
    devGap = "tapi tautan di bio masih aggregator tanpa web resmi yang merangkum tipe unit, siteplan, dan alur survey lokasi.";
  } else if (cond === "canva") {
    devGap = "tapi info tipe unit dan pricelist masih berupa file canva/PDF terpisah tanpa alur form survey lokasi.";
  } else if (cond === "carrd") {
    devGap = "tapi tautan di bio masih ringkas sehingga belum merangkum tipe unit, siteplan, dan alur survey lokasi.";
  }

  const bubble1 = `selamat ${timeWord} ${sapaanKhusus}, saya idris dari ZIGFT studio. apakah saya terhubung dengan admin atau bagian marketing ${biro}?`;

  const bubble2 = `terima kasih responsnya ${sapaanKhusus}. saya idris dari ZIGFT studio. ${obsPrefix} ${biro}, proyek huniannya menarik ${devGap}\n\nkami fokus 1 paket sistem web kredibilitas & akuisisi developer (5-7 hari kerja, Rp9.500.000 sekali bayar, multi-halaman + setup SEO teknis, domain khusus terpisah, DP 50% di awal). contoh struktur:\n${demoText}\n\nisi, unit, dan warna disesuaikan penuh. untuk peningkatan kanal digital seperti ini, baiknya diteruskan ke pimpinan/pemilik dulu?`;

  const bubble3 = `siap ${sapaanSingkat}, berikut ringkasan singkat untuk diteruskan ke pimpinan ${biro}:\n\npaket web kredibilitas & akuisisi developer perumahan (multi-halaman, katalog tipe unit & kawasan, alur form survey/KPR langsung ke WA marketing, setup SEO dasar & teknis + Google Search Console). investasi Rp9.500.000 sekali bayar (DP 50% = Rp4.750.000 di awal, pelunasan setelah selesai; domain khusus terpisah). contoh: ${demoText}\n\njika relevan, saya siap jadwalkan diskusi singkat melalui pesan chat ini atau grup WhatsApp.`;

  const bubble4 = `selamat ${timeWord} ${sapaanKhusus}, izin menyapa singkat. apakah ringkasan paket web developer kemarin sudah sempat diteruskan ke pimpinan ${biro}? jika ada yang ingin dibahas atau memang belum jadi prioritas dulu, kabari saja ya. terima kasih.`;

  return [
    { title: formatBubbleTitleWithLen(b1Label, bubble1), text: bubble1, highlight: false, waNumber },
    { title: formatBubbleTitleWithLen("Bubble 2 — Sistem Web Developer (Rp9,5jt)", bubble2), text: bubble2, highlight: true, waNumber, blockReason: demoBlockReason },
    { title: formatBubbleTitleWithLen("Bubble 3 — Ringkasan Forward ke Pimpinan (DP Rp4,75jt)", bubble3), text: bubble3, highlight: true, waNumber, blockReason: demoBlockReason },
    { title: formatBubbleTitleWithLen("Bubble 4 — Follow Up Singkat", bubble4), text: bubble4, highlight: false, waNumber }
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

  /* PIPELINE VF / WO KILAT NORMAL (4 BUBBLE — TETAP RP800.000) */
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

  /* PIPELINE HIGH-TICKET NORMAL (5 BUBBLE — 3 TIER RESMI) */
  const cat = getItemCategory(data);
  const prof = getHighTicketProfile(cat);
  const demoUrl = getDemoLink(cat);
  const demoMissing = !demoUrl;
  const demoDisplay = demoUrl || "[LINK DEMO BELUM TERSEDIA]";
  const blockReason = demoMissing ? `Link demo ${CATEGORY_META[cat].shortTitle} belum diisi di menu Ubah/Tambah Link Demo.` : "";

  const bubble1 = `selamat ${data.time} bapak/ibu tim ${data.biro}, saya idris dari ZIGFT studio. apakah saya terhubung dengan admin atau bagian ${prof.divisi} ${data.biro}?`;

  const rawDiag = tplObj ? sanitizeArsitekturTemplateBody(tplObj.body) : "";
  const diagnosa = ensureEndingPeriod(stripTrailingPermissionQuestion(fillPlaceholders(rawDiag, data, cat)));

  const bubble2 = `terima kasih responsnya bapak/ibu tim ${data.biro}. saya idris dari ZIGFT studio, fokus pembuatan web profil & katalog bisnis.\n\ntadi sempat lihat postingan ${data.biro} ${data.postDate} soal ${data.postTopic}, ${prof.pujian}. ${diagnosa}\n\nkami bantu buatkan web khusus ${prof.layananLabel} (3-7 hari kerja). ini contoh tampilannya:`;

  const bubble3 = `${demoDisplay}\n\ndi atas itu ${prof.demoKonsep}.\n\nisi dan warna disesuaikan penuh. paling pas diteruskan ke ${prof.pengambilKeputusan} atau ada yang mau dicek dulu?`;

  const bubble4 = buildHighTicketPricingBubble();

  const bubble5 = `selamat ${data.time} bapak/ibu tim ${data.biro}, izin menyapa singkat. apakah contoh web dan rincian paket kemarin sudah sempat dicek? jika ada yang ingin dibahas atau memang belum jadi prioritas dulu, kabari saja ya. terima kasih.`;

  return [
    { title: formatBubbleTitleWithLimit("Bubble 1 — Ketuk Pintu", bubble1), text: bubble1, highlight: false, waNumber, blockReason },
    { title: formatBubbleTitleWithLimit(`Bubble 2 — Intro & Observasi (${tplObj ? tplObj.label : CATEGORY_META[cat].shortTitle})`, bubble2), text: bubble2, highlight: true, waNumber, blockReason },
    { title: formatBubbleTitleWithLimit(`Bubble 3 — Demo ${CATEGORY_META[cat].shortTitle}`, bubble3), text: bubble3, highlight: true, waNumber, blockReason },
    { title: formatBubbleTitleWithLimit("Bubble 4 — Paket & Pembayaran", bubble4), text: bubble4, highlight: true, waNumber, blockReason },
    { title: formatBubbleTitleWithLimit("Bubble 5 — Follow Up Singkat", bubble5), text: bubble5, highlight: false, waNumber, blockReason }
  ];
}
