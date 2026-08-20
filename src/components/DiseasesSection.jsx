import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'

export default function DiseasesSection() {
  const diseases = [
    {
      name: 'Rice Blast',
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad576?w=400&h=300&fit=crop',
      symptoms: 'Brown to gray diamond-shaped lesions on leaves',
      cause: 'Fungal infection caused by Pyricularia oryzae',
      color: 'from-blue-400 to-blue-600',
    },
    {
      name: 'Leaf Spot',
      image: 'https://images.unsplash.com/photo-1599599810694-78b9b1e59a6b?w=400&h=300&fit=crop',
      symptoms: 'Circular to irregular dark spots on leaves',
      cause: 'Various fungal and bacterial pathogens',
      color: 'from-red-400 to-red-600',
    },
    {
      name: 'Powdery Mildew',
      image: 'https://images.unsplash.com/photo-1567299856889-e18581ea44d7?w=400&h=300&fit=crop',
      symptoms: 'White powdery coating on leaves and stems',
      cause: 'Fungal infection, commonly Erysiphe species',
      color: 'from-orange-400 to-orange-600',
    },
    {
      name: 'Bacterial Blight',
      image: 'https://images.unsplash.com/photo-1488521787991-0e500b8fdd5b?w=400&h=300&fit=crop',
      symptoms: 'Water-soaked lesions with yellow halo',
      cause: 'Bacterial infection spread by water or insects',
      color: 'from-yellow-400 to-yellow-600',
    },
    {
      name: 'Wilt Disease',
      image: 'https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?w=400&h=300&fit=crop',
      symptoms: 'Wilting and drooping of leaves despite moisture',
      cause: 'Fungal pathogens affecting water transport',
      color: 'from-purple-400 to-purple-600',
    },
    {
      name: 'Rust Disease',
      image: 'https://images.unsplash.com/photo-1569880153455-9c58d0be0dfc?w=400&h=300&fit=crop',
      symptoms: 'Reddish-brown pustules on leaf undersides',
      cause: 'Rust fungi, typically spreads by wind spores',
      color: 'from-pink-400 to-pink-600',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Popular Crop Diseases</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Learn about the most common crop diseases and how to identify them
          </p>
        </motion.div>

        {/* Diseases Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {diseases.map((disease, index) => (
            <motion.div
              key={index}
              className="group card overflow-hidden cursor-pointer hover:shadow-lg"
              variants={itemVariants}
              whileHover={{ y: -5 }}
            >
              {/* Image Container */}
              <div className="relative h-48 mb-4 -mx-6 -mt-6 overflow-hidden rounded-b-lg">
                <img
                  src={disease.image}
                  alt={disease.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${disease.color} opacity-0 group-hover:opacity-20 transition-opacity`}></div>
              </div>

              {/* Content */}
              <h3 className="font-heading font-bold text-xl text-gray-900 mb-3">
                {disease.name}
              </h3>

              <div className="space-y-2 mb-4">
                <div>
                  <p className="text-xs font-semibold text-primary mb-1">SYMPTOMS:</p>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {disease.symptoms}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-primary mb-1">COMMON CAUSE:</p>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {disease.cause}
                  </p>
                </div>
              </div>

              {/* CTA */}
              <button className="w-full mt-4 pt-4 border-t border-gray-100 text-primary font-semibold text-sm flex items-center justify-center gap-2 group-hover:gap-3 transition-all">
                View Details
                <ChevronRight size={16} />
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
