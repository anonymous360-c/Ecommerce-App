import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { forgotPassword, clearError, clearResetSent } from './store'

export default function Forgot() {
  const dispatch = useDispatch()
  const { status, error, resetSent } = useSelector(s => s.auth)
  const { register, handleSubmit, formState: { errors } } = useForm()

  useEffect(() => { dispatch(clearError()); dispatch(clearResetSent()) }, [dispatch])

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <p className="text-3xl font-bold text-indigo-600">ecom</p>
          <h2 className="mt-3 text-xl font-semibold text-gray-800">Reset password</h2>
          <p className="mt-1 text-sm text-gray-500">We&apos;ll send a reset link to your email</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          {resetSent ? (
            <div className="text-center space-y-4">
              <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-7 h-7 text-green-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="font-medium text-gray-700">Check your inbox</p>
              <p className="text-sm text-gray-500">Reset link sent. Check spam if you don&apos;t see it.</p>
              <Link to="/login" className="inline-block text-sm text-indigo-600 font-medium hover:underline">Back to sign in</Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit(d => dispatch(forgotPassword(d)))} className="space-y-5">
              {error && <div className="bg-rose-50 border border-rose-200 text-rose-600 text-sm rounded-xl px-4 py-3">{error}</div>}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                <input type="email" placeholder="you@example.com"
                  className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 ${errors.email ? 'border-rose-400 bg-rose-50' : 'border-gray-200 bg-gray-50'}`}
                  {...register('email', { required: 'Required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' } })}
                />
                {errors.email && <p className="mt-1 text-xs text-rose-500">{errors.email.message}</p>}
              </div>
              <button type="submit" disabled={status === 'loading'}
                className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-semibold py-2.5 rounded-xl text-sm flex items-center justify-center gap-2">
                {status === 'loading' ? <><svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/></svg>Sending…</> : 'Send reset link'}
              </button>
              <p className="text-center text-sm text-gray-500">Remember it? <Link to="/login" className="text-indigo-600 font-medium hover:underline">Sign in</Link></p>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
