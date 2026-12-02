export interface ContactFormProps {
  title?: string
  image?: string
  privacyUrl?: string
  submissionSucceeded?: boolean
  placeholders?: { name: string, email: string, question: string }
  consentPrefix?: string
  consentLink?: string
  submit?: string
  unavailable?: string
  success?: string
  required?: string
  invalidEmail?: string
  consentError?: string
}
