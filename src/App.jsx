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

export default function App() {
  const dispatch = useDispatch()

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      dispatch(setUser(u ? { uid: u.uid, email: u.email } : null))
    })
    return () => unsub()
  }, [dispatch])

  return (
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
}
