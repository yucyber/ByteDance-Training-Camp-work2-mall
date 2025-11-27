import { useParams } from 'react-router-dom'
import { useAppSelector } from '../store'
import { ImageGallery } from '../features/ImageGallery'
import { SpecSelector } from '../features/SpecSelector'
import { QuantitySelector } from '../features/QuantitySelector'
import { useState } from 'react'
import { AddToCartButton } from '../features/AddToCartButton'
import { Tag } from 'antd'
import { SafetyCertificateOutlined, CarOutlined } from '@ant-design/icons'

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()
  const p = useAppSelector(s => s.products.all.find(x => x.id === id))
  const [specs, setSpecs] = useState<{ size?: string; color?: string }>({})
  const [qty, setQty] = useState(1)

  if (!p) return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] text-gray-500">
      <div className="text-xl">未找到商品</div>
    </div>
  )

  // Format price
  const priceParts = p.price.toFixed(2).split('.')

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-16 pb-12">
      {/* Left Column: Image Gallery */}
      <div className="col-span-1 md:col-span-6 lg:col-span-7">
        <div className="sticky top-24">
          <ImageGallery images={p.images} />
        </div>
      </div>

      {/* Right Column: Product Info & Actions */}
      <div className="col-span-1 md:col-span-6 lg:col-span-5">
        <div className="space-y-10">
          {/* Title & Price */}
          <div className="border-b border-gray-100 pb-8">
            <div className="flex flex-wrap gap-2 mb-4">
              {p.tags.map(t => (
                <Tag key={t} className="mr-0 rounded-full px-3 py-1 border-transparent bg-tb-orange/10 text-tb-orange font-semibold text-xs">
                  {t}
                </Tag>
              ))}
            </div>
            <h1 className="text-3xl font-extrabold text-gray-900 mb-6 leading-tight tracking-tight">{p.title}</h1>

            {/* XL Style Price Block */}
            <div className="bg-orange-50/50 p-4 rounded-xl mb-6">
              <div className="flex items-baseline gap-1 text-tb-orange">
                <span className="text-2xl font-bold">¥</span>
                <span className="text-5xl font-bold font-sans">{priceParts[0]}</span>
                <span className="text-2xl font-bold">.{priceParts[1]}</span>
              </div>
              <div className="flex items-center gap-4 mt-2">
                <span className="text-sm text-gray-400 line-through">原价 ¥{(p.price * 1.2).toFixed(2)}</span>
                <span className="text-sm text-gray-500">月销 {p.sales}</span>
                <span className="text-sm text-gray-500">累计评价 {Math.floor(p.sales / 3)}</span>
              </div>
            </div>

            <p className="text-gray-600 leading-relaxed text-base font-normal">
              {p.desc}
            </p>
          </div>

          {/* Specs & Quantity */}
          <div className="space-y-8">
            <SpecSelector sizes={p.specs.sizes} colors={p.specs.colors} value={specs} onChange={setSpecs} />

            <div className="flex items-center gap-8 pt-4 border-t border-gray-50">
              <span className="text-sm font-bold text-gray-900">选择数量</span>
              <QuantitySelector value={qty} onChange={setQty} />
              <span className="text-sm text-gray-500">库存充足</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-4 space-y-4">
            <AddToCartButton productId={p.id} qty={qty} selectedSpecs={specs} />

            <div className="grid grid-cols-2 gap-4 text-xs text-gray-500 pt-6">
              <div className="flex items-center justify-center gap-2 p-3 bg-gray-50 rounded-lg">
                <CarOutlined className="text-lg text-tb-orange" />
                <span>全场满 ¥200 包邮</span>
              </div>
              <div className="flex items-center justify-center gap-2 p-3 bg-gray-50 rounded-lg">
                <SafetyCertificateOutlined className="text-lg text-tb-orange" />
                <span>30天无理由退换</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
