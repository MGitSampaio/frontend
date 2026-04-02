import { boot } from 'quasar/wrappers'
import { Dark } from 'quasar'

export default boot(() => {
  if (typeof localStorage === 'undefined') {
    return
  }

  const stored = localStorage.getItem('darkMode')
  if (stored !== null) {
    Dark.set(stored === 'true')
  }
})
