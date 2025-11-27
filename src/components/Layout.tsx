import { ReactNode, useEffect } from 'react'
import { Navbar } from './Navbar'
import { useAppDispatch } from '../store'
import { setProducts } from '../store/productsSlice'
import { setCategories } from '../store/categoriesSlice'
import { products, categories } from '../mocks/products.mock'
import { CacheService } from '../services/cache'

export function Layout({ children }: { children: ReactNode }) {
  const dispatch = useAppDispatch()
  useEffect(() => {
    // Implement caching strategy for products
    const cachedProducts = CacheService.get<any[]>('products_v1')
    if (cachedProducts) {
      dispatch(setProducts(cachedProducts))
    } else {
      dispatch(setProducts(products))
      CacheService.set('products_v1', products, 24 * 3600 * 1000) // Cache for 24 hours
    }

    dispatch(setCategories(categories))
  }, [dispatch])
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  )
}

