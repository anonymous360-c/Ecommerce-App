import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts, addToCart, increaseQty, decreaseQty } from './store'
import Navbar from './Navbar'

function Card({ p }) {
  const dispatch = useDispatch()
  const inCart = useSelector(s => s.cart.items.find(i => i.id === p.id))
  const stars = Math.round(p.rating)

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col overflow-hidden">
      <div className="relative bg-gray-50 h-44 flex items-center justify-center p-3">
        <img src={p.thumbnail} alt={p.title} className="h-full w-full object-contain" loading="lazy" />
        {p.discountPercentage > 10 && (
          <span className="absolute top-2 left-2 bg-rose-500 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
            -{Math.round(p.discountPercentage)}%
          </span>
        )}
      </div>
      <div className="p-3 flex flex-col flex-1">
        <span className="text-xs text-indigo-500 font-medium uppercase tracking-wide mb-1">{p.category}</span>
        <p className="text-sm font-semibold text-gray-800 line-clamp-2 mb-1">{p.title}</p>
        <div className="flex gap-0.5 mb-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <svg key={i} className={`w-3 h-3 ${i < stars ? 'text-amber-400' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118L10 15.347l-3.35 2.434c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.664 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69L9.049 2.927z" />
            </svg>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between">
          <span className="font-bold text-gray-900">${p.price.toFixed(2)}</span>
          {inCart ? (
            <div className="flex items-center gap-1.5">
              <button onClick={() => dispatch(decreaseQty(p.id))} className="w-7 h-7 rounded-lg bg-gray-100 hover:bg-gray-200 font-bold text-gray-700 flex items-center justify-center">-</button>
              <span className="text-sm font-semibold w-4 text-center">{inCart.quantity}</span>
              <button onClick={() => dispatch(increaseQty(p.id))} className="w-7 h-7 rounded-lg bg-indigo-600 hover:bg-indigo-700 font-bold text-white flex items-center justify-center">+</button>
            </div>
          ) : (
            <button onClick={() => dispatch(addToCart(p))} className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors">
              Add to cart
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Products() {
  const dispatch = useDispatch()
  const { items, status, error, search } = useSelector(s => s.products)

  useEffect(() => { if (status === 'idle') dispatch(fetchProducts()) }, [status, dispatch])

  const filtered = items.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar showSearch />
      <main className="max-w-6xl mx-auto px-4 py-8">
        {status === 'loading' && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 animate-pulse">
                <div className="h-44 bg-gray-100 rounded-t-2xl" />
                <div className="p-3 space-y-2">
                  <div className="h-3 bg-gray-100 rounded w-1/3" />
                  <div className="h-4 bg-gray-100 rounded w-3/4" />
                  <div className="h-8 bg-gray-100 rounded mt-3" />
                </div>
              </div>
            ))}
          </div>
        )}
        {status === 'failed' && (
          <div className="text-center py-20">
            <p className="text-rose-500 mb-4">{error}</p>
            <button onClick={() => dispatch(fetchProducts())} className="bg-indigo-600 text-white px-5 py-2 rounded-xl text-sm">Retry</button>
          </div>
        )}
        {status === 'succeeded' && filtered.length === 0 && (
          <p className="text-center text-gray-400 py-20">No products found for &quot;{search}&quot;</p>
        )}
        {status === 'succeeded' && filtered.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filtered.map(p => <Card key={p.id} p={p} />)}
          </div>
        )}
      </main>
    </div>
  )
}
