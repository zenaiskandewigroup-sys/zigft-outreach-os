/* =========================================================================
   ZIGFT OUTREACH OS — MESIN PEMBANGUN SCRIPT BUBBLE
   (Restorasi Bubble 2 + Bubble 3 Old Script + Pricelist Resmi Rp2,5jt-Rp9,5jt)
   ========================================================================= */
function sanitizeDomain(rawUrl) {
  return (rawUrl || "").trim().replace(/^https?:\/\//i, "").replace(/\/+$/, "");
}

function fillPlaceholders(rawText, data) {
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

  let out = rawText;
  out = out.replace(/\[\s*nama\s*(?:biro|studio|target|usaha)(?:\/architect-nya)?\s*\]/gi, data.biro || "");
  out = out.replace(/\[\s*(?:tanggal|jam|waktu)(?:\s*\/?\s*(?:tanggal|jam|waktu))?\s*posting(?:an)?\s*\]/gi, data.postDate || "");
  out = out.replace(/\[\s*(?:isi|topik)\s*postingan\s*\]/gi, data.postTopic || "");
  out = out.replace(/\[\s*(?:link\s*)?website\s*\]/gi, cleanWeb || "website resmi");
  out = out.replace(/\[\s*jenis\s*usaha\s*\]/gi, jenisUsaha);
  out = out.replace(/\[\s*jam\s*\]/gi, data.time || "");
  out = out.replace(/\s*\[\s*rekam\s*jejak\s*\]/gi, rekamJejakText ? ` (${rekamJejakText})` : "");
  return out;
}

function buildClosingCepatBubbles(data) {
  const cat = data.ccCategory || getItemCategory(data) || "wo";
  const cond = data.ccCondition || "noweb";
  const timeWord = data.time || "pagi";
  const biro = data.biro || "";
  const contactNote = (data.ccContact || "").trim();
  const waNumber = normalizeWaNumber(data.waNumber || "");
  const demoLink = DEFAULT_DEMOS[cat] || DEFAULT_DEMOS.vf;

  const sapaanKhusus = contactNote
    ? (/^(admin|pak|bapak|bu|ibu)\b/i.test(contactNote) ? `${contactNote} tim ${biro}` : `bapak/ibu ${contactNote} tim ${biro}`)
    : `bapak/ibu tim ${biro}`;

  const bubble1Title = cond === "followup"
    ? "Bubble 1 — Ketuk Pintu (Lewati Jika Kemarin Sudah Dibalas)"
    : "Bubble 1 — Ketuk Pintu (Untuk Prospek Baru)";
  const bubble1 = `selamat ${timeWord} ${sapaanKhusus}, saya idris dari ZIGFT studio. apakah saya terhubung dengan admin atau bagian management ${biro}?`;

  let bubble2Title = "Bubble 2 — Skrip Demo & Katalog";
  let bubble2 = "";

  if (cat === "arsitektur") {
    bubble2Title = "Bubble 2 — Apresiasi & Penawaran Website Portofolio Biro Arsitek";
    bubble2 = `terima kasih atas responsnya ${sapaanKhusus}. sebelum pembicaraan berlanjut, izinkan saya memperkenalkan diri terlebih dahulu. saya idris dari ZIGFT studio, agensi digital yang berfokus pada pengembangan website portofolio untuk biro arsitektur dan interior design studio guna meningkatkan kredibilitas serta memperkuat kepercayaan calon klien.\n\nsetelah melakukan observasi pada profil instagram ${biro}, kami melihat pendekatan desain yang ditampilkan sangat kompeten dan detail, namun belum dilengkapi website resmi sebagai pusat kurasi portofolio dan rincian layanan. kami dapat merancang website resmi eksklusif khusus untuk ${biro} dalam waktu pengerjaan sekitar 3-7 hari kerja. boleh saya tunjukkan contoh website demonya?`;

    const bubble3Ars = `baik ${sapaanKhusus}, ini dia contoh website demo yang sudah kami siapkan sebagai bahan referensi dan pertimbangan:\n\n${demoLink}\n\nkami menggunakan nama studio fiktif yaitu Sena studio sebagai tema utama dari demo website ini. di dalamnya bapak/ibu bisa melihat gambaran bagaimana pengantar profil studio, penyajian karya portofolio, hingga rincian layanan tersusun rapi dalam satu website resmi.\n\nuntuk pembuatan website resmi ${biro} nantinya, tentu akan kami rancang ulang menyesuaikan identitas visual dan ciri khas dari ${biro}. kira-kira bagian atau gaya penyajian seperti apa yang paling sesuai dengan kebutuhan saat ini?`;

    const bubble3bArs = `untuk gambaran investasinya, berikut 3 pilihan skala paket resmi pembuatan website portofolio dari ZIGFT studio (estimasi pengerjaan 3-7 hari kerja, aktif selamanya):\n\n1. Paket 1 Halaman Eksklusif — Rp2.500.000\n• Desain eksklusif 1 halaman menyesuaikan identitas visual ${biro}\n• Pengantar profil firma, kurasi portofolio proyek, & rincian layanan\n• Mobile-friendly + integrasi tombol konsultasi langsung ke WhatsApp\n• Gratis domain resmi (.com atau .id) selama 1 tahun & server cepat\n\n2. Paket Multi-Page (Hingga 5 Halaman) — Rp5.500.000\n• Seluruh fasilitas paket utama dengan pemisahan halaman khusus (Beranda, Profil Firma, Portofolio Detail per Kategori, Layanan, & Kontak)\n\n3. Paket Full Catalog (Hingga 8 Halaman) — Rp9.500.000\n• Seluruh fasilitas paket 5 halaman ditambah sistem katalog proyek lengkap, halaman studi kasus proyek mendalam, serta optimasi kecepatan akses penuh\n\nseluruh paket menggunakan skema pembayaran aman: DP 50% baru dibayarkan setelah pratinjau draf awal ${biro} kami kirimkan dan disetujui, lalu pelunasan 50% setelah website resmi siap tayang. kira-kira skala paket mana yang paling sesuai dengan kebutuhan ${biro} saat ini?`;

    const bubble4Ars = `selamat ${timeWord} ${sapaanKhusus}, izin menindaklanjuti pesan kami sebelumnya agar tidak tertimbun chat masuk. apakah ${sapaanKhusus} bersedia meninjau contoh website demo khusus biro arsitektur yang sudah kami siapkan? terima kasih.`;

    return [
      { title: bubble1Title, text: bubble1, highlight: false, waNumber },
      { title: bubble2Title, text: bubble2, highlight: true, waNumber },
      { title: "Bubble 3 — Kirim Website Demo Arsitektur", text: bubble3Ars, highlight: true, waNumber },
      { title: "Bubble 3B — Pricelist Resmi Agensi (Rp2,5 Jt – Rp9,5 Jt)", text: bubble3bArs, highlight: true, waNumber },
      { title: "Bubble 4 — Follow Up Sopan (H+1)", text: bubble4Ars, highlight: false, waNumber }
    ];
  }

  if (cond === "followup") {
    bubble2Title = "Bubble 2 — Follow-Up Singkat Kemarin + Link Demo";
    bubble2 = `selamat ${timeWord} ${sapaanKhusus}, izin menyusulkan contoh tampilan website katalog yang sempat kami sampaikan kemarin agar lebih mudah ditinjau:\n\n${demoLink}\n\nkami biasa bantu buatkan website katalog terima beres dalam 24-48 jam dengan biaya Rp350.000 (sekali bayar, aktif selamanya). kira-kira model tampilan seperti ini sudah sesuai untuk ${biro}?`;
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
      bubble2 = `terima kasih responsnya ${sapaanKhusus}. saya idris dari ZIGFT studio, tadi sempat lihat IG ${biro} portofolionya bagus ${gapObservation} sehingga admin masih harus kirim foto dan pricelist satu per satu ke calon pengantin.\n\nkami biasa bantu buatkan website katalog terima beres dalam 24-48 jam dengan biaya Rp350.000 (sekali bayar, aktif selamanya). contoh tampilannya seperti ini:\n${demoLink}\n\nkira-kira model tampilan seperti ini sudah sesuai untuk ${biro}?`;
    } else {
      bubble2 = `terima kasih responsnya ${sapaanKhusus}. saya idris dari ZIGFT studio, tadi sempat lihat IG ${biro} karyanya rapi ${gapObservation} sehingga admin masih harus kirim foto satu per satu ke penanya baru.\n\nkami biasa bantu buatkan website katalog terima beres dalam 24-48 jam dengan biaya Rp350.000 (sekali bayar, aktif selamanya). contoh tampilannya seperti ini:\n${demoLink}\n\nkira-kira model tampilan seperti ini sudah sesuai untuk ${biro}?`;
    }
  }

  const bubble3 = `selamat ${timeWord} ${sapaanKhusus}, izin menyapa kembali secara singkat agar tautan contoh website yang kami kirimkan tadi tidak tertimbun chat masuk.\n\nkebetulan minggu ini masih tersedia 1 slot pengerjaan kilat 24-48 jam di biaya Rp350.000 (sekali bayar, aktif selamanya). agar tim ${biro} merasa aman di awal, kami bisa susunkan dulu draf tampilan awalnya—pembayaran DP 50% (Rp175.000) cukup dilakukan setelah draf awal kami kirimkan dan disetujui. apakah boleh kami bantu buatkan draf awalnya untuk ${biro}?`;

  const bubble4 = `siap ${sapaanKhusus}, terima kasih atas kepercayaannya. langsung kami susunkan pratinjau draf awalnya menggunakan identitas dan beberapa contoh karya ${biro} dalam 24-48 jam ke depan.\n\nuntuk pengamanan jadwal pengerjaan hari ini, kami hanya membutuhkan 3 data awal berikut:\n1. logo ${biro} (jika ada)\n2. rincian layanan / daftar paket harga\n3. 6-10 foto hasil pengerjaan terbaik\n\npembayaran dapat dilakukan melalui transfer penuh Rp350.000 atau DP 50% (Rp175.000) setelah draf awal ditinjau. apakah bahan-bahannya sudah siap untuk kami susunkan hari ini?`;

  return [
    { title: bubble1Title, text: bubble1, highlight: false, waNumber },
    { title: bubble2Title, text: bubble2, highlight: true, waNumber },
    { title: "Bubble 3 — Sapuan Sore / Anti-Ghosting (Opsi Draf Awal / DP Rp175rb)", text: bubble3, highlight: true, waNumber },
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

  /* BUBBLE 1 — PEMBUKA (KETUK PINTU) */
  const bubble1 = `selamat ${data.time} bapak atau ibu tim ${data.biro}, saya idris dari ZIGFT studio. apakah saya berbicara dengan admin atau perwakilan management terkait?`;

  if (pipeline === "vfwo") {
    const bubble2Vfwo = fillPlaceholders(tplObj ? tplObj.body : "", data);
    const sub = data.vfwoSubtype || "wo";
    const rawDemo = (data.vfwoDemo || getSavedDemoBySubtype(sub)).trim();
    const demoDisplay = rawDemo || (sub === "wo" ? DEFAULT_DEMOS.wo : DEFAULT_DEMOS.vf);
    const detailLine = data.vfwoDetail
      ? ` (termasuk penyajian layanan seperti ${data.vfwoDetail})`
      : "";

    const katalogHeading = sub === "wo"
      ? "contoh tampilan website profil dan katalog yang sudah kami siapkan sebagai bahan referensi:"
      : "contoh tampilan website profil dan katalog furniture/interior yang sudah kami siapkan sebagai bahan referensi:";
    const profilLabel = sub === "wo" ? "profil usaha" : "profil workshop";
    const rincianLabel = sub === "wo" ? "rincian paket layanan" : "rincian katalog layanan";
    const daftarLabel = sub === "wo" ? "daftar paket" : "daftar layanan";

    const bubble3Vfwo = `baik bapak/ibu tim ${data.biro}, ini dia ${katalogHeading}\n\n${demoDisplay}\n\ndi dalamnya bapak/ibu bisa melihat gambaran bagaimana ${profilLabel}, galeri hasil kerja${detailLine}, ${rincianLabel}, hingga tombol konsultasi langsung ke WhatsApp tersusun rapi dalam satu halaman.\n\nnantinya seluruh tampilan, foto, dan ${daftarLabel} akan kami sesuaikan 100% dengan identitas ${data.biro} dalam waktu 24-48 jam (biaya terima beres Rp350.000, aktif selamanya). apakah tampilannya sudah sesuai dengan gambaran yang bapak/ibu butuhkan?`;

    const bubble4Vfwo = `selamat ${data.time} bapak/ibu tim ${data.biro}, izin menyapa kembali secara singkat agar pesan kami kemarin tidak tertimbun chat masuk. terkait referensi website profil dan katalog paket yang kami sampaikan kemarin, apakah boleh kami kirimkan contoh tampilannya untuk bapak/ibu tinjau sebentar? terima kasih.`;

    return [
      { title: "Bubble 1 — Pembuka (Ketuk Pintu)", text: bubble1, waNumber },
      { title: `Bubble 2 — Penawaran Singkat (${tplObj ? tplObj.label : "VF/WO"})`, text: bubble2Vfwo, waNumber },
      { title: "Bubble 3 — Kirim Website Demo & Paket Rp350rb", text: bubble3Vfwo, waNumber },
      { title: "Bubble 4 — Follow Up Singkat (H+1)", text: bubble4Vfwo, waNumber }
    ];
  }

  /* =========================================================================
     PIPELINE ARSITEKTUR — 6 BUBBLE FULL OLD SCRIPT + PRICELIST RESMI
     ========================================================================= */
  const bubble2Ars = `terima kasih atas responsnya bapak/ibu tim ${data.biro}. sebelum pembicaraan berlanjut, izinkan saya memperkenalkan diri terlebih dahulu. saya idris dari ZIGFT studio, agensi digital yang berfokus pada pengembangan website portofolio untuk biro arsitektur dan interior design studio guna meningkatkan kredibilitas serta memperkuat kepercayaan calon klien.\n\njadi tadi kami melihat salah satu postingan dari ${data.biro} pada ${data.postDate} tentang ${data.postTopic}, yang memberikan kesan bahwa ${data.biro} sangat kompeten, profesional, dan detail dalam mengerjakan setiap proyek. dari sana kami juga melakukan observasi ke profil instagram ${data.biro} untuk melihat bagaimana penyajian portofolionya disusun untuk calon klien.`;

  const rawStudyCase = tplObj ? sanitizeArsitekturTemplateBody(tplObj.body) : "";
  const bubble3Ars = fillPlaceholders(rawStudyCase, data);

  const bubble4Ars = `baik bapak/ibu tim ${data.biro}, ini dia contoh website demo yang sudah kami siapkan sebagai bahan referensi dan pertimbangan:\n\nhttps://v0-sena-studio.vercel.app/\n\nkami menggunakan nama studio fiktif yaitu Sena studio sebagai tema utama dari demo website ini. di dalamnya bapak/ibu bisa melihat gambaran bagaimana pengantar profil studio, penyajian karya portofolio, hingga rincian layanan tersusun rapi dalam satu website resmi.\n\nuntuk pembuatan website resmi ${data.biro} nantinya, tentu akan kami rancang ulang menyesuaikan identitas visual dan ciri khas dari ${data.biro}. setelah tim ${data.biro} sempat meninjau contoh website demo tersebut, kira-kira bagian atau gaya penyajian seperti apa yang paling sesuai dengan kebutuhan saat ini?`;

  const bubble4bArs = `untuk gambaran investasinya, berikut 3 pilihan skala paket resmi pembuatan website portofolio dari ZIGFT studio (estimasi pengerjaan 3-7 hari kerja, aktif selamanya):\n\n1. Paket 1 Halaman Eksklusif — Rp2.500.000\n• Desain eksklusif 1 halaman menyesuaikan identitas visual ${data.biro}\n• Pengantar profil firma, kurasi portofolio proyek, & rincian layanan\n• Mobile-friendly + integrasi tombol konsultasi langsung ke WhatsApp\n• Gratis domain resmi (.com atau .id) selama 1 tahun & server cepat\n\n2. Paket Multi-Page (Hingga 5 Halaman) — Rp5.500.000\n• Seluruh fasilitas paket utama dengan pemisahan halaman khusus (Beranda, Profil Firma, Portofolio Detail per Kategori, Layanan, & Kontak)\n\n3. Paket Full Catalog (Hingga 8 Halaman) — Rp9.500.000\n• Seluruh fasilitas paket 5 halaman ditambah sistem katalog proyek lengkap, halaman studi kasus proyek mendalam, serta optimasi kecepatan akses penuh\n\nseluruh paket menggunakan skema pembayaran aman: DP 50% baru dibayarkan setelah pratinjau draf awal ${data.biro} kami kirimkan dan disetujui, lalu pelunasan 50% setelah website resmi siap tayang. kira-kira skala paket mana yang paling sesuai dengan kebutuhan ${data.biro} saat ini?`;

  const bubble5Ars = `selamat ${data.time} bapak/ibu tim ${data.biro}, izin menindaklanjuti pesan kami sebelumnya agar tidak tertimbun chat masuk. apakah bapak/ibu dari tim ${data.biro} bersedia melihat contoh website demo yang sudah kami siapkan? terima kasih.`;

  return [
    { title: "Bubble 1 — Pembuka (Ketuk Pintu)", text: bubble1, waNumber },
    { title: "Bubble 2 — Intro Agensi, Apresiasi Karya & Observasi IG (Old Script)", text: bubble2Ars, waNumber },
    { title: `Bubble 3 — Study Case & Solusi Lengkap (${tplObj ? tplObj.label : "Arsitektur"})`, text: bubble3Ars, waNumber },
    { title: "Bubble 4 — Kirim Website Demo", text: bubble4Ars, waNumber },
    { title: "Bubble 4B — Pricelist Resmi Agensi (Rp2,5 Jt – Rp9,5 Jt)", text: bubble4bArs, waNumber },
    { title: "Bubble 5 — Follow Up (H+1)", text: bubble5Ars, waNumber }
  ];
}
