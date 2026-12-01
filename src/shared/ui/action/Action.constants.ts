import type { ActionVariant, ActionSize } from './Action.types'

export const ACTION_BASE_CLASSES =
  'cursor-pointer inline-flex items-center justify-center gap-2 transition-colors duration-200 leading-tight'

const OUTLINED_ACTION_CLASSES = 'w-full rounded-full border font-light md:w-fit'

export const ACTION_VARIANT_CLASSES: Record<ActionVariant, string> = {
  primary: 'rounded-full border-2 border-primary font-bold text-primary hover:bg-primary hover:text-white',
  secondary: 'relative isolate rounded-full bg-[linear-gradient(0deg,#fe4c04,#ff803d)] font-semibold text-white focus-visible:outline-offset-4 before:absolute before:inset-0 before:-z-10 before:rounded-full before:bg-[linear-gradient(0deg,#a3000099,#a3000099),linear-gradient(177deg,#fe0404_12.71%,#f99e00_171.74%)] before:opacity-0 before:transition-opacity before:duration-200 hover:before:opacity-100 motion-reduce:before:transition-none',
  invert: `${OUTLINED_ACTION_CLASSES} border-primary text-primary hover:bg-primary hover:text-foreground`,
  link: 'hover:underline',
  disabled: 'bg-white/4 border border-white/6 text-foreground/18 cursor-not-allowed',
  custom: '',
}

export const ACTION_DISABLED_CLASSES: Record<ActionVariant, string> = {
  primary: 'rounded-full border-2 border-primary/40 font-bold text-primary/40 cursor-not-allowed',
  secondary: 'rounded-full bg-orange/50 font-semibold text-white/70 cursor-not-allowed',
  invert: `${OUTLINED_ACTION_CLASSES} border-primary/40 bg-primary/5 text-primary/60 cursor-not-allowed`,
  link: 'text-foreground/60 cursor-not-allowed',
  disabled: 'bg-white/4 border border-white/6 text-foreground/18 cursor-not-allowed',
  custom: 'cursor-not-allowed',
}

export const ACTION_SIZE_CLASSES: Record<ActionSize, string> = {
  lg: 'px-5 py-4 text-base',
  custom: '',
}

export const ACTION_PRIMARY_SIZE_CLASSES: Record<ActionSize, string> = {
  lg: 'px-4 py-2 text-base',
  custom: '',
}

export const ACTION_SECONDARY_SIZE_CLASSES: Record<ActionSize, string> = {
  lg: 'px-8 py-4 text-base',
  custom: '',
}
