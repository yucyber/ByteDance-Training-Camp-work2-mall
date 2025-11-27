import { lazy, Suspense } from 'react'
import { Layout } from './components/Layout'
import { Routes, Route } from 'react-router-dom'
import { LoadingOutlined } from '@ant-design/icons'

// Lazy load pages with named exports
const ProductListPage = lazy(() => import('./pages/ProductListPage').then(module => ({ default: module.ProductListPage })))
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage').then(module => ({ default: module.ProductDetailPage })))

function Loading() {
  return (
    <div className="flex justify-center items-center h-96">
      <LoadingOutlined className="text-4xl text-tb-orange spin" />
    </div>
  )
}

function App() {
  return (
    <Layout>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<ProductListPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
        </Routes>
      </Suspense>
    </Layout>
  )
}

export default App
