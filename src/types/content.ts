export type PrivacyStatus = 'draft' | 'private' | 'unlisted' | 'public'
export type WorldScope = 'my_life' | 'her_chapter'

export type ContentCategory =
  | 'childhood' | 'family' | 'friends' | 'school'
  | 'personal' | 'travel' | 'achievements' | 'special_days'
  | 'milestones' | 'reflections'

export interface Media {
  id: string
  file_name: string
  object_key: string
  mime_type: string
  file_size: number
  width?: number
  height?: number
  duration?: number
  thumbnail_key?: string
  world_scope: WorldScope
  privacy_status: PrivacyStatus
  created_at: string
}

export interface BaseContent {
  id: string
  title: string
  description?: string
  world_scope: WorldScope
  privacy_status: PrivacyStatus
  created_at: string
  updated_at: string
  published_at?: string
  owner_id: string
  is_featured: boolean
  sort_order: number
}

export interface Memory extends BaseContent {
  category: ContentCategory
  date: string
  media: Media[]
  tags: string[]
  people?: string[]
  place?: string
}

export interface TimelineEvent extends BaseContent {
  category: ContentCategory
  date: string
  media: Media[]
  location?: string
}

export interface JournalEntry extends BaseContent {
  content: string
  date: string
  mood?: string
  tags: string[]
}

export interface GalleryItem {
  id: string
  title: string
  caption?: string
  date: string
  category: ContentCategory
  album?: string
  mime_type: string
  aspect: 'square' | 'landscape' | 'portrait'
  world_scope: WorldScope
  privacy_status: PrivacyStatus
}

export interface BiographySection {
  id: string
  heading: string
  body: string
  order: number
}

export interface Biography {
  intro: string
  sections: BiographySection[]
  interests: string[]
  values: string[]
}

export interface StorySection {
  id: string
  heading: string
  body: string
  order: number
  date?: string
}

export interface Letter extends BaseContent {
  content: string
  date: string
  category?: string
}

export interface SoundtrackItem {
  id: string
  title: string
  artist?: string
  note?: string
  externalUrl?: string
}