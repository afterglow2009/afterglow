import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'

// Layouts
import { AppLayout } from '@/components/layout/AppLayout'
import { HerChapterLayout } from '@/components/layout/HerChapterLayout'
import { HerChapterGate } from '@/components/her-chapter/HerChapterGate'

// My Life pages
import { HomePage } from '@/pages/HomePage'
import { BiographyPage } from '@/pages/BiographyPage'
import { TimelinePage } from '@/pages/TimelinePage'
import { MemoriesPage } from '@/pages/MemoriesPage'
import { GalleryPage } from '@/pages/GalleryPage'
import { JournalPage } from '@/pages/JournalPage'
import { NotFoundPage } from '@/pages/NotFoundPage'

// Her Chapter pages
import { HerChapterHomePage } from '@/pages/her-chapter/HerChapterHomePage'
import { OurStoryPage } from '@/pages/her-chapter/OurStoryPage'
import { RelationshipTimelinePage } from '@/pages/her-chapter/RelationshipTimelinePage'
import { HerMemoriesPage } from '@/pages/her-chapter/HerMemoriesPage'
import { HerGalleryPage } from '@/pages/her-chapter/HerGalleryPage'
import { LettersPage } from '@/pages/her-chapter/LettersPage'
import { ReflectionsPage } from '@/pages/her-chapter/ReflectionsPage'

// Admin pages
import { AdminLoginPage } from '@/pages/admin/AdminLoginPage'
import { AdminLayout } from '@/pages/admin/AdminLayout'
import { AdminDashboardPage } from '@/pages/admin/AdminDashboardPage'
import { AdminMemoriesPage } from '@/pages/admin/AdminMemoriesPage'
import { AdminMemoryFormPage } from '@/pages/admin/AdminMemoryFormPage'

export default function App() {
  return (
    <MotionConfig reducedMotion="never">
      <BrowserRouter
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <Routes>
          {/* ============================================ */}
          {/* MY LIFE — layout galaxy biru (dengan Navbar) */}
          {/* ============================================ */}
          <Route element={<AppLayout />}>
            <Route index element={<HomePage />} />
            <Route path="biography" element={<BiographyPage />} />
            <Route path="timeline" element={<TimelinePage />} />
            <Route path="memories" element={<MemoriesPage />} />
            <Route path="gallery" element={<GalleryPage />} />
            <Route path="journal" element={<JournalPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>

          {/* ============================================ */}
          {/* HER CHAPTER — layout romantis, dilindungi PIN */}
          {/* ============================================ */}
          <Route element={<HerChapterLayout />}>
            <Route element={<HerChapterGate />}>
              <Route
                path="her-chapter/home"
                element={<HerChapterHomePage />}
              />
              <Route
                path="her-chapter/story"
                element={<OurStoryPage />}
              />
              <Route
                path="her-chapter/timeline"
                element={<RelationshipTimelinePage />}
              />
              <Route
                path="her-chapter/memories"
                element={<HerMemoriesPage />}
              />
              <Route
                path="her-chapter/gallery"
                element={<HerGalleryPage />}
              />
              <Route
                path="her-chapter/letters"
                element={<LettersPage />}
              />
              <Route
                path="her-chapter/reflections"
                element={<ReflectionsPage />}
              />
            </Route>
          </Route>

          {/* ============================================ */}
          {/* ADMIN — layout sidebar sendiri, tanpa Navbar */}
          {/* ============================================ */}
          <Route path="admin/login" element={<AdminLoginPage />} />
          <Route path="admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboardPage />} />

            {/* CRUD Memories */}
            <Route path="memories" element={<AdminMemoriesPage />} />
            <Route path="memories/new" element={<AdminMemoryFormPage />} />
            <Route path="memories/:id" element={<AdminMemoryFormPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  )
}