export interface GrantsTeacherApplicationProps {
  title: string
  subtitle: string[]
  image: string
  placeholders: { firstName: string, middleName: string, lastName: string, school: string, subject: string, email: string }
  file: { label: string, removeText: string, accept: string }
  consentPrefix: string
  consentLink: string
  privacyUrl: string
  submitText: string
  requiredMessage: string
  invalidNameMessage: string
  invalidEmailMessage: string
  invalidFileTypeMessage: string
  invalidFileSizeMessage: string
  consentMessage: string
  unavailableMessage: string
}
