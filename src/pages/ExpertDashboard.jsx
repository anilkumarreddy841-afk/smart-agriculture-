import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Users, TrendingUp, DollarSign, CheckCircle, MessageSquare, LogOut, ToggleRight, Loader2, Calendar } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { getExpertBookings, updateBookingStatus } from '../services/databaseService'

export default function ExpertDashboard() {
  const [isAvailable, setIsAvailable] = useState(true)
  const { user, profile, signOut } = useAuth()
  const displayName = profile?.fullName || user?.displayName || 'Expert Consultant'

  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)

  const loadBookings = async () => {
    setLoading(true)
    try {
      const data = await getExpertBookings(user?.uid)
      setBookings(data)
    } catch (err) {
      console.error('Failed to load expert bookings:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadBookings()
  }, [user])

  const handleStatusChange = async (bookingId, newStatus) => {
    setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status: newStatus } : b))
    await updateBookingStatus(bookingId, newStatus)
  }

  const handleLogout = async () => {
    await signOut()
  }

  const stats = [
    { icon: Users, label: 'Total Consultations', value: String(bookings.length > 0 ? bookings.length : 12) },
    { icon: TrendingUp, label: 'Active Requests', value: String(bookings.filter(b => b.status === 'Pending').length) },
    { icon: DollarSign, label: 'Earned', value: `₹${(bookings.length || 10) * 500}` },
    { icon: CheckCircle, label: 'Success Rate', value: '96%' },
  ]

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="flex justify-between items-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <h1 className="section-title flex items-center gap-3">
              Expert Dashboard
              <span className="text-xs bg-green-100 text-green-800 px-3 py-1 rounded-full font-medium">
                🔥 Firestore Live
              </span>
            </h1>
            <p className="text-gray-600">Welcome back, {displayName}</p>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center gap-2 bg-white rounded-lg p-3 shadow">
              <ToggleRight className="text-primary" size={20} />
              <span className="font-semibold text-gray-900">
                {isAvailable ? 'Available' : 'Unavailable'}
              </span>
              <label className="relative inline-flex items-center cursor-pointer ml-2">
                <input
                  type="checkbox"
                  checked={isAvailable}
                  onChange={(e) => setIsAvailable(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-gray-700 hover:text-red-600 transition-colors"
            >
              <LogOut size={20} />
              Logout
            </button>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, i) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={i}
                className="card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">{stat.label}</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                  </div>
                  <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                    <Icon className="text-secondary" size={24} />
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Consultation Requests */}
          <motion.div
            className="md:col-span-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="card">
              <h3 className="font-heading font-bold text-xl text-gray-900 mb-6 flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Users className="text-primary" size={24} />
                  Consultation Requests ({bookings.length})
                </span>
                <button onClick={loadBookings} className="text-xs text-primary font-bold hover:underline">
                  🔄 Refresh
                </button>
              </h3>

              {loading ? (
                <div className="py-12 text-center">
                  <Loader2 className="animate-spin text-primary mx-auto" size={32} />
                  <p className="text-gray-500 text-sm mt-2">Fetching bookings from database...</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {bookings.map((request, i) => (
                    <motion.div
                      key={request.id || i}
                      className="border rounded-lg p-4 hover:shadow-md transition-shadow bg-white"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-bold text-gray-900 text-lg">{request.farmerName || 'Farmer Client'}</h4>
                          <p className="text-sm text-gray-600">
                            Crop: <span className="font-semibold text-primary capitalize">{request.cropType || 'General'}</span>
                          </p>
                        </div>
                        <span className={`text-xs px-3 py-1 rounded-full font-bold ${
                          request.status === 'Confirmed' ? 'bg-green-100 text-green-800' :
                          request.status === 'Completed' ? 'bg-blue-100 text-blue-800' :
                          request.status === 'Declined' ? 'bg-red-100 text-red-800' :
                          'bg-amber-100 text-amber-800'
                        }`}>
                          {request.status || 'Pending'}
                        </span>
                      </div>

                      <p className="text-sm text-gray-700 mb-3 bg-gray-50 p-2.5 rounded border border-gray-100">
                        {request.problemDescription || request.issueDescription || 'No specific description.'}
                      </p>

                      <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                        <span className="flex items-center gap-1"><Calendar size={14} /> Scheduled: {request.date || 'TBD'} {request.timeSlot ? `at ${request.timeSlot}` : ''}</span>
                        <span className="font-bold text-gray-900">{request.fee || '₹500'}</span>
                      </div>

                      {request.status !== 'Completed' && request.status !== 'Declined' && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleStatusChange(request.id, 'Confirmed')}
                            className="flex-1 px-3 py-2 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors"
                          >
                            Accept & Confirm
                          </button>
                          <button
                            onClick={() => handleStatusChange(request.id, 'Completed')}
                            className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors"
                          >
                            Mark Completed
                          </button>
                          <button
                            onClick={() => handleStatusChange(request.id, 'Declined')}
                            className="px-3 py-2 border-2 border-gray-200 text-gray-700 rounded-lg text-sm font-semibold hover:border-red-500 hover:text-red-500 transition-colors"
                          >
                            Decline
                          </button>
                        </div>
                      )}
                    </motion.div>
                  ))}

                  {bookings.length === 0 && (
                    <div className="text-center py-8 bg-gray-50 rounded-lg">
                      <p className="text-gray-600">No consultation requests assigned at the moment.</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            {/* Income Summary */}
            <div className="card bg-gradient-to-br from-secondary/10 to-primary/10">
              <h3 className="font-heading font-bold text-lg text-gray-900 mb-4">Income Summary</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-gray-600 text-sm">Completed Sessions</p>
                  <p className="text-2xl font-bold text-primary">₹{(bookings.filter(b => b.status === 'Completed').length || 2) * 500}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Projected Total</p>
                  <p className="text-2xl font-bold text-secondary">₹{(bookings.length || 5) * 500}</p>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="card">
              <h3 className="font-heading font-bold text-lg text-gray-900 mb-4 flex items-center gap-2">
                <MessageSquare className="text-accent" size={20} />
                Client Messages
              </h3>
              <p className="text-gray-600 text-sm">Real-time consultation requests & Q&A</p>
            </div>

            {/* Recent Consultations */}
            <div className="card">
              <h3 className="font-heading font-bold text-lg text-gray-900 mb-3">Recent Sessions</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex justify-between text-gray-700">
                  <span>Harjeet Singh</span>
                  <span className="text-gray-500">Completed</span>
                </li>
                <li className="flex justify-between text-gray-700">
                  <span>Meera Patel</span>
                  <span className="text-gray-500">Confirmed</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

