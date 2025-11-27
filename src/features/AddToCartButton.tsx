import { message } from 'antd'
import { useAppDispatch } from '../store'
import { addItem } from '../store/cartSlice'
import { ShoppingCartOutlined } from '@ant-design/icons'

export function AddToCartButton({ productId, qty, selectedSpecs }: { productId: string; qty: number; selectedSpecs?: { size?: string; color?: string } }) {
  const d = useAppDispatch()

  const handleAddToCart = () => {
    // 简单校验规格是否选择
    if (!selectedSpecs?.size || !selectedSpecs?.color) {
      message.warning('请先选择商品规格')
      return
    }

    d(addItem({ productId, qty, selectedSpecs }))
    message.success({
      content: '已成功加入购物车',
      style: { marginTop: '20vh' },
    })
  }

  return (
    <button
      onClick={handleAddToCart}
      className="group w-full relative flex items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-8 py-4 text-lg font-bold text-white shadow-xl shadow-indigo-200 transition-all duration-300 hover:shadow-indigo-300 active:scale-[0.98]"
    >
      <div className="absolute inset-0 bg-white/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <ShoppingCartOutlined className="text-xl transition-transform duration-300 group-hover:-translate-x-1" />
      <span className="relative">立即购买</span>
    </button>
  )
}
