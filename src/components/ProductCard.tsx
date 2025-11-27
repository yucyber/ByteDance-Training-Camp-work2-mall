import { Product } from '../store/productsSlice'
import { Link } from 'react-router-dom'
import { ShoppingCartOutlined } from '@ant-design/icons'

export function ProductCard({ p }: { p: Product }) {
  // Format price to separate integer and decimal
  const priceParts = p.price.toFixed(2).split('.')

  return (
    <Link to={`/product/${p.id}`} className="group block h-full">
      <div className="relative h-full bg-white rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 border border-transparent hover:border-tb-orange/20">
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-gray-100">
          <img
            alt={p.title}
            src={p.images[0]}
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
          {/* Hover Overlay - Find Similar */}
          <div className="absolute inset-x-0 bottom-0 bg-tb-orange/90 text-white text-center py-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300 text-sm font-medium">
            找相似
          </div>
        </div>

        {/* Content */}
        <div className="p-3">
          {/* Title */}
          <h3 className="text-sm font-normal text-gray-900 line-clamp-2 min-h-[2.5em] mb-1 group-hover:text-tb-orange transition-colors">
            {p.tags.includes('包邮') && <span className="inline-block px-1 bg-tb-orange text-white text-[10px] rounded mr-1 leading-4 align-middle">包邮</span>}
            {p.title}
          </h3>

          {/* Price & Sales */}
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-xs text-tb-orange font-bold">¥</span>
            <span className="text-xl font-bold text-tb-orange font-sans">{priceParts[0]}</span>
            <span className="text-xs text-tb-orange font-bold">.{priceParts[1]}</span>
            <span className="ml-auto text-xs text-gray-400">{p.sales > 10000 ? `${(p.sales / 10000).toFixed(1)}万+` : p.sales}人付款</span>
          </div>

          {/* Tags */}
          <div className="mt-2 flex flex-wrap gap-1">
            {p.tags.filter(t => t !== '包邮').slice(0, 2).map(t => (
              <span
                key={t}
                className="inline-flex items-center px-1 py-0.5 rounded border border-tb-orange/30 text-[10px] text-tb-orange"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Shop Name (Mock) */}
          <div className="mt-2 flex items-center justify-between">
            <span className="text-xs text-gray-400 underline decoration-gray-300">
              TB旗舰店
            </span>
            <ShoppingCartOutlined className="text-tb-orange opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </div>
      </div>
    </Link>
  )
}
