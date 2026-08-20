import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useParams, useNavigate } from 'react-router-dom'
import { Calendar, Clock, AlertCircle, Loader2 } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { getExpertById, createBooking } from '../services/databaseService'

export default function BookingPage() {
  const { expertId } = useParams()
  const navigate = useNavigate()
  const { user, profile } = useAuth()

  const [expert, setExpert] = useState(null)
  const [loadingExpert, setLoadingExpert] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [bookingComplete, setBookingComplete] = useState(false)

  const [formData, setFormData] = useState({
    date: '',
    time: '',
    cropType: '',
    problemDescription: '',
  })

  useEffect(() => {
    async function loadTargetExpert() {
      setLoadingExpert(true)
      try {
        const data = await getExpertById(expertId)
        setExpert(data)
      } catch (error) {
        console.error('Error fetching expert for booking:', error)
      } finally {
        setLoadingExpert(false)
      }
    }
    loadTargetExpert()
  }, [expertId])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const payload = {
        farmerId: user?.uid || 'guest-farmer',
        farmerName: profile?.fullName || user?.displayName || 'Farmer User',
        farmerEmail: user?.email || 'farmer@example.com',
        farmerPhone: profile?.phone || '',
        expertId: expert?.id || expertId || 'expert-1',
        expertName: expert?.name || 'Dr. Rajesh Kumar',
        expertSpecialization: expert?.specialization || 'Agriculture Specialist',
        fee: expert?.fee || '₹500',
        date: formData.date,
        timeSlot: formData.time,
        cropType: formData.cropType,
        problemDescription: formData.problemDescription,
        status: 'Pending',
      }
      await createBooking(payload)
      setBookingComplete(true)
    } catch (error) {
      console.error('Failed to create booking in Firestore:', error)
      alert('Could not complete booking. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (loadingExpert) {
    return (
      <div className="pt-32 pb-20 text-center flex flex-col items-center justify-center min-h-screen">
        <Loader2 className="animate-spin text-primary mb-4" size={40} />
        <p className="text-gray-600 font-medium">Loading consultation details...</p>
      </div>
    )
  }

  if (bookingComplete) {
    return (
      <div className="pt-24 pb-20 min-h-screen flex items-center">
        <div className="max-w-md mx-auto px-4 w-full">
          <motion.div
            className="card text-center"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <div className="text-6xl mb-4">✅</div>
            <h2 className="font-heading font-bold text-2xl text-gray-900 mb-2">
              Consultation Booked!
            </h2>
            <p className="text-gray-600 mb-6">
              Your consultation with {expert?.name} has been saved to the database.
            </p>

            <div className="bg-primary/10 p-4 rounded-lg mb-6 text-left">
              <p className="text-sm text-gray-600 mb-1">Expert</p>
              <p className="font-bold text-gray-900">{expert?.name}</p>
              <p className="text-sm text-gray-600 mt-3 mb-1">Date & Time</p>
              <p className="font-bold text-gray-900">{formData.date} at {formData.time}</p>
              <p className="text-sm text-gray-600 mt-3 mb-1">Crop Type</p>
              <p className="font-bold text-gray-900 capitalize">{formData.cropType}</p>
              <p className="text-sm text-gray-600 mt-3 mb-1">Amount</p>
              <p className="font-bold text-primary text-lg">{expert?.fee}</p>
            </div>

            <div className="space-y-3">
              <button onClick={() => navigate('/farmer-dashboard')} className="w-full btn-primary">
                View My Dashboard Bookings
              </button>
              <button onClick={() => navigate('/')} className="w-full btn-outline">
                Return Home
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    )
  }


  return (
    <div className="pt-24 pb-20">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="section-title">Book a Consultation</h1>
          <p className="section-subtitle">
            Schedule a session with {expert.name}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Form */}
          <motion.div
            className="md:col-span-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <form onSubmit={handleSubmit} className="card space-y-6">
              {/* Crop Type */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Crop Type*
                </label>
                <select
                  name="cropType"
                  value={formData.cropType}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-primary"
                >
                  <option value="">Select a crop</option>
                  <option value="rice">Rice</option>
                  <option value="wheat">Wheat</option>
                  <option value="cotton">Cotton</option>
                  <option value="corn">Corn</option>
                </select>
              </div>

              {/* Problem Description */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Describe Your Problem*
                </label>
                <textarea
                  name="problemDescription"
                  value={formData.problemDescription}
                  onChange={handleInputChange}
                  placeholder="Describe the symptoms you've observed in your crop..."
                  required
                  rows="4"
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-primary"
                ></textarea>
              </div>

              {/* Date */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <Calendar size={18} />
                  Preferred Date*
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-primary"
                />
              </div>

              {/* Time */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <Clock size={18} />
                  Preferred Time*
                </label>
                <select
                  name="time"
                  value={formData.time}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-primary"
                >
                  <option value="">Select a time slot</option>
                  <option value="09:00">09:00 AM</option>
                  <option value="10:00">10:00 AM</option>
                  <option value="11:00">11:00 AM</option>
                  <option value="02:00">02:00 PM</option>
                  <option value="03:00">03:00 PM</option>
                  <option value="04:00">04:00 PM</option>
                </select>
              </div>

              {/* Terms */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex gap-3">
                <AlertCircle className="text-blue-600 flex-shrink-0" size={20} />
                <p className="text-sm text-blue-800">
                  By booking this consultation, you agree to our terms and conditions. The expert will contact you via phone or video call at the scheduled time.
                </p>
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={submitting}
                className="w-full btn-primary flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {submitting ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    Saving Booking to Database...
                  </>
                ) : (
                  'Proceed to Confirm Booking'
                )}
              </motion.button>
            </form>
          </motion.div>

          {/* Summary */}
          <motion.div
            className="md:col-span-1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="card sticky top-24 space-y-4">
              <h3 className="font-heading font-bold text-lg text-gray-900">Booking Summary</h3>

              <div className="border-t pt-4">
                <p className="text-sm text-gray-600 mb-1">Expert</p>
                <p className="font-bold text-gray-900">{expert?.name || 'Selected Expert'}</p>
              </div>

              <div className="border-t pt-4">
                <p className="text-sm text-gray-600 mb-1">Specialization</p>
                <p className="font-semibold text-gray-900 text-sm">{expert?.specialization || 'Agriculture Consultant'}</p>
              </div>

              <div className="border-t pt-4">
                <p className="text-sm text-gray-600 mb-1">Consultation Fee</p>
                <p className="text-2xl font-bold text-primary">{expert.fee}</p>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                <p className="text-sm text-green-800">
                  <span className="font-bold">✓</span> Money-back guarantee if not satisfied
                </p>
              </div>

              <div className="bg-primary/5 rounded-lg p-3">
                <p className="text-xs text-gray-600">
                  💡 <span className="font-semibold">Tip:</span> Have photos of affected crops ready for reference during the consultation.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
