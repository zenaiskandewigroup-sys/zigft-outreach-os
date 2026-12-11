/* =========================================================================
   ZIGFT OUTREACH OS — DATABASE TEMPLATE & STUDY CASE
   (Restorasi 9 Template Old Script Biro Arsitek 18–25 Nov — Versi Bersih)
   ========================================================================= */
const DEFAULT_TEMPLATES = [
  /* --- PIPELINE 1: ARSITEKTUR & INTERIOR (9 TEMPLATE OLD SCRIPT) --- */
  {
    id: "tpl_no_web",
    pipeline: "arsitektur",
    label: "Tidak Ada Website",
    body: `namun setelah kami melakukan observasi, kami melihat ada peluang besar yang bisa dimaksimalkan, yaitu belum tersedianya website resmi dari [nama biro]. padahal bagi biro arsitektur sebesar [nama biro], website resmi merupakan elemen krusial dalam membangun kredibilitas serta kepercayaan calon klien sekaligus menjadi tempat memamerkan portofolio secara terstruktur.\n\nmaka dari itu, kami dari ZIGFT studio menawarkan solusi untuk merancang website resmi eksklusif yang menampilkan pengantar profil studio, kurasi berbagai karya terbaik [nama biro], serta rincian layanan yang disediakan secara rapi dan profesional dalam waktu pengerjaan sekitar 3-7 hari kerja. boleh saya tunjukkan contoh website demonya?`
  },
  {
    id: "tpl_parked_domain",
    pipeline: "arsitektur",
    label: "Domain Belum Terhubung",
    body: `namun setelah kami melakukan observasi pada tautan [link website], kami mendapati domain tersebut masih belum terhubung ke halaman portofolio aktif sehingga calon klien belum dapat mengakses profil maupun rekam jejak karya [nama biro] secara resmi.\n\nmaka dari itu, kami dari ZIGFT studio menawarkan solusi untuk merancang sekaligus mengaktifkan website resmi yang menyesuaikan tema serta ciri khas [nama biro], lengkap dengan pengantar profil studio, kurasi portofolio terstruktur, dan rincian layanan yang disediakan dalam waktu pengerjaan sekitar 3-7 hari kerja. boleh saya tunjukkan contoh website demonya?`
  },
  {
    id: "tpl_linktree_no_web",
    pipeline: "arsitektur",
    label: "Panel Terpisah di Linktree, Tidak Ada Website",
    body: `namun setelah kami melakukan observasi, kami menemukan beberapa peluang yang bisa dimaksimalkan, terutama dalam hal kepraktisan calon klien dalam mengakses berbagai fitur serta informasi yang dibutuhkan karena masih terpecah ke beberapa panel atau tombol di dalam linktree, ditambah belum tersedianya portofolio yang disajikan secara terstruktur.\n\nmaka dari itu, kami dari ZIGFT studio menawarkan solusi untuk membuatkan website resmi bagi [nama biro] yang menyatukan seluruh informasi penting dari linktree ke dalam satu platform terpadu—lengkap dengan pengantar profil studio, kurasi portofolio rapi, dan rincian layanan dalam waktu pengerjaan sekitar 3-7 hari kerja. boleh saya tunjukkan contoh website demonya?`
  },
  {
    id: "tpl_linktree_has_web",
    pipeline: "arsitektur",
    label: "Panel Terpisah di Linktree Tapi Ada Website",
    body: `namun setelah kami melakukan observasi pada [link website] beserta tautan di bio profil, kami melihat alur akses informasi bagi calon klien masih terpecah ke beberapa tombol linktree sehingga pengalaman meninjau profil studio dan kurasi karya [nama biro] belum terpusat dalam satu alur yang ringkas.\n\nmaka dari itu, kami dari ZIGFT studio menawarkan solusi untuk merapikan dan menyatukan seluruh informasi layanan dari linktree ke dalam website resmi [nama biro], sehingga calon klien langsung disambut pengantar studio, portofolio terstruktur, serta detail layanan dalam waktu pengerjaan sekitar 3-7 hari kerja. boleh saya tunjukkan contoh website demonya?`
  },
  {
    id: "tpl_simple_web",
    pipeline: "arsitektur",
    label: "Website Terlalu Sederhana / Polos",
    body: `namun setelah kami melakukan observasi pada website [link website], kami menemukan ada beberapa peluang yang bisa dimaksimalkan, terutama dalam hal tampilan halaman utama dan penyajian karya yang masih terbilang cukup polos sehingga belum menampilkan secara penuh kemewahan serta karakter eksklusif dari [nama biro], ditambah belum adanya pengantar profil maupun penjelasan detail terkait layanan yang disediakan.\n\njadi kami memberikan solusi berupa merancang ulang tampilan website tersebut menjadi platform yang lebih modern dan terstruktur—tempat calon klien langsung disambut pengantar studio, melihat berbagai karya indah dari [nama biro] secara eksklusif, sekaligus memahami layanan yang disediakan dalam waktu pengerjaan sekitar 3-7 hari kerja. boleh saya tunjukkan contoh website demonya?`
  },
  {
    id: "tpl_outdated_web",
    pipeline: "arsitektur",
    label: "Website Desain Terlihat Jadul",
    body: `namun setelah kami melakukan observasi pada website [link website], tata letak visual dan struktur halamannya terlihat masih terlalu konvensional sehingga belum mencerminkan kualitas desain serta karakter eksklusif dari karya-karya terbaru [nama biro], ditambah belum tersedianya penyajian layanan yang terstruktur.\n\nmaka dari itu, kami dari ZIGFT studio menawarkan solusi untuk merancang ulang website resmi [nama biro] menjadi platform yang lebih modern, bersih, dan representatif—memuat pengantar profil studio, kurasi karya unggulan, serta penjelasan layanan secara lengkap dalam waktu pengerjaan sekitar 3-7 hari kerja. boleh saya tunjukkan contoh website demonya?`
  },
  {
    id: "tpl_unresponsive_web",
    pipeline: "arsitektur",
    label: "Website Kurang Responsif di Layar HP",
    body: `namun setelah kami melakukan observasi pada website [link website], tata letak halaman dan penyajian galerinya masih kurang responsif saat diakses melalui layar ponsel—padahal sebagian besar calon klien menelusuri tautan profil [nama biro] pertama kali lewat perangkat seluler dari instagram.\n\nmaka dari itu, kami dari ZIGFT studio menawarkan solusi untuk merancang ulang tampilan [link website] menjadi platform yang modern, responsif di seluruh perangkat, dan terstruktur rapi mulai dari pengantar profil studio, kurasi karya [nama biro], hingga rincian layanan dalam waktu pengerjaan sekitar 3-7 hari kerja. boleh saya tunjukkan contoh website demonya?`
  },
  {
    id: "tpl_error_web",
    pipeline: "arsitektur",
    label: "Website Error / Tidak Dapat Diakses",
    body: `namun setelah kami melakukan observasi pada tautan [link website], kami menemukan bahwa website tersebut sedang tidak dapat diakses sehingga calon klien yang hendak meninjau profil resmi mengalami kendala pada salah satu elemen paling krusial bagi biro arsitektur, yaitu tempat penyajian portofolio.\n\nmaka dari itu, kami dari ZIGFT studio menawarkan solusi untuk membangun ulang website baru yang menyesuaikan tema serta ciri khas dari [nama biro], menampilkan secara lengkap dan terstruktur berbagai karya terbaik serta layanan yang disediakan dalam waktu pengerjaan sekitar 3-7 hari kerja. boleh saya tunjukkan contoh website demonya?`
  },
  {
    id: "tpl_outdated_unresponsive_web",
    pipeline: "arsitektur",
    label: "Website Usang / Linktree & Kredibilitas Firma",
    body: `namun setelah kami melakukan observasi, kami menemukan beberapa peluang yang bisa dimaksimalkan, terutama dalam hal kepraktisan calon klien mengakses informasi karena masih terpecah ke beberapa panel linktree serta tampilan website [link website] yang masih konvensional sehingga belum memancarkan karakter karya eksklusif dari [nama biro] [rekam jejak].\n\nmaka dari itu, kami dari ZIGFT studio menawarkan solusi untuk menyatukan seluruh informasi penting ke dalam satu website resmi [nama biro] yang modern dan responsif—menampilkan pengantar profil studio, kurasi portofolio secara rapi, serta penjelasan layanan yang disediakan dalam waktu pengerjaan sekitar 3-7 hari kerja. boleh saya tunjukkan contoh website demonya?`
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

  /* Selalu muat 9 template Old Script Arsitektur + 8 template VF/WO terbaru */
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
