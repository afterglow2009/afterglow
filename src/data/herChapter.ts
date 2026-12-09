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
  id,
  world_scope: 'her_chapter' as const,
  privacy_status: 'private' as const,
  created_at: now, updated_at: now, published_at: now,
  owner_id: OWNER,
  is_featured: featured, sort_order: order,
})

// ---------- Intro ----------
export const herChapterIntro = {
  tagline: 'SATU BAB YANG TIDAK INGIN KULUPAKAN',
  title: 'Her Chapter',
  intro:
    'Ada cerita yang tidak muat di halaman biasa. Ruang ini bukan untuk semua orang — hanya untuk mereka yang tahu, dan untuk diriku sendiri.',
  subtitle: 'Tentang dia, tentang kami, tentang apa yang tinggal.',
}

// ---------- Our Story ----------
export const storySections: StorySection[] = [
  {
    id: 'story-1',
    heading: 'Awal yang Tidak Direncanakan',
    body:
      'Kami bertemu di tempat yang paling biasa — sebuah acara yang sebenarnya tidak ingin kuhadiri. Dia berdiri di sudut, memegang cangkir kopi yang sama seperti yang kupesan.\n\nKami tidak langsung bicara. Tapi aku ingat, saat itu, aku berpikir: "Aku ingin tahu apa yang ada di kepalanya."',
    order: 1,
    date: '2022-04-17',
  },
  {
    id: 'story-2',
    heading: 'Percakapan Pertama',
    body:
      'Butuh tiga minggu dan satu kebetulan lain sebelum kami benar-benar bicara. Tentang buku, tentang hujan, tentang hal-hal yang tidak penting tapi terasa penting saat itu.\n\nPercakapan itu berlangsung empat jam. Kami tidak sadar kafe akan tutup.',
    order: 2,
    date: '2022-05-08',
  },
  {
    id: 'story-3',
    heading: 'Ketika Aku Tahu',
    body:
      'Bukan momen besar. Bukan hujan di depan jendela, bukan lampu kota di kejauhan.\n\nHanya sore biasa, dia tertawa pada lelucon yang tidak lucu, dan aku sadar: aku ingin mendengar tawa itu setiap hari.',
    order: 3,
    date: '2022-08-12',
  },
  {
    id: 'story-4',
    heading: 'Yang Tidak Selalu Mudah',
    body:
      'Kami juga pernah tidak bicara selama dua minggu. Pernah salah paham tentang hal-hal yang seharusnya bisa dibicarakan.\n\nTapi kami belajar. Sedikit demi sedikit. Tentang mendengar, tentang memberi ruang, tentang tidak harus selalu benar.',
    order: 4,
    date: '2023-03-20',
  },
  {
    id: 'story-5',
    heading: 'Sekarang',
    body:
      'Kami tidak tahu akan ke mana. Tidak ada rencana besar, tidak ada janji yang terlalu jauh.\n\nHanya hari ini, dan hari esok yang akan kami coba hadapi bersama — sebaik yang kami bisa.',
    order: 5,
    date: '2026-01-01',
  },
]

// ---------- Relationship Timeline ----------
export const relationshipTimeline: TimelineEvent[] = [
  {
    ...base('rtl-1', 1),
    title: 'Pertemuan Pertama',
    description: 'Sebuah acara yang tidak ingin kuhadiri. Cangkir kopi yang sama.',
    category: 'special_days',
    date: '2022-04-17',
    media: [],
    location: 'Jakarta',
  },
  {
    ...base('rtl-2', 2),
    title: 'Percakapan Empat Jam',
    description: 'Kafe kecil, dua cangkir, dan waktu yang berjalan terlalu cepat.',
    category: 'special_days',
    date: '2022-05-08',
    media: [],
    location: 'Jakarta',
  },
  {
    ...base('rtl-3', 3),
    title: 'Perjalanan Pertama',
    description: 'Bukan ke tempat jauh. Hanya ke kota sebelah, tapi rasanya seperti dunia baru.',
    category: 'travel',
    date: '2022-07-22',
    media: [],
    location: 'Bandung',
  },
  {
    ...base('rtl-4', 4),
    title: 'Momen yang Kami Tahu',
    description: 'Sore biasa. Tawa kecil. Dan aku tahu.',
    category: 'special_days',
    date: '2022-08-12',
    media: [],
  },
  {
    ...base('rtl-5', 5),
    title: 'Masa Sulit',
    description: 'Dua minggu tanpa bicara. Kami belajar bahwa diam juga bisa melukai.',
    category: 'reflections',
    date: '2023-03-20',
    media: [],
  },
  {
    ...base('rtl-6', 6),
    title: 'Kembali',
    description: 'Bukan karena tidak bisa tanpanya, tapi karena memilih untuk kembali.',
    category: 'reflections',
    date: '2023-04-03',
    media: [],
  },
  {
    ...base('rtl-7', 7),
    title: 'Perjalanan ke Bromo',
    description: 'Sunrise bersama, jaket yang sama, dan diam yang tidak canggung.',
    category: 'travel',
    date: '2024-01-01',
    media: [],
    location: 'Bromo',
  },
  {
    ...base('rtl-8', 8),
    title: 'Hari Ini',
    description: 'Tidak ada yang istimewa. Dan justru itu yang membuatnya berharga.',
    category: 'special_days',
    date: '2026-01-01',
    media: [],
  },
]

// ---------- Memories ----------
export const herMemories: Memory[] = [
  {
    ...base('hm-1', 1, true),
    title: 'Hujan Pertama',
    description:
      'Kami berteduh di halte yang sama, tanpa jaket. Dia menawarkan payung yang ternyata hanya cukup untuk satu orang. Kami tetap berbagi.',
    category: 'special_days',
    date: '2022-06-14',
    media: [m('hmd-1', 'hujan.jpg', 'her-chapter/memories/hujan.jpg')],
    tags: ['hujan', 'payung', 'pertama'],
    place: 'Jakarta',
  },
  {
    ...base('hm-2', 2, true),
    title: 'Sunrise Bromo',
    description:
      'Kami duduk di atas bukit, jaket berlapis, kopi instan dari termos. Saat matahari terbit, dia tidak bicara. Hanya menggenggam tanganku lebih erat.',
    category: 'travel',
    date: '2024-01-01',
    media: [
      m('hmd-2', 'bromo-1.jpg', 'her-chapter/memories/bromo-1.jpg'),
      m('hmd-3', 'bromo-2.jpg', 'her-chapter/memories/bromo-2.jpg'),
    ],
    tags: ['bromo', 'sunrise', 'perjalanan'],
    place: 'Bromo, Jawa Timur',
  },
  {
    ...base('hm-3', 3),
    title: 'Kopi dan Buku',
    description:
      'Dia selalu memesan latte. Aku selalu hitam. Setiap kali, dia menertawakan hal itu seolah baru pertama kali.',
    category: 'personal',
    date: '2023-02-18',
    media: [],
    tags: ['kopi', 'buku'],
  },
  {
    ...base('hm-4', 4, true),
    title: 'Malam Tahun Baru',
    description:
      'Tidak ada pesta, tidak ada kembang api. Hanya di balkon apartemen kecil, menonton kota, dan berjanji tidak membuat janji besar.',
    category: 'special_days',
    date: '2024-12-31',
    media: [m('hmd-4', 'tahun-baru.jpg', 'her-chapter/memories/tahun-baru.jpg')],
    tags: ['malam', 'tahun baru'],
  },
  {
    ...base('hm-5', 5),
    title: 'Surat yang Dia Tulis',
    description:
      'Aku menyimpannya di dalam buku yang tidak pernah kubaca sampai sekarang. Isinya hanya satu kalimat: "Terima kasih sudah tinggal."',
    category: 'reflections',
    date: '2024-09-08',
    media: [],
    tags: ['surat', 'terima kasih'],
  },
]

// ---------- Gallery ----------
const gal = (
  id: string, title: string, date: string,
  category: GalleryItem['category'],
  aspect: GalleryItem['aspect'], caption?: string,
): GalleryItem => ({
  id, title, date, category, aspect, caption,
  mime_type: 'image/jpeg',
  world_scope: 'her_chapter',
  privacy_status: 'private',
})

export const herGallery: GalleryItem[] = [
  gal('hg-1', 'Halte Hujan', '2022-06-14', 'special_days', 'landscape', 'Payung yang tidak cukup untuk berdua.'),
  gal('hg-2', 'Sunrise', '2024-01-01', 'travel', 'landscape', 'Bromo, sebelum matahari benar-benar muncul.'),
  gal('hg-3', 'Dia di Kafe', '2023-02-18', 'personal', 'portrait'),
  gal('hg-4', 'Jalan Pulang', '2023-11-05', 'personal', 'landscape'),
  gal('hg-5', 'Balkon Malam Tahun Baru', '2024-12-31', 'special_days', 'portrait', 'Kota dari ketinggian.'),
  gal('hg-6', 'Buku Tua', '2024-09-08', 'reflections', 'square'),
  gal('hg-7', 'Kopi Hitam, Latte', '2023-02-18', 'personal', 'square'),
  gal('hg-8', 'Senja Bersama', '2024-08-20', 'special_days', 'landscape'),
]

// ---------- Letters ----------
export const letters: Letter[] = [
  {
    ...base('l-1', 1),
    title: 'Untuk Kamu yang Membaca di Pagi Hari',
    description: 'Surat pertama, dikirim tidak lewat pos.',
    content:
      'Kalau kamu membaca ini saat matahari baru muncul, aku ingin kamu tahu: aku memikirkanmu bahkan sebelum diriku sendiri bangun.\n\nTidak ada yang besar yang ingin kusampaikan. Hanya ini: aku senang kamu ada.\n\n— selalu.',
    date: '2023-02-14',
    category: 'untukmu',
  },
  {
    ...base('l-2', 2),
    title: 'Setelah Pertengkaran',
    description: 'Yang tidak sempat kukatakan saat itu.',
    content:
      'Aku tahu tadi aku salah. Aku tahu aku diam terlalu lama.\n\nBukan karena aku tidak peduli. Justru karena aku terlalu peduli, dan aku tidak tahu bagaimana mengatakannya tanpa melukai.\n\nMaafkan aku. Pelan-pelan, ya.',
    date: '2023-03-22',
    category: 'perbaikan',
  },
  {
    ...base('l-3', 3),
    title: 'Hari Ultahmu',
    description: 'Yang kusimpan sampai kamu membacanya nanti.',
    content:
      'Selamat ulang tahun.\n\nAku tidak akan menulis panjang-panjang, karena kamu tahu aku tidak pandai begitu. Tapi aku ingin kamu tahu satu hal:\n\nSetiap tahun bersamamu adalah tahun yang lebih baik dari yang sebelumnya. Terima kasih sudah tumbuh bersamaku.',
    date: '2024-06-08',
    category: 'perayaan',
  },
  {
    ...base('l-4', 4),
    title: 'Yang Tidak Pernah Kudengar',
    description: 'Ditulis, tapi tidak pernah dikirim.',
    content:
      'Aku pernah hampir pergi. Bukan karena tidak mencintaimu, tapi karena aku takut aku tidak cukup.\n\nAku tidak jadi pergi. Dan aku tidak akan pernah bilang ini padamu. Tapi aku ingin ini tetap ada di suatu tempat — supaya aku ingat bahwa aku memilih untuk tinggal.\n\nDan aku tidak pernah menyesal.',
    date: '2025-08-17',
    category: 'rahasia',
  },
]

// ---------- Reflections & Final Chapter ----------
export const reflections: JournalEntry[] = [
  {
    ...base('r-1', 1),
    title: 'Tentang Waktu',
    description: 'Renungan setelah perjalanan panjang.',
    content:
      'Aku dulu berpikir waktu menyembuhkan segalanya.\n\nSekarang aku tahu: waktu tidak menyembuhkan. Waktu hanya membuat kita lebih jujur tentang luka.\n\nDan kadang, itu sudah cukup.',
    date: '2025-05-10',
    mood: 'tenang',
    tags: ['waktu', 'refleksi'],
  },
  {
    ...base('r-2', 2),
    title: 'Tentang Dia',
    description: 'Yang sulit dijelaskan.',
    content:
      'Dia bukan orang yang mudah dimengerti. Bukan orang yang selalu bisa kutebak.\n\nTapi dia orang yang membuatku ingin berusaha memahami — setiap hari, tanpa bosan.\n\nMungkin itu yang paling penting.',
    date: '2025-09-20',
    mood: 'hangat',
    tags: ['dia', 'memahami'],
  },
  {
    ...base('r-3', 3),
    title: 'Final Chapter',
    description: 'Sebuah penutup yang bukan akhir.',
    content:
      'Bab ini tidak akan benar-benar berakhir.\n\nKarena cerita tidak selalu punya akhir yang rapi. Kadang mereka hanya berhenti di halaman tertentu, dan kita memilih untuk meletakkan bukunya.\n\nTapi aku memilih untuk tidak meletakkannya. Belum. Mungkin tidak akan pernah.\n\nDan itu bukan kesedihan. Itu pilihan.',
    date: '2026-12-08',
    tags: ['final', 'penutup'],
  },
]

// ---------- Soundtrack (opsional, no autoplay) ----------
export const soundtrack: SoundtrackItem[] = [
  { id: 'st-1', title: 'Yellow', artist: 'Coldplay', note: 'Lagu yang dia nyanyikan saat pertama kali di mobil.' },
  { id: 'st-2', title: 'Kupu-Kupu di Dalam Perut', artist: 'Fourtwnty', note: 'Hari-hari awal.' },
  { id: 'st-3', title: 'Teman Hidup', artist: 'Sal Priadi', note: 'Bukan lagu kami. Tapi rasanya seperti.' },
]

// ---------- Helpers ----------
export const featuredHerMemories = herMemories.filter((mm) => mm.is_featured)


// ---------- Extended Chapter Type ----------

export interface ExChapter {
  slug: string
  name: string
  intro: typeof herChapterIntro
  subtitle: string
  memories: Memory[]
  timeline: TimelineEvent[]
  gallery: GalleryItem[]
  letters: Letter[]
  storySections: StorySection[]
  reflections: JournalEntry[]
  soundtrack: SoundtrackItem[]
}

// ---------- Chapter Resolver ----------

export function getChapterBySlug(
  slug?: string,
): ExChapter | undefined {
  if (!slug || !slug.trim()) {
    return undefined
  }

  return {
    slug,
    name: herChapterIntro.title,
    intro: herChapterIntro,
    subtitle: herChapterIntro.subtitle,
    memories: herMemories,
    timeline: relationshipTimeline,
    gallery: herGallery,
    letters,
    storySections,
    reflections,
    soundtrack,
  }
}
