import type { PrivacyStatus } from '@/types/content'

const MONTHS_ID = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
]

export function formatDateID(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return `${d.getDate()} ${MONTHS_ID[d.getMonth()]} ${d.getFullYear()}`
}

export function getYear(iso: string): string {
  return iso.slice(0, 4)
}

/** Filter items visible to public visitors. */
export function publicOnly<T extends { privacy_status: PrivacyStatus }>(items: T[]): T[] {
  return items.filter((i) => i.privacy_status === 'public')
}

/** Extract sorted unique years from items with a `date` field. */
export function yearsOf(items: { date: string }[]): string[] {
  return Array.from(new Set(items.map((i) => getYear(i.date)))).sort((a, b) => Number(b) - Number(a))
}