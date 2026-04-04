import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { clearCart } from './store'
import Navbar from './Navbar'

export default function Checkout() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const items = useSelector(s => s.cart.items)
  const [done, setDone] = useState(false)
  const subtotal = items.reduce((n, i) => n + i.price * i.quantity, 0)
  const shipping = subtotal > 50 ? 0 : 4.99
  const total = subtotal + shipping

  const { register, handleSubmit, formState: { errors } } = useForm()

  const field = (name, placeholder, rules, col = '') => (
    <div className={col}>
      <input
        placeholder={placeholder}
        className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 ${errors[name] ? 'border-rose-400 bg-rose-50' : 'border-gray-200 bg-gray-50'}`}
        {...register(name, rules)}
      />
      {errors[name] && <p className="mt-1 text-xs text-rose-500">{errors[name].message}</p>}
    </div>
  )

  const onSubmit = () => {
    setDone(true)
    dispatch(clearCart())
    setTimeout(() => navigate('/'), 3000)
  }

  if (items.length === 0 && !done) return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex flex-col items-center justify-center py-32">
        <p className="text-gray-600 mb-4">Nothing to checkout.</p>
        <Link to="/" className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl text-sm font-semibold">Browse products</Link>
      </div>
    </div>
  )

  if (done) return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex flex-col items-center justify-center py-32">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
          <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Order placed!</h2>
        <p className="text-gray-400 text-sm">Redirecting in 3 seconds…</p>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 py-8">
        <h2 className="text-lg font-semibold text-gray-800 mb-6">Checkout</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <h3 className="text-sm font-semibold text-gray-800 mb-4">Shipping</h3>
                <div className="grid grid-cols-2 gap-4">
                  {field('firstName', 'First name',   { required: 'Required' })}
                  {field('lastName',  'Last name',    { required: 'Required' })}
                  {field('email',     'Email',        { required: 'Required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' } }, 'col-span-2')}
                  {field('address',   'Address',      { required: 'Required' }, 'col-span-2')}
                  {field('city',      'City',         { required: 'Required' })}
                  {field('zip',       'ZIP code',     { required: 'Required', pattern: { value: /^\d{5}$/, message: 'Invalid ZIP' } })}
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <h3 className="text-sm font-semibold text-gray-800 mb-4">Payment</h3>
                <div className="grid grid-cols-2 gap-4">
                  {field('cardName',   'Cardholder name',    { required: 'Required' }, 'col-span-2')}
                  {field('cardNumber', '1234 5678 9012 3456', { required: 'Required', pattern: { value: /^\d{4}(\s?\d{4}){3}$/, message: 'Invalid card number' } }, 'col-span-2')}
                  {field('expiry',     'MM/YY',  { required: 'Required', pattern: { value: /^(0[1-9]|1[0-2])\/\d{2}$/, message: 'Use MM/YY' } })}
                  {field('cvv',        'CVV',    { required: 'Required', pattern: { value: /^\d{3,4}$/, message: 'Invalid CVV' } })}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm h-fit sticky top-20">
              <h3 className="font-semibold text-gray-800 mb-4">Summary</h3>
              <div className="space-y-3 max-h-52 overflow-y-auto mb-4">
                {items.map(item => (
                  <div key={item.id} className="flex items-center gap-3">
                    <img src={item.thumbnail} alt={item.title} className="w-10 h-10 object-contain bg-gray-50 rounded-lg p-1" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-gray-700 truncate">{item.title}</p>
                      <p className="text-xs text-gray-400">x{item.quantity}</p>
                    </div>
                    <p className="text-xs font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>
              <div className="border-t pt-4 space-y-2 text-sm text-gray-500">
                <div className="flex justify-between"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between"><span>Shipping</span><span>{shipping === 0 ? <span className="text-green-500">Free</span> : `$${shipping.toFixed(2)}`}</span></div>
                <div className="flex justify-between font-semibold text-gray-800 pt-1 border-t"><span>Total</span><span>${total.toFixed(2)}</span></div>
              </div>
              <button type="submit" className="mt-5 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-xl text-sm transition-colors">
                Place order · ${total.toFixed(2)}
              </button>
              <Link to="/cart" className="mt-3 block text-center text-sm text-gray-400 hover:text-indigo-600">Back to cart</Link>
            </div>
          </div>
        </form>
      </main>
    </div>
  )
}
