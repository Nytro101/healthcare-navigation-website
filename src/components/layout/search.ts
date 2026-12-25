const EVENT = 'carepath:search'

/** Opens the site search from anywhere. The header owns the search box and listens for this. */
export const openSearch = () => window.dispatchEvent(new Event(EVENT))

export function onOpenSearch(open: () => void) {
  window.addEventListener(EVENT, open)
  return () => window.removeEventListener(EVENT, open)
}
