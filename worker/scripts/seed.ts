import { initializeApp, cert } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'

const CHAPTERS = [
  { slug: 'a', name: 'A.', pin: '2580' },
  { slug: 'r', name: 'R.', pin: '1234' },
  { slug: 'n', name: 'N.', pin: '0000' },
]

const ITERATIONS = 10_000
const HASH_LENGTH = 32

function hashPin(pin: string, salt: Buffer): string {
  return crypto
    .pbkdf2Sync(pin, salt, ITERATIONS, HASH_LENGTH, 'sha256')
    .toString('base64')
}

async function main() {
  const saPath = path.resolve(process.cwd(), 'service-account.json')
  if (!fs.existsSync(saPath)) {
    console.error(`Service account not found: ${saPath}`)
    console.error(`Pastikan file service-account.json ada di folder worker/`)
    process.exit(1)
  }
  const sa = JSON.parse(fs.readFileSync(saPath, 'utf-8'))
  initializeApp({ credential: cert(sa) })
  const db = getFirestore()

  for (const ch of CHAPTERS) {
    const salt = crypto.randomBytes(16)
    const pinHash = hashPin(ch.pin, salt)
    await db.collection('her_chapters').doc(ch.slug).set({
      slug: ch.slug,
      name: ch.name,
      pin_hash: pinHash,
      pin_salt: salt.toString('base64'),
      updated_at: new Date(),
    })
    console.log(`✓ Seeded ${ch.slug} (${ch.name})`)
  }

  console.log('\nSelesai! Data PIN sudah masuk ke Firestore.')
  console.log('Catat PIN aslinya di tempat aman:')
  CHAPTERS.forEach((c) => console.log(`  ${c.name} → ${c.pin}`))
  process.exit(0)
}

main().catch((err) => {
  console.error('Error saat seed:', err)
  process.exit(1)
})