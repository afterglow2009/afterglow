import type {
  Memory, TimelineEvent, JournalEntry, GalleryItem, Biography, Media,
} from '@/types/content'

const OWNER = 'owner-001'
const now = '2026-12-08T10:00:00.000Z'

const m = (
  id: string, fileName: string, key: string, mime: string, size = 1_200_000,
): Media => ({
  id, file_name: fileName, object_key: key, mime_type: mime,
  file_size: size, world_scope: 'my_life', privacy_status: 'public',
  created_at: now,
})

const base = (id: string, order: number, featured = false) => ({
  id, world_scope: 'my_life' as const, privacy_status: 'public' as const,
  created_at: now, updated_at: now, published_at: now, owner_id: OWNER,
  is_featured: featured, sort_order: order,
})

// ---------- Memories ----------
export const memories: Memory[] = [
  {
    ...base('mem-1', 1, true),
    title: 'Hujan di Kampung Nenek',
    description:
      'Sore itu hujan turun deras, dan aku duduk di beranda sambil menonton nenek menjahit. Tidak ada yang istimewa, tapi entah kenapa selalu ingat.',
    category: 'childhood',
    date: '2009-11-22',
    media: [m('md-1', 'kampung-nenek.jpg', 'my-life/memories/kampung-nenek.jpg', 'image/jpeg')],
    tags: ['nenek', 'hujan', 'rumah'],
    place: 'Magelang',
  },
  {
    ...base('mem-2', 2, true),
    title: 'Malam Tahun Baru di Bromo',
    description:
      'Dingin sekali. Kami berlima berdesakan di dalam jaket, menunggu matahari terbit. Saat cahaya pertama muncul, semua orang diam.',
    category: 'travel',
    date: '2023-01-01',
    media: [
      m('md-2', 'bromo-1.jpg', 'my-life/memories/bromo-1.jpg', 'image/jpeg'),
      m('md-3', 'bromo-2.jpg', 'my-life/memories/bromo-2.jpg', 'image/jpeg'),
    ],
    tags: ['bromo', 'teman', 'sunrise'],
    place: 'Bromo, Jawa Timur',
    people: ['Raka', 'Dina', 'Bagas'],
  },
  {
    ...base('mem-3', 3),
    title: 'Surat dari Ibu',
    description:
      'Aku menemukan surat ini di dalam buku lama. Ibu menulisnya saat aku masih SD, dan aku baru membacanya bertahun-tahun kemudian.',
    category: 'family',
    date: '2021-06-14',
    media: [m('md-4', 'surat-ibu.jpg', 'my-life/memories/surat-ibu.jpg', 'image/jpeg')],
    tags: ['ibu', 'surat', 'keluarga'],
  },
  {
    ...base('mem-4', 4, true),
    title: 'Kopi Pertama yang Kutulis',
    description:
      'Di kafe kecil dekat kampus, aku menulis draft pertama sesuatu yang akhirnya menjadi pekerjaan. Kopi hitam, hujan, dan laptop tua.',
    category: 'personal',
    date: '2023-09-08',
    media: [],
    tags: ['kopi', 'menulis', 'kampus'],
    place: 'Yogyakarta',
  },
  {
    ...base('mem-5', 5),
    title: 'Lulus dengan Predikat',
    description:
      'Bukan tentang nilainya, tapi tentang empat tahun yang tidak selalu mudah. Ayah memelukku tanpa bicara.',
    category: 'achievements',
    date: '2024-08-20',
    media: [m('md-5', 'wisuda.jpg', 'my-life/memories/wisuda.jpg', 'image/jpeg')],
    tags: ['wisuda', 'keluarga'],
    place: 'Yogyakarta',
  },
  {
    ...base('mem-6', 6),
    title: 'Pulang ke Rumah',
    description:
      'Setelah setahun merantau, aku pulang tanpa kabar. Ibu menangis di pintu. Ayah pura-pura sibuk di dapur.',
    category: 'family',
    date: '2025-01-12',
    media: [],
    tags: ['pulang', 'keluarga'],
    place: 'Magelang',
  },
]

// ---------- Timeline ----------
export const timeline: TimelineEvent[] = [
  {
    ...base('tl-1', 1),
    title: 'Masuk SMP Pertama Kali',
    description: 'Seragam baru, tas baru, dan rasa gugup yang tidak masuk akal.',
    category: 'school',
    date: '2015-07-15',
    media: [],
    location: 'Magelang',
  },
  {
    ...base('tl-2', 2),
    title: 'Lulus SMA',
    description: 'Berpisah dengan teman-teman yang sudah seperti saudara.',
    category: 'milestones',
    date: '2018-05-20',
    media: [],
    location: 'Magelang',
  },
  {
    ...base('tl-3', 3),
    title: 'Pertama Kali Naik Pesawat',
    description: 'Tujuan: Bali. Ternyata takut ketinggian tidak semengerikan yang dikata.',
    category: 'travel',
    date: '2019-06-10',
    media: [],
    location: 'Bali',
  },
  {
    ...base('tl-4', 4),
    title: 'Mulai Kuliah',
    description: 'Merantau ke Yogyakarta. Kota yang mengubah banyak hal.',
    category: 'school',
    date: '2020-08-25',
    media: [],
    location: 'Yogyakarta',
  },
  {
    ...base('tl-5', 5),
    title: 'Magang Pertama',
    description: 'Belajar bahwa teori dan praktik kadang tidak sepakat.',
    category: 'achievements',
    date: '2023-02-01',
    media: [],
    location: 'Yogyakarta',
  },
  {
    ...base('tl-6', 6),
    title: 'Wisuda',
    description: 'Empat tahun, satu momen, dan keluarga yang selalu menunggu.',
    category: 'milestones',
    date: '2024-08-20',
    media: [],
    location: 'Yogyakarta',
  },
  {
    ...base('tl-7', 7),
    title: 'Pekerjaan Pertama',
    description: 'Mulai dengan gugup, pulang dengan rasa bahwa ini mungkin benar.',
    category: 'achievements',
    date: '2025-03-04',
    media: [],
    location: 'Jakarta',
  },
]

// ---------- Journal ----------
export const journal: JournalEntry[] = [
  {
    ...base('jn-1', 1),
    title: 'Hari yang sunyi',
    description: 'Tidak ada yang istimewa hari ini. Dan itu tidak apa-apa.',
    content:
      'Pagi ini aku bangun lebih awal dari biasanya.\n\nKopi, jendela, dan hujan kecil. Aku duduk di sana hampir satu jam tanpa melakukan apa-apa.\n\nAda hari-hari yang tidak butuh diceritakan panjang. Hari ini salah satunya.',
    date: '2025-11-02',
    mood: 'tenang',
    tags: ['sunyi', 'pagi'],
  },
  {
    ...base('jn-2', 2),
    title: 'Kembali ke Yogyakarta',
    description: 'Kota yang tidak pernah benar-benar pergi dari kepalaku.',
    content:
      'Aku mengunjungi kafe lama. Pemiliknya masih sama. Kursi di pojok masih ada.\n\nAneh bagaimana tempat bisa menyimpan bagian dari diri kita yang sudah lama kita kira hilang.',
    date: '2025-09-18',
    mood: 'rindu',
    tags: ['yogyakarta', 'kembali'],
  },
  {
    ...base('jn-3', 3),
    title: 'Soal keberanian',
    description: 'Catatan malam setelah rapat yang membuatku gugup.',
    content:
      'Hari ini aku berbicara di depan orang-orang yang jauh lebih berpengalaman.\n\nTanganku gemetar. Suaraku sedikit bergetar. Tapi aku selesai.\n\nTernyata keberanian bukan tentang tidak takut. Keberanian adalah tetap melangkah meski takut.',
    date: '2025-07-04',
    mood: 'bangga',
    tags: ['kerja', 'keberanian'],
  },
  {
    ...base('jn-4', 4),
    title: 'Untuk diriku di masa depan',
    description: 'Sebuah surat pendek untuk seseorang yang belum ada.',
    content:
      'Halo, kamu.\n\nKalau kamu membaca ini, mungkin banyak hal telah berubah. Aku harap kamu masih menyukai hujan. Aku harap kamu masih menulis. Aku harap kamu masih ingat bahwa hal-hal kecil adalah yang paling tinggal.',
    date: '2025-05-11',
    tags: ['surat', 'refleksi'],
  },
  {
    ...base('jn-5', 5),
    title: 'Rumah bukan tempat',
    description: 'Catatan setelah setahun merantau.',
    content:
      'Aku pikir rumah adalah tempat. Ternyata rumah adalah suara ibu di telepon, tawa ayah yang canggung, dan bau dapur di pagi hari.\n\nAku pikir aku pergi untuk menemukan sesuatu. Ternyata aku pergi untuk mengerti apa yang sudah kumiliki.',
    date: '2025-02-22',
    mood: 'haru',
    tags: ['rumah', 'keluarga'],
  },
]

// ---------- Gallery ----------
const gal = (
  id: string, title: string, date: string,
  category: GalleryItem['category'],
  aspect: GalleryItem['aspect'], mime = 'image/jpeg',
  caption?: string,
): GalleryItem => ({
  id, title, date, category, aspect,
  mime_type: mime,
  caption,
  world_scope: 'my_life',
  privacy_status: 'public',
})

export const gallery: GalleryItem[] = [
  gal('g-1', 'Kabut Pagi', '2023-01-01', 'travel', 'landscape', 'image/jpeg', 'Bromo, sebelum matahari terbit.'),
  gal('g-2', 'Jalan Pulang', '2024-12-22', 'family', 'portrait'),
  gal('g-3', 'Kopi dan Hujan', '2023-09-08', 'personal', 'square'),
  gal('g-4', 'Senja di Kampus', '2022-05-14', 'school', 'landscape'),
  gal('g-5', 'Nenek', '2009-11-22', 'childhood', 'portrait', 'image/jpeg', 'Yang selalu menjahit sambil bercerita.'),
  gal('g-6', 'Wisuda', '2024-08-20', 'achievements', 'landscape'),
  gal('g-7', 'Gunung Pertama', '2021-08-17', 'travel', 'portrait'),
  gal('g-8', 'Teman-teman', '2022-12-31', 'friends', 'landscape'),
  gal('g-9', 'Buku Tua', '2025-03-15', 'personal', 'square'),
]

// ---------- Biography ----------
export const biography: Biography = {
  intro:
    'Aku bukan orang yang suka menonjolkan diri. Tapi ada hal-hal yang ingin kusimpan — bukan untuk dipamerkan, tapi supaya tidak hilang.',
  interests: ['Menulis', 'Kopi', 'Perjalanan sunyi', 'Musik tahun 90-an', 'Fotografi hitam-putih'],
  values: ['Kesederhanaan', 'Kejujuran', 'Rasa ingin tahu', 'Keluarga'],
  sections: [
    {
      id: 'bio-1',
      heading: 'Tentang Awal',
      body:
        'Aku tumbuh di kota kecil di Jawa Tengah, di rumah dengan halaman yang selalu basah karena hujan. Bukan masa kecil yang mewah, tapi cukup — dan mungkin itu sebabnya aku selalu merasa kaya akan kenangan.',
      order: 1,
    },
    {
      id: 'bio-2',
      heading: 'Tentang Belajar',
      body:
        'Aku percaya bahwa belajar tidak selalu di ruang kelas. Sebagian besar hal yang membentukku datang dari buku yang tidak disuruh baca, percakapan malam dengan teman, dan kesalahan-kesalahan yang tidak aku sesali.',
      order: 2,
    },
    {
      id: 'bio-3',
      heading: 'Tentang Menulis',
      body:
        'Menulis adalah caraku memahami dunia. Kadang hanya untuk diriku sendiri. Beberapa tulisan sampai ke orang lain — dan itu selalu terasa seperti keajaiban kecil.',
      order: 3,
    },
  ],
}

// ---------- Public helpers (Blok 2) ----------
export const featuredMemories = memories.filter(
  (mm) => mm.is_featured && mm.privacy_status === 'public',
)