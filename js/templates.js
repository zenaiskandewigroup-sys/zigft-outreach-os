/* =========================================================================
   ZIGFT OUTREACH OS — DATABASE TEMPLATE & STUDY CASE
   (9 Template High-Ticket Soft Non-Sales + 8 Template VF/WO Rp800.000)
   ========================================================================= */
const DEFAULT_TEMPLATES = [
  /* --- PIPELINE 1: HIGH-TICKET (ARSITEKTUR / INTERIOR / KONTRAKTOR / DEVELOPER) --- */
  /* Dipakai sebagai blok diagnosa + solusi di dalam Bubble 2 (tanpa bahasa sales kaku) */
  {
    id: "tpl_no_web",
    pipeline: "arsitektur",
    label: "Tidak Ada Website",
    body: `cuma pas saya coba cari, kelihatannya [nama biro] belum ada halaman web resminya ya. padahal kalau profil sama [karya proyek] sudah terkumpul rapi di satu alamat web sendiri, [tujuan klien] yang mampir dari IG lebih gampang lihat hasil kerja tanpa harus scroll jauh ke bawah.\n\nkebetulan kami biasa bantu buatkan web seperti itu menyesuaikan karakter [istilah studio], pengerjaannya sekitar 3-7 hari kerja.`
  },
  {
    id: "tpl_parked_domain",
    pipeline: "arsitektur",
    label: "Domain Belum Terhubung",
    body: `cuma waktu saya coba klik [link website], sepertinya domainnya belum tersambung ke halaman yang aktif ya, jadi [tujuan klien] belum bisa langsung lihat profil maupun [karya proyek] dari sana.\n\nbiasanya kami bantu rapikan sekaligus aktifkan lagi tampilannya biar nyambung sama ciri khas [nama biro], pengerjaan sekitar 3-7 hari kerja.`
  },
  {
    id: "tpl_linktree_no_web",
    pipeline: "arsitektur",
    label: "Panel Terpisah di Linktree, Tidak Ada Website",
    body: `cuma saya lihat tautan infonya masih terpisah di beberapa tombol linktree dan belum mengarah ke halaman web sendiri. kadang buat [tujuan klien] baru, informasi yang kepisah gitu bikin mereka bingung harus buka yang mana dulu kalau mau lihat [karya proyek].\n\nbiasanya kami bantu satukan semuanya ke satu halaman web yang lebih ringkas menyesuaikan identitas [nama biro], sekitar 3-7 hari kerja.`
  },
  {
    id: "tpl_linktree_has_web",
    pipeline: "arsitektur",
    label: "Panel Terpisah di Linktree Tapi Ada Website",
    body: `cuma pas saya lihat alurnya, di bio masih terbagi ke beberapa tombol linktree padahal sudah ada [link website]. jadi pengalaman [tujuan klien] waktu mau cek profil dan [karya proyek] terasa agak kepotong dan nggak langsung ke intinya.\n\nbiasanya kami bantu rapikan semuanya jadi satu alur yang enak dilihat langsung di web resmi [nama biro], estimasi sekitar 3-7 hari kerja.`
  },
  {
    id: "tpl_simple_web",
    pipeline: "arsitektur",
    label: "Website Terlalu Sederhana / Polos",
    body: `cuma pas saya mampir ke [link website], tampilannya masih agak polos dibandingkan kualitas pengerjaan yang ada di instagram. rasanya sayang aja kalau karakter rapi dari [nama biro] nggak ikut kebawa waktu [tujuan klien] buka webnya.\n\nbiasanya kami bantu susun ulang tampilannya biar lebih selaras sama kualitas [karya proyek] dan penjelasan layanan [nama biro], sekitar 3-7 hari kerja.`
  },
  {
    id: "tpl_outdated_web",
    pipeline: "arsitektur",
    label: "Website Desain Terlihat Jadul",
    body: `cuma pas saya buka [link website], tata letaknya kelihatan masih gaya lama dibanding hasil proyek terbaru [nama biro] di instagram. soalnya banyak [tujuan klien] yang pertama kali nilai keseriusan [bidang usaha] justru dari tampilan web yang mereka buka.\n\nbiasanya kami bantu perbarui desain dan susunan halamannya biar lebih segar dan enak dibaca di HP, pengerjaan sekitar 3-7 hari kerja.`
  },
  {
    id: "tpl_unresponsive_web",
    pipeline: "arsitektur",
    label: "Website Kurang Responsif di Layar HP",
    body: `cuma pas saya cek [link website] lewat layar HP, susunan gambar dan teksnya agak kurang nyaman dibaca. padahal kebanyakan [tujuan klien] yang klik link dari bio instagram kan bukanya langsung dari ponsel.\n\nbiasanya kami bantu rapikan ulang tata letaknya biar mulus di layar HP maupun desktop, lengkap sama susunan [karya proyek] dan info layanan, sekitar 3-7 hari kerja.`
  },
  {
    id: "tpl_error_web",
    pipeline: "arsitektur",
    label: "Website Error / Tidak Dapat Diakses",
    body: `cuma waktu saya coba buka tautan [link website], halamannya lagi nggak bisa diakses ya. lumayan sayang juga kalau ada [tujuan klien] yang pengen cek profil dan [karya proyek] lebih lanjut tapi berhenti di halaman error.\n\nbiasanya kami bantu bangun ulang halaman baru yang ringan dan stabil menyesuaikan gaya [nama biro], pengerjaan sekitar 3-7 hari kerja.`
  },
  {
    id: "tpl_outdated_unresponsive_web",
    pipeline: "arsitektur",
    label: "Website Usang / Linktree & Kredibilitas Firma",
    body: `cuma pas saya cek tautan di bio, alurnya masih kepisah di linktree dan tampilan [link website] juga masih agak lama [rekam jejak]. buat [tujuan klien] yang lagi banding-bandingin pilihan, biasanya info yang terpusat dan rapi bikin mereka lebih yakin buat lanjut diskusi.\n\nbiasanya kami bantu gabungkan semua info penting itu ke satu tampilan web resmi yang rapi dan nyaman di HP, sekitar 3-7 hari kerja.`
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

  /* Selalu muat 9 template terbaru High-Ticket + 8 template VF/WO terbaru */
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
