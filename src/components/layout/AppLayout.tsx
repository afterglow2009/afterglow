import { useLocation, useOutlet } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { GalaxyBackground } from '@/components/background/GalaxyBackground'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { PageTransition } from './PageTransition'
import { ScrollToTop } from './ScrollToTop'

export function AppLayout() {
  const location = useLocation()
  const outlet = useOutlet()

  return (
    <>
      <GalaxyBackground />
      <ScrollToTop />
      <div className="relative flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <AnimatePresence mode="wait" initial={false}>
            <PageTransition key={location.pathname}>{outlet}</PageTransition>
          </AnimatePresence>
        </main>
        <Footer />
      </div>
    </>
  )
}