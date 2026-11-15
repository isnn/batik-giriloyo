import { lazy, Suspense, useEffect, useLayoutEffect, useRef } from 'react'
import { Navigate, Outlet, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { DEFAULT_LANG, isLang } from './content'
import LanguageProvider from './components/LanguageProvider'
import { readLangCookie, restoreReadingPosition, type ReadingPosition } from './lib/lang'
import HomePage from './pages/HomePage'

// The home page ships in the main bundle; the other pages load when first visited.
const ProductPage = lazy(() => import('./pages/ProductPage'))
const StoriesPage = lazy(() => import('./pages/StoriesPage'))
const StoryPage = lazy(() => import('./pages/StoryPage'))
const ToursPage = lazy(() => import('./pages/ToursPage'))
const VenuePage = lazy(() => import('./pages/VenuePage'))

function RootRedirect() {
  // Production geo redirect happens on the server; dev falls back to cookie, then id.
  const cookie = readLangCookie()
  return <Navigate to={`/${isLang(cookie) ? cookie : DEFAULT_LANG}/`} replace />
}

function LangLayout() {
  const { lang } = useParams()
  const { hash, pathname, key, state } = useLocation()
  const lastPath = useRef(pathname)
  const firstRender = useRef(true)

  useEffect(() => {
    if (isLang(lang)) document.documentElement.lang = lang
  }, [lang])

  // Runs on every navigation (new key), so clicking the same nav item twice still scrolls.
  useLayoutEffect(() => {
    const samePage = lastPath.current === pathname
    const first = firstRender.current
    firstRender.current = false
    lastPath.current = pathname
    const reading = (state as { reading?: ReadingPosition } | null)?.reading
    if (reading) return restoreReadingPosition(reading)
    const behavior = samePage ? 'smooth' : 'instant'
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior })
    // A fresh load already starts at the top; scrolling there would force a layout before first paint.
    else if (!first) window.scrollTo({ top: 0, behavior })
  }, [key, hash, pathname, state])

  if (!isLang(lang)) return <Navigate to={`/${DEFAULT_LANG}/`} replace />
  return (
    <LanguageProvider lang={lang}>
      <Suspense fallback={null}>
        <Outlet />
      </Suspense>
    </LanguageProvider>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RootRedirect />} />
      <Route path="/:lang" element={<LangLayout />}>
        <Route index element={<HomePage />} />
        <Route path="product" element={<ProductPage />} />
        <Route path="cerita" element={<StoriesPage />} />
        <Route path="cerita/:slug" element={<StoryPage />} />
        <Route path="paket-wisata" element={<ToursPage />} />
        <Route path="fasilitas" element={<VenuePage />} />
        <Route path="sewa-tempat" element={<Navigate to="../fasilitas" replace />} />
        <Route path="*" element={<Navigate to="/id/" replace />} />
      </Route>
    </Routes>
  )
}
