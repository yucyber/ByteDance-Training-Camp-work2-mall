import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface SelectedSpecs {
  size?: string
  color?: string
}

export interface CartItem {
  productId: string
  qty: number
  selectedSpecs?: SelectedSpecs
}

export interface CartState {
  items: CartItem[]
}

const initialState: CartState = {
  items: [],
}

const slice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<CartItem>) {
      const i = state.items.findIndex(
        x => x.productId === action.payload.productId &&
          x.selectedSpecs?.size === action.payload.selectedSpecs?.size &&
          x.selectedSpecs?.color === action.payload.selectedSpecs?.color
      )
      if (i >= 0) state.items[i].qty += action.payload.qty
      else state.items.push(action.payload)
    },
    removeItem(state, action: PayloadAction<{ productId: string }>) {
      state.items = state.items.filter(x => x.productId !== action.payload.productId)
    },
    updateQty(state, action: PayloadAction<{ productId: string; qty: number }>) {
      const item = state.items.find(x => x.productId === action.payload.productId)
      if (!item) return
      item.qty = Math.max(1, action.payload.qty)
    },
    clear(state) {
      state.items = []
    },
  },
})

export const { addItem, removeItem, updateQty, clear } = slice.actions
export default slice.reducer

