import { UserOutlined } from '@ant-design/icons'
import { useState, useEffect } from 'react'

const banners = [
  { id: 1, color: 'bg-gradient-to-r from-pink-500 to-rose-500', title: '大牌狂欢季', subtitle: '满300减30' },
  { id: 2, color: 'bg-gradient-to-r from-purple-500 to-indigo-500', title: '数码科技节', subtitle: '至高24期免息' },
  { id: 3, color: 'bg-gradient-to-r from-orange-400 to-red-500', title: '美味零食日', subtitle: '第二件半价' },
]

export function HeroSection() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(c => (c + 1) % banners.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="grid grid-cols-12 gap-4 h-[320px] mb-8">
      {/* Carousel */}
      <div className="col-span-12 lg:col-span-8 relative rounded-2xl overflow-hidden shadow-sm group">
        {banners.map((b, i) => (
          <div
            key={b.id}
            className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${i === current ? 'opacity-100' : 'opacity-0'
              } ${b.color} flex flex-col justify-center px-12`}
          >
            <h2 className="text-4xl font-bold text-white mb-4 tracking-tight drop-shadow-md">
              {b.title}
            </h2>
            <p className="text-xl text-white/90 font-medium bg-white/20 backdrop-blur-sm inline-block px-4 py-1 rounded-full w-max">
              {b.subtitle}
            </p>
            <button className="mt-8 bg-white text-gray-900 px-8 py-3 rounded-full font-bold w-max hover:bg-gray-50 transition-colors shadow-lg">
              立即抢购
            </button>
          </div>
        ))}

        {/* Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {banners.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2 h-2 rounded-full transition-all ${i === current ? 'w-6 bg-white' : 'bg-white/50 hover:bg-white/80'
                }`}
            />
          ))}
        </div>
      </div>

      {/* User Card & Promo */}
      <div className="hidden lg:flex col-span-4 flex-col gap-4">
        {/* User Info */}
        <div className="flex-1 bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 rounded-full bg-gray-100 mb-4 flex items-center justify-center border-2 border-white shadow-md">
            <UserOutlined className="text-2xl text-gray-400" />
          </div>
          <p className="text-gray-900 font-bold mb-1">Hi! 你好</p>
          <div className="flex gap-2 mt-4 w-full px-4">
            <button className="flex-1 bg-tb-orange text-white text-sm font-bold py-2 rounded-full hover:bg-tb-orange-hover transition-colors">登录</button>
            <button className="flex-1 bg-orange-50 text-tb-orange text-sm font-bold py-2 rounded-full hover:bg-orange-100 transition-colors">注册</button>
          </div>
          <button className="mt-4 text-xs text-gray-500 bg-gray-50 px-3 py-1 rounded-full hover:bg-gray-100 transition-colors">
            开店权益
          </button>
        </div>

        {/* Quick Promo */}
        <div className="h-1/3 bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center justify-between group cursor-pointer hover:border-tb-orange/30 transition-colors">
          <div>
            <span className="block text-sm font-bold text-gray-900 mb-1">
              <span className="text-tb-orange">淘宝</span>头条
            </span>
            <p className="text-xs text-gray-500 group-hover:text-tb-orange transition-colors">
              最新潮流穿搭指南发布...
            </p>
          </div>
          <div className="w-12 h-12 bg-gray-100 rounded-lg overflow-hidden">
            {/* Placeholder for promo img */}
            <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300"></div>
          </div>
        </div>
      </div>
    </div>
  )
}
