export function registerSW() {
  if (!('serviceWorker' in navigator) || !import.meta.env.PROD) return

  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js')
      .then((reg) => {
        console.log('Service worker registered, scope:', reg.scope)
      })
      .catch((err) => {
        console.error('Service worker registration failed:', err)
      })
  })
}