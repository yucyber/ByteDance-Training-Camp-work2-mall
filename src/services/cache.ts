interface CacheItem<T> {
  data: T
  timestamp: number
  expiresIn: number
}

export class CacheService {
  /**
   * Set cache
   * @param key Cache key
   * @param data Data to cache
   * @param expiresIn Expiration time in ms (default 1 hour)
   */
  static set<T>(key: string, data: T, expiresIn: number = 3600 * 1000) {
    const item: CacheItem<T> = {
      data,
      timestamp: Date.now(),
      expiresIn
    }
    try {
      localStorage.setItem(key, JSON.stringify(item))
    } catch (e) {
      console.warn('Cache write failed', e)
    }
  }

  /**
   * Get cache
   * @param key Cache key
   */
  static get<T>(key: string): T | null {
    const json = localStorage.getItem(key)
    if (!json) return null
    try {
      const item: CacheItem<T> = JSON.parse(json)
      if (Date.now() - item.timestamp > item.expiresIn) {
        localStorage.removeItem(key)
        return null
      }
      return item.data
    } catch (e) {
      return null
    }
  }

  static clear(key: string) {
    localStorage.removeItem(key)
  }
}
