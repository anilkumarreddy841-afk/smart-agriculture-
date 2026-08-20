import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useParams, Link } from 'react-router-dom'
import { Star, MapPin, Award, Clock, DollarSign, Phone, Mail, Loader2 } from 'lucide-react'
import { getExpertById } from '../services/databaseService'

export default function ExpertProfile() {
  const { id } = useParams()
  const [expert, setExpert] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadExpert() {
      setLoading(true)
      try {
        const data = await getExpertById(id)
        setExpert(data)
      } catch (err) {
        console.error('Error loading expert details:', err)
      } finally {
        setLoading(false)
      }
    }
    loadExpert()
  }, [id])

  if (loading) {
    return (
      <div className="pt-32 pb-20 min-h-screen text-center flex flex-col items-center justify-center">
        <Loader2 className="animate-spin text-primary mb-4" size={40} />
        <p className="text-gray-600 font-medium">Fetching expert profile...</p>
      </div>
    )
  }

  if (!expert) {
    return (
      <div className="pt-32 pb-20 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Expert Not Found</h2>
        <Link to="/experts" className="btn-primary">Back to Experts</Link>
      </div>
    )
  }


  return (
    <div className="pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="grid md:grid-cols-3 gap-8 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Profile Image */}
          <div>
            <div className="relative inline-block w-full">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-lg blur opacity-30"></div>
              <img
                src={expert.image}
                alt={expert.name}
                className="relative w-full rounded-lg object-cover"
              />
            </div>

            {/* Book Button */}
            <Link to={`/booking/${id}`} className="w-full btn-primary mt-6 block text-center">
              Book Consultation
            </Link>
          </div>

          {/* Profile Info */}
          <div className="md:col-span-2 space-y-6">
            {/* Name & Rating */}
            <div>
              <h1 className="text-4xl font-heading font-bold text-gray-900 mb-2">
                {expert.name}
              </h1>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={i < Math.floor(expert.rating) ? 'text-accent' : 'text-gray-300'}
                      size={20}
                      fill="currentColor"
                    />
                  ))}
                </div>
                <span className="font-bold text-lg">{expert.rating}</span>
                <span className="text-gray-600">({expert.reviews} reviews)</span>
              </div>
            </div>

            {/* Qualifications */}
            <div className="card">
              <h3 className="font-heading font-bold text-lg text-gray-900 mb-3">Qualifications</h3>
              <div className="space-y-2">
                <div className="flex items-start gap-3">
                  <Award className="text-primary mt-1" size={20} />
                  <div>
                    <p className="font-semibold text-gray-900">{expert.qualification}</p>
                    <p className="text-gray-600 text-sm">Primary Qualification</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Award className="text-primary mt-1" size={20} />
                  <div>
                    <p className="font-semibold text-gray-900">{expert.specialization}</p>
                    <p className="text-gray-600 text-sm">Specialization</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="card text-center">
                <p className="text-3xl font-bold text-primary">{expert.experience}</p>
                <p className="text-sm text-gray-600">Experience</p>
              </div>
              <div className="card text-center">
                <p className="text-3xl font-bold text-secondary">{expert.consultations}</p>
                <p className="text-sm text-gray-600">Consultations</p>
              </div>
              <div className="card text-center">
                <p className="text-3xl font-bold text-accent">{expert.successRate}%</p>
                <p className="text-sm text-gray-600">Success Rate</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Details Grid */}
        <motion.div
          className="grid md:grid-cols-2 gap-8 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* About */}
          <div className="card">
            <h3 className="font-heading font-bold text-lg text-gray-900 mb-4">About</h3>
            <p className="text-gray-700 leading-relaxed">{expert.bio}</p>
          </div>

          {/* Contact Info */}
          <div className="card">
            <h3 className="font-heading font-bold text-lg text-gray-900 mb-4">Contact Information</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <MapPin className="text-primary" size={20} />
                <div>
                  <p className="text-sm text-gray-600">Location</p>
                  <p className="font-semibold text-gray-900">{expert.location}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="text-primary" size={20} />
                <div>
                  <p className="text-sm text-gray-600">Phone (During consultation)</p>
                  <p className="font-semibold text-gray-900">+91 98765 43210</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="text-primary" size={20} />
                <div>
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="font-semibold text-gray-900">expert@farmersmarket.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Availability */}
          <div className="card">
            <h3 className="font-heading font-bold text-lg text-gray-900 mb-4">Availability</h3>
            <div className="space-y-2">
              {(expert.availability || ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']).map((day, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-primary">✓</span>
                  <span className="text-gray-700">{day}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing & Response */}
          <div className="card bg-primary/5">
            <h3 className="font-heading font-bold text-lg text-gray-900 mb-4">Consultation Details</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <DollarSign className="text-primary" size={20} />
                <div>
                  <p className="text-sm text-gray-600">Consultation Fee</p>
                  <p className="font-bold text-lg text-primary">{expert.fee}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="text-primary" size={20} />
                <div>
                  <p className="text-sm text-gray-600">Average Response Time</p>
                  <p className="font-semibold text-gray-900">{expert.responseTime}</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center card bg-gradient-to-r from-primary to-secondary text-white"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h3 className="font-heading font-bold text-2xl mb-4">Ready to Get Expert Help?</h3>
          <p className="mb-6 text-lg">Schedule a consultation and get professional guidance for your crops</p>
          <Link to={`/booking/${id}`} className="inline-block bg-white text-primary px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors">
            Book Consultation Now
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
