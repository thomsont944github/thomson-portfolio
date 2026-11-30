/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Optional public form-service endpoint for the contact form (e.g. Formspree). */
  readonly VITE_CONTACT_FORM_ENDPOINT?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
