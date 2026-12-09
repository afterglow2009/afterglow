import { useLocation, useOutlet } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { RomanticBackground } from '@/components/background/RomanticBackground'
import { PageTransition } from './PageTransition'
import { ScrollToTop } from './ScrollToTop'
import { HerChapterNavbar } from './HerChapterNavbar'

export function HerChapterLayout() {
  const location = useLocation()
  const outlet = useOutlet()

  return (
    <>
      <RomanticBackground />
      <ScrollToTop />
      <div className="relative flex min-h-screen flex-col">
        <HerChapterNavbar />
        <main className="flex-1">
          <AnimatePresence mode="wait" initial={false}>
            <PageTransition key={location.pathname}>{outlet}</PageTransition>
          </AnimatePresence>
        </main>
        <footer className="mt-24 border-t border-rose-200/10 py-8 text-center text-xs text-rose-100/40">
          <p className="font-display tracking-[0.3em]">HER CHAPTER</p>
          <p className="mt-1 italic">Satu bab yang tidak ingin kulupakan.</p>
        </footer>
      </div>
    </>
  )
}