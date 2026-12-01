import { joinURL } from 'ufo'
import { defineProvider } from '@nuxt/image/runtime'

export default defineProvider({
  getImage: (src, _options, context) => ({ url: joinURL(context.options.nuxt.baseURL, src) }),
})
