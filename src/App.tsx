import { lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ErrorBoundary } from './components/ErrorBoundary'
import { Layout } from './components/Layout'
import { ThemeProvider } from './hooks/useTheme'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

// Case-study pages are loaded on demand to keep the homepage bundle small.
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'))

export default function App() {
  return (
    <ThemeProvider>
    <BrowserRouter>
      <ErrorBoundary>
          <Routes>
            <Route element={<Layout />}>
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
