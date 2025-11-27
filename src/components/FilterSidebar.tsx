import { useAppDispatch, useAppSelector } from '../store'
import { setCategory, setPriceMin, setPriceMax, reset } from '../store/filterSlice'
import {
  RightOutlined,
  AppstoreOutlined,
  HomeOutlined,
  SkinOutlined,
  LaptopOutlined,
  CoffeeOutlined
} from '@ant-design/icons'

const iconMap: Record<string, React.ReactNode> = {
  HomeOutlined: <HomeOutlined />,
  SkinOutlined: <SkinOutlined />,
  LaptopOutlined: <LaptopOutlined />,
  CoffeeOutlined: <CoffeeOutlined />,
}

export function FilterSidebar() {
  const f = useAppSelector(s => s.filter)
  const categoryTree = useAppSelector(s => s.categories.tree)
  const d = useAppDispatch()

  const categories = Object.values(categoryTree)

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 sticky top-24 overflow-hidden">
      {/* Header */}
      <div className="bg-tb-orange/5 p-4 border-b border-tb-orange/10 flex items-center justify-between">
        <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
          <AppstoreOutlined className="text-tb-orange" />
          <span>主题市场</span>
        </h3>
        {(f.category || f.priceMin || f.priceMax) && (
          <button
            onClick={() => d(reset())}
            className="text-xs text-gray-500 hover:text-tb-orange transition-colors"
          >
            重置
          </button>
        )}
      </div>

      <div className="p-2">
        {/* Category List */}
        <div className="space-y-1">
          {categories.map(c => {
            const isActive = f.category === c.name

            return (
              <button
                key={c.id}
                onClick={() => {
                  d(setCategory(isActive ? undefined : c.name))
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-all duration-200 group ${isActive
                    ? 'bg-gradient-to-r from-tb-orange to-tb-orange-hover text-white shadow-md shadow-tb-orange/20'
                    : 'text-gray-600 hover:bg-orange-50 hover:text-tb-orange'
                  }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`text-base ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-tb-orange'}`}>
                    {c.icon && iconMap[c.icon] ? iconMap[c.icon] : <AppstoreOutlined />}
                  </span>
                  <span className="font-medium">{c.name}</span>
                </div>
                {!isActive && <RightOutlined className="text-xs text-gray-300 group-hover:text-tb-orange" />}
              </button>
            )
          })}
        </div>

        {/* Price Range */}
        <div className="mt-6 pt-6 border-t border-gray-100 px-2 pb-4">
          <h4 className="text-xs font-bold text-gray-900 mb-3">价格筛选 (元)</h4>
          <div className="flex items-center gap-2">
            <input
              type="number"
              placeholder="最低"
              value={f.priceMin ?? ''}
              onChange={e => d(setPriceMin(e.target.value ? Number(e.target.value) : undefined))}
              className="w-full px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-full text-xs text-gray-900 focus:outline-none focus:border-tb-orange focus:ring-1 focus:ring-tb-orange transition-all text-center"
            />
            <span className="text-gray-300">-</span>
            <input
              type="number"
              placeholder="最高"
              value={f.priceMax ?? ''}
              onChange={e => d(setPriceMax(e.target.value ? Number(e.target.value) : undefined))}
              className="w-full px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-full text-xs text-gray-900 focus:outline-none focus:border-tb-orange focus:ring-1 focus:ring-tb-orange transition-all text-center"
            />
          </div>
          <button className="w-full mt-3 bg-tb-orange/10 text-tb-orange text-xs font-bold py-1.5 rounded-full hover:bg-tb-orange hover:text-white transition-all duration-200">
            确定
          </button>
        </div>
      </div>
    </div>
  )
}
