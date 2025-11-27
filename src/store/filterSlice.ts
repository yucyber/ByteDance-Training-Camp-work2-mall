import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export type SortBy = 'price' | 'sales'
export type Order = 'asc' | 'desc'

export interface FilterState {
  category?: string
  subCategoryId?: string
  priceMin?: number
  priceMax?: number
  sortBy?: SortBy
  order?: Order
  page: number
  pageSize: number
}

const initialState: FilterState = {
  page: 1,
  pageSize: 12,
}

const slice = createSlice({
  name: 'filter',
  initialState,
  reducers: {
    setCategory(state, action: PayloadAction<string | undefined>) {
      state.category = action.payload
      state.subCategoryId = undefined // Reset subcategory when category changes
      state.page = 1
    },
    setSubCategory(state, action: PayloadAction<string | undefined>) {
      state.subCategoryId = action.payload
      state.page = 1
    },
    setPriceMin(state, action: PayloadAction<number | undefined>) {
      state.priceMin = action.payload
      state.page = 1
    },
    setPriceMax(state, action: PayloadAction<number | undefined>) {
      state.priceMax = action.payload
      state.page = 1
    },
    setSort(state, action: PayloadAction<{ sortBy?: SortBy; order?: Order }>) {
      state.sortBy = action.payload.sortBy
      state.order = action.payload.order
      state.page = 1
    },
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload
    },
    setPageSize(state, action: PayloadAction<number>) {
      state.pageSize = action.payload
      state.page = 1
    },
    reset(state) {
      Object.assign(state, initialState)
    },
  },
})

export const {
  setCategory,
  setSubCategory,
  setPriceMin,
  setPriceMax,
  setSort,
  setPage,
  setPageSize,
  reset,
} = slice.actions
export default slice.reducer

