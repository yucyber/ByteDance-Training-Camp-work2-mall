import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { CategoryTree } from '../types/category'

export interface CategoriesState {
  tree: CategoryTree
  loading: boolean
}

const initialState: CategoriesState = {
  tree: {},
  loading: false,
}

const slice = createSlice({
  name: 'categories',
  initialState,
  reducers: {
    setCategories(state, action: PayloadAction<CategoryTree>) {
      state.tree = action.payload
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload
    },
  },
})

export const { setCategories, setLoading } = slice.actions
export default slice.reducer
