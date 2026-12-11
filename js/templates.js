/* =========================================================================
   ZIGFT OUTREACH OS — DATABASE TEMPLATE & STUDY CASE
   (Arsitektur Bubble 3 diawali "namun...", VF/WO Bubble 2 Kilat)
   ========================================================================= */
const DEFAULT_TEMPLATES = [
  /* --- PIPELINE 1: ARSITEKTUR & INTERIOR (BUBBLE 3 — DIAWALI "namun...") --- */
  {
    id: "tpl_no_web",
    pipeline: "arsitektur",
    label: "Tidak Ada Website",
    body: `namun kami perhatikan [nama biro] belum memiliki website resmi untuk menampilkan portofolio secara terstruktur. kami bisa buatkan website resmi eksklusif dalam 3-7 hari kerja dengan akses seumur hidup—boleh saya tunjukkan contoh website demonya?`
  },
  {
    id: "tpl_parked_domain",
    pipeline: "arsitektur",
    label: "Domain Belum Terhubung",
    body: `namun saat mengecek domain [link website] kami mendapati domain tersebut masih belum terhubung ke situs aktif. kami bisa merancang sekaligus menghubungkan website resmi [nama biro] dalam 3-7 hari kerja dengan akses seumur hidup—boleh saya tunjukkan contoh website demonya?`
  },
  {
    id: "tpl_linktree_no_web",
    pipeline: "arsitektur",
    label: "Panel Terpisah di Linktree, Tidak Ada Website",
    body: `namun kami perhatikan informasi layanan [nama biro] masih terpecah di linktree tanpa website resmi yang merangkum portofolio secara terstruktur. kami bisa satukan semuanya ke dalam website resmi eksklusif dalam 3-7 hari kerja—boleh saya tunjukkan contoh website demonya?`
  },
  {
    id: "tpl_linktree_has_web",
    pipeline: "arsitektur",
    label: "Panel Terpisah di Linktree Tapi Ada Website",
    body: `namun saat meninjau [link website] dan bio profil, akses informasi calon client masih terpecah ke beberapa tombol linktree. kami bisa merapikan seluruh alur layanan dan portofolio [nama biro] ke dalam website resmi yang lebih terpusat dalam 3-7 hari kerja—boleh saya tunjukkan contoh website demonya?`
  },
  {
    id: "tpl_simple_web",
    pipeline: "arsitektur",
    label: "Website Terlalu Sederhana / Polos",
    body: `namun saat meninjau [link website] tampilan halamannya masih terasa cukup polos sehingga karakter eksklusif karya [nama biro] belum tampil maksimal. kami bisa merancang ulang tampilannya agar jauh lebih modern dan terstruktur dalam 3-7 hari kerja—boleh saya tunjukkan contoh website demonya?`
  },
  {
    id: "tpl_outdated_web",
    pipeline: "arsitektur",
    label: "Website Desain Terlihat Jadul",
    body: `namun tata letak visual pada [link website] terlihat kurang modern dibanding kualitas karya terbaru [nama biro]. kami bisa memperbarui desain website resmi [nama biro] agar tampil bersih dan berkelas dalam 3-7 hari kerja—boleh saya tunjukkan contoh website demonya?`
  },
  {
    id: "tpl_unresponsive_web",
    pipeline: "arsitektur",
    label: "Website Kurang Responsif di Layar HP",
    body: `namun saat kami buka [link website] lewat ponsel, navigasinya masih kurang responsif bagi calon client yang mengakses dari instagram. kami bisa merapikan tampilannya agar mulus di layar HP maupun desktop dalam 3-7 hari kerja—boleh saya tunjukkan contoh website demonya?`
  },
  {
    id: "tpl_error_web",
    pipeline: "arsitektur",
    label: "Website Error / Tidak Dapat Diakses",
    body: `namun saat menelusuri tautan [link website] di bio profil, halamannya sedang tidak dapat diakses. kami bisa membangun ulang website resmi [nama biro] yang cepat dan terstruktur dalam 3-7 hari kerja—boleh saya tunjukkan contoh website demonya?`
  },
  {
    id: "tpl_outdated_unresponsive_web",
    pipeline: "arsitektur",
    label: "Website Usang & Kurang Responsif",
    body: `namun tampilan [link website] terlihat kurang modern serta belum responsif saat dibuka lewat layar ponsel. kami bisa merancang ulang website resmi [nama biro] agar tampil eksklusif di semua perangkat dalam 3-7 hari kerja—boleh saya tunjukkan contoh website demonya?`
  },

  /* --- PIPELINE 2: VENDOR FURNITURE (VF) & WEDDING ORGANIZER (WO) KILAT --- */
  {
    id: "tpl_vfwo_pdf_noweb",
    pipeline: "vfwo",
    label: "Katalog / Pricelist Masih PDF & Linktree (Tanpa Web)",
    body: `terima kasih atas responsnya bapak/ibu tim [nama biro]. perkenalkan saya idris dari ZIGFT studio, kami membantu [jenis usaha] merapikan galeri hasil kerja serta daftar paket harga ke dalam satu website resmi agar calon klien lebih mudah meninjau tanpa harus mengunduh file PDF berat di WhatsApp.\n\nkami bisa buatkan website profil dan katalog paket terima beres dalam 24-48 jam dengan biaya hemat Rp350.000 (aktif selamanya tanpa biaya bulanan)—boleh saya tunjukkan contoh tampilannya terlebih dahulu?`
  },
  {
    id: "tpl_vfwo_upgrade_web",
    pipeline: "vfwo",
    label: "Sudah Ada Website / Link Tapi Kurang Rapi",
    body: `terima kasih atas responsnya bapak/ibu tim [nama biro]. perkenalkan saya idris dari ZIGFT studio, kami membantu [jenis usaha] menyusun ulang tampilan profil, galeri proyek, dan tombol konsultasi WhatsApp ke dalam satu landing page yang lebih modern dan meyakinkan calon klien.\n\nkami bisa buatkan tampilan baru terima beres dalam 24-48 jam dengan biaya hemat Rp350.000 (aktif selamanya tanpa biaya bulanan)—boleh saya tunjukkan contoh tampilannya terlebih dahulu?`
  },
  {
    id: "tpl_vfwo_canva",
    pipeline: "vfwo",
    label: "Katalog / Pricelist Masih Pakai Canva.com",
    body: `terima kasih atas responsnya bapak/ibu tim [nama biro]. perkenalkan saya idris dari ZIGFT studio, kami membantu [jenis usaha] merapikan profil, galeri hasil kerja, serta rincian paket harga ke dalam satu website resmi.\n\ntadi kami sempat melihat tautan informasi [nama biro] di bio masih menggunakan halaman canva.com yang tampilannya masih terbagi per slide dan belum memakai alamat website resmi sendiri, sehingga calon klien kurang leluasa saat meninjau detail layanan maupun pricelist lewat layar ponsel. kami bisa buatkan website profil dan katalog paket terima beres dalam 24-48 jam dengan biaya hemat Rp350.000 (aktif selamanya tanpa biaya bulanan)—boleh saya tunjukkan contoh tampilannya terlebih dahulu?`
  },
  {
    id: "tpl_vfwo_beacons",
    pipeline: "vfwo",
    label: "Informasi Masih Pakai Beacons.ai",
    body: `terima kasih atas responsnya bapak/ibu tim [nama biro]. perkenalkan saya idris dari ZIGFT studio, kami membantu [jenis usaha] merapikan profil, galeri hasil kerja, serta rincian paket harga ke dalam satu website resmi.\n\ntadi kami sempat melihat bio profil [nama biro] masih memakai halaman beacons.ai yang tampilannya masih berupa daftar tombol tautan dan belum memiliki alamat website resmi sendiri, sehingga calon klien kurang leluasa saat meninjau katalog maupun detail layanan. kami bisa buatkan website profil dan katalog paket terima beres dalam 24-48 jam dengan biaya hemat Rp350.000 (aktif selamanya tanpa biaya bulanan)—boleh saya tunjukkan contoh tampilannya terlebih dahulu?`
  },
  {
    id: "tpl_vfwo_carrd",
    pipeline: "vfwo",
    label: "Tampilan Profil Masih Pakai Carrd.co",
    body: `terima kasih atas responsnya bapak/ibu tim [nama biro]. perkenalkan saya idris dari ZIGFT studio, kami membantu [jenis usaha] merapikan profil, galeri hasil kerja, serta rincian paket harga ke dalam satu website resmi.\n\ntadi kami sempat melihat tautan bio [nama biro] masih menggunakan halaman carrd.co yang tampilannya masih cukup ringkas dan belum memakai alamat website resmi sendiri, sehingga ruang penyajian portofolio maupun detail paketnya masih terbatas. kami bisa buatkan website profil dan katalog paket terima beres dalam 24-48 jam dengan biaya hemat Rp350.000 (aktif selamanya tanpa biaya bulanan)—boleh saya tunjukkan contoh tampilannya terlebih dahulu?`
  },
  {
    id: "tpl_vfwo_linkid",
    pipeline: "vfwo",
    label: "Informasi Masih Pakai Link.id",
    body: `terima kasih atas responsnya bapak/ibu tim [nama biro]. perkenalkan saya idris dari ZIGFT studio, kami membantu [jenis usaha] merapikan profil, galeri hasil kerja, serta rincian paket harga ke dalam satu website resmi.\n\ntadi kami sempat melihat bio profil [nama biro] masih memakai halaman link.id yang tampilannya masih berupa daftar tombol terpisah dan belum memiliki alamat website resmi sendiri, sehingga calon klien perlu berpindah tautan saat meninjau portofolio maupun pricelist. kami bisa buatkan website profil dan katalog paket terima beres dalam 24-48 jam dengan biaya hemat Rp350.000 (aktif selamanya tanpa biaya bulanan)—boleh saya tunjukkan contoh tampilannya terlebih dahulu?`
  },
  {
    id: "tpl_vfwo_gmaps",
    pipeline: "vfwo",
    label: "Tautan Bio Hanya Google Maps (Tanpa Website)",
    body: `terima kasih atas responsnya bapak/ibu tim [nama biro]. perkenalkan saya idris dari ZIGFT studio, kami membantu [jenis usaha] merapikan profil usaha, galeri hasil pengerjaan, serta rincian layanan ke dalam satu website resmi.\n\ntadi kami sempat melihat tautan bio [nama biro] saat ini masih langsung mengarah ke lokasi Google Maps tanpa halaman website katalog resmi, sehingga calon klien yang melihat dari instagram belum bisa meninjau portofolio proyek maupun rincian layanan secara terstruktur sebelum berkunjung atau berkonsultasi. kami bisa buatkan website profil dan katalog terima beres dalam 24-48 jam dengan biaya hemat Rp350.000 (aktif selamanya tanpa biaya bulanan, termasuk penyematan titik lokasi Google Maps)—boleh saya tunjukkan contoh tampilannya terlebih dahulu?`
  },
  {
    id: "tpl_vfwo_desty",
    pipeline: "vfwo",
    label: "Katalog & Profil Masih Pakai Desty.page",
    body: `terima kasih atas responsnya bapak/ibu tim [nama biro]. perkenalkan saya idris dari ZIGFT studio, kami membantu [jenis usaha] merapikan profil usaha, galeri hasil pengerjaan, serta rincian paket layanan ke dalam satu website resmi.\n\ntadi kami sempat melihat tautan bio [nama biro] masih menggunakan halaman desty.page yang tampilannya masih berupa susunan tautan agregator dan belum memakai halaman website portofolio resmi sendiri, sehingga calon klien kurang leluasa saat meninjau detail proyek maupun spesifikasi layanan secara menyeluruh. kami bisa buatkan website profil dan katalog terima beres dalam 24-48 jam dengan biaya hemat Rp350.000 (aktif selamanya tanpa biaya bulanan)—boleh saya tunjukkan contoh tampilannya terlebih dahulu?`
  }
];

/* Pembersih otomatis agar data cache lama yang sempat menggabungkan "terima kasih..." + "namun..."
   kembali murni dimulai dari kata "namun..." pada Bubble 3 Arsitektur */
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
  const map = new Map();
  [...(listA || []), ...(listB || [])].forEach(item => {
    if (item && item.id) {
      const pipe = item.pipeline || "arsitektur";
      map.set(item.id, {
        ...item,
        pipeline: pipe,
        body: pipe === "arsitektur" ? sanitizeArsitekturTemplateBody(item.body) : item.body
      });
    }
  });
  DEFAULT_TEMPLATES.forEach(def => {
    if (!map.has(def.id)) {
      map.set(def.id, { ...def });
    }
  });
  return Array.from(map.values());
}
