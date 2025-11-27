import { useAppDispatch, useAppSelector } from '../store'
import { setSort } from '../store/filterSlice'

const sortOptions = [
  { label: '默认', value: ':' },
  { label: '价格升序', value: 'price:asc' },
  { label: '价格降序', value: 'price:desc' },
  { label: '销量优先', value: 'sales:desc' },
]

export function SortBar() {
  const f = useAppSelector(s => s.filter)
  const d = useAppDispatch()

  const currentValue = `${f.sortBy ?? ''}:${f.order ?? ''}`

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      <div className="text-xl font-bold text-gray-900">
        商品列表
        <span className="ml-2 text-sm font-normal text-gray-500">
          · 精选好物
        </span>
      </div>

      <div className="flex bg-gray-100 p-1 rounded-lg">
        {sortOptions.map((opt) => (
          <button
            key={opt.value}
            onClick={() => {
              const [sortBy, order] = opt.value.split(':') as any
              d(setSort({ sortBy: sortBy || undefined, order: order || undefined }))
            }}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all duration-200 ${currentValue === opt.value
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-900'
              }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  )
}
