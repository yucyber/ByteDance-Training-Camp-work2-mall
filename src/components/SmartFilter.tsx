import { useAppDispatch, useAppSelector } from '../store'
import { setSubCategory } from '../store/filterSlice'

export function SmartFilter() {
  const f = useAppSelector(s => s.filter)
  const categoryTree = useAppSelector(s => s.categories.tree)
  const dispatch = useAppDispatch()

  if (!f.category) return null

  const category = Object.values(categoryTree).find(c => c.name === f.category)
  if (!category || !category.subCategories || category.subCategories.length === 0) return null

  return (
    <div className="bg-white px-4 py-3 rounded-xl border border-gray-100 shadow-sm mb-6 flex items-center gap-4">
      <span className="text-sm font-bold text-gray-700 whitespace-nowrap">子分类:</span>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => dispatch(setSubCategory(undefined))}
          className={`px-3 py-1 text-sm rounded-full transition-colors ${
            !f.subCategoryId
              ? 'bg-tb-orange text-white shadow-md shadow-tb-orange/20'
              : 'bg-gray-50 text-gray-600 hover:bg-gray-100 hover:text-tb-orange'
          }`}
        >
          全部
        </button>
        {category.subCategories.map(sub => (
          <button
            key={sub.id}
            onClick={() => dispatch(setSubCategory(sub.id === f.subCategoryId ? undefined : sub.id))}
            className={`px-3 py-1 text-sm rounded-full transition-colors ${
              f.subCategoryId === sub.id
                ? 'bg-tb-orange text-white shadow-md shadow-tb-orange/20'
                : 'bg-gray-50 text-gray-600 hover:bg-gray-100 hover:text-tb-orange'
            }`}
          >
            {sub.name}
          </button>
        ))}
      </div>
    </div>
  )
}
