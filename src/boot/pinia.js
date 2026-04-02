// src/boot/pinia.js
import { boot } from 'quasar/wrappers'
import { createPinia } from 'pinia'

// https://pinia.vuejs.org/
export default boot(({ app }) => {
  const pinia = createPinia()
  app.use(pinia)
})
