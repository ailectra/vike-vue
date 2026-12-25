import { useConfig } from 'vike-vue/useConfig'

export async function data() {
  const config = useConfig()
  // Known only in the browser
  config({ title: `No SSR (${navigator.language})` })
}
