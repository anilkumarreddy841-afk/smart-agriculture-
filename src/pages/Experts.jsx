import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Star, MapPin, Award, Search, Loader2 } from 'lucide-react'
import { getExperts } from '../services/databaseService'

export default function Experts() {
  const [allExperts, setAllExperts] = useState([])
  const [filteredExperts, setFilteredExperts] = useState([])
  const [selectedFilter, setSelectedFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchExpertsData() {
      setLoading(true)
      try {
        const data = await getExperts()
        setAllExperts(data)
        setFilteredExperts(data)
      } catch (error) {
        console.error('Failed to load experts:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchExpertsData()
  }, [])

  const categories = [
    { id: 'all', label: 'All Experts', count: allExperts.length },
    { id: 'cereals', label: 'Cereals', count: allExperts.filter(e => e.category === 'cereals').length },
    { id: 'vegetables', label: 'Vegetables', count: allExperts.filter(e => e.category === 'vegetables').length },
    { id: 'fruits', label: 'Fruits', count: allExperts.filter(e => e.category === 'fruits').length },
    { id: 'pests', label: 'Pest Management', count: allExperts.filter(e => e.category === 'pests').length },
    { id: 'soil', label: 'Soil Management', count: allExperts.filter(e => e.category === 'soil').length },
    { id: 'organic', label: 'Organic Farming', count: allExperts.filter(e => e.category === 'organic').length },
  ]

  const handleFilterChange = (category) => {
    setSelectedFilter(category)
    let filtered = category === 'all' ? allExperts : allExperts.filter(e => e.category === category)
    if (searchTerm) {
      filtered = filtered.filter(
        e =>
          e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (e.specialization && e.specialization.toLowerCase().includes(searchTerm.toLowerCase())) ||
          (e.location && e.location.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    }
    setFilteredExperts(filtered)
  }

  const handleSearch = (value) => {
    setSearchTerm(value)
    let filtered = selectedFilter === 'all' ? allExperts : allExperts.filter(e => e.category === selectedFilter)
    if (value) {
      filtered = filtered.filter(
        e =>
          e.name.toLowerCase().includes(value.toLowerCase()) ||
          (e.specialization && e.specialization.toLowerCase().includes(value.toLowerCase())) ||
          (e.location && e.location.toLowerCase().includes(value.toLowerCase()))
      )
    }
    setFilteredExperts(filtered)
  }

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="section-title">Find Expert Consultants</h1>
          <p className="section-subtitle max-w-2xl mx-auto">
            Browse our network of verified agricultural experts and book consultations
          </p>
        </motion.div>

        {/* Search & Filters */}
        <div className="mb-12 space-y-4">
          {/* Search Bar */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Search className="absolute left-4 top-4 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search by name, specialization, or location..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-primary transition-colors"
            />
          </motion.div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2 md:gap-3">
            {categories.map((cat) => (
              <motion.button
                key={cat.id}
                onClick={() => handleFilterChange(cat.id)}
                className={`px-4 py-2 rounded-full font-semibold transition-all ${
                  selectedFilter === cat.id
                    ? 'bg-primary text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {cat.label}
                <span className={`ml-2 ${selectedFilter === cat.id ? 'text-white' : 'text-gray-600'}`}>
                  ({cat.count})
                </span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-8 flex justify-between items-center">
          <p className="text-gray-600">
            Showing <span className="font-bold text-primary">{filteredExperts.length}</span> expert{filteredExperts.length !== 1 ? 's' : ''}
          </p>
          <span className="text-xs bg-green-100 text-green-800 px-3 py-1 rounded-full font-medium">
            🔥 Live Firestore Data
          </span>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="py-20 text-center flex flex-col items-center justify-center">
            <Loader2 className="animate-spin text-primary mb-4" size={40} />
            <p className="text-gray-600 font-medium">Loading verified experts from database...</p>
          </div>
        ) : (
          /* Experts Grid */
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {filteredExperts.map((expert, index) => (
              <motion.div
                key={expert.id}
                className="card overflow-hidden hover:shadow-lg group"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -5 }}
              >
                {/* Image */}
                <div className="relative mb-4 -mx-6 -mt-6 h-48 overflow-hidden rounded-b-lg">
                  <img
                    src={expert.image}
                    alt={expert.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                  />

                  {/* Availability Badge */}
                  <div className={`absolute top-3 right-3 px-3 py-1 rounded-full font-semibold text-sm ${
                    expert.available !== false
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-500 text-white'
                  }`}>
                    {expert.available !== false ? '✓ Available' : 'Busy'}
                  </div>

                  {/* Rating */}
                  <div className="absolute bottom-3 left-3 bg-white rounded-full px-3 py-1 flex items-center gap-1">
                    <Star className="text-accent" size={16} fill="currentColor" />
                    <span className="font-bold text-sm text-gray-900">{expert.rating || '4.8'}</span>
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-heading font-bold text-lg text-gray-900 mb-1">
                  {expert.name}
                </h3>

                <div className="flex items-center gap-1 text-primary text-sm mb-3">
                  <Award size={16} />
                  <span className="font-medium">{expert.qualification}</span>
                </div>

                {/* Details Grid */}
                <div className="space-y-2 mb-4 pb-4 border-b">
                  <div className="text-sm text-gray-700">
                    <span className="font-semibold">Specialization:</span> {expert.specialization}
                  </div>
                  <div className="text-sm text-gray-700">
                    <span className="font-semibold">Experience:</span> {expert.experience}
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-700">
                    <MapPin size={16} className="text-primary" />
                    <span>{expert.location}</span>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <div className="text-primary font-bold text-lg">{expert.fee || '₹400/consultation'}</div>
                    <div className="text-gray-500 text-xs">{expert.reviews || 120} reviews</div>
                  </div>
                </div>

                {/* CTA Button */}
                <Link
                  to={`/booking/${expert.id}`}
                  className="w-full bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors text-center block"
                >
                  Book Consultation
                </Link>
              </motion.div>
            ))}
          </div>
        )}

        {!loading && filteredExperts.length === 0 && (
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-gray-600 text-lg">No experts found matching your criteria</p>
            <button
              onClick={() => {
                setSearchTerm('')
                handleFilterChange('all')
              }}
              className="mt-4 btn-primary"
            >
              Clear Filters
            </button>
          </motion.div>
        )}
      </div>
    </div>
  )
}

