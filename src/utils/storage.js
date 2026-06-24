const STORAGE_PREFIX = 'creativehub_'

export const storage = {
  get(key) {
    const data = localStorage.getItem(STORAGE_PREFIX + key)
    if (data) {
      try {
        return JSON.parse(data)
      } catch {
        return data
      }
    }
    return null
  },
  set(key, value) {
    localStorage.setItem(STORAGE_PREFIX + key, typeof value === 'string' ? value : JSON.stringify(value))
  },
  remove(key) {
    localStorage.removeItem(STORAGE_PREFIX + key)
  },
  clear() {
    Object.keys(localStorage)
      .filter(k => k.startsWith(STORAGE_PREFIX))
      .forEach(k => localStorage.removeItem(k))
  }
}
