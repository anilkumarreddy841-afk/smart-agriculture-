import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Mail, ArrowLeft } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { resetPassword } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const { error: resetError } = await resetPassword(email)

    if (resetError) {
      setError(resetError.message || 'Failed to send reset email. Please try again.')
    } else {
      setSubmitted(true)
    }
    setLoading(false)
  }

  return (
    <div className="pt-24 pb-20 min-h-screen flex items-center">
      <div className="max-w-md mx-auto px-4 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-block text-5xl mb-4">🔐</div>
            <h1 className="font-heading font-bold text-3xl text-gray-900 mb-2">
              Reset Password
            </h1>
            <p className="text-gray-600">
              Enter your email to receive reset instructions
            </p>
          </div>

          {/* Form Card */}
          <div className="card">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Error Message */}
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-800 rounded-lg p-3 text-sm">
                    {error}
                  </div>
                )}

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Email Address*
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 text-gray-400" size={20} />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      required
                      className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-primary"
                    />
                  </div>
                  <p className="text-sm text-gray-600 mt-2">
                    We'll send you instructions to reset your password
                  </p>
                </div>

                <motion.button
                  type="submit"
                  className="w-full btn-primary"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={loading}
                >
                  {loading ? 'Sending...' : 'Send Reset Link'}
                </motion.button>
              </form>
            ) : (
              <div className="text-center py-8 space-y-4">
                <div className="text-6xl mb-4">✅</div>
                <h2 className="font-heading font-bold text-2xl text-gray-900">Check Your Email</h2>
                <p className="text-gray-600">
                  We've sent a password reset link to<br />
                  <span className="font-semibold text-gray-900">{email}</span>
                </p>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-blue-800">
                    💡 If you don't see the email, check your spam folder
                  </p>
                </div>
              </div>
            )}

            {/* Back to Login */}
            <div className="mt-6 border-t pt-6 text-center">
              <Link to="/login" className="flex items-center justify-center gap-2 text-primary hover:underline font-medium">
                <ArrowLeft size={18} />
                Back to Sign In
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
