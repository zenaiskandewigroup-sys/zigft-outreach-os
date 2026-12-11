/* =========================================================================
   ZIGFT OUTREACH OS — DATABASE TEMPLATE & STUDY CASE
   (Arsitektur: Ketikan Panjang Terstruktur 3 Paragraf diawali "namun...")
   ========================================================================= */
const DEFAULT_TEMPLATES = [
  /* --- PIPELINE 1: ARSITEKTUR & INTERIOR (BUBBLE 3 — KETIKAN PANJANG AGENSI) --- */
  {
    id: "tpl_no_web",
    pipeline: "arsitektur",
    label: "Tidak Ada Website",
    body: `namun kami perhatikan [nama biro] belum memiliki website resmi sebagai pusat portofolio studio. saat ini calon klien yang datang dari instagram harus menggulir banyak unggahan untuk melihat detail karya, sehingga proyek-proyek unggulan sulit dipilah berdasarkan kategori maupun skala pengerjaan.\n\nmelalui website resmi yang terstruktur, setiap karya [nama biro] dapat dikurasi rapi lengkap dengan narasi konsep desain, spesifikasi proyek, profil tim, serta alur konsultasi yang lebih meyakinkan bagi calon klien residensial maupun komersial.\n\nkami dapat merancang website resmi eksklusif khusus untuk [nama biro] dalam 3-7 hari kerja dengan akses penuh seumur hidup—boleh saya tunjukkan contoh website demonya terlebih dahulu?`
  },
  {
    id: "tpl_parked_domain",
    pipeline: "arsitektur",
    label: "Domain Belum Terhubung",
    body: `namun saat kami mengecek domain [link website] yang tercantum, alamat tersebut masih belum terhubung ke halaman portofolio aktif. bagi calon klien bernilai tinggi yang melakukan riset latar belakang studio sebelum menghubungi, domain yang belum aktif sering kali mengurangi tingkat keyakinan awal.\n\npadahal dengan mengaktifkan [link website] menjadi rumah portofolio resmi, seluruh karya terbaik [nama biro] dapat tersusun rapi per kategori proyek beserta profil firma dan standar layanan secara profesional.\n\nkami dapat merancang sekaligus menghubungkan website resmi [nama biro] dalam 3-7 hari kerja dengan akses penuh seumur hidup—boleh saya tunjukkan contoh website demonya terlebih dahulu?`
  },
  {
    id: "tpl_linktree_no_web",
    pipeline: "arsitektur",
    label: "Panel Terpisah di Linktree, Tidak Ada Website",
    body: `namun kami perhatikan informasi layanan [nama biro] masih terpecah ke beberapa tombol linktree tanpa website portofolio resmi. format daftar tautan seperti itu membuat calon klien harus berpindah-pindah halaman dan belum bisa menikmati penyajian karya arsitektur secara menyeluruh dalam satu ruang yang representatif.\n\ndengan menyatukan seluruh portofolio, tahapan kerja, profil studio, dan jalur konsultasi ke dalam satu website resmi, pengalaman calon klien saat meninjau kapabilitas [nama biro] akan terasa jauh lebih terarah dan berkelas.\n\nkami dapat membangun website resmi eksklusif tersebut dalam 3-7 hari kerja dengan akses penuh seumur hidup—boleh saya tunjukkan contoh website demonya terlebih dahulu?`
  },
  {
    id: "tpl_linktree_has_web",
    pipeline: "arsitektur",
    label: "Panel Terpisah di Linktree Tapi Ada Website",
    body: `namun saat kami meninjau [link website] beserta tautan di bio profil, alur informasi untuk calon klien masih terpecah ke beberapa panel terpisah sehingga pengunjung tidak langsung diarahkan pada kurasi karya terbaik [nama biro].\n\nkami dapat merapikan struktur navigasi serta tampilan [link website] agar seluruh portofolio proyek, profil firma, dan jalur konsultasi terpusat dalam satu pengalaman menjelajah yang lebih bersih dan meyakinkan calon klien besar.\n\npembenahan menyeluruh ini dapat kami selesaikan dalam 3-7 hari kerja dengan akses penuh seumur hidup—boleh saya tunjukkan contoh website demonya terlebih dahulu?`
  },
  {
    id: "tpl_simple_web",
    pipeline: "arsitektur",
    label: "Website Terlalu Sederhana / Polos",
    body: `namun saat kami meninjau [link website], tampilan visual serta struktur halamannya masih terasa cukup polos sehingga karakter desain dan kualitas karya [nama biro] yang sebenarnya matang belum terepresentasi secara maksimal.\n\nuntuk biro arsitektur, tampilan website merupakan kesan pertama sebelum calon klien memutuskan berdiskusi lebih jauh—kurasi galeri proyek yang proporsional, tipografi bersih, dan narasi setiap karya akan sangat meningkatkan bobot kredibilitas firma.\n\nkami dapat merancang ulang tampilan website resmi [nama biro] agar jauh lebih modern dan terstruktur dalam 3-7 hari kerja dengan akses penuh seumur hidup—boleh saya tunjukkan contoh website demonya terlebih dahulu?`
  },
  {
    id: "tpl_outdated_web",
    pipeline: "arsitektur",
    label: "Website Desain Terlihat Jadul",
    body: `namun tata letak visual pada [link website] terlihat kurang selaras dengan standar estetika karya terbaru yang ditampilkan [nama biro]. kesenjangan antara kualitas desain di media sosial dengan tampilan website resmi sering kali membuat calon klien ragu menilai kapasitas studio saat ini.\n\ndengan memperbarui arsitektur tampilan dan sistem kurasi portofolio pada [link website], calon klien dapat meninjau setiap proyek dengan pengalaman visual yang setara dengan kualitas rancangan [nama biro].\n\nkami dapat merancang ulang website resmi tersebut dalam 3-7 hari kerja dengan akses penuh seumur hidup—boleh saya tunjukkan contoh website demonya terlebih dahulu?`
  },
  {
    id: "tpl_unresponsive_web",
    pipeline: "arsitektur",
    label: "Website Kurang Responsif di Layar HP",
    body: `namun saat kami membuka [link website] melalui perangkat ponsel, tata letak gambar dan navigasinya masih kurang responsif. mengingat mayoritas calon klien menelusuri profil [nama biro] pertama kali lewat tautan instagram di ponsel, tampilan yang terpotong dapat menghambat mereka meninjau detail portofolio.\n\nkami dapat merapikan struktur tampilan agar setiap galeri proyek, profil firma, dan tombol konsultasi tampil proporsional serta ringan diakses baik dari layar ponsel maupun desktop.\n\npembenahan website resmi [nama biro] ini dapat kami selesaikan dalam 3-7 hari kerja dengan akses penuh seumur hidup—boleh saya tunjukkan contoh website demonya terlebih dahulu?`
  },
  {
    id: "tpl_error_web",
    pipeline: "arsitektur",
    label: "Website Error / Tidak Dapat Diakses",
    body: `namun saat kami menelusuri tautan [link website] yang tercantum di profil, halaman tersebut sedang mengalami kendala teknis sehingga tidak dapat diakses sama sekali. ketika calon klien potensial hendak mengecek portofolio resmi dan menemukan halaman error, peluang konsultasi sering kali langsung berpindah ke biro lain.\n\nkami dapat membangun ulang website portofolio resmi [nama biro] dengan infrastruktur yang cepat, stabil, dan tersusun rapi untuk menampilkan seluruh karya unggulan serta profil studio.\n\npengerjaan website resmi baru ini dapat kami selesaikan dalam 3-7 hari kerja dengan akses penuh seumur hidup—boleh saya tunjukkan contoh website demonya terlebih dahulu?`
  },
  {
    id: "tpl_outdated_unresponsive_web",
    pipeline: "arsitektur",
    label: "Website Usang & Kurang Responsif",
    body: `namun saat kami meninjau [link website], tampilan visualnya terlihat kurang modern sekaligus belum responsif ketika dibuka melalui layar ponsel. hal tersebut membuat penyajian portofolio karya [nama biro] belum tampil optimal di hadapan calon klien yang mengakses dari perangkat seluler maupun komputer.\n\nkami dapat merancang ulang website resmi [nama biro] secara menyeluruh agar kurasi proyek, profil firma, dan alur konsultasi tampil bersih, cepat, dan berkelas di seluruh ukuran layar.\n\npembuatan ulang website resmi ini dapat kami selesaikan dalam 3-7 hari kerja dengan akses penuh seumur hidup—boleh saya tunjukkan contoh website demonya terlebih dahulu?`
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

  DEFAULT_TEMPLATES.forEach(def => {
    map.set(def.id, { ...def });
  });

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
