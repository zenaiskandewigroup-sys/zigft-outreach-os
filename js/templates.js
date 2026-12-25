/* =========================================================================
   ZIGFT OUTREACH OS — DATABASE TEMPLATE & STUDY CASE
   (9 Template High-Ticket Gaya Ringkas Idris + 8 Template VF/WO Rp800.000)
   ========================================================================= */
const DEFAULT_TEMPLATES = [
  /* --- PIPELINE 1: HIGH-TICKET (KONTRAKTOR / DEVELOPER / ARSITEKTUR / INTERIOR) --- */
  /* Dipakai sebagai kalimat diagnosa di dalam Bubble 2 (maksimal 450 karakter total) */
  {
    id: "tpl_no_web",
    pipeline: "arsitektur",
    label: "Tidak Ada Website",
    body: `namun di IG belum ada web resmi sehingga [tujuan klien] harus scroll manual untuk cek [karya proyek].`
  },
  {
    id: "tpl_parked_domain",
    pipeline: "arsitektur",
    label: "Domain Belum Terhubung",
    body: `namun [link website] belum aktif sehingga [tujuan klien] belum bisa cek [karya proyek] di sana.`
  },
  {
    id: "tpl_linktree_no_web",
    pipeline: "arsitektur",
    label: "Panel Terpisah di Linktree, Tidak Ada Website",
    body: `namun link di bio masih linktree tanpa web resmi sehingga info [karya proyek] masih terpisah.`
  },
  {
    id: "tpl_linktree_has_web",
    pipeline: "arsitektur",
    label: "Panel Terpisah di Linktree Tapi Ada Website",
    body: `namun bio masih linktree padahal ada [link website], alur cek [karya proyek] jadi terpotong.`
  },
  {
    id: "tpl_simple_web",
    pipeline: "arsitektur",
    label: "Website Terlalu Sederhana / Polos",
    body: `namun tampilan [link website] masih polos sehingga belum selevel dengan [karya proyek] di IG.`
  },
  {
    id: "tpl_outdated_web",
    pipeline: "arsitektur",
    label: "Website Desain Terlihat Jadul",
    body: `namun desain [link website] masih gaya lama sehingga kurang selaras dengan kualitas di IG.`
  },
  {
    id: "tpl_unresponsive_web",
    pipeline: "arsitektur",
    label: "Website Kurang Responsif di Layar HP",
    body: `namun [link website] kurang rapi di layar HP sehingga [tujuan klien] sulit cek [karya proyek].`
  },
  {
    id: "tpl_error_web",
    pipeline: "arsitektur",
    label: "Website Error / Tidak Dapat Diakses",
    body: `namun [link website] lagi error saat dibuka sehingga [tujuan klien] gagal cek [karya proyek].`
  },
  {
    id: "tpl_outdated_unresponsive_web",
    pipeline: "arsitektur",
    label: "Website Usang / Linktree & Kredibilitas Firma",
    body: `namun bio masih linktree dan [link website] masih jadul [rekam jejak], info jadi kurang terpusat.`
  },

  /* --- PIPELINE 2: VENDOR FURNITURE (VF) & WEDDING ORGANIZER (WO) KILAT --- */
  {
    id: "tpl_vfwo_pdf_noweb",
    pipeline: "vfwo",
    label: "Katalog / Pricelist Masih PDF & Linktree (Tanpa Web)",
    body: `terima kasih atas responsnya bapak/ibu tim [nama biro]. perkenalkan saya idris dari ZIGFT studio, kami membantu [jenis usaha] merapikan galeri hasil kerja serta daftar paket harga ke dalam satu website resmi agar calon klien lebih mudah meninjau tanpa harus mengunduh file PDF berat di WhatsApp.\n\nkami bisa buatkan website profil dan katalog paket terima beres dalam 24-48 jam dengan biaya hemat Rp800.000 (aktif selamanya tanpa biaya bulanan)—boleh saya tunjukkan contoh tampilannya terlebih dahulu?`
  },
  {
    id: "tpl_vfwo_upgrade_web",
    pipeline: "vfwo",
    label: "Sudah Ada Website / Link Tapi Kurang Rapi",
    body: `terima kasih atas responsnya bapak/ibu tim [nama biro]. perkenalkan saya idris dari ZIGFT studio, kami membantu [jenis usaha] menyusun ulang tampilan profil, galeri proyek, dan tombol konsultasi WhatsApp ke dalam satu landing page yang lebih modern dan meyakinkan calon klien.\n\nkami bisa buatkan tampilan baru terima beres dalam 24-48 jam dengan biaya hemat Rp800.000 (aktif selamanya tanpa biaya bulanan)—boleh saya tunjukkan contoh tampilannya terlebih dahulu?`
  },
  {
    id: "tpl_vfwo_canva",
    pipeline: "vfwo",
    label: "Katalog / Pricelist Masih Pakai Canva.com",
    body: `terima kasih atas responsnya bapak/ibu tim [nama biro]. perkenalkan saya idris dari ZIGFT studio, kami membantu [jenis usaha] merapikan profil, galeri hasil kerja, serta rincian paket harga ke dalam satu website resmi.\n\ntadi kami sempat melihat tautan informasi [nama biro] di bio masih menggunakan halaman canva.com yang tampilannya masih terbagi per slide dan belum memakai alamat website resmi sendiri, sehingga calon klien kurang leluasa saat meninjau detail layanan maupun pricelist lewat layar ponsel. kami bisa buatkan website profil dan katalog paket terima beres dalam 24-48 jam dengan biaya hemat Rp800.000 (aktif selamanya tanpa biaya bulanan)—boleh saya tunjukkan contoh tampilannya terlebih dahulu?`
  },
  {
    id: "tpl_vfwo_beacons",
    pipeline: "vfwo",
    label: "Informasi Masih Pakai Beacons.ai",
    body: `terima kasih atas responsnya bapak/ibu tim [nama biro]. perkenalkan saya idris dari ZIGFT studio, kami membantu [jenis usaha] merapikan profil, galeri hasil kerja, serta rincian paket harga ke dalam satu website resmi.\n\ntadi kami sempat melihat bio profil [nama biro] masih memakai halaman beacons.ai yang tampilannya masih berupa daftar tombol tautan dan belum memiliki alamat website resmi sendiri, sehingga calon klien kurang leluasa saat meninjau katalog maupun detail layanan. kami bisa buatkan website profil dan katalog paket terima beres dalam 24-48 jam dengan biaya hemat Rp800.000 (aktif selamanya tanpa biaya bulanan)—boleh saya tunjukkan contoh tampilannya terlebih dahulu?`
  },
  {
    id: "tpl_vfwo_carrd",
    pipeline: "vfwo",
    label: "Tampilan Profil Masih Pakai Carrd.co",
    body: `terima kasih atas responsnya bapak/ibu tim [nama biro]. perkenalkan saya idris dari ZIGFT studio, kami membantu [jenis usaha] merapikan profil, galeri hasil kerja, serta rincian paket harga ke dalam satu website resmi.\n\ntadi kami sempat melihat tautan bio [nama biro] masih menggunakan halaman carrd.co yang tampilannya masih cukup ringkas dan belum memakai alamat website resmi sendiri, sehingga ruang penyajian portofolio maupun detail paketnya masih terbatas. kami bisa buatkan website profil dan katalog paket terima beres dalam 24-48 jam dengan biaya hemat Rp800.000 (aktif selamanya tanpa biaya bulanan)—boleh saya tunjukkan contoh tampilannya terlebih dahulu?`
  },
  {
    id: "tpl_vfwo_linkid",
    pipeline: "vfwo",
    label: "Informasi Masih Pakai Link.id",
    body: `terima kasih atas responsnya bapak/ibu tim [nama biro]. perkenalkan saya idris dari ZIGFT studio, kami membantu [jenis usaha] merapikan profil, galeri hasil kerja, serta rincian paket harga ke dalam satu website resmi.\n\ntadi kami sempat melihat bio profil [nama biro] masih memakai halaman link.id yang tampilannya masih berupa daftar tombol terpisah dan belum memiliki alamat website resmi sendiri, sehingga calon klien perlu berpindah tautan saat meninjau portofolio maupun pricelist. kami bisa buatkan website profil dan katalog paket terima beres dalam 24-48 jam dengan biaya hemat Rp800.000 (aktif selamanya tanpa biaya bulanan)—boleh saya tunjukkan contoh tampilannya terlebih dahulu?`
  },
  {
    id: "tpl_vfwo_gmaps",
    pipeline: "vfwo",
    label: "Tautan Bio Hanya Google Maps (Tanpa Website)",
    body: `terima kasih atas responsnya bapak/ibu tim [nama biro]. perkenalkan saya idris dari ZIGFT studio, kami membantu [jenis usaha] merapikan profil usaha, galeri hasil pengerjaan, serta rincian layanan ke dalam satu website resmi.\n\ntadi kami sempat melihat tautan bio [nama biro] saat ini masih langsung mengarah ke lokasi Google Maps tanpa halaman website katalog resmi, sehingga calon klien yang melihat dari instagram belum bisa meninjau portofolio proyek maupun rincian layanan secara terstruktur sebelum berkunjung atau berkonsultasi. kami bisa buatkan website profil dan katalog terima beres dalam 24-48 jam dengan biaya hemat Rp800.000 (aktif selamanya tanpa biaya bulanan, termasuk penyematan titik lokasi Google Maps)—boleh saya tunjukkan contoh tampilannya terlebih dahulu?`
  },
  {
    id: "tpl_vfwo_desty",
    pipeline: "vfwo",
    label: "Katalog & Profil Masih Pakai Desty.page",
    body: `terima kasih atas responsnya bapak/ibu tim [nama biro]. perkenalkan saya idris dari ZIGFT studio, kami membantu [jenis usaha] merapikan profil usaha, galeri hasil pengerjaan, serta rincian paket layanan ke dalam satu website resmi.\n\ntadi kami sempat melihat tautan bio [nama biro] masih menggunakan halaman desty.page yang tampilannya masih berupa susunan tautan agregator dan belum memakai halaman website portofolio resmi sendiri, sehingga calon klien kurang leluasa saat meninjau detail proyek maupun spesifikasi layanan secara menyeluruh. kami bisa buatkan website profil dan katalog terima beres dalam 24-48 jam dengan biaya hemat Rp800.000 (aktif selamanya tanpa biaya bulanan)—boleh saya tunjukkan contoh tampilannya terlebih dahulu?`
  }
];

function sanitizeArsitekturTemplateBody(body) {
  let clean = String(body || "").trim();
  if (/^terima kasih atas responsnya/i.test(clean)) {
    const idx = clean.search(/\bnamun\b/i);
    if (idx !== -1) {
      clean = clean.slice(idx).trim();
    }
  }
  return clean;
}

function mergeTemplatesSafely(listA, listB) {
  const defaultIds = new Set(DEFAULT_TEMPLATES.map(d => d.id));
  const map = new Map();

  /* Selalu muat 9 template High-Ticket terbaru + 8 template VF/WO */
  DEFAULT_TEMPLATES.forEach(def => {
    map.set(def.id, { ...def });
  });

  /* Pertahankan template kustom tambahan buatanmu sendiri jika ada */
  [...(listA || []), ...(listB || [])].forEach(item => {
    if (item && item.id && !defaultIds.has(item.id)) {
      const pipe = item.pipeline || "arsitektur";
      map.set(item.id, {
        ...item,
        pipeline: pipe,
        body: pipe === "arsitektur" ? sanitizeArsitekturTemplateBody(item.body) : item.body
      });
    }
  });

  return Array.from(map.values());
}
