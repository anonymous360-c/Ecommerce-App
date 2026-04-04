import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { logoutUser, setSearch } from './store'

export default function Navbar({ showSearch }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const search = useSelector(s => s.products.search)
  const cartCount = useSelector(s => s.cart.items.reduce((n, i) => n + i.quantity, 0))
  const user = useSelector(s => s.auth.user)

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
        <Link to="/" className="text-lg font-bold text-indigo-600 shrink-0">ecom</Link>

        {showSearch && (
          <input
            type="text"
            value={search}
            onChange={e => dispatch(setSearch(e.target.value))}
            placeholder="Search products..."
            className="flex-1 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-gray-50"
          />
        )}

        <div className="ml-auto flex items-center gap-3">
          <Link to="/cart" className="relative p-2 rounded-xl hover:bg-gray-100">
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-2.3 2.3c-.6.6-.2 1.7.7 1.7H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-xs font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
          {user && (
            <>
              <span className="text-sm text-gray-500 hidden sm:block">{user.email}</span>
              <button
                onClick={() => { dispatch(logoutUser()); navigate('/login') }}
                className="text-xs border border-gray-200 px-3 py-1.5 rounded-lg text-gray-400 hover:text-rose-500 hover:border-rose-200 transition-colors"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
