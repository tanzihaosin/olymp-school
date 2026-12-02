export interface SubjectApplicationProps {
  lastNamePlaceholder: string
  firstNamePlaceholder: string
  emailPlaceholder: string
  sessionOptions: { value: string, label: string, description?: string }[]
  subjectOptions: { value: string, label: string }[]
  gradeOptions: { value: string, label: string }[]
  gradePlaceholder: string
  consentPrefix: string
  consentLink: string
  privacyUrl: string
  submitText: string
  requiredMessage: string
  emailError: string
  consentError: string
  unavailableMessage: string
}
