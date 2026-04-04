import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { removeFromCart, increaseQty, decreaseQty, clearCart } from './store'
import Navbar from './Navbar'

export default function Cart() {
  const dispatch = useDispatch()
  const items = useSelector(s => s.cart.items)
  const subtotal = items.reduce((n, i) => n + i.price * i.quantity, 0)
  const shipping = subtotal > 0 ? (subtotal > 50 ? 0 : 4.99) : 0
  const total = subtotal + shipping

  if (items.length === 0) return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex flex-col items-center justify-center py-32">
        <p className="text-xl font-semibold text-gray-700 mb-2">Your cart is empty</p>
        <Link to="/" className="mt-4 bg-indigo-600 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-700">Browse products</Link>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold text-gray-800">Cart ({items.reduce((n, i) => n + i.quantity, 0)} items)</h2>
          <button onClick={() => dispatch(clearCart())} className="text-xs text-rose-400 border border-rose-200 px-3 py-1.5 rounded-lg hover:text-rose-600">Clear cart</button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-3">
            {items.map(item => (
              <div key={item.id} className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-4 shadow-sm">
                <div className="w-20 h-20 bg-gray-50 rounded-xl flex items-center justify-center shrink-0">
                  <img src={item.thumbnail} alt={item.title} className="w-full h-full object-contain p-1" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-xs text-indigo-500 uppercase font-medium">{item.category}</span>
                  <p className="text-sm font-semibold text-gray-800 truncate">{item.title}</p>
                  <p className="text-sm font-bold text-gray-900 mt-0.5">${item.price.toFixed(2)}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button onClick={() => dispatch(decreaseQty(item.id))} className="w-7 h-7 rounded-lg bg-gray-100 hover:bg-gray-200 font-bold text-gray-700 flex items-center justify-center">-</button>
                  <span className="text-sm font-semibold w-5 text-center">{item.quantity}</span>
                  <button onClick={() => dispatch(increaseQty(item.id))} className="w-7 h-7 rounded-lg bg-indigo-600 hover:bg-indigo-700 font-bold text-white flex items-center justify-center">+</button>
                </div>
                <div className="text-right shrink-0 w-20">
                  <p className="text-sm font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                  <button onClick={() => dispatch(removeFromCart(item.id))} className="text-xs text-rose-400 hover:text-rose-600 mt-1">Remove</button>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm h-fit sticky top-20">
            <h3 className="font-semibold text-gray-800 mb-4">Order summary</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex justify-between"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between"><span>Shipping</span><span>{shipping === 0 ? <span className="text-green-500">Free</span> : `$${shipping.toFixed(2)}`}</span></div>
              {shipping > 0 && <p className="text-xs text-gray-400">Add ${(50 - subtotal).toFixed(2)} more for free shipping</p>}
              <div className="border-t pt-2 flex justify-between font-semibold text-gray-800"><span>Total</span><span>${total.toFixed(2)}</span></div>
            </div>
            <Link to="/checkout" className="mt-5 block w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-xl text-sm text-center transition-colors">
              Proceed to checkout
            </Link>
            <Link to="/" className="mt-3 block text-center text-sm text-gray-400 hover:text-indigo-600">Continue shopping</Link>
          </div>
        </div>
      </main>
    </div>
  )
}
