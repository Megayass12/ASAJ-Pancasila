/* =============================================
   BAHAN AJAR PANCASILA — KELAS 6 SD
   script.js
   ============================================= */

// ═══════════════════════════════════════════
// 1. TAB NAVIGATION
// ═══════════════════════════════════════════
function goTab(name, btn) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.getElementById('tab-' + name).classList.add('active');
  btn.classList.add('active');
}

// ═══════════════════════════════════════════
// 2. ACCORDION (MATERI)
// ═══════════════════════════════════════════
function toggleCard(id, arrowEl) {
  const body = document.getElementById(id);
  const isOpen = body.classList.contains('open');
  body.classList.toggle('open', !isOpen);
  arrowEl.classList.toggle('open', !isOpen);
}

// ═══════════════════════════════════════════
// 3. DATA — SOAL PILIHAN GANDA
// ═══════════════════════════════════════════
const pgData = [
  // ── KERJA SAMA ──
  {
    cat: 'Kerja Sama', cc: 'b-blue',
    q: 'Pengertian kerja sama yang paling tepat adalah ...',
    opts: [
      'Melakukan pekerjaan sendiri agar lebih cepat selesai',
      'Kegiatan yang dilakukan bersama-sama untuk mencapai tujuan yang sama',
      'Membantu orang lain tanpa mengharapkan imbalan',
      'Membagi tugas agar tidak ada yang bekerja'
    ],
    ans: 1,
    why: 'Kerja sama adalah kegiatan yang dilakukan oleh dua orang atau lebih secara bersama-sama untuk mencapai tujuan yang sama.'
  },
  {
    cat: 'Kerja Sama', cc: 'b-blue',
    q: 'Berikut ini yang merupakan contoh kerja sama di rumah adalah ...',
    opts: [
      'Mengerjakan PR bersama teman di sekolah',
      'Bersama-sama membersihkan rumah dengan anggota keluarga',
      'Bermain game online dengan teman',
      'Belajar kelompok di perpustakaan'
    ],
    ans: 1,
    why: 'Kerja sama di rumah dilakukan bersama anggota keluarga, seperti membersihkan rumah bersama, memasak, atau merapikan perabotan.'
  },
  {
    cat: 'Kerja Sama', cc: 'b-blue',
    q: 'Salah satu manfaat kerja sama adalah ...',
    opts: [
      'Pekerjaan menjadi lebih berat',
      'Menimbulkan perselisihan antaranggota',
      'Pekerjaan lebih cepat selesai dan beban terasa lebih ringan',
      'Setiap orang harus bekerja sendiri-sendiri'
    ],
    ans: 2,
    why: 'Manfaat kerja sama: pekerjaan lebih cepat selesai, beban terasa ringan, mempererat kebersamaan, dan hasil lebih maksimal.'
  },
  {
    cat: 'Kerja Sama', cc: 'b-blue',
    q: 'Contoh kerja sama di sekolah adalah ...',
    opts: [
      'Menyontek pekerjaan teman saat ulangan',
      'Kerja bakti membersihkan kelas bersama teman-teman',
      'Bermain sendiri di sudut kelas',
      'Meminjam buku tanpa izin'
    ],
    ans: 1,
    why: 'Contoh kerja sama di sekolah: kerja bakti bersama, piket kelas, belajar kelompok, membuat proyek bersama.'
  },
  {
    cat: 'Kerja Sama', cc: 'b-blue',
    q: 'Sikap yang tepat dalam melakukan kerja sama adalah ...',
    opts: [
      'Hanya mau mengerjakan bagian yang mudah saja',
      'Mengandalkan orang lain tanpa ikut bekerja',
      'Bertanggung jawab terhadap tugas masing-masing dan saling menghargai',
      'Meremehkan kemampuan anggota lain'
    ],
    ans: 2,
    why: 'Sikap yang baik dalam kerja sama: bertanggung jawab, saling menghargai, tidak memaksakan kehendak, dan mau mendengarkan pendapat orang lain.'
  },

  // ── NORMA ──
  {
    cat: 'Norma', cc: 'b-green',
    q: 'Pengertian norma adalah ...',
    opts: [
      'Peraturan yang hanya berlaku di sekolah',
      'Aturan atau kaidah yang mengatur tingkah laku manusia dalam masyarakat',
      'Kebiasaan yang boleh dilanggar',
      'Hukuman bagi pelanggar aturan'
    ],
    ans: 1,
    why: 'Norma adalah aturan atau kaidah yang mengatur tingkah laku manusia dalam kehidupan bermasyarakat agar tercipta ketertiban dan keharmonisan.'
  },
  {
    cat: 'Norma', cc: 'b-green',
    q: 'Jenis norma yang sanksinya berupa penyesalan dari diri sendiri karena melanggar aturan yang baik adalah norma ...',
    opts: ['Agama', 'Kesusilaan', 'Kesopanan', 'Hukum'],
    ans: 1,
    why: 'Norma kesusilaan bersumber dari hati nurani manusia. Sanksinya berupa rasa malu, menyesal, atau merasa bersalah dari dalam diri sendiri.'
  },
  {
    cat: 'Norma', cc: 'b-green',
    q: 'Contoh norma di sekolah yang benar adalah ...',
    opts: [
      'Boleh terlambat masuk kelas',
      'Tidak perlu menghormati guru',
      'Memakai seragam sesuai aturan dan datang tepat waktu',
      'Bebas menggunakan ponsel saat pelajaran'
    ],
    ans: 2,
    why: 'Contoh norma di sekolah: memakai seragam sesuai ketentuan, datang tepat waktu, menghormati guru, tidak menyontek, dan menjaga kebersihan kelas.'
  },
  {
    cat: 'Norma', cc: 'b-green',
    q: 'Manfaat norma dalam kehidupan bermasyarakat adalah ...',
    opts: [
      'Membuat hidup menjadi tidak bebas',
      'Menimbulkan perselisihan antarwarga',
      'Menciptakan ketertiban, keamanan, dan keharmonisan dalam masyarakat',
      'Membebani masyarakat dengan banyak aturan'
    ],
    ans: 2,
    why: 'Manfaat norma: menciptakan ketertiban, keamanan, keharmonisan, melindungi hak setiap anggota masyarakat, dan menjadi pedoman berperilaku.'
  },
  {
    cat: 'Norma', cc: 'b-green',
    q: 'Akibat dari melanggar norma hukum adalah ...',
    opts: [
      'Hanya mendapat teguran lisan saja',
      'Tidak ada akibatnya',
      'Mendapat sanksi berupa denda, kurungan, atau hukuman sesuai undang-undang',
      'Dikucilkan dari pergaulan'
    ],
    ans: 2,
    why: 'Norma hukum memiliki sanksi yang tegas dan memaksa, seperti denda, kurungan, atau hukuman yang diatur dalam undang-undang dan dilaksanakan oleh negara.'
  },

  // ── PERSATUAN ──
  {
    cat: 'Persatuan', cc: 'b-red',
    q: 'Arti persatuan adalah ...',
    opts: [
      'Keadaan di mana setiap orang bekerja sendiri-sendiri',
      'Bersatunya berbagai unsur yang berbeda menjadi satu kesatuan yang utuh dan kokoh',
      'Persamaan pendapat dalam segala hal',
      'Larangan untuk berbeda pendapat'
    ],
    ans: 1,
    why: 'Persatuan adalah bersatunya berbagai unsur yang berbeda (suku, agama, budaya) menjadi satu kesatuan yang utuh dan kokoh demi tujuan bersama.'
  },
  {
    cat: 'Persatuan', cc: 'b-red',
    q: 'Contoh sikap menjaga persatuan di lingkungan sekolah adalah ...',
    opts: [
      'Hanya berteman dengan teman yang sesuku',
      'Mengejek teman yang berbeda agama',
      'Bermain bersama tanpa membeda-bedakan suku, agama, atau ras',
      'Menolak kerja kelompok dengan teman berbeda daerah'
    ],
    ans: 2,
    why: 'Menjaga persatuan di sekolah: bermain bersama tanpa diskriminasi, menghargai perbedaan, saling tolong menolong tanpa memandang latar belakang.'
  },
  {
    cat: 'Persatuan', cc: 'b-red',
    q: 'Berikut yang termasuk sikap TIDAK menjaga persatuan adalah ...',
    opts: [
      'Bergotong royong membersihkan lingkungan',
      'Menghargai pendapat teman yang berbeda',
      'Mengadu domba dan menyebarkan fitnah untuk memecah belah persatuan',
      'Merayakan hari kemerdekaan bersama-sama'
    ],
    ans: 2,
    why: 'Sikap yang tidak menjaga persatuan: mengadu domba, membeda-bedakan teman, menyebarkan fitnah, bersikap fanatik sempit, dan menolak bergaul dengan yang berbeda.'
  },
  {
    cat: 'Persatuan', cc: 'b-red',
    q: 'Manfaat persatuan bagi bangsa Indonesia adalah ...',
    opts: [
      'Membuat bangsa mudah dipecah belah',
      'Memperkuat bangsa, memperlancar pembangunan, dan menjaga kedaulatan negara',
      'Menyebabkan perbedaan semakin besar',
      'Membuat satu suku mendominasi suku lain'
    ],
    ans: 1,
    why: 'Manfaat persatuan: memperkuat bangsa, memperlancar pembangunan, menjaga kedaulatan, menciptakan kedamaian, dan membuat Indonesia disegani dunia.'
  },
  {
    cat: 'Persatuan', cc: 'b-red',
    q: 'Contoh persatuan di sekolah yang paling tepat adalah ...',
    opts: [
      'Berlomba-lomba mendapat nilai tertinggi sendiri',
      'Seluruh siswa dari berbagai latar belakang bersama-sama mengikuti upacara bendera',
      'Hanya siswa tertentu yang boleh ikut kegiatan sekolah',
      'Membuat kelompok berdasarkan suku yang sama'
    ],
    ans: 1,
    why: 'Contoh persatuan di sekolah: upacara bersama, kerja bakti, lomba antarkelas, belajar kelompok dengan teman berbeda latar belakang.'
  },

  // ── KEBERAGAMAN ──
  {
    cat: 'Keberagaman', cc: 'b-amber',
    q: 'Arti keberagaman dalam konteks Indonesia adalah ...',
    opts: [
      'Kesamaan budaya di seluruh Indonesia',
      'Adanya berbagai macam perbedaan (suku, agama, ras, budaya) yang ada dalam masyarakat',
      'Larangan memiliki budaya yang berbeda',
      'Kondisi di mana semua orang harus sama'
    ],
    ans: 1,
    why: 'Keberagaman adalah kondisi adanya berbagai macam perbedaan (suku, agama, ras, budaya, bahasa) yang ada dalam masyarakat Indonesia.'
  },
  {
    cat: 'Keberagaman', cc: 'b-amber',
    q: 'Contoh keberagaman di Indonesia adalah ...',
    opts: [
      'Semua orang di Indonesia berbicara bahasa yang sama',
      'Indonesia hanya memiliki satu suku bangsa',
      'Indonesia memiliki lebih dari 300 suku bangsa, ratusan bahasa daerah, dan berbagai agama',
      'Semua warga Indonesia memeluk agama yang sama'
    ],
    ans: 2,
    why: 'Indonesia adalah negara yang kaya keberagaman: lebih dari 300 suku bangsa, 700+ bahasa daerah, 6 agama resmi, dan ribuan adat istiadat.'
  },
  {
    cat: 'Keberagaman', cc: 'b-amber',
    q: 'Sikap yang tepat dalam menghadapi perbedaan/keberagaman adalah ...',
    opts: [
      'Menganggap budaya sendiri paling baik dan merendahkan budaya lain',
      'Menghargai dan menghormati perbedaan sebagai kekayaan bangsa',
      'Menghindari bergaul dengan orang yang berbeda agama',
      'Memaksakan keyakinan sendiri kepada orang lain'
    ],
    ans: 1,
    why: 'Sikap yang benar: menghargai dan menghormati perbedaan, tidak merendahkan budaya lain, mau bergaul dengan semua orang, dan menjadikan keberagaman sebagai kekayaan.'
  },
  {
    cat: 'Keberagaman', cc: 'b-amber',
    q: 'Manfaat keberagaman bagi bangsa Indonesia adalah ...',
    opts: [
      'Menyebabkan bangsa mudah terpecah belah',
      'Membuat pembangunan terhambat',
      'Memperkaya budaya bangsa, menjadi daya tarik wisata, dan sumber kekuatan nasional',
      'Membuat Indonesia sulit bersatu'
    ],
    ans: 2,
    why: 'Manfaat keberagaman: memperkaya budaya dan seni bangsa, menjadi daya tarik wisata, menambah kekayaan kuliner dan tradisi, serta menjadi kekuatan jika dikelola dengan baik.'
  },
  {
    cat: 'Keberagaman', cc: 'b-amber',
    q: 'Contoh sikap toleransi dalam kehidupan sehari-hari adalah ...',
    opts: [
      'Memaksakan teman untuk mengikuti agama kita',
      'Melarang teman yang berbeda agama beribadah',
      'Menghormati teman yang sedang beribadah dan tidak mengganggu',
      'Mengejek cara berpakaian teman yang berbeda budaya'
    ],
    ans: 2,
    why: 'Toleransi adalah sikap menghormati dan menghargai perbedaan orang lain. Contoh: menghormati teman yang beribadah, tidak mengejek perbedaan, dan mau berteman dengan semua orang.'
  },

  // ── NILAI PANCASILA ──
  {
    cat: 'Nilai Pancasila', cc: 'b-purple',
    q: 'Andi selalu berdoa sebelum belajar dan menghormati teman yang berbeda agama. Sikap Andi mencerminkan sila ke ...',
    opts: ['Sila ke-1', 'Sila ke-2', 'Sila ke-3', 'Sila ke-4'],
    ans: 0,
    why: 'Sila ke-1 (Ketuhanan Yang Maha Esa): berdoa sebelum kegiatan, menjalankan ibadah, dan menghormati pemeluk agama lain.'
  },
  {
    cat: 'Nilai Pancasila', cc: 'b-purple',
    q: 'Contoh penerapan sila ke-2 Pancasila "Kemanusiaan yang Adil dan Beradab" dalam kehidupan sehari-hari adalah ...',
    opts: [
      'Mengambil keputusan dengan musyawarah',
      'Rajin beribadah sesuai agama masing-masing',
      'Menolong teman yang jatuh tanpa membeda-bedakan',
      'Bangga menggunakan produk Indonesia'
    ],
    ans: 2,
    why: 'Sila ke-2 mengandung nilai kemanusiaan: menolong sesama tanpa membeda-bedakan, menghargai HAM, berlaku adil, dan bersikap sopan.'
  },
  {
    cat: 'Nilai Pancasila', cc: 'b-purple',
    q: 'Kegiatan kerja bakti membersihkan lingkungan sekolah bersama-sama merupakan penerapan nilai Pancasila sila ke ...',
    opts: ['Sila ke-1', 'Sila ke-2', 'Sila ke-3', 'Sila ke-5'],
    ans: 2,
    why: 'Sila ke-3 (Persatuan Indonesia): gotong royong, kerja bakti bersama, menjaga kerukunan — mencerminkan persatuan dan kebersamaan.'
  },
  {
    cat: 'Nilai Pancasila', cc: 'b-purple',
    q: 'Pemilihan ketua kelas dilakukan dengan cara pemungutan suara (voting) dan hasilnya diterima dengan lapang dada. Hal ini mencerminkan sila ke ...',
    opts: ['Sila ke-2', 'Sila ke-3', 'Sila ke-4', 'Sila ke-5'],
    ans: 2,
    why: 'Sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan...): musyawarah mufakat, voting, menerima hasil keputusan bersama dengan lapang dada.'
  },
  {
    cat: 'Nilai Pancasila', cc: 'b-purple',
    q: 'Pembagian tugas piket kelas yang adil dan merata merupakan penerapan sila ke ...',
    opts: ['Sila ke-1', 'Sila ke-3', 'Sila ke-4', 'Sila ke-5'],
    ans: 3,
    why: 'Sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia): berlaku adil, pembagian tugas yang merata, tidak pilih kasih, dan memastikan semua mendapat hak yang sama.'
  },
];

// ═══════════════════════════════════════════
// 4. DATA — SOAL ISIAN
// ═══════════════════════════════════════════
const isianData = [
  {
    q: 'Kegiatan yang dilakukan bersama-sama untuk mencapai tujuan yang sama disebut ...',
    ans: 'Kerja sama',
    hint: 'Dua kata kunci: bersama dan tujuan'
  },
  {
    q: 'Aturan atau kaidah yang mengatur tingkah laku manusia dalam masyarakat disebut ...',
    ans: 'Norma',
    hint: 'Satu kata, ada 4 jenisnya'
  },
  {
    q: 'Norma yang sanksinya berupa rasa malu dan penyesalan dari dalam diri sendiri adalah norma ...',
    ans: 'Kesusilaan',
    hint: 'Bersumber dari hati nurani'
  },
  {
    q: 'Bersatunya berbagai unsur yang berbeda menjadi satu kesatuan yang utuh dan kokoh disebut ...',
    ans: 'Persatuan',
    hint: 'Semboyan Bhinneka Tunggal Ika berkaitan dengan ini'
  },
  {
    q: 'Sikap menghormati dan menghargai perbedaan orang lain dalam kehidupan bermasyarakat disebut ...',
    ans: 'Toleransi',
    hint: 'Sikap penting dalam keberagaman'
  },
  {
    q: 'Adanya berbagai macam perbedaan suku, agama, ras, dan budaya dalam masyarakat disebut ...',
    ans: 'Keberagaman',
    hint: 'Indonesia dikenal karena hal ini'
  },
  {
    q: 'Contoh kerja sama di rumah adalah ... (sebutkan satu)',
    ans: 'Membersihkan rumah bersama keluarga / memasak bersama / merapikan rumah',
    hint: 'Kegiatan bersama anggota keluarga di rumah'
  },
  {
    q: 'Empat jenis norma dalam kehidupan masyarakat adalah ...',
    ans: 'Norma agama, norma kesusilaan, norma kesopanan, norma hukum',
    hint: 'Ingat: A-S-S-H (Agama, Susila, Sopan, Hukum)'
  },
  {
    q: 'Kegiatan membersihkan lingkungan bersama-sama tanpa imbalan disebut ...',
    ans: 'Gotong royong / kerja bakti',
    hint: 'Budaya asli Indonesia yang merupakan bentuk kerja sama'
  },
  {
    q: 'Menjaga kesatuan dan kerukunan di tengah perbedaan sesuai semboyan Bhinneka Tunggal Ika artinya ...',
    ans: 'Berbeda-beda tetapi tetap satu jua',
    hint: 'Terjemahan semboyan negara Indonesia'
  },
];

// ═══════════════════════════════════════════
// 5. DATA — FLASHCARD
// ═══════════════════════════════════════════
const flashData = [
  // Kerja Sama
  { cat: 'Kerja Sama', cc: 'b-blue',
    q: 'Apa pengertian kerja sama?',
    a: 'Kegiatan yang dilakukan oleh dua orang atau lebih secara bersama-sama untuk mencapai tujuan yang sama.' },
  { cat: 'Kerja Sama', cc: 'b-blue',
    q: 'Sebutkan 3 contoh kerja sama di rumah!',
    a: '1. Membersihkan rumah bersama keluarga\n2. Memasak bersama\n3. Merapikan perabotan rumah bersama-sama' },
  { cat: 'Kerja Sama', cc: 'b-blue',
    q: 'Sebutkan 3 manfaat kerja sama!',
    a: '1. Pekerjaan lebih cepat selesai\n2. Beban terasa lebih ringan\n3. Mempererat kebersamaan dan persaudaraan' },
  { cat: 'Kerja Sama', cc: 'b-blue',
    q: 'Sebutkan 3 contoh kerja sama di sekolah!',
    a: '1. Kerja bakti membersihkan kelas\n2. Piket kelas bersama\n3. Belajar kelompok' },
  { cat: 'Kerja Sama', cc: 'b-blue',
    q: 'Apa sikap yang harus dimiliki dalam kerja sama?',
    a: 'Bertanggung jawab, saling menghargai, tidak memaksakan kehendak, mau mendengarkan pendapat orang lain, dan tidak mengandalkan orang lain.' },

  // Norma
  { cat: 'Norma', cc: 'b-green',
    q: 'Apa pengertian norma?',
    a: 'Aturan atau kaidah yang mengatur tingkah laku manusia dalam kehidupan bermasyarakat agar tercipta ketertiban dan keharmonisan.' },
  { cat: 'Norma', cc: 'b-green',
    q: 'Sebutkan 4 jenis norma!',
    a: '1. Norma Agama — bersumber dari Tuhan\n2. Norma Kesusilaan — bersumber dari hati nurani\n3. Norma Kesopanan — bersumber dari masyarakat\n4. Norma Hukum — dibuat oleh negara' },
  { cat: 'Norma', cc: 'b-green',
    q: 'Sebutkan 3 contoh norma di sekolah!',
    a: '1. Memakai seragam sesuai aturan\n2. Datang ke sekolah tepat waktu\n3. Menghormati guru dan tidak menyontek' },
  { cat: 'Norma', cc: 'b-green',
    q: 'Apa manfaat norma dalam kehidupan?',
    a: 'Menciptakan ketertiban dan keamanan, menjaga keharmonisan, melindungi hak setiap anggota masyarakat, dan menjadi pedoman berperilaku.' },
  { cat: 'Norma', cc: 'b-green',
    q: 'Apa akibat melanggar norma hukum?',
    a: 'Mendapat sanksi tegas dari negara berupa: denda, kurungan/penjara, atau hukuman lain sesuai undang-undang yang berlaku.' },

  // Persatuan
  { cat: 'Persatuan', cc: 'b-red',
    q: 'Apa arti persatuan?',
    a: 'Bersatunya berbagai unsur yang berbeda (suku, agama, budaya) menjadi satu kesatuan yang utuh dan kokoh demi tujuan bersama.' },
  { cat: 'Persatuan', cc: 'b-red',
    q: 'Sebutkan 3 contoh sikap menjaga persatuan!',
    a: '1. Bermain bersama tanpa membeda-bedakan\n2. Menghargai pendapat yang berbeda\n3. Gotong royong dengan semua warga' },
  { cat: 'Persatuan', cc: 'b-red',
    q: 'Apa saja sikap yang TIDAK menjaga persatuan?',
    a: 'Mengadu domba, menyebarkan fitnah, membeda-bedakan teman berdasarkan SARA, bersikap fanatik sempit, dan menolak bergaul dengan yang berbeda.' },
  { cat: 'Persatuan', cc: 'b-red',
    q: 'Apa manfaat persatuan bagi Indonesia?',
    a: 'Memperkuat bangsa, memperlancar pembangunan, menjaga kedaulatan, menciptakan kedamaian, dan membuat Indonesia disegani negara lain.' },

  // Keberagaman
  { cat: 'Keberagaman', cc: 'b-amber',
    q: 'Apa arti keberagaman?',
    a: 'Kondisi adanya berbagai macam perbedaan (suku, agama, ras, budaya, bahasa) yang ada dalam masyarakat Indonesia.' },
  { cat: 'Keberagaman', cc: 'b-amber',
    q: 'Sebutkan 3 contoh keberagaman di Indonesia!',
    a: '1. Lebih dari 300 suku bangsa\n2. Lebih dari 700 bahasa daerah\n3. 6 agama resmi yang diakui negara' },
  { cat: 'Keberagaman', cc: 'b-amber',
    q: 'Bagaimana sikap menghargai perbedaan yang benar?',
    a: 'Menghormati keyakinan orang lain, tidak merendahkan budaya lain, mau berteman dengan semua orang tanpa diskriminasi, dan menjadikan perbedaan sebagai kekayaan.' },
  { cat: 'Keberagaman', cc: 'b-amber',
    q: 'Apa manfaat keberagaman bagi Indonesia?',
    a: 'Memperkaya budaya dan seni bangsa, menjadi daya tarik wisata, menambah kekayaan kuliner dan tradisi, serta menjadi kekuatan nasional.' },
  { cat: 'Keberagaman', cc: 'b-amber',
    q: 'Apa itu toleransi? Berikan contohnya!',
    a: 'Sikap menghormati dan menghargai perbedaan orang lain.\nContoh: menghormati teman yang sedang beribadah, tidak mengejek pakaian/budaya teman yang berbeda.' },

  // Nilai Pancasila
  { cat: 'Nilai Pancasila', cc: 'b-purple',
    q: 'Sebutkan 5 sila Pancasila!',
    a: '1. Ketuhanan Yang Maha Esa\n2. Kemanusiaan yang Adil dan Beradab\n3. Persatuan Indonesia\n4. Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan\n5. Keadilan Sosial bagi Seluruh Rakyat Indonesia' },
  { cat: 'Nilai Pancasila', cc: 'b-purple',
    q: 'Contoh penerapan sila ke-1 dalam kehidupan sehari-hari?',
    a: 'Berdoa sebelum dan sesudah kegiatan, menjalankan ibadah sesuai agama, dan menghormati teman yang berbeda agama.' },
  { cat: 'Nilai Pancasila', cc: 'b-purple',
    q: 'Contoh penerapan sila ke-3 dalam kehidupan sehari-hari?',
    a: 'Kerja bakti bersama, menjaga kerukunan, cinta tanah air, bangga menjadi bangsa Indonesia, dan bergaul tanpa membeda-bedakan.' },
  { cat: 'Nilai Pancasila', cc: 'b-purple',
    q: 'Contoh penerapan sila ke-4 dalam kehidupan sehari-hari?',
    a: 'Musyawarah mufakat dalam mengambil keputusan, pemilihan ketua kelas secara demokratis, menerima hasil keputusan bersama.' },
];

// ═══════════════════════════════════════════
// 6. BUILD SOAL PG
// ═══════════════════════════════════════════
let pgAns = new Array(pgData.length).fill(null);
let pgScore = 0;

function buildPG() {
  const list = document.getElementById('pg-list');
  list.innerHTML = '';

  pgData.forEach((item, i) => {
    const d = document.createElement('div');
    d.className = 'soal-item';
    d.innerHTML = `
      <div class="soal-meta">
        Soal ${i + 1}
        &nbsp;·&nbsp;
        <span class="badge ${item.cc}">${item.cat}</span>
      </div>
      <div class="soal-q">${item.q}</div>
      <div class="opts" id="opts-${i}">
        ${item.opts.map((o, j) => `
          <button class="opt" onclick="pilih(${i}, ${j})">
            ${String.fromCharCode(65 + j)}. ${o}
          </button>`).join('')}
      </div>
      <div class="pembahasan" id="pem-${i}">
        <strong>Pembahasan:</strong> ${item.why}
      </div>`;
    list.appendChild(d);
  });

  updateSkor();
}

function pilih(soalIdx, optIdx) {
  if (pgAns[soalIdx] !== null) return;
  pgAns[soalIdx] = optIdx;

  const btns = document.querySelectorAll(`#opts-${soalIdx} .opt`);
  btns.forEach((b, j) => {
    b.disabled = true;
    if (j === pgData[soalIdx].ans) b.classList.add('correct');
    else if (j === optIdx)         b.classList.add('wrong');
  });

  document.getElementById(`pem-${soalIdx}`).classList.add('show');
  if (optIdx === pgData[soalIdx].ans) pgScore++;
  updateSkor();
}

function updateSkor() {
  const done = pgAns.filter(a => a !== null).length;
  document.getElementById('skor-pg').textContent =
    `${pgScore} / ${done} (dari ${pgData.length} soal)`;
}

function resetPG() {
  pgAns  = new Array(pgData.length).fill(null);
  pgScore = 0;
  buildPG();
}

// ═══════════════════════════════════════════
// 7. BUILD SOAL ISIAN
// ═══════════════════════════════════════════
function buildIsian() {
  const list = document.getElementById('isian-list');
  list.innerHTML = '';

  isianData.forEach((item, i) => {
    const d = document.createElement('div');
    d.className = 'isian-item';
    d.innerHTML = `
      <div class="soal-meta">Soal Isian ${i + 1}</div>
      <div class="soal-q">${item.q}</div>
      <input class="isian-inp" id="ii-${i}" placeholder="Tulis jawabanmu di sini..." />
      <div class="isian-row">
        <button class="cek-btn" onclick="cekIsian(${i})">Cek Jawaban</button>
        <span class="hint-txt">Petunjuk: ${item.hint}</span>
      </div>
      <div class="isian-result" id="ir-${i}"></div>`;
    list.appendChild(d);
  });
}

function cekIsian(i) {
  const val = document.getElementById(`ii-${i}`).value.toLowerCase().trim();
  const res = document.getElementById(`ir-${i}`);
  const keys = isianData[i].ans.toLowerCase().split(/[\/,]/);
  const ok   = keys.some(k => k.trim().length > 2 && val.includes(k.trim()));

  res.className = 'isian-result show ' + (ok ? 'ok' : 'nope');
  res.innerHTML = ok
    ? `Benar! Kunci jawaban: <strong>${isianData[i].ans}</strong>`
    : `Belum tepat. Kunci: <strong>${isianData[i].ans}</strong>`;
}

// ═══════════════════════════════════════════
// 8. BUILD FLASHCARD
// ═══════════════════════════════════════════
let flIdx    = 0;
let flipped  = false;
let activeF  = 'Semua';
let filtered = [...flashData];

function buildFL() {
  const cats = ['Semua', ...new Set(flashData.map(f => f.cat))];
  document.getElementById('fl-filter').innerHTML = cats
    .map(c => `<button class="flt ${c === activeF ? 'on' : ''}" onclick="setFilter('${c}')">${c}</button>`)
    .join('');

  filtered = activeF === 'Semua' ? [...flashData] : flashData.filter(f => f.cat === activeF);
  if (flIdx >= filtered.length) flIdx = 0;
  renderCard();
}

function setFilter(cat) {
  activeF = cat;
  flIdx   = 0;
  flipped = false;
  buildFL();
}

function renderCard() {
  const c = filtered[flIdx];
  document.getElementById('fl-progress').textContent = `Kartu ${flIdx + 1} dari ${filtered.length}`;
  document.getElementById('fl-front').textContent = c.q;
  document.getElementById('fl-back').textContent  = c.a;
  document.getElementById('fl-back').classList.remove('show');
  document.getElementById('fl-flip-hint').textContent = 'Klik untuk lihat jawaban';

  const pill = document.getElementById('fl-cat-pill');
  pill.textContent  = c.cat;
  pill.className    = `fl-cat-pill badge ${c.cc}`;

  flipped = false;
}

function flipCard() {
  flipped = !flipped;
  document.getElementById('fl-back').classList.toggle('show', flipped);
  document.getElementById('fl-flip-hint').textContent = flipped ? '' : 'Klik untuk lihat jawaban';
}

function nextCard() {
  flipped = false;
  flIdx   = (flIdx + 1) % filtered.length;
  renderCard();
}

function prevCard() {
  flipped = false;
  flIdx   = (flIdx - 1 + filtered.length) % filtered.length;
  renderCard();
}

// ═══════════════════════════════════════════
// 9. INIT
// ═══════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  buildPG();
  buildIsian();
  buildFL();
});