<<<<<<< HEAD
import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './firebase'
import { setUser } from './store'
import Login from './Login'
import Signup from './Signup'
import Forgot from './Forgot'
import Products from './Products'
import Cart from './Cart'
import Checkout from './Checkout'

function Guard({ children }) {
  const user = useSelector(s => s.auth.user)
  const location = useLocation()
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />
  return children
}
=======
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./store/store";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
>>>>>>> 439035315d9404f5244cce2f41fd1467408090a3

export default function App() {
  const dispatch = useDispatch()

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      dispatch(setUser(u ? { uid: u.uid, email: u.email } : null))
    })
    return () => unsub()
  }, [dispatch])

  return (
<<<<<<< HEAD
    <BrowserRouter>
      <Routes>
        <Route path="/login"  element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot" element={<Forgot />} />
        <Route path="/"        element={<Guard><Products /></Guard>} />
        <Route path="/cart"    element={<Guard><Cart /></Guard>} />
        <Route path="/checkout"element={<Guard><Checkout /></Guard>} />
        <Route path="*"        element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
=======
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
>>>>>>> 439035315d9404f5244cce2f41fd1467408090a3
}
