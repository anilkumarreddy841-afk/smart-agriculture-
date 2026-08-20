import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { Lock, Eye, EyeOff, ArrowLeft } from 'lucide-react'
import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { auth } from '../firebase'
import {
    confirmPasswordReset,
    verifyPasswordResetCode,
} from 'firebase/auth'

export default function ResetPassword() {
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirm, setShowConfirm] = useState(false)
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState(false)
    const [validToken, setValidToken] = useState(false)
    const [checking, setChecking] = useState(true)
    const navigate = useNavigate()

    // Get the reset token (oobCode) from the URL query params
    const oobCode = new URLSearchParams(window.location.search).get('oobCode')

    useEffect(() => {
        const verifyToken = async () => {
            if (!oobCode) {
                setError('Invalid or missing reset token. Please request a new password reset link.')
                setChecking(false)
                return
            }

            try {
                await verifyPasswordResetCode(auth, oobCode)
                setValidToken(true)
            } catch (err) {
                setError('This password reset link has expired or is invalid. Please request a new one.')
            } finally {
                setChecking(false)
            }
        }

        verifyToken()
    }, [oobCode])

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')

        if (password !== confirmPassword) {
            setError('Passwords do not match.')
            return
        }

        if (password.length < 6) {
            setError('Password must be at least 6 characters.')
            return
        }

        setLoading(true)

        try {
            await confirmPasswordReset(auth, oobCode, password)
            setSuccess(true)
            // Redirect to login after a short delay
            setTimeout(() => navigate('/login'), 3000)
        } catch (err) {
            setError(err.message || 'Failed to reset password. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    if (checking) {
        return (
            <div className="pt-24 pb-20 min-h-screen flex items-center">
                <div className="max-w-md mx-auto px-4 w-full">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                        <p className="text-gray-600">Verifying reset link...</p>
                    </div>
                </div>
            </div>
        )
    }

    if (success) {
        return (
            <div className="pt-24 pb-20 min-h-screen flex items-center">
                <div className="max-w-md mx-auto px-4 w-full">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="card text-center"
                    >
                        <div className="text-6xl mb-4">✅</div>
                        <h2 className="font-heading font-bold text-2xl text-gray-900 mb-2">
                            Password Reset Successful!
                        </h2>
                        <p className="text-gray-600 mb-6">
                            Your password has been updated. You can now log in with your new password.
                        </p>
                        <Link to="/login" className="btn-primary inline-block">
                            Go to Login
                        </Link>
                    </motion.div>
                </div>
            </div>
        )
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
                            Set New Password
                        </h1>
                        <p className="text-gray-600">
                            Enter your new password below
                        </p>
                    </div>

                    {/* Form Card */}
                    <div className="card">
                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-800 rounded-lg p-3 text-sm mb-4">
                                {error}
                            </div>
                        )}

                        {!validToken ? (
                            <div className="text-center py-8">
                                <p className="text-gray-600 mb-6">
                                    You can request a new password reset link from the forgot password page.
                                </p>
                                <Link to="/forgot-password" className="btn-primary inline-block">
                                    Request Reset Link
                                </Link>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Password */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                                        New Password*
                                    </label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-3 text-gray-400" size={20} />
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="••••••••"
                                            required
                                            className="w-full pl-10 pr-10 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-primary"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3 top-3 text-gray-400"
                                        >
                                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                        </button>
                                    </div>
                                </div>

                                {/* Confirm Password */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                                        Confirm New Password*
                                    </label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-3 text-gray-400" size={20} />
                                        <input
                                            type={showConfirm ? 'text' : 'password'}
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            placeholder="••••••••"
                                            required
                                            className="w-full pl-10 pr-10 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-primary"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowConfirm(!showConfirm)}
                                            className="absolute right-3 top-3 text-gray-400"
                                        >
                                            {showConfirm ? <EyeOff size={20} /> : <Eye size={20} />}
                                        </button>
                                    </div>
                                </div>

                                <motion.button
                                    type="submit"
                                    className="w-full btn-primary"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    disabled={loading}
                                >
                                    {loading ? 'Resetting...' : 'Reset Password'}
                                </motion.button>
                            </form>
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
