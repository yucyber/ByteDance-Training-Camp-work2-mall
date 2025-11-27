import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface Product {
  id: string
  title: string
  desc: string
  price: number
  sales: number
  tags: string[]
  category: string
  subCategoryId?: string
  images: string[]
  specs: { sizes: string[]; colors: string[] }
  stock: number
}

export interface ProductsState {
  all: Product[]
  loading: boolean
}

const initialState: ProductsState = {
  all: [],
  loading: false,
}

const slice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts(state, action: PayloadAction<Product[]>) {
      state.all = action.payload
    },
  },
})

export const { setProducts } = slice.actions
export default slice.reducer

