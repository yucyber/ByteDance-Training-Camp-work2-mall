
const colorMap: Record<string, string> = {
  '黑色': '#000000',
  '白色': '#FFFFFF',
  '蓝色': '#3B82F6',
  '红色': '#EF4444',
  '绿色': '#10B981',
  '灰色': '#6B7280',
  '米色': '#F5F5DC',
}

export function SpecSelector({ sizes, colors, value, onChange }: { sizes: string[]; colors: string[]; value?: { size?: string; color?: string }; onChange: (v: { size?: string; color?: string }) => void }) {
  return (
    <div className="space-y-6">
      {/* Sizes */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-bold text-gray-900">选择尺码</span>
          <span className="text-xs text-tb-orange font-medium hover:text-tb-orange-hover hover:underline cursor-pointer transition-colors">尺码指南</span>
        </div>
        <div className="flex flex-wrap gap-3">
          {sizes.map(s => (
            <button
              key={s}
              onClick={() => onChange({ ...value, size: s })}
              className={`min-w-[3.5rem] h-10 px-4 rounded-lg text-sm font-semibold transition-all duration-200 border-2 flex items-center justify-center ${value?.size === s
                ? 'border-tb-orange bg-tb-orange text-white shadow-lg shadow-tb-orange/30 scale-105'
                : 'border-gray-200 bg-white text-gray-700 hover:border-tb-orange/50 hover:text-tb-orange hover:shadow-sm'
                }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Colors */}
      <div>
        <span className="block text-sm font-bold text-gray-900 mb-3">选择颜色</span>
        <div className="flex flex-wrap gap-3">
          {colors.map(c => {
            const hex = colorMap[c]
            const isSelected = value?.color === c
            return (
              <button
                key={c}
                onClick={() => onChange({ ...value, color: c })}
                className={`group relative h-10 px-4 rounded-lg border-2 transition-all duration-200 flex items-center gap-2 ${isSelected
                  ? 'border-tb-orange bg-orange-50/50 text-tb-orange shadow-sm ring-1 ring-tb-orange/20'
                  : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                  }`}
              >
                {hex && (
                  <span
                    className={`w-4 h-4 rounded-full border border-black/10 shadow-sm ${isSelected ? 'scale-110' : 'group-hover:scale-110 transition-transform'}`}
                    style={{ backgroundColor: hex }}
                  />
                )}
                <span className={`text-sm font-medium ${isSelected ? 'font-bold' : ''}`}>{c}</span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
