import { Product } from '../store/productsSlice'
import { FilterState } from '../store/filterSlice'

export interface PageResult<T> {
  items: T[]
  total: number
}

export function applyFilters(list: Product[], filter: FilterState): PageResult<Product> {
  let data = [...list]
  if (filter.category) data = data.filter(x => x.category === filter.category)
  if (filter.subCategoryId) data = data.filter(x => x.subCategoryId === filter.subCategoryId)
  if (filter.priceMin != null) data = data.filter(x => x.price >= (filter.priceMin as number))
  if (filter.priceMax != null) data = data.filter(x => x.price <= (filter.priceMax as number))
  if (filter.sortBy) {
    const key = filter.sortBy
    data.sort((a, b) => {
      const v = (a as any)[key] - (b as any)[key]
      return filter.order === 'desc' ? -v : v
    })
  }
  const total = data.length
  const start = (filter.page - 1) * filter.pageSize
  const end = start + filter.pageSize
  return { items: data.slice(start, end), total }
}

