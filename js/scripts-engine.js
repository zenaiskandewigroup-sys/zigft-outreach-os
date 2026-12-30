/* =========================================================================
   ZIGFT OUTREACH OS — MESIN PEMBANGUN SCRIPT BUBBLE
   - High-Ticket Normal: 5 Bubble (Rp2.500.000 / Rp5.500.000 / Rp9.500.000)
   - VF/WO Pipeline Normal: 4 Bubble (Rp800.000)
   - Closing Cepat (Semua Kategori): 4 Bubble (B1–B4)
       • WO & VF                : Rp800.000 (24-48 jam, DP Rp400.000) + Toggle Admin/Owner
       • Arsitektur & Interior  : Rp1.700.000 (3-5 hari kerja, DP Rp850.000)
       • Kontraktor & Developer : Rp9.500.000 (5-7 hari kerja, DP Rp4.750.000)
   ========================================================================= */
const OFFICIAL_SITE_URL = "https://zigft.vercel.app/";
const WO_CONCEPT_DEMO_URL = "https://senaya-sandy.vercel.app/";

/* 5 preset diagnosis utama (WO & VF) + kompatibilitas canva/carrd */
const LOW_TICKET_DIAGNOSIS_PRESETS = [
  {
    id: "bio_wa",
    label: "Bio ke WA",
    woText: "link di bio langsung ke WA sehingga calon pengantin belum bisa cek paket dan foto di 1 halaman",
    vfText: "link di bio langsung ke WA sehingga calon klien belum bisa cek layanan dan foto di 1 halaman"
  },
  {
    id: "linktree",
    label: "Linktree / Biolink",
    woText: "link di bio masih pakai kumpulan tautan sehingga foto paket dan harga belum menyatu rapi",
    vfText: "link di bio masih pakai kumpulan tautan sehingga foto hasil pengerjaan dan kisaran harga belum menyatu rapi"
  },
  {
    id: "no_link",
    label: "Belum Ada Link",
    woText: "di bio IG belum ada tautan web katalog sehingga admin masih harus kirim pricelist satu per satu",
    vfText: "di bio IG belum ada tautan web katalog sehingga admin masih harus kirim rincian harga satu per satu"
  },
  {
    id: "ig_only",
    label: "IG Only (Scroll)",
    woText: "portofolio acara sudah rapi di feed, tapi calon pengantin masih harus scroll untuk cari info paket",
    vfText: "portofolio pengerjaan sudah rapi di feed, tapi calon klien masih harus scroll untuk cari info harga dan layanan"
  },
  {
    id: "sorotan_penuh",
    label: "Sorotan Penuh",
    woText: "info paket masih tersebar di sorotan/highlight IG sehingga kurang praktis saat dibagikan lewat WA",
    vfText: "info layanan masih tersebar di sorotan/highlight IG sehingga kurang praktis saat dibagikan lewat WA"
  },
  {
    id: "canva",
    label: "Canva / PDF",
    woText: "pricelist dan katalognya masih berupa file canva/PDF terpisah sehingga kurang praktis dibuka lewat HP",
    vfText: "pricelist dan katalognya masih berupa file canva/PDF terpisah sehingga kurang praktis dibuka lewat HP"
  },
  {
    id: "carrd",
    label: "Carrd / Ringkas",
    woText: "tautan di bio masih ringkas dan belum memuat foto serta pricelist dalam 1 halaman web lengkap",
    vfText: "tautan di bio masih ringkas dan belum memuat foto hasil pengerjaan serta rincian layanan dalam 1 halaman lengkap"
  }
];

const LOW_TICKET_DIAGNOSIS_ALIASES = {
  noweb: "no_link",
  biolink: "linktree",
  linkbio: "linkbio_co",
  beacons: "beacons_ai",
  linkid: "link_id",
  gmaps: "google_maps",
  desty: "desty_page",
  heylink: "heylink_me"
};

/* Peta olahan 1-klausa singkat selaras panjang 5 preset utama (urutan: cek 'no_link' sebelum 'pdf_drive') */
const LOW_TICKET_PLATFORM_CLAUSE_RULES = [
  {
    key: "no_link",
    test: /pure nomor wa|nomor wa di bio|tanpa web\s*&\s*pdf|belum ada (?:link|web|website)/i,
    woText: "di bio IG belum ada tautan web katalog sehingga admin masih harus kirim pricelist satu per satu",
    vfText: "di bio IG belum ada tautan web katalog sehingga admin masih harus kirim rincian harga satu per satu"
  },
  {
    key: "linkbio_co",
    test: /linkbio\.co|\blinkbio\b/i,
    woText: "link di bio masih pakai linkbio.co sehingga foto paket dan pricelist belum menyatu di 1 web",
    vfText: "link di bio masih pakai linkbio.co sehingga foto pengerjaan dan harga belum menyatu di 1 web"
  },
  {
    key: "canva_com",
    test: /canva\.com|\bcanva\b/i,
    woText: "pricelist di bio masih berupa link canva.com sehingga kurang praktis dibuka lewat HP",
    vfText: "katalog di bio masih berupa link canva.com sehingga kurang praktis dibuka lewat HP"
  },
  {
    key: "beacons_ai",
    test: /beacons\.ai|\bbeacons\b/i,
    woText: "link di bio masih pakai beacons.ai sehingga galeri paket dan pricelist belum tampil dalam 1 web",
    vfText: "link di bio masih pakai beacons.ai sehingga foto pengerjaan dan harga belum tampil dalam 1 web"
  },
  {
    key: "carrd_co",
    test: /carrd\.co|\bcarrd\b/i,
    woText: "link di bio masih pakai carrd.co yang ringkas sehingga foto dan pricelist belum tersusun utuh",
    vfText: "link di bio masih pakai carrd.co yang ringkas sehingga portofolio dan harga belum tersusun utuh"
  },
  {
    key: "link_id",
    test: /\blink\.id\b|\bs\.id\b/i,
    woText: "link di bio masih pakai link.id sehingga galeri paket dan pricelist belum menyatu di 1 web resmi",
    vfText: "link di bio masih pakai link.id sehingga foto pengerjaan dan harga belum menyatu di 1 web resmi"
  },
  {
    key: "google_maps",
    test: /google maps|gmaps|maps\.app\.goo\.gl/i,
    woText: "link di bio hanya ke Google Maps sehingga calon pengantin belum bisa langsung cek foto dan paket",
    vfText: "link di bio hanya ke Google Maps sehingga calon klien belum bisa langsung cek foto dan layanan"
  },
  {
    key: "desty_page",
    test: /desty\.page|\bdesty\b/i,
    woText: "link di bio masih pakai desty.page sehingga portofolio dekor dan paket belum tampil maksimal",
    vfText: "link di bio masih pakai desty.page sehingga portofolio pengerjaan dan harga belum tampil maksimal"
  },
  {
    key: "heylink_me",
    test: /heylink\.me|\bheylink\b/i,
    woText: "link di bio masih pakai heylink.me sehingga galeri paket dan pricelist belum menyatu di 1 web",
    vfText: "link di bio masih pakai heylink.me sehingga foto pengerjaan dan harga belum menyatu di 1 web"
  },
  {
    key: "linktree",
    test: /linktr\.ee|\blinktree\b/i,
    woText: "link di bio masih pakai linktree sehingga foto paket dan pricelist belum menyatu rapi",
    vfText: "link di bio masih pakai linktree sehingga foto hasil pengerjaan dan harga belum menyatu rapi"
  },
  {
    key: "pdf_drive",
    test: /drive\.google|\bgdrive\b|\bpdf\b/i,
    woText: "pricelist di bio masih berupa file PDF terpisah sehingga calon pengantin harus unduh dulu",
    vfText: "katalog di bio masih berupa file PDF terpisah sehingga calon klien harus unduh dulu"
  }
];

function sanitizeDomain(rawUrl) {
  return (rawUrl || "").trim().replace(/^https?:\/\//i, "").replace(/\/+$/, "");
}

function stripTrailingPunctuation(text) {
  return String(text || "").trim().replace(/[.,;:!?—\-]+$/g, "").trim();
}

function lowerFirstChar(text) {
  const clean = String(text || "").trim();
  if (!clean) return "";
  if (/^(IG|WA|PDF|HP|Google Maps)\b/.test(clean)) return clean;
  return clean.charAt(0).toLowerCase() + clean.slice(1);
}

function normalizeDiagnosisClause(clause, bizName) {
  let clean = String(clause || "")
    .replace(/\[\s*nama\s*(?:biro|studio|target|usaha|wo|bisnis)(?:\/architect-nya)?\s*\]/gi, bizName || "")
    .replace(/\s*,\s*,/g, ",")
    .replace(/\s+/g, " ")
    .trim();
  return lowerFirstChar(stripTrailingPunctuation(clean));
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
  const subType = data.vfwoSubtype || (cat === "vf" ? "vf" : (cat === "interior" ? "interior" : "wo"));
  const jenisUsaha = subType === "vf"
    ? "vendor furniture dan interior custom"
    : (subType === "interior" ? "kontraktor dan studio design interior" : "vendor pernikahan dan wedding organizer");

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
  out = out.replace(/\[\s*nama\s*(?:biro|studio|target|usaha|wo|bisnis)(?:\/architect-nya)?\s*\]/gi, data.biro || "");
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
    .replace(/\s*boleh saya tunjukkan contoh tampilannya(?: terlebih dahulu)?\??\s*$/i, "")
    .replace(/\s*boleh saya kirimkan contoh tampilannya\??\s*$/i, "")
    .trim();
}

function condenseVfwoTemplateToDiagnosis(label, rawBody, data, cat) {
  const isVf = cat === "vf" || (data && data.vfwoSubtype === "vf");
  const textKey = isVf ? "vfText" : "woText";
  const bizName = (data && data.biro) ? String(data.biro).trim() : "";
  const labelStr = String(label || "");
  const bodyStr = String(rawBody || "");

  /* 1. Prioritaskan pencocokan label template ke aturan 1-klausa rapi */
  for (const rule of LOW_TICKET_PLATFORM_CLAUSE_RULES) {
    if (rule.test.test(labelStr)) {
      return normalizeDiagnosisClause(rule[textKey], bizName);
    }
  }

  /* 2. Jika label bersifat umum, cek isi body terhadap aturan platform */
  for (const rule of LOW_TICKET_PLATFORM_CLAUSE_RULES) {
    if (rule.test.test(bodyStr)) {
      return normalizeDiagnosisClause(rule[textKey], bizName);
    }
  }

  /* 3. Pembersih otomatis untuk template custom baru dari menu 'Tambah Template' */
  const fallback = isVf
    ? "tautan di bio masih ringkas sehingga foto pengerjaan dan harga belum tampil utuh dalam 1 web"
    : "tautan di bio masih ringkas sehingga galeri paket dan pricelist belum tampil utuh dalam 1 web";

  let cleaned = bodyStr
    .replace(/[—\-]\s*boleh saya[\s\S]*$/i, "")
    .replace(/\s*kami\s+(?:bisa\s+buatkan|biasa\s+bantu)[\s\S]*$/i, "")
    .replace(/\s+/g, " ")
    .trim();
  if (!cleaned) return fallback;

  const sentences = cleaned.split(/(?<=[.!?])\s+/);
  const problemSentence = sentences.find((s) =>
    /(masih memakai|masih menggunakan|masih pakai|masih berupa|hanya mengarah|belum ada|belum memiliki|tautan di bio|link di bio|bio profil)/i.test(s) &&
    !/(terima kasih|perkenalkan|saya idris|kami membantu|kami bisa buatkan|rp\s*\d|24\s*[–-]\s*48|boleh saya)/i.test(s)
  );
  if (!problemSentence) return fallback;

  let extracted = problemSentence
    .replace(/^.*?(bio profil|tautan di bio|link di bio|bio ig)\b/i, (m, g1) => g1.toLowerCase())
    .replace(/^(tadi\s+)?(kami|saya)\s+(sempat\s+)?(melihat|lihat)\s+/i, "")
    .replace(/\[\s*nama\s*(?:biro|studio|target|usaha|wo|bisnis)(?:\/architect-nya)?\s*\]/gi, "")
    .replace(/\(.*?\)/g, "")
    .replace(/\s+/g, " ")
    .trim();

  if (bizName && bizName.length >= 2) {
    const escapedBiz = bizName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    extracted = extracted.replace(new RegExp(`\\b${escapedBiz}\\b`, "gi"), "").replace(/\s+/g, " ").trim();
  }

  extracted = stripTrailingPermissionQuestion(extracted);
  if (extracted.length > 120) {
    extracted = extracted.slice(0, 120);
    const lastSpace = extracted.lastIndexOf(" ");
    if (lastSpace > 70) extracted = extracted.slice(0, lastSpace);
    extracted = extracted.replace(/\b(dan|atau|yang|sehingga|untuk|di|ke|dari|dengan|maupun|saat)$/i, "").trim();
  }

  const normalized = normalizeDiagnosisClause(extracted, bizName);
  return normalized.length >= 20 ? normalized : fallback;
}

function extractDiagnosisClauseFromTemplate(rawBody, data, cat) {
  return condenseVfwoTemplateToDiagnosis("", rawBody, data, cat);
}

function getLowTicketDiagnosisPresets(cat = "wo") {
  const isVf = cat === "vf";
  const builtIn = LOW_TICKET_DIAGNOSIS_PRESETS.map((p) => ({
    id: p.id,
    label: p.label,
    source: "builtin",
    text: isVf ? p.vfText : p.woText
  }));

  const seenIds = new Set(builtIn.map((p) => p.id));
  const stdTemplates = (typeof state !== "undefined" && Array.isArray(state.templates))
    ? state.templates.filter((t) => t && t.pipeline === "vfwo")
    : [];

  stdTemplates.forEach((tpl) => {
    const id = `tpl_diag_${tpl.id}`;
    if (seenIds.has(id)) return;
    seenIds.add(id);
    builtIn.push({
      id,
      rawTemplateId: tpl.id,
      label: tpl.label || tpl.id,
      source: "vfwo_template",
      text: condenseVfwoTemplateToDiagnosis(tpl.label, tpl.body, { vfwoSubtype: isVf ? "vf" : "wo" }, cat),
      rawBody: tpl.body || ""
    });
  });

  return builtIn;
}

function resolveLowTicketDiagnosis(condOrId, data, cat = "wo") {
  const isVf = cat === "vf";
  const textKey = isVf ? "vfText" : "woText";
  const rawKey = String(condOrId || "").trim() || "no_link";
  const key = LOW_TICKET_DIAGNOSIS_ALIASES[rawKey] || rawKey;
  const presets = getLowTicketDiagnosisPresets(cat);
  const match = presets.find((p) => p.id === key || p.rawTemplateId === key);

  if (match) {
    if (match.source === "vfwo_template") {
      const clause = condenseVfwoTemplateToDiagnosis(match.label, match.rawBody, data, cat);
      if (clause) return clause;
    } else if (match.text) {
      return normalizeDiagnosisClause(match.text, data && data.biro);
    }
  }

  /* Fallback: cek state.templates jika caller mengirim templateId langsung */
  if (typeof state !== "undefined" && Array.isArray(state.templates)) {
    const tpl = state.templates.find((t) => t && t.id === rawKey);
    if (tpl && tpl.body) {
      const clause = condenseVfwoTemplateToDiagnosis(tpl.label, tpl.body, data, cat);
      if (clause) return clause;
    }
  }

  /* Fallback: cek key platform langsung (mis. 'linkbio_co', 'beacons_ai', 'heylink_me') */
  const ruleMatch = LOW_TICKET_PLATFORM_CLAUSE_RULES.find((r) => r.key === key);
  if (ruleMatch) {
    return normalizeDiagnosisClause(ruleMatch[textKey], data && data.biro);
  }

  const defaultPreset = LOW_TICKET_DIAGNOSIS_PRESETS.find((p) => p.id === "no_link");
  return isVf ? defaultPreset.vfText : defaultPreset.woText;
}

function formatOwnerSalutation(rawOwnerName, biro, includeFromBusiness = false) {
  const clean = String(rawOwnerName || "").trim();
  if (!clean) {
    return includeFromBusiness ? `pak owner dari ${biro}` : "pak owner";
  }
  if (/^(pak|bapak|bu|ibu|mas|mbak|kak|bang|ko|ci|om|tante)\b/i.test(clean)) {
    return clean;
  }
  return `pak ${clean}`;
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
  const condRaw = data.ccDiagnosis || data.ccCondition || "no_link";
  const timeWord = data.time || "pagi";
  const biro = data.biro || "";
  const contactNote = (data.ccContact || "").trim();
  const ownerName = (data.ccOwnerName || "").trim();
  const activeRole = data.ccTargetRole === "owner" ? "owner" : "admin";
  const waNumber = normalizeWaNumber(data.waNumber || "");
  const isFollowup = condRaw === "followup";

  const sapaanKhusus = contactNote
    ? (/^(admin|pak|bapak|bu|ibu)\b/i.test(contactNote) ? `${contactNote} tim ${biro}` : `bapak/ibu ${contactNote} tim ${biro}`)
    : `bapak/ibu tim ${biro}`;
  const sapaanSingkatAdmin = contactNote || "bapak/ibu";
  const ownerSapaanB2 = formatOwnerSalutation(ownerName, biro, true);
  const ownerSapaanSingkat = formatOwnerSalutation(ownerName, biro, false);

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

  /* ================= 1. LOW-TICKET: WO & VF (Rp800.000 + TOGGLE ADMIN/OWNER) ================= */
  if (cat === "wo" || cat === "vf") {
    const isWo = cat === "wo";
    const refUrl = isWo ? WO_CONCEPT_DEMO_URL : demoText;
    const blockReason = isWo ? "" : demoBlockReason;
    const diagText = resolveLowTicketDiagnosis(isFollowup ? "no_link" : condRaw, data, cat);

    const ownerFeedLine = isWo
      ? "portofolio acara sudah rapi di feed, tapi calon pengantin masih harus scroll untuk cari info paket"
      : "portofolio pengerjaan sudah rapi di feed, tapi calon klien masih harus scroll untuk cari info harga dan layanan";
    const customerTerm = isWo ? "calon pengantin" : "calon klien";
    const assetTerm = isWo ? "paket" : "layanan";
    const askTerm = isWo ? "tanya pricelist atau cek foto dekor dulu" : "tanya kisaran harga atau cek foto hasil pengerjaan dulu";
    const sendTerm = isWo ? "pricelist dan foto portofolio" : "rincian layanan dan foto hasil pengerjaan";

    /* B1 */
    const b1Admin = `${sapaanKhusus}, saya idris dari ZIGFT studio. mau pastikan sebentar, ini langsung terhubung dengan admin ${biro} ya?`;
    const b1Owner = b1Admin;

    /* B2 */
    const b2Admin = isFollowup
      ? `selamat ${timeWord} ${sapaanKhusus}, izin menyusulkan contoh tampilan konsep yang sempat kami sampaikan kemarin agar lebih mudah ditinjau:\n${refUrl}\n\nkami bantu rapikan jadi 1 link web katalog siap pakai (24-48 jam, Rp800.000 sekali bayar, aktif selamanya, DP 50% di awal). warna, foto, dan ${assetTerm} disesuaikan penuh. di ${biro}, ${customerTerm} lebih sering ${askTerm}?`
      : `terima kasih responsnya ${sapaanKhusus}. saya idris dari ZIGFT studio.\n\nsempat lihat IG ${biro}, ${diagText}. kami bantu rapikan jadi 1 link web katalog siap pakai (24-48 jam, Rp800.000 sekali bayar, aktif selamanya, DP 50% di awal). contoh tampilan konsepnya:\n${refUrl}\n\nwarna, foto, dan ${assetTerm} disesuaikan penuh. di ${biro}, ${customerTerm} lebih sering ${askTerm}?`;

    const b2Owner = isFollowup
      ? `selamat ${timeWord} ${ownerSapaanB2}, izin menyusulkan contoh tampilan konsep yang sempat kami sampaikan kemarin agar lebih mudah ditinjau:\n${refUrl}\n\nkami bantu rapikan jadi 1 link web katalog siap pakai (24-48 jam, Rp800.000 sekali bayar, aktif selamanya, DP 50% di awal). warna, foto, dan ${assetTerm} disesuaikan penuh. di ${biro}, ${customerTerm} lebih sering ${askTerm}?`
      : `terima kasih responsnya ${ownerSapaanB2}. saya idris dari ZIGFT studio.\n\nsempat lihat IG ${biro}, ${ownerFeedLine}. kami bantu rapikan jadi 1 link web katalog siap pakai (24-48 jam, Rp800.000 sekali bayar, aktif selamanya, DP 50% di awal). contoh tampilan konsepnya:\n${refUrl}\n\nwarna, foto, dan ${assetTerm} disesuaikan penuh. di ${biro}, ${customerTerm} lebih sering ${askTerm}?`;

    /* B3 */
    const b3Admin = `siap, terima kasih infonya ${sapaanSingkatAdmin}. berarti bagian itu memang pas ditaruh paling depan supaya ${customerTerm} tinggal buka 1 link saja.\n\ncukup kirim ${sendTerm} lewat chat WA ini, kami susun sampai online dalam 24-48 jam (Rp800.000 sekali bayar, aktif selamanya, domain khusus terpisah, DP 50% = Rp400.000 di awal, pelunasan setelah selesai).\n\nrencana ini mau dicek dulu atau diteruskan ke pemilik?`;

    const b3Owner = `siap, terima kasih infonya ${ownerSapaanSingkat}. berarti bagian itu memang pas ditaruh paling depan supaya ${customerTerm} tinggal buka 1 link saja.\n\ncukup kirim ${sendTerm} lewat chat WA ini, kami susun sampai online dalam 24-48 jam (Rp800.000 sekali bayar, aktif selamanya, domain khusus terpisah, DP 50% = Rp400.000 di awal, pelunasan setelah selesai).\n\nkalau cocok, mau saya siapkan ringkasan alur mulainya?`;

    /* B4 */
    const b4Admin = `selamat ${timeWord} ${sapaanKhusus}, izin menyapa singkat. apakah contoh tampilan konsep dan rincian biaya Rp800.000 kemarin sudah sempat dicek atau diteruskan ke pemilik? jika ada yang ingin dibahas atau belum jadi prioritas dulu, kabari saja ya. terima kasih.`;

    const b4Owner = `selamat ${timeWord} ${ownerSapaanSingkat}, izin menyapa singkat. apakah contoh tampilan konsep dan rincian biaya Rp800.000 kemarin sudah sempat dicek? jika cocok atau ada yang ingin disesuaikan dulu, kabari saja ya. terima kasih.`;

    const labelB2Base = isFollowup
      ? "Bubble 2 — Follow-Up + Konsep"
      : `Bubble 2 — Penawaran & Konsep ${isWo ? "WO" : "VF"} (Rp800rb)`;

    return [
      {
        title: formatBubbleTitleWithLen(b1Label, activeRole === "owner" ? b1Owner : b1Admin),
        text: activeRole === "owner" ? b1Owner : b1Admin,
        highlight: false,
        waNumber,
        hasRoleToggle: false,
        defaultRole: activeRole,
        variants: { admin: b1Admin, owner: b1Owner },
        titles: {
          admin: formatBubbleTitleWithLen(b1Label, b1Admin),
          owner: formatBubbleTitleWithLen(b1Label, b1Owner)
        }
      },
      {
        title: formatBubbleTitleWithLen(labelB2Base, activeRole === "owner" ? b2Owner : b2Admin),
        text: activeRole === "owner" ? b2Owner : b2Admin,
        highlight: true,
        waNumber,
        blockReason,
        hasRoleToggle: true,
        defaultRole: activeRole,
        variants: { admin: b2Admin, owner: b2Owner },
        titles: {
          admin: formatBubbleTitleWithLen(`${labelB2Base} · Admin`, b2Admin),
          owner: formatBubbleTitleWithLen(`${labelB2Base} · Owner`, b2Owner)
        }
      },
      {
        title: formatBubbleTitleWithLen(`Bubble 3 — Closing ${isWo ? "WO" : "VF"} (DP Rp400rb)`, activeRole === "owner" ? b3Owner : b3Admin),
        text: activeRole === "owner" ? b3Owner : b3Admin,
        highlight: true,
        waNumber,
        hasRoleToggle: true,
        defaultRole: activeRole,
        variants: { admin: b3Admin, owner: b3Owner },
        titles: {
          admin: formatBubbleTitleWithLen(`Bubble 3 — Closing ${isWo ? "WO" : "VF"} · Admin (DP Rp400rb)`, b3Admin),
          owner: formatBubbleTitleWithLen(`Bubble 3 — Closing ${isWo ? "WO" : "VF"} · Owner (DP Rp400rb)`, b3Owner)
        }
      },
      {
        title: formatBubbleTitleWithLen("Bubble 4 — Follow Up Singkat", activeRole === "owner" ? b4Owner : b4Admin),
        text: activeRole === "owner" ? b4Owner : b4Admin,
        highlight: false,
        waNumber,
        hasRoleToggle: true,
        defaultRole: activeRole,
        variants: { admin: b4Admin, owner: b4Owner },
        titles: {
          admin: formatBubbleTitleWithLen("Bubble 4 — Follow Up · Admin", b4Admin),
          owner: formatBubbleTitleWithLen("Bubble 4 — Follow Up · Owner", b4Owner)
        }
      }
    ];
  }

  const sapaanSingkat = contactNote || "bapak/ibu";

  /* ================= 2. ARSITEKTUR (Rp1.700.000) ================= */
  if (cat === "arsitektur") {
    let arsGap = "tapi belum ada web portofolio resmi agar calon klien bisa menilai kualitas karya tanpa scroll feed satu per satu.";
    if (condRaw === "biolink" || condRaw === "linktree") {
      arsGap = "tapi tautan di bio masih aggregator tanpa web portofolio resmi sehingga calon klien sulit menilai kualitas karya secara utuh.";
    } else if (condRaw === "canva") {
      arsGap = "tapi portofolio masih berupa file canva/PDF terpisah sehingga calon klien kurang nyaman menilai karya lewat HP.";
    } else if (condRaw === "carrd") {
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

  /* ================= 3. DESIGN INTERIOR (Rp1.700.000) ================= */
  if (cat === "interior") {
    let intGap = "tapi belum ada web portofolio resmi agar calon klien bisa menilai kualitas karya tanpa scroll feed satu per satu.";
    if (condRaw === "biolink" || condRaw === "linktree") {
      intGap = "tapi tautan di bio masih aggregator tanpa web portofolio resmi sehingga calon klien sulit menilai kualitas karya secara utuh.";
    } else if (condRaw === "canva") {
      intGap = "tapi portofolio masih berupa file canva/PDF terpisah sehingga calon klien kurang nyaman menilai karya lewat HP.";
    } else if (condRaw === "carrd") {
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

  /* ================= 4. KONTRAKTOR (Rp9.500.000) ================= */
  if (cat === "kontraktor") {
    let kontGap = "tapi belum ada web resmi yang menyusun rekam jejak proyek dan mengarahkan calon klien ke form survey.";
    if (condRaw === "biolink" || condRaw === "linktree") {
      kontGap = "tapi tautan di bio masih aggregator tanpa web resmi yang menyusun rekam jejak proyek dan form survey.";
    } else if (condRaw === "canva") {
      kontGap = "tapi profil dan rincian proyek masih berupa file canva/PDF terpisah tanpa alur form survey.";
    } else if (condRaw === "carrd") {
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

  /* ================= 5. DEVELOPER REAL ESTATE (Rp9.500.000) ================= */
  let devGap = "tapi belum ada web resmi yang merangkum tipe unit, siteplan, dan alur survey lokasi calon pembeli.";
  if (condRaw === "biolink" || condRaw === "linktree") {
    devGap = "tapi tautan di bio masih aggregator tanpa web resmi yang merangkum tipe unit, siteplan, dan alur survey lokasi.";
  } else if (condRaw === "canva") {
    devGap = "tapi info tipe unit dan pricelist masih berupa file canva/PDF terpisah tanpa alur form survey lokasi.";
  } else if (condRaw === "carrd") {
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
  const matchingTemplates = state.templates.filter((t) => (t.pipeline || "arsitektur") === pipeline);
  const tplObj = state.templates.find((t) => t.id === data.templateId) || matchingTemplates[0] || state.templates[0];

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
