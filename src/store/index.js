import { configureStore } from '@reduxjs/toolkit'
import homeReducer from './slices/homeSlice'
import productDetailReducer from './slices/productDetailSlice'
import cartReducer from './slices/cartSlice'
import checkoutReducer from './slices/checkoutSlice'
import productsReducer from './slices/productsSlice'
import categoriesReducer from './slices/categoriesSlice'
import ordersReducer from './slices/ordersSlice'
import usersReducer from './slices/usersSlice'

export const store = configureStore({
  reducer: {
    home: homeReducer,
    productDetail: productDetailReducer,
    cart: cartReducer,
    checkout: checkoutReducer,
    products: productsReducer,
    categories: categoriesReducer,
    orders: ordersReducer,
    users: usersReducer,
  },
})
