import { ShoppingCartOutlined, CameraOutlined } from '@ant-design/icons'
import { Link } from 'react-router-dom'
import { useAppSelector } from '../store'

export function Navbar() {
  const count = useAppSelector(s => s.cart.items.reduce((a, b) => a + b.qty, 0))

  return (
    <div className="flex flex-col w-full bg-white z-50">
      {/* Top Utility Bar */}
      <div className="bg-gray-100 text-xs text-gray-500 py-1.5 px-4 hidden sm:block">
        <div className="mx-auto max-w-[1200px] flex justify-between items-center">
          <div className="flex gap-4">
            <span className="text-tb-orange hover:cursor-pointer">亲，请登录</span>
            <span className="hover:text-tb-orange hover:cursor-pointer">免费注册</span>
            <span className="hover:text-tb-orange hover:cursor-pointer">手机逛寻龙</span>
          </div>
          <div className="flex gap-4">
            <span className="hover:text-tb-orange hover:cursor-pointer">我的寻龙</span>
            <span className="hover:text-tb-orange hover:cursor-pointer flex items-center gap-1">
              <ShoppingCartOutlined /> 购物车 {count}
            </span>
            <span className="hover:text-tb-orange hover:cursor-pointer">收藏夹</span>
            <span className="hover:text-tb-orange hover:cursor-pointer">商品分类</span>
            <span className="hover:text-tb-orange hover:cursor-pointer">卖家中心</span>
            <span className="hover:text-tb-orange hover:cursor-pointer">联系客服</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="mx-auto max-w-[1200px] w-full px-4 sm:px-0 py-6">
        <div className="flex items-center gap-12">
          {/* Logo */}
          <Link to="/" className="shrink-0 group">
            <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-tb-orange to-red-500 tracking-tighter">
              Xunlong<span className="text-2xl font-normal text-gray-700 ml-2 group-hover:text-tb-orange transition-colors">商城</span>
            </h1>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-[700px]">
            <div className="relative">
              <div className="flex border-2 border-tb-orange rounded-full overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center pl-4 bg-white">
                  <span className="text-sm font-bold text-gray-600 border-r border-gray-200 pr-3 mr-2 cursor-pointer hover:text-tb-orange">
                    宝贝
                  </span>
                </div>
                <input
                  type="text"
                  placeholder="搜索商品，发现更多优选"
                  className="flex-1 py-2.5 px-2 text-sm text-gray-900 outline-none placeholder:text-gray-400"
                />
                <div className="flex items-center pr-3">
                  <CameraOutlined className="text-gray-400 text-lg hover:text-tb-orange cursor-pointer" />
                </div>
                <button className="bg-gradient-to-r from-tb-orange to-red-500 text-white px-8 text-lg font-bold hover:shadow-lg transition-all duration-300">
                  搜索
                </button>
              </div>
            </div>
            {/* Search Tags */}
            <div className="flex gap-4 mt-2 text-xs text-gray-500 pl-4">
              <span className="text-tb-orange hover:cursor-pointer">新款连衣裙</span>
              <span className="hover:text-tb-orange hover:cursor-pointer">四件套</span>
              <span className="hover:text-tb-orange hover:cursor-pointer">潮流男装</span>
              <span className="text-tb-orange hover:cursor-pointer">时尚女鞋</span>
              <span className="hover:text-tb-orange hover:cursor-pointer">零食大礼包</span>
              <span className="hover:text-tb-orange hover:cursor-pointer">手机配件</span>
            </div>
          </div>

          {/* QR Code / App Link (Hidden on mobile) */}
          <div className="hidden lg:flex flex-col items-center p-2 border border-gray-100 bg-white rounded shadow-sm">
            <span className="text-tb-orange text-xs font-bold mb-1">手机寻龙</span>
            <div className="w-16 h-16 bg-gray-100 flex items-center justify-center text-gray-400 text-xs">
              二维码
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
