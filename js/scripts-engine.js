/* =========================================================================
   ZIGFT OUTREACH OS — MESIN PEMBANGUN SCRIPT BUBBLE
   (Struktur Baru 5 Bubble Soft Non-Sales untuk Arsitektur / Kontraktor / Dev / Interior)
   ========================================================================= */
const OFFICIAL_SITE_URL = "https://zigft.vercel.app/";

function sanitizeDomain(rawUrl) {
  return (rawUrl || "").trim().replace(/^https?:\/\//i, "").replace(/\/+$/, "");
}

function getHighTicketProfile(cat) {
  if (cat === "kontraktor") {
    return {
      bidang: "perusahaan kontraktor",
      istilah: "tim",
      karya: "rekam jejak proyek konstruksi",
      tujuan: "calon klien",
      demoIntro: "tampilan di atas pakai contoh profil PT Putra Bangun Indah sebagai gambaran gimana rekam jejak proyek konstruksi, lingkup pekerjaan, sampai kontak survei bisa ditata rapi dalam satu halaman.",
      tanyaSpesifik: (biro) => `kalau dari pengalaman ${biro} sendiri, calon klien yang datang dari IG lebih sering nanya bukti proyek yang sudah selesai dulu atau rincian lingkup kerja (bangun baru/renovasi/skala proyek) sebelum lanjut konsultasi?`,
      pricingLabel: "skala perusahaan kontraktor",
      pricingScope: "profil perusahaan, rekam jejak proyek, rincian layanan konstruksi, mobile-friendly + tombol WA, gratis domain .com/.id 1 tahun"
    };
  }
  if (cat === "developer") {
    return {
      bidang: "developer perumahan",
      istilah: "pengembang",
      karya: "daftar tipe unit & info kawasan",
      tujuan: "calon pembeli",
      demoIntro: "tampilan di situ sifatnya contoh fiktif buat nunjukin gimana info kawasan, tipe unit rumah, spesifikasi bangunan, sampai tombol jadwal survei lokasi bisa tersusun rapi dalam satu halaman.",
      tanyaSpesifik: (biro) => `kalau dari pemasaran unit ${biro} sekarang, calon pembeli paling sering nanya ulang di bagian mana ya—soal pilihan tipe unit & spesifikasi, atau arah lokasi & jadwal survei?`,
      pricingLabel: "skala developer perumahan",
      pricingScope: "profil pengembang, katalog tipe unit & kawasan, spesifikasi rumah, mobile-friendly + tombol survei WA, gratis domain .com/.id 1 tahun"
    };
  }
  if (cat === "interior") {
    return {
      bidang: "studio design interior",
      istilah: "studio",
      karya: "karya & proyek interior",
      tujuan: "calon klien",
      demoIntro: "tampilan di atas pakai contoh DNT Interior sebagai gambaran gimana pengantar profil, galeri proyek interior, sampai alur konsultasi tertata rapi di satu web.",
      tanyaSpesifik: (biro) => `dari contoh tadi, kira-kira buat ${biro} sekarang lebih kepakai yang fokus nunjukin galeri ruang per kategori dulu, atau sekalian rapiin penjelasan alur pengerjaan buat calon klien yang baru tanya-tanya?`,
      pricingLabel: "skala studio interior",
      pricingScope: "profil studio, kurasi proyek interior, rincian layanan, mobile-friendly + tombol WA, gratis domain .com/.id 1 tahun"
    };
  }
  return {
    bidang: "biro arsitektur",
    istilah: "studio",
    karya: "karya desain & portofolio",
    tujuan: "calon klien",
    demoIntro: "nama Sena studio di situ cuma contoh fiktif aja ya, buat ngasih gambaran gimana pengantar profil, susunan karya, sampai rincian layanan bisa tertata rapi dalam satu halaman.",
    tanyaSpesifik: (biro) => `dari contoh tadi, kira-kira buat ${biro} sekarang lebih kepakai yang fokus nunjukin galeri proyek per kategori dulu, atau sekalian rapiin alur penjelasan layanan buat calon klien yang baru tanya-tanya?`,
    pricingLabel: "skala biro arsitektur",
    pricingScope: "profil studio, kurasi proyek, rincian layanan, mobile-friendly + tombol WA, gratis domain .com/.id 1 tahun"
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
    rekamJejakText = `padahal sudah berpengalaman sejak ${tahun} dan memiliki kualifikasi ${sertifikat}`;
  } else if (tahun) {
    rekamJejakText = `padahal sudah berpengalaman sejak ${tahun}`;
  } else if (sertifikat) {
    rekamJejakText = `padahal sudah memiliki kualifikasi ${sertifikat}`;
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

function buildHighTicketPricingBubble(biro, cat) {
  const prof = getHighTicketProfile(cat);
  return `kalau soal rincian biaya sama cakupan fasilitas lengkapnya, kebetulan semua sudah kami tulis jelas di situs resmi ZIGFT studio ini:\n\n${OFFICIAL_SITE_URL}\n\nringkasnya untuk ${prof.pricingLabel} ada 3 pilihan paket (aktif selamanya, estimasi 3-7 hari kerja):\n• 1 halaman eksklusif — Rp2.500.000 (${prof.pricingScope})\n• multi-page (hingga 5 halaman) — Rp5.500.000 (beranda, profil, detail proyek per kategori, layanan, & kontak terpisah)\n• full catalog (hingga 8 halaman) — Rp9.500.000 (katalog proyek lengkap, halaman studi kasus mendalam, & optimasi kecepatan penuh)\n\nuntuk pembayaran juga aman dan nggak bikin ragu di awal: DP 50% baru dibayar setelah draf awal ${biro} kami kirim dan disetujui, sisa 50% waktu web siap tayang. bisa dicek dulu di ${OFFICIAL_SITE_URL} kapan pun sempat ya.`;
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
    : `tim ${biro}`;

  /* HIGH-TICKET (ARSITEKTUR / KONTRAKTOR / DEVELOPER) — STRUKTUR BARU 5 BUBBLE SOFT */
  if (cat === "arsitektur" || cat === "kontraktor" || cat === "developer") {
    const prof = getHighTicketProfile(cat);
    const blockReason = demoMissing ? `Link demo ${CATEGORY_META[cat].shortTitle} belum diisi di menu Ubah/Tambah Link Demo.` : "";

    const bubble1Title = cond === "followup"
      ? "Bubble 1 — Sapaan Ringan (Lewati Jika Kemarin Sudah Dibalas)"
      : "Bubble 1 — Sapaan Ringan (Non-Sales)";
    const bubble1 = `selamat ${timeWord} ${sapaanKhusus}, saya idris. maaf mengganggu sebentar, ini benar terhubung dengan admin atau manajemen ${biro} ya?`;

    let diagLine = `cuma pas saya coba cari, kelihatannya ${biro} belum ada halaman web resminya ya. padahal kalau profil sama ${prof.karya} terkumpul rapi di satu tempat, ${prof.tujuan} nggak perlu scroll jauh dari IG.`;
    if (cond === "biolink") {
      diagLine = `cuma saya lihat tautan di bio masih terbagi ke beberapa tombol link aggregator dan belum ada halaman web sendiri. kadang buat ${prof.tujuan} baru, info yang kepisah gitu agak bingungin waktu mau lihat ${prof.karya}.`;
    } else if (cond === "canva") {
      diagLine = `cuma saya lihat rincian info dan pricelistnya masih berbentuk file canva atau PDF terpisah. kalau dibuka dari HP, biasanya ${prof.tujuan} lebih nyaman lihat langsung di halaman web yang ringan.`;
    } else if (cond === "carrd") {
      diagLine = `cuma tautan yang terpasang di bio sekarang masih ringkas banget dan belum memuat susunan ${prof.karya} secara utuh buat ${prof.tujuan} yang pengen kenal lebih dalam.`;
    } else if (cond === "followup") {
      diagLine = `kemarin saya sempat mampir lihat profil IG ${biro} dan rasanya sayang kalau ${prof.karya} yang sudah rapi belum terkumpul di satu web resmi sendiri.`;
    }

    const bubble2 = `terima kasih sudah respon ${sapaanKhusus}. kenalkan singkat saja, saya idris dari ZIGFT studio, kami biasanya bantu rapikan tampilan profil dan web untuk ${prof.bidang}.\n\ntadi sempat mampir lihat postingan ${biro} di instagram, kelihatan rapi dan niat banget pengerjaannya. ${diagLine}\n\nkebetulan kami biasa bantu buatkan web seperti itu menyesuaikan karakter ${biro}, pengerjaannya sekitar 3-7 hari kerja. biar langsung kebayang bentuknya tanpa panjang lebar, saya taruh contoh referensinya di pesan bawah ya.`;

    const bubble3 = `ini contoh referensi yang tadi saya maksud:\n\n${demoText}\n\n${prof.demoIntro} kalau nanti dibuat untuk ${biro}, tentu isi dan nuansa tampilannya menyesuaikan identitas ${biro} sendiri.\n\n${prof.tanyaSpesifik(biro)}`;

    const bubble4 = buildHighTicketPricingBubble(biro, cat);

    const bubble5 = `selamat ${timeWord} ${sapaanKhusus}, izin menyapa singkat biar pesan sebelumnya nggak ketimbun. kalau ada waktu luang buat lihat contoh web yang tadi, boleh kabari saja ya—kalau memang belum pas waktunya sekarang juga nggak masalah sama sekali. terima kasih waktunya.`;

    return [
      { title: bubble1Title, text: bubble1, highlight: false, waNumber, blockReason },
      { title: "Bubble 2 — Terima Kasih, Observasi, Solusi & Soft Transition", text: bubble2, highlight: true, waNumber, blockReason },
      { title: `Bubble 3 — Demo ${CATEGORY_META[cat].shortTitle} & Pertanyaan Lanjutan`, text: bubble3, highlight: true, waNumber, blockReason },
      { title: "Bubble 4 — Penawaran Resmi (zigft.vercel.app)", text: bubble4, highlight: true, waNumber, blockReason },
      { title: "Bubble 5 — Follow Up Santai", text: bubble5, highlight: false, waNumber, blockReason }
    ];
  }

  /* VF / WO / INTERIOR CLOSING CEPAT (TETAP 4 BUBBLE RP800.000) */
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
     PIPELINE HIGH-TICKET (ARSITEKTUR / INTERIOR / KONTRAKTOR / DEVELOPER)
     STRUKTUR BARU 5 BUBBLE SOFT NON-SALES
     ========================================================================= */
  const cat = getItemCategory(data);
  const prof = getHighTicketProfile(cat);
  const demoUrl = getDemoLink(cat);
  const demoMissing = !demoUrl;
  const demoDisplay = demoUrl || "[LINK DEMO BELUM TERSEDIA]";
  const blockReason = demoMissing ? `Link demo ${CATEGORY_META[cat].shortTitle} belum diisi di menu Ubah/Tambah Link Demo.` : "";

  /* Bubble 1: Sapaan ringan, halus, tidak terdengar seperti sales */
  const bubble1 = `selamat ${data.time} tim ${data.biro}, saya idris. maaf mengganggu waktunya sebentar, ini benar terhubung dengan admin atau bagian manajemen ${data.biro} ya?`;

  /* Bubble 2: Terima kasih + perkenalan singkat + observasi + diagnosa + solusi + soft transition (tanpa izin) */
  let rawDiag = tplObj ? sanitizeArsitekturTemplateBody(tplObj.body) : "";
  if (cat === "kontraktor") {
    rawDiag = rawDiag.replace(/biro arsitektur/gi, "perusahaan kontraktor").replace(/karya desain arsitektur/gi, "proyek konstruksi");
  } else if (cat === "developer") {
    rawDiag = rawDiag.replace(/biro arsitektur/gi, "developer perumahan").replace(/karya desain arsitektur/gi, "unit dan kawasan perumahan");
  }
  const diagnosaSolusi = stripTrailingPermissionQuestion(fillPlaceholders(rawDiag, data, cat));

  const bubble2 = `terima kasih sudah respon tim ${data.biro}. kenalkan singkat saja, saya idris dari ZIGFT studio, kami biasanya bantu rapikan tampilan profil dan web untuk ${prof.bidang}.\n\ntadi sempat lihat postingan ${data.biro} pada ${data.postDate} soal ${data.postTopic}, kelihatan rapi dan detail banget pengerjaannya. dari situ saya sekalian cek profil instagramnya, ${diagnosaSolusi} biar langsung kebayang bentuknya tanpa harus dibayangin, saya taruh contoh referensinya di pesan bawah ya.`;

  /* Bubble 3: Lanjutan soft transition + link demo + penjelasan fiktif + pertanyaan spesifik */
  const bubble3 = `ini contoh referensi yang tadi saya maksud:\n\n${demoDisplay}\n\n${prof.demoIntro} nanti kalau dibuat untuk ${data.biro}, tentu isi dan nuansa tampilannya ikut menyesuaikan karakter ${data.biro} sendiri.\n\n${prof.tanyaSpesifik(data.biro)}`;

  /* Bubble 4: Harga lengkap penawaran resmi dari situs ZIGFT studio (khusus kas besar) */
  const bubble4 = buildHighTicketPricingBubble(data.biro, cat);

  /* Bubble 5: Follow up santai */
  const bubble5 = `selamat ${data.time} tim ${data.biro}, izin menyapa singkat biar pesan sebelumnya nggak ketimbun. kalau ada waktu luang buat lihat contoh web yang tadi, boleh kabari saja ya—kalau memang belum pas waktunya sekarang juga nggak masalah sama sekali. terima kasih waktunya.`;

  return [
    { title: "Bubble 1 — Sapaan Ringan (Non-Sales)", text: bubble1, highlight: false, waNumber, blockReason },
    { title: `Bubble 2 — Intro, Observasi, Solusi & Soft Transition (${tplObj ? tplObj.label : CATEGORY_META[cat].shortTitle})`, text: bubble2, highlight: true, waNumber, blockReason },
    { title: "Bubble 3 — Demo Fiktif & Pertanyaan Spesifik", text: bubble3, highlight: true, waNumber, blockReason },
    { title: "Bubble 4 — Penawaran Resmi (zigft.vercel.app)", text: bubble4, highlight: true, waNumber, blockReason },
    { title: "Bubble 5 — Follow Up Santai", text: bubble5, highlight: false, waNumber, blockReason }
  ];
}
