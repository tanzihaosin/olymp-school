import { defineConfig } from 'steiger'
import fsd from '@feature-sliced/steiger-plugin'

export default defineConfig([
  ...fsd.configs.recommended,
  { files: ['./src/widgets/**'], rules: { 'fsd/insignificant-slice': 'off' } },
  { files: ['./src/shared/svg/**'], rules: { 'fsd/public-api': 'off' } },
])
