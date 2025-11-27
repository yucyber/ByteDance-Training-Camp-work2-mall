import { useAppDispatch, useAppSelector } from '../store'
import { applyFilters } from '../services/products'
import { FilterSidebar } from '../components/FilterSidebar'
import { SortBar } from '../components/SortBar'
import { ProductCard } from '../components/ProductCard'
import { PaginationBar } from '../components/PaginationBar'
import { HeroSection } from '../components/HeroSection'
import { CategoryBanner } from '../components/CategoryBanner'
import { SmartFilter } from '../components/SmartFilter'
import { reset } from '../store/filterSlice'
import { InboxOutlined } from '@ant-design/icons'

export function ProductListPage() {
  const products = useAppSelector(s => s.products.all)
  const filter = useAppSelector(s => s.filter)
  const dispatch = useAppDispatch()
  const { items, total } = applyFilters(products, filter)

  return (
    <div className="grid grid-cols-12 gap-6">
      {/* Sidebar - Category Navigation */}
      <div className="col-span-12 md:col-span-3 lg:col-span-2.5">
        <FilterSidebar />
      </div>

      {/* Main Content */}
      <div className="col-span-12 md:col-span-9 lg:col-span-9.5 space-y-6">
        {/* Hero Section or Category Banner */}
        {filter.category ? (
          <>
            <CategoryBanner />
            <SmartFilter />
          </>
        ) : (
          <HeroSection />
        )}

        {/* Product List Header */}
        <div className="bg-white p-2 rounded-xl border border-gray-100 shadow-sm sticky top-[88px] z-10">
          <SortBar />
        </div>

        {items.length > 0 ? (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {items.map(p => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
            <div className="mt-8">
              <PaginationBar total={total} />
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-gray-100 shadow-sm">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
              <InboxOutlined className="text-3xl text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">未找到相关商品</h3>
            <p className="text-gray-500 mb-6 text-center max-w-xs">
              尝试调整筛选条件或搜索关键词以找到您需要的商品
            </p>
            <button
              onClick={() => dispatch(reset())}
              className="px-6 py-2 bg-tb-orange text-white rounded-full font-bold shadow-lg shadow-tb-orange/30 hover:bg-tb-orange-hover transition-all duration-200"
            >
              清空筛选条件
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
