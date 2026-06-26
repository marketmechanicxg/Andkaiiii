/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║           OCEAN BIRTHDAY — SEMUA PENGATURAN DI SINI         ║
 * ║  Kamu HANYA perlu edit file ini. Tidak perlu buka file lain. ║
 * ╚══════════════════════════════════════════════════════════════╝
 *
 *  Cara pakai:
 *  1. Baca setiap bagian (1–7)
 *  2. Ganti nilai yang ada tanda  ← GANTI INI
 *  3. Simpan file → refresh browser
 */

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   1. PIN MASUK
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   PIN 4–6 angka yang harus diketik tamu untuk membuka website.  */
const WEBSITE_PIN = "3026";              // ← GANTI PIN

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   2. NAMA PENERIMA
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Nama yang muncul di halaman utama (hero).                      */
const RECIPIENT_NAME = "Anda";           // ← GANTI NAMA


/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   3. MUSIK
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   FILE MUSIK  → taruh di:  assets/music/song1.mp3
   FOTO COVER  → taruh di:  assets/music/song1.jpeg  (rasio 3:4)
   Lalu ganti judul dan nama artis di bawah ini.                  */
const MUSIC_TRACKS = [
  {
    title:  "I Love You, Im Sorry",             // ← GANTI JUDUL LAGU
    artist: "Gracie Abrams",                   // ← GANTI NAMA ARTIS
    src:    "assets/music/song1.mp3",    //   (nama file mp3 — jangan diubah kecuali nama filenya beda)
    cover:  "assets/music/song1.jpeg",   //   (nama file cover — jangan diubah kecuali nama filenya beda)
    startTime: 0,                           // ← MULAI DARI DETIK KE BERAPA
  },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   4. FOTO GALERI
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Taruh foto di:  assets/images/
   Nama file harus:  img1.jpeg  img2.jpeg  … img8.jpeg
   Ganti caption (keterangan foto) di setiap baris.               */
const GALLERY_PHOTOS = [
  { file: "img1.jpeg", caption: "jujur aja, satu senyum dari kamu dan seluruh hariku langsung jauh lebih baik." },
  { file: "img2.jpeg", caption: "kamu literally alasan kenapa hatiku selalu terasa penuh, serius deh." },
  { file: "img3.jpeg", caption: "setiap detik bareng kamu itu jelas jadi favoritku." },
  { file: "img4.jpeg", caption: "orang lain mungkin cari kebahagiaan seumur hidup, aku nemu itu di kamu." },
  { file: "img5.jpeg", caption: "kamu mengubah hidupku yang biasa aja jadi seindah ini, entah gimana caranya." },
  { file: "img6.jpeg", caption: "hatiku paling aman kalau lagi sama kamu." },
  { file: "img7.jpeg", caption: "kalau bisa mengulang satu momen, aku pasti pilih kita setiap saat." },
  { file: "img8.jpeg", caption: "masih orang favoritku, sekarang, besok, dan selamanya." },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   5. ISI SURAT
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Setiap string adalah satu paragraf.
   Bisa ditambah atau dikurangi paragrafnya.                       */
const LETTER_PARAGRAPHS = [
"Selamat ulang tahun, sayangku Andaa🎂❤️",
"Hari ini adalah hari yang spesial bgt, bukan cuma buat anda, tapi juga buat aku kai, karena di hari ini bertahun-tahun yang lalu, dunia mendapatkan anugerah terindah yang kelak akan menjadi alasan kai tersenyum setiap hari. makasi udah lahir ke dunia, makasi udah hadir di dalam hidup kai, dan makasi udah menjadi diri anda sendiri yg penuh kelembutan, ketulusan, dan kebahagiaan yang selalu anda bagi ke kai.",
"kai bersyukur bgt bisa nemenin anda  ngelewatin hari” anda, dan berharap bisa terus ada di sisi anda di setiap langkah perjalanan hidup ke depannya. di usia anda yang baru ini, kai berdoa semoga Tuhan selalu melimpahkan kesehatan, kebahagiaan, rezeki yang berkah, serta segala hal baik yang anda impikan. semoga semua cita-cita anda tercapai, hati anda selalu tenang, dan senyum anda ga pernah pudar.",
"maafin kai kalau selama ini masih punya banyak kekurangan, belum bisa menjadi pasangan yang sempurna. tpi percaya cinta kai tulus ke anda, bertambah setiap harinya, dan ga akan pernah berubah. kai akan berusaha jadi tempat anda bersandar, tempat anda bercerita, dan orang yang selalu ngedukung dalam keadaan senang maupun susah.",
"semoga di usia yang lebih matang ini, anda semakin kuat, semakin bijaksana, dan semakin menyadari betapa berharganya diri anda. inget, anda ga pernah sendirian, kai bakalan selalu ada buat anda, hari ini, besok, dan seterusnya.",
"sekali lagi, selamat ulang tahun, cintaku. semoga hidup anda dipenuhi dengan kebahagiaan tanpa batas, dan semoga kita bisa terus menciptakan banyak kenangan indah bersama. kai sayang bgt sm anda, lebih dari yang bisa kai ungkapin pakai kata-kata ❤️🎈✨",
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   6. KENANGAN (TIMELINE)
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   depth  = kedalaman yang ditampilkan (label saja)
   year   = judul bab
   title  = judul kenangan
   text   = isi cerita                                             */
const MEMORIES = [
  {
    depth: "2m",
    year:  "Bab Pertama",
    title: "di mana semuanya dimulai",
    text:  "tepat di momen itu ketika semuanya terasa klik, dan tiba-tiba semuanya mulai masuk akal.",
  },
  {
    depth: "8m",
    year:  "Bab Kedua",
    title: "hari-hari yang tenang",
    text:  "hanya kamu, aku, dan momen-momen sederhana yang ternyata berakhir jadi segalanya.",
  },
  {
    depth: "16m",
    year:  "Bab Ketiga",
    title: "melewati badai",
    text:  "kita pernah punya masa-masa berat, ada badai dan kekacauan juga, tapi entah kenapa kita selalu menemukan jalan kembali satu sama lain.",
  },
  {
    depth: "24m",
    year:  "Bab Keempat",
    title: "menemukan cahaya",
    text:  "kamu sungguh bagian paling terang dari seluruh perjalananku, yang selalu membuat segalanya terasa sedikit lebih ringan bahkan saat semuanya terasa berat.",
  },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   7. UCAPAN ULANG TAHUN
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   icon: wave | shell | star | compass | anchor | heart
   text: isi ucapannya                                            */
const WISHES = [
  { icon: "wave",    text: "semoga tahun ini memberimu ketenangan seluas lautan, dan sedalam itu pula hatimu yang selalu penuh kebaikan." },
  { icon: "shell",   text: "semoga hari-harimu tetap secerah matahari yang memantul di atas air, dan malammu tetap setenang ombak yang pelan-pelan kembali ke laut." },
  { icon: "star",    text: "semoga setiap harapan kecilmu pelan-pelan terwujud, tepat saat kamu paling membutuhkannya." },
  { icon: "compass", text: "ke mana pun tahun ini membawamu, semoga kamu selalu menemukan jalan kembali ke orang-orang yang tulus peduli dan menyayangimu." },
  { icon: "anchor",  text: "tetaplah teguh, tetaplah bersyukur, dan tetaplah menjadi dirimu yang sekarang — indah dengan caramu sendiri, selalu." },
  { icon: "heart",   text: "selamat ulang tahun — untuk satu tahun lagi yang penuh kenangan yang selalu layak untuk disimpan." },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   JANGAN EDIT DI BAWAH INI
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
(function (window) {
  window.WEBSITE_PIN = String(WEBSITE_PIN);
  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   8. WHATSAPP REPLY BUTTON
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Nomor WA untuk membalas pesan setelah lilin ditiup.
   Gunakan format internasional tanpa tanda + (contoh: 62812...) */
const WHATSAPP_NUMBER = "6285606705797";   // ← GANTI NOMOR WA YANG ORDER
const WHATSAPP_MESSAGE = "heyy aku baru aja buka botolnya, makasih banget udah bikin hariku jadi jauh lebih indah! ✨"; // ← GANTI PESAN OTOMATIS

window.OCEAN_SETTINGS = {
    recipientName:    String(RECIPIENT_NAME),
    galleryPhotos:    GALLERY_PHOTOS,
    musicTracks:      MUSIC_TRACKS,
    letterParagraphs: LETTER_PARAGRAPHS,
    memories:         MEMORIES,
    wishes:           WISHES,
    whatsappNumber:   WHATSAPP_NUMBER,
    whatsappMessage:  WHATSAPP_MESSAGE
  };
})(window);