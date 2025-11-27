import { useAppSelector } from '../store'

export function CategoryBanner() {
  const categoryName = useAppSelector(s => s.filter.category)
  const categoryTree = useAppSelector(s => s.categories.tree)

  // Find category object by name (since filter uses name)
  const category = Object.values(categoryTree).find(c => c.name === categoryName)

  if (!category) return null

  const { strategy, bannerImage, description, name } = category

  return (
    <div className="relative rounded-2xl overflow-hidden mb-6 bg-gray-100 min-h-[200px] shadow-sm group">
      {/* Background Image */}
      {bannerImage && (
        <img 
          src={bannerImage} 
          alt={name} 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      )}
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent flex flex-col justify-center px-8 md:px-12 text-white">
        <div className="transform transition-all duration-500 translate-y-0 opacity-100">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 flex items-center gap-3">
            {name}
            <span className="text-xs font-normal px-2 py-1 bg-tb-orange rounded text-white align-middle">
              {strategy === 'scene' ? '沉浸体验' : 
               strategy === 'seasonal' ? '当季热推' :
               strategy === 'tech-specs' ? '硬核科技' :
               strategy === 'origin-info' ? '产地直供' : '精选'}
            </span>
          </h2>
          <p className="text-lg text-gray-200 mb-6 max-w-md">{description}</p>
          
          {/* Strategy Specific Content */}
          <div className="flex flex-wrap gap-3">
            {strategy === 'scene' && (
              <>
                <span className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-sm"># 居家美学</span>
                <span className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-sm"># 舒适生活</span>
              </>
            )}
            {strategy === 'seasonal' && (
              <>
                <span className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-sm"># 2024早春</span>
                <span className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-sm"># 潮流穿搭</span>
              </>
            )}
            {strategy === 'tech-specs' && (
              <>
                <span className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-sm"># 性能怪兽</span>
                <span className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-sm"># 数码发烧</span>
              </>
            )}
            {strategy === 'origin-info' && (
              <>
                <span className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-sm"># 原产地认证</span>
                <span className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-sm"># 新鲜直达</span>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
