import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

/**
 * ProtectedRoute — wraps any route that requires authentication.
 *
 * Usage in App.jsx:
 *   <Route path="/dashboard/farmer" element={
 *     <ProtectedRoute>
 *       <FarmerDashboard />
 *     </ProtectedRoute>
 *   } />
 *
 * If the user is not authenticated, they are redirected to /login
 * (with the original destination stored in state so we can redirect
 * back after a successful login).
 */
export default function ProtectedRoute({ children }) {
    const { user, loading } = useAuth()
    const location = useLocation()

    if (loading) {
        // Show a simple loading spinner while we check auth state
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        )
    }

    if (!user) {
        // Redirect to login, preserving the intended destination
        return <Navigate to="/login" state={{ from: location }} replace />
    }

    return children
}
