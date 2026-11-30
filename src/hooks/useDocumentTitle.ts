import { useEffect } from 'react'

const DEFAULT_TITLE = 'Thomson Thamanampalli | Full Stack .NET Developer & Cloud Engineer'
// Change to 'https://thomsonthamanampalli.com' after connecting the custom domain
const SITE_URL = 'https://thomson-portfolio-six.vercel.app'

/** Updates the page title, meta description and canonical URL for client-side routes. */
export function useDocumentMeta(options: { title?: string; description?: string; path?: string } = {}) {
  const { title, description, path = '/' } = options

  useEffect(() => {
    document.title = title ? `${title} | Thomson Thamanampalli` : DEFAULT_TITLE

    const descTag = document.querySelector('meta[name="description"]')
    const previousDescription = descTag?.getAttribute('content') ?? ''
    if (description) descTag?.setAttribute('content', description)

    const canonical = document.querySelector('link[rel="canonical"]')
    canonical?.setAttribute('href', `${SITE_URL}${path}`)

    return () => {
      document.title = DEFAULT_TITLE
      if (description) descTag?.setAttribute('content', previousDescription)
      canonical?.setAttribute('href', `${SITE_URL}/`)
    }
  }, [title, description, path])
}
