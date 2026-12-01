import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ErrorBoundary } from './components/ErrorBoundary'
import { Layout } from './components/Layout'
import { ThemeProvider } from './hooks/useTheme'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

// Case-study pages are loaded on demand to keep the homepage bundle small.
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'))
// Local design-exploration tools (colour theme comparison). Not linked from the site.
const ThemePreview = lazy(() => import('./pages/ThemePreview'))
const ThemeFrame = lazy(() => import('./pages/ThemeFrame'))

export default function App() {
  return (
    <ThemeProvider>
    <BrowserRouter>
      <ErrorBoundary>
          <Routes>
            <Route
              path="theme-preview"
              element={
                <Suspense fallback={null}>
                  <ThemePreview />
                </Suspense>
              }
            />
            <Route element={<Layout />}>
              <Route path="theme-preview/frame" element={<ThemeFrame />} />
              <Route index element={<Home />} />
              <Route path="projects/:slug" element={<ProjectDetail />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
      </ErrorBoundary>
    </BrowserRouter>
    </ThemeProvider>
  )
}
