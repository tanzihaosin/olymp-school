export function emailValidityError(email: string, requiredMessage: string, invalidMessage: string): string {
  const value = email.trim()
  if (!value) return requiredMessage
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '' : invalidMessage
}
