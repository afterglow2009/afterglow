import type {
  Letter, Memory, TimelineEvent, GalleryItem, JournalEntry,
  StorySection, SoundtrackItem, Media,
} from '@/types/content'

const OWNER = 'owner-001'
const now = '2026-12-08T10:00:00.000Z'

const m = (id: string, file: string, key: string): Media => ({
  id, file_name: file, object_key: key, mime_type: 'image/jpeg',
  file_size: 1_100_000, world_scope: 'her_chapter',
  privacy_status: 'private', created_at: now,
})

const base = (id: string, order: number, featured = false) => ({
  id, world_scope: 'her_chapter' as const, privacy_status: 'private' as const,
  created_at: now, updated_at: now, published_at: now, owner_id: OWNER,
  is_featured: featured, sort_order: order,
})

export interface ExChapterIntro {
  tagline: string
  title: string
  intro: string
}

export interface ExChapter {
  id: string
  slug: string
  name: string
  subtitle: string
  period: string
  pin: string
  coverGradient: string
  order: number
  intro: ExChapterIntro
  storySections: StorySection[]
  timeline: TimelineEvent[]
  memories: Memory[]
  gallery: GalleryItem[]
  letters: Letter[]
  reflections: JournalEntry[]
  soundtrack: SoundtrackItem[]
}

/* ---------------- ORANG 1 — A. ---------------- */

const orangA: ExChapter = {
  id: 'ch-1',
  slug: 'a',
  name: 'A.',
  subtitle: 'Dia yang mengajari aku tentang payung.',
  period: '2022 — 2024',
  pin: '2580',
  coverGradient:
    'linear-gradient(135deg, rgba(244,114,182,0.35) 0%, rgba(251,207,232,0.15) 50%, rgba(253,164,175,0.3) 100%)',
 intro: {
  tagline: 'SATU BAB YANG TIDAK INGIN KULUPAKAN',
  title: 'Untuk Dianatul Karomah.',                    // ← sebelumnya 'Tentang A.'
  intro:
    'Ada cerita yang tidak muat di halaman biasa. Ruang ini bukan untuk semua orang — hanya untuk mereka yang tahu, dan untuk diriku sendiri.',
},
  storySections: [
    {
      id: 'ms-1',
      heading: 'Awal yang Tidak Direncanakan',
      body:
        'Kami bertemu di tempat yang paling biasa — sebuah acara yang sebenarnya tidak ingin kuhadiri. Dia berdiri di sudut, memegang cangkir kopi yang sama seperti yang kupesan.\n\nKami tidak langsung bicara. Tapi aku ingat, saat itu, aku berpikir: "Aku ingin tahu apa yang ada di kepalanya."',
      order: 1,
      date: '2022-04-17',
    },
    {
      id: 'ms-2',
      heading: 'Percakapan Pertama',
      body:
        'Butuh tiga minggu dan satu kebetulan lain sebelum kami benar-benar bicara. Tentang buku, tentang hujan, tentang hal-hal yang tidak penting tapi terasa penting saat itu.\n\nPercakapan itu berlangsung empat jam. Kami tidak sadar kafe akan tutup.',
      order: 2,
      date: '2022-05-08',
    },
    {
      id: 'ms-3',
      heading: 'Ketika Aku Tahu',
      body:
        'Bukan momen besar. Bukan hujan di depan jendela, bukan lampu kota di kejauhan.\n\nHanya sore biasa, dia tertawa pada lelucon yang tidak lucu, dan aku sadar: aku ingin mendengar tawa itu setiap hari.',
      order: 3,
      date: '2022-08-12',
    },
    {
      id: 'ms-4',
      heading: 'Yang Tidak Selalu Mudah',
      body:
        'Kami juga pernah tidak bicara selama dua minggu. Pernah salah paham tentang hal-hal yang seharusnya bisa dibicarakan.\n\nTapi kami belajar. Sedikit demi sedikit.',
      order: 4,
      date: '2023-03-20',
    },
    {
      id: 'ms-5',
      heading: 'Sekarang',
      body:
        'Kami tidak tahu akan ke mana. Tidak ada rencana besar, tidak ada janji yang terlalu jauh.\n\nHanya hari ini, dan hari esok yang akan kami coba hadapi bersama — sebaik yang kami bisa.',
      order: 5,
      date: '2026-01-01',
    },
  ],
  timeline: [
    { ...base('ms-tl-1', 1), title: 'Pertemuan Pertama', description: 'Sebuah acara yang tidak ingin kuhadiri.', category: 'special_days', date: '2022-04-17', media: [], location: 'Jakarta' },
    { ...base('ms-tl-2', 2), title: 'Percakapan Empat Jam', description: 'Kafe kecil, dua cangkir.', category: 'special_days', date: '2022-05-08', media: [], location: 'Jakarta' },
    { ...base('ms-tl-3', 3), title: 'Perjalanan Pertama', description: 'Hanya ke kota sebelah, tapi rasanya seperti dunia baru.', category: 'travel', date: '2022-07-22', media: [], location: 'Bandung' },
    { ...base('ms-tl-4', 4), title: 'Momen yang Kami Tahu', description: 'Sore biasa. Tawa kecil.', category: 'special_days', date: '2022-08-12', media: [] },
    { ...base('ms-tl-5', 5), title: 'Masa Sulit', description: 'Dua minggu tanpa bicara.', category: 'reflections', date: '2023-03-20', media: [] },
    { ...base('ms-tl-6', 6), title: 'Kembali', description: 'Bukan karena tidak bisa tanpanya, tapi karena memilih untuk kembali.', category: 'reflections', date: '2023-04-03', media: [] },
    { ...base('ms-tl-7', 7), title: 'Perjalanan ke Bromo', description: 'Sunrise bersama, jaket yang sama.', category: 'travel', date: '2024-01-01', media: [], location: 'Bromo' },
  ],
  memories: [
    {
      ...base('ms-m-1', 1, true),
      title: 'Hujan Pertama',
      description:
        'Kami berteduh di halte yang sama, tanpa jaket. Dia menawarkan payung yang ternyata hanya cukup untuk satu orang. Kami tetap berbagi.',
      category: 'special_days',
      date: '2022-06-14',
      media: [m('ms-md-1', 'hujan.jpg', 'her-chapter/a/hujan.jpg')],
      tags: ['hujan', 'payung', 'pertama'],
      place: 'Jakarta',
    },
    {
      ...base('ms-m-2', 2, true),
      title: 'Sunrise Bromo',
      description:
        'Kami duduk di atas bukit, jaket berlapis, kopi instan dari termos. Saat matahari terbit, dia tidak bicara. Hanya menggenggam tanganku lebih erat.',
      category: 'travel',
      date: '2024-01-01',
      media: [m('ms-md-2', 'bromo.jpg', 'her-chapter/a/bromo.jpg')],
      tags: ['bromo', 'sunrise'],
      place: 'Bromo, Jawa Timur',
    },
    {
      ...base('ms-m-3', 3),
      title: 'Kopi dan Buku',
      description:
        'Dia selalu memesan latte. Aku selalu hitam. Setiap kali, dia menertawakan hal itu seolah baru pertama kali.',
      category: 'personal',
      date: '2023-02-18',
      media: [],
      tags: ['kopi', 'buku'],
    },
    {
      ...base('ms-m-4', 4, true),
      title: 'Malam Tahun Baru',
      description:
        'Tidak ada pesta, tidak ada kembang api. Hanya di balkon apartemen kecil, menonton kota, dan berjanji tidak membuat janji besar.',
      category: 'special_days',
      date: '2024-12-31',
      media: [],
      tags: ['malam', 'tahun baru'],
    },
  ],
  gallery: [
    { id: 'ms-g-1', title: 'Halte Hujan', date: '2022-06-14', category: 'special_days', aspect: 'landscape', caption: 'Payung yang tidak cukup untuk berdua.', mime_type: 'image/jpeg', world_scope: 'her_chapter', privacy_status: 'private' },
    { id: 'ms-g-2', title: 'Sunrise', date: '2024-01-01', category: 'travel', aspect: 'landscape', mime_type: 'image/jpeg', world_scope: 'her_chapter', privacy_status: 'private' },
    { id: 'ms-g-3', title: 'Dia di Kafe', date: '2023-02-18', category: 'personal', aspect: 'portrait', mime_type: 'image/jpeg', world_scope: 'her_chapter', privacy_status: 'private' },
    { id: 'ms-g-4', title: 'Balkon Malam', date: '2024-12-31', category: 'special_days', aspect: 'portrait', caption: 'Kota dari ketinggian.', mime_type: 'image/jpeg', world_scope: 'her_chapter', privacy_status: 'private' },
    { id: 'ms-g-5', title: 'Buku Tua', date: '2024-09-08', category: 'reflections', aspect: 'square', mime_type: 'image/jpeg', world_scope: 'her_chapter', privacy_status: 'private' },
    { id: 'ms-g-6', title: 'Senja Bersama', date: '2024-08-20', category: 'special_days', aspect: 'landscape', mime_type: 'image/jpeg', world_scope: 'her_chapter', privacy_status: 'private' },
  ],
  letters: [
    {
      ...base('ms-l-1', 1),
      title: 'Untuk Kamu yang Membaca di Pagi Hari',
      description: 'Surat pertama, dikirim tidak lewat pos.',
      content:
        'Kalau kamu membaca ini saat matahari baru muncul, aku ingin kamu tahu: aku memikirkanmu bahkan sebelum diriku sendiri bangun.\n\nTidak ada yang besar yang ingin kusampaikan. Hanya ini: aku senang kamu ada.\n\n— selalu.',
      date: '2023-02-14',
      category: 'untukmu',
    },
    {
      ...base('ms-l-2', 2),
      title: 'Setelah Pertengkaran',
      description: 'Yang tidak sempat kukatakan saat itu.',
      content:
        'Aku tahu tadi aku salah. Aku tahu aku diam terlalu lama.\n\nBukan karena aku tidak peduli. Justru karena aku terlalu peduli, dan aku tidak tahu bagaimana mengatakannya tanpa melukai.\n\nMaafkan aku. Pelan-pelan, ya.',
      date: '2023-03-22',
      category: 'perbaikan',
    },
    {
      ...base('ms-l-3', 3),
      title: 'Yang Tidak Pernah Kudengar',
      description: 'Ditulis, tapi tidak pernah dikirim.',
      content:
        'Aku pernah hampir pergi. Bukan karena tidak mencintaimu, tapi karena aku takut aku tidak cukup.\n\nAku tidak jadi pergi. Dan aku tidak akan pernah bilang ini padamu. Tapi aku ingin ini tetap ada di suatu tempat.\n\nDan aku tidak pernah menyesal.',
      date: '2025-08-17',
      category: 'rahasia',
    },
  ],
  reflections: [
    {
      ...base('ms-r-1', 1),
      title: 'Tentang Waktu',
      description: 'Renungan setelah perjalanan panjang.',
      content:
        'Aku dulu berpikir waktu menyembuhkan segalanya.\n\nSekarang aku tahu: waktu tidak menyembuhkan. Waktu hanya membuat kita lebih jujur tentang luka.\n\nDan kadang, itu sudah cukup.',
      date: '2025-05-10',
      mood: 'tenang',
      tags: ['waktu'],
    },
    {
      ...base('ms-r-2', 2),
      title: 'Final Chapter',
      description: 'Sebuah penutup yang bukan akhir.',
      content:
        'Bab ini tidak akan benar-benar berakhir.\n\nKarena cerita tidak selalu punya akhir yang rapi. Kadang mereka hanya berhenti di halaman tertentu, dan kita memilih untuk meletakkan bukunya.\n\nTapi aku memilih untuk tidak meletakkannya. Belum. Mungkin tidak akan pernah.\n\nDan itu bukan kesedihan. Itu pilihan.',
      date: '2026-12-08',
      tags: ['final'],
    },
  ],
  soundtrack: [
    { id: 'ms-st-1', title: 'Yellow', artist: 'Coldplay', note: 'Lagu yang dia nyanyikan saat pertama kali di mobil.' },
    { id: 'ms-st-2', title: 'Kupu-Kupu di Dalam Perut', artist: 'Fourtwnty', note: 'Hari-hari awal.' },
  ],
}

/* ---------------- ORANG 2 — R. ---------------- */

const orangR: ExChapter = {
  id: 'ch-2',
  slug: 'r',
  name: 'R.',
  subtitle: 'Tiga bulan yang terasa seperti setahun.',
  period: '2023 — 2023',
  pin: '1234',
  coverGradient:
    'linear-gradient(135deg, rgba(251,191,36,0.4) 0%, rgba(253,224,71,0.2) 50%, rgba(251,146,60,0.35) 100%)',
  order: 2,
  intro: {
  tagline: 'SINGKAT, TAPI TERASA LAMA',
  title: 'Untuk Ela',                    // ← sebelumnya 'Tentang R.'
  intro:
    'Ada orang yang datang tanpa aba-aba, pergi tanpa pamit. Tapi jejaknya tinggal di lengan — seperti bekas matahari.',
},
  storySections: [
    {
      id: 'mp-1',
      heading: 'Ketemu di Tempat yang Salah Waktu',
      body:
        'Kami bertemu di kelas yang sama, duduk bersebelahan tanpa sengaja. Dua orang yang jelas tidak pernah ingin ada di situ.\n\nTapi ternyata, dari keinginan untuk keluar, kami menemukan alasan untuk tinggal.',
      order: 1,
      date: '2023-06-10',
    },
    {
      id: 'mp-2',
      heading: 'Terlalu Cepat',
      body:
        'Tiga bulan. Hanya tiga bulan.\n\nTapi di dalamnya ada lebih banyak cerita daripada setahun penuh dengan orang lain. Ada malam panjang, ada tawa yang tidak masuk akal, ada perasaan yang datang terlalu cepat dan terlalu deras.',
      order: 2,
      date: '2023-09-15',
    },
    {
      id: 'mp-3',
      heading: 'Berhenti Sebelum Selesai',
      body:
        'Kami tidak pernah benar-benar selesai. Kami hanya berhenti.\n\nSeperti lagu yang di-pause di tengah chorus — masih ada melodi di kepala, tapi tidak akan pernah sampai akhir.',
      order: 3,
      date: '2023-12-20',
    },
  ],
  timeline: [
    { ...base('mp-tl-1', 1), title: 'Ketemu di Kelas', description: 'Duduk bersebelahan tanpa sengaja.', category: 'school', date: '2023-06-10', media: [], location: 'Yogyakarta' },
    { ...base('mp-tl-2', 2), title: 'Malam Pertama', description: 'Bicara sampai jam tiga pagi tentang hal-hal yang tidak penting.', category: 'special_days', date: '2023-07-04', media: [] },
    { ...base('mp-tl-3', 3), title: 'Pergi Tanpa Pamit', description: 'Berakhir sebelum sempat dimulai lagi.', category: 'reflections', date: '2023-12-20', media: [] },
  ],
  memories: [
    {
      ...base('mp-m-1', 1, true),
      title: 'Motor Tua dan Jalan Kosong',
      description:
        'Kami berkendara tanpa tujuan. Bensin hampir habis, tapi tidak ada yang mau pulang.',
      category: 'personal',
      date: '2023-08-12',
      media: [],
      tags: ['motor', 'malam'],
    },
    {
      ...base('mp-m-2', 2),
      title: 'Hujan Bulan Juli',
      description:
        'Berteduh di bawah pohon, tertawa pada hal-hal yang tidak seharusnya lucu.',
      category: 'special_days',
      date: '2023-07-22',
      media: [],
      tags: ['hujan', 'tawa'],
    },
  ],
  gallery: [
    { id: 'mp-g-1', title: 'Motor Tua', date: '2023-08-12', category: 'personal', aspect: 'landscape', mime_type: 'image/jpeg', world_scope: 'her_chapter', privacy_status: 'private' },
    { id: 'mp-g-2', title: 'Senja Juli', date: '2023-07-22', category: 'special_days', aspect: 'square', mime_type: 'image/jpeg', world_scope: 'her_chapter', privacy_status: 'private' },
    { id: 'mp-g-3', title: 'Jalan Kosong', date: '2023-08-15', category: 'personal', aspect: 'landscape', mime_type: 'image/jpeg', world_scope: 'her_chapter', privacy_status: 'private' },
  ],
  letters: [
    {
      ...base('mp-l-1', 1),
      title: 'Yang Tidak Sempat',
      description: 'Ditulis setelah semuanya berakhir.',
      content:
        'Kalau saja waktu itu aku lebih berani bilang, mungkin ini tidak berakhir begitu cepat.\n\nTapi mungkin juga tidak. Mungkin kita memang cuma sebentar — datang, hangat, lalu pergi.\n\nDan itu tidak apa-apa. Aku senang pernah kepanasan bersamamu.',
      date: '2024-01-05',
      category: 'perpisahan',
    },
    {
      ...base('mp-l-2', 2),
      title: 'Pesan yang Tidak Pernah Dikirim',
      description: 'Masih di draft.',
      content:
        'Hai.\n\nAku tidak tahu kenapa masih menyimpan ini. Mungkin karena aku belum benar-benar selesai.\n\nAtau mungkin karena aku tidak ingin selesai.',
      date: '2024-03-10',
      category: 'rahasia',
    },
  ],
  reflections: [
    {
      ...base('mp-r-1', 1),
      title: 'Tentang Dia',
      description: 'Refleksi akhir.',
      content:
        'Ada orang yang datang bukan untuk tinggal, tapi untuk mengajari kita bahwa kita bisa merasa sekuat itu.\n\nDia salah satunya.\n\nDan aku tidak akan menyesal pernah terbakar.',
      date: '2024-06-01',
      mood: 'hangat',
      tags: ['refleksi'],
    },
  ],
  soundtrack: [
    { id: 'mp-st-1', title: 'Senja di Ambang Karam', artist: 'Efek Rumah Kaca', note: 'Lagu yang selalu diputar di motor.' },
    { id: 'mp-st-2', title: 'Akad', artist: 'Payung Teduh', note: 'Bukan lagu kami. Tapi rasanya ingin.' },
  ],
}

/* ---------------- ORANG 3 — N. ---------------- */

const orangN: ExChapter = {
  id: 'ch-3',
  slug: 'n',
  name: 'N.',
  subtitle: 'Yang tinggal setelah hujan berhenti.',
  period: '2024 — 2025',
  pin: '0000',
  coverGradient:
    'linear-gradient(135deg, rgba(129,140,248,0.4) 0%, rgba(165,180,252,0.2) 50%, rgba(96,165,250,0.35) 100%)',
  order: 3,
intro: {
  tagline: 'SETELAH HUJAN BERHENTI',
  title: 'Untuk Nadin.',                    // ← sebelumnya 'Tentang N.'
  intro:
    'Ada orang yang datang seperti hujan — tanpa aba-aba, membasahi segalanya, lalu berhenti tanpa benar-benar pergi. Yang tinggal hanya aroma tanah basah.',
},
  storySections: [
    {
      id: 'mh-1',
      heading: 'Bertemu Saat Hujan',
      body:
        'Kami bertemu di bawah atap toko yang sama, menunggu hujan reda. Tidak ada percakapan. Hanya dua orang yang basah, berdiri berjajar.\n\nSejam kemudian, hujan belum reda, tapi kami sudah bicara.',
      order: 1,
      date: '2024-11-10',
    },
    {
      id: 'mh-2',
      heading: 'Basah Bersama',
      body:
        'Dia selalu lupa bawa payung. Aku selalu bawa dua.\n\nSelama setahun, itu jadi ritual kami — aku mengambil payung kedua dari tas, dia tersenyum malu, dan kami berjalan pelan di bawah hujan yang sama.',
      order: 2,
      date: '2024-12-25',
    },
    {
      id: 'mh-3',
      heading: 'Hujan Berhenti',
      body:
        'Tidak ada pertengkaran besar. Tidak ada momen dramatis.\n\nHanya suatu hari, hujan berhenti, dan kami tidak lagi berjalan bersama. Payung kedua masih di tas. Tapi tidak ada yang memintanya lagi.',
      order: 3,
      date: '2025-06-30',
    },
  ],
  timeline: [
    { ...base('mh-tl-1', 1), title: 'Bertemu Saat Hujan', description: 'Di bawah atap toko, dua orang basah.', category: 'special_days', date: '2024-11-10', media: [], location: 'Bandung' },
    { ...base('mh-tl-2', 2), title: 'Tahun Baru Pertama', description: 'Menonton kembang api dari atap gedung.', category: 'special_days', date: '2025-01-01', media: [] },
    { ...base('mh-tl-3', 3), title: 'Berhenti', description: 'Tidak ada pertengkaran. Hanya hujan yang berhenti.', category: 'reflections', date: '2025-06-30', media: [] },
  ],
  memories: [
    {
      ...base('mh-m-1', 1, true),
      title: 'Payung Kedua',
      description:
        'Aku selalu bawa dua payung. Dia selalu lupa bawa satu. Selama setahun, itu sudah cukup.',
      category: 'personal',
      date: '2024-12-01',
      media: [],
      tags: ['payung', 'hujan'],
    },
    {
      ...base('mh-m-2', 2),
      title: 'Aroma Tanah Basah',
      description:
        'Sampai sekarang, setiap kali hujan turun, aku masih ingat wanginya.',
      category: 'reflections',
      date: '2025-11-15',
      media: [],
      tags: ['hujan', 'aroma'],
    },
  ],
  gallery: [
    { id: 'mh-g-1', title: 'Payung', date: '2024-12-01', category: 'personal', aspect: 'portrait', mime_type: 'image/jpeg', world_scope: 'her_chapter', privacy_status: 'private' },
    { id: 'mh-g-2', title: 'Atap Gedung', date: '2025-01-01', category: 'special_days', aspect: 'landscape', caption: 'Kembang api, meski hujan.', mime_type: 'image/jpeg', world_scope: 'her_chapter', privacy_status: 'private' },
  ],
  letters: [
    {
      ...base('mh-l-1', 1),
      title: 'Untuk Hujan',
      description: 'Ditulis saat hujan, untuk seseorang yang mungkin masih di bawahnya.',
      content:
        'Kalau kamu masih ingat, payung kedua itu masih ada di tasku.\n\nEntah kenapa aku tidak membuangnya. Mungkin karena aku masih berharap suatu hari kamu lupa bawa payung lagi, dan kita bertemu di bawah atap yang sama.\n\nTapi hujan sudah berhenti, ya.',
      date: '2026-01-10',
      category: 'perpisahan',
    },
  ],
  reflections: [
    {
      ...base('mh-r-1', 1),
      title: 'Tentang Hujan',
      description: 'Penutup.',
      content:
        'Hujan tidak pernah janji akan berhenti. Kita yang berharap.\n\nDan ketika berhenti, bukan hujan yang pergi — kita yang berhenti menunggu.\n\nAku sedang belajar untuk berhenti menunggu.',
      date: '2026-03-01',
      mood: 'melankolis',
      tags: ['hujan', 'penutup'],
    },
  ],
  soundtrack: [
    { id: 'mh-st-1', title: 'Hujan', artist: 'Utopia', note: 'Klasik. Tapi tetap.' },
    { id: 'mh-st-2', title: 'Ruang Tunggu', artist: 'Pamungkas', note: 'Untuk semua yang menunggu hujan berhenti.' },
  ],
}

/* ---------------- EXPORTS ---------------- */

export const chapters: ExChapter[] = [orangA, orangR, orangN]

export function getChapterBySlug(
  slug: string | undefined,
): ExChapter | undefined {
  if (!slug) return undefined
  return chapters.find((c) => c.slug === slug)
}