import { configureStore } from '@reduxjs/toolkit'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail, signOut } from 'firebase/auth'
import { auth } from './firebase'

export const fetchProducts = createAsyncThunk('products/fetch', async (_, { rejectWithValue }) => {
  try {
    const res = await fetch('https://dummyjson.com/products')
    const data = await res.json()
    return data.products
  } catch (err) {
    return rejectWithValue(err.message)
  }
})

const productsSlice = createSlice({
  name: 'products',
  initialState: { items: [], status: 'idle', error: null, search: '' },
  reducers: {
    setSearch: (state, action) => { state.search = action.payload },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending,   (state) => { state.status = 'loading' })
      .addCase(fetchProducts.fulfilled, (state, action) => { state.status = 'succeeded'; state.items = action.payload })
      .addCase(fetchProducts.rejected,  (state, action) => { state.status = 'failed'; state.error = action.payload })
  },
})

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    addToCart: (state, action) => {
      const existing = state.items.find(i => i.id === action.payload.id)
      if (existing) existing.quantity += 1
      else state.items.push({ ...action.payload, quantity: 1 })
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(i => i.id !== action.payload)
    },
    increaseQty: (state, action) => {
      const item = state.items.find(i => i.id === action.payload)
      if (item) item.quantity += 1
    },
    decreaseQty: (state, action) => {
      const item = state.items.find(i => i.id === action.payload)
      if (item) {
        if (item.quantity === 1) state.items = state.items.filter(i => i.id !== action.payload)
        else item.quantity -= 1
      }
    },
    clearCart: (state) => { state.items = [] },
  },
})

export const signupUser = createAsyncThunk('auth/signup', async ({ email, password }, { rejectWithValue }) => {
  try {
    const cred = await createUserWithEmailAndPassword(auth, email, password)
    return { uid: cred.user.uid, email: cred.user.email }
  } catch (err) { return rejectWithValue(err.message) }
})

export const loginUser = createAsyncThunk('auth/login', async ({ email, password }, { rejectWithValue }) => {
  try {
    const cred = await signInWithEmailAndPassword(auth, email, password)
    return { uid: cred.user.uid, email: cred.user.email }
  } catch (err) { return rejectWithValue(err.message) }
})

export const forgotPassword = createAsyncThunk('auth/forgot', async ({ email }, { rejectWithValue }) => {
  try {
    await sendPasswordResetEmail(auth, email)
    return email
  } catch (err) { return rejectWithValue(err.message) }
})

export const logoutUser = createAsyncThunk('auth/logout', async () => { await signOut(auth) })

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null, status: 'idle', error: null, resetSent: false },
  reducers: {
    setUser:       (state, action) => { state.user = action.payload },
    clearError:    (state) => { state.error = null },
    clearResetSent:(state) => { state.resetSent = false },
  },
  extraReducers: (builder) => {
    builder
      .addCase(signupUser.pending,   (state) => { state.status = 'loading'; state.error = null })
      .addCase(signupUser.fulfilled, (state, action) => { state.status = 'succeeded'; state.user = action.payload })
      .addCase(signupUser.rejected,  (state, action) => { state.status = 'failed'; state.error = action.payload })
      .addCase(loginUser.pending,    (state) => { state.status = 'loading'; state.error = null })
      .addCase(loginUser.fulfilled,  (state, action) => { state.status = 'succeeded'; state.user = action.payload })
      .addCase(loginUser.rejected,   (state, action) => { state.status = 'failed'; state.error = action.payload })
      .addCase(forgotPassword.pending,   (state) => { state.status = 'loading'; state.error = null; state.resetSent = false })
      .addCase(forgotPassword.fulfilled, (state) => { state.status = 'succeeded'; state.resetSent = true })
      .addCase(forgotPassword.rejected,  (state, action) => { state.status = 'failed'; state.error = action.payload })
      .addCase(logoutUser.fulfilled, (state) => { state.user = null; state.status = 'idle' })
  },
})

export const { setSearch } = productsSlice.actions
export const { addToCart, removeFromCart, increaseQty, decreaseQty, clearCart } = cartSlice.actions
export const { setUser, clearError, clearResetSent } = authSlice.actions

export const store = configureStore({
  reducer: {
    products: productsSlice.reducer,
    cart:     cartSlice.reducer,
    auth:     authSlice.reducer,
  },
})
