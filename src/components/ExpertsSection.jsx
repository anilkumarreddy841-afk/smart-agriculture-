import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Star, MapPin, Award } from 'lucide-react'

export default function ExpertsSection() {
  const experts = [
    {
      id: 1,
      name: 'Dr. Rajesh Kumar',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      qualification: 'Ph.D. Agriculture Science',
      specialization: 'Rice & Wheat Diseases',
      experience: '15+ years',
      rating: 4.9,
      reviews: 234,
      languages: 'Hindi, English, Punjabi',
      location: 'Punjab',
      fee: '₹500/consultation',
    },
    {
      id: 2,
      name: 'Ms. Priya Sharma',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
      qualification: 'M.Sc. Plant Pathology',
      specialization: 'Vegetable Diseases',
      experience: '10+ years',
      rating: 4.8,
      reviews: 189,
      languages: 'Hindi, English, Gujarati',
      location: 'Gujarat',
      fee: '₹400/consultation',
    },
    {
      id: 3,
      name: 'Mr. Vikram Singh',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
      qualification: 'B.Sc. Horticulture',
      specialization: 'Citrus & Fruit Diseases',
      experience: '12+ years',
      rating: 4.7,
      reviews: 156,
      languages: 'Hindi, English, Marathi',
      location: 'Maharashtra',
      fee: '₹450/consultation',
    },
  ]

  return (
    <section className="py-20 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Featured Agricultural Experts</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Meet our top-rated certified experts ready to help with your farming needs
          </p>
        </motion.div>

        {/* Experts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {experts.map((expert, index) => (
            <motion.div
              key={expert.id}
              className="card overflow-hidden hover:shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              {/* Image */}
              <div className="relative mb-4 -mx-6 -mt-6 mb-4 h-48 overflow-hidden rounded-b-lg">
                <img
                  src={expert.image}
                  alt={expert.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                />
                <div className="absolute top-3 right-3 bg-white rounded-full px-3 py-1 flex items-center gap-1">
                  <Star className="text-accent" size={16} fill="currentColor" />
                  <span className="font-bold text-sm text-gray-900">{expert.rating}</span>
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
                <div className="text-sm text-gray-700">
                  <span className="font-semibold">Languages:</span> {expert.languages}
                </div>
              </div>

              {/* Footer */}
              <div className="flex justify-between items-center">
                <div>
                  <div className="text-primary font-bold text-lg">{expert.fee}</div>
                  <div className="text-gray-500 text-xs">{expert.reviews} reviews</div>
                </div>
                <Link
                  to={`/booking/${expert.id}`}
                  className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors"
                >
                  Book Now
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Link
            to="/experts"
            className="inline-block btn-outline"
          >
            View All Experts →
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
