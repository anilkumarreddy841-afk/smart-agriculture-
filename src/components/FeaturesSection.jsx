import { motion } from 'framer-motion'
import { Upload, Stethoscope, Badge, MapPin, Leaf, Clock } from 'lucide-react'

export default function FeaturesSection() {
  const features = [
    {
      icon: Upload,
      title: 'Crop Disease Detection',
      description: 'Upload crop images and let AI instantly identify diseases with high accuracy',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Stethoscope,
      title: 'Expert Consultation',
      description: 'Connect with certified agricultural experts for personalized advice',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: Badge,
      title: 'Verified Experts',
      description: 'All experts are thoroughly verified and certified agriculture professionals',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: MapPin,
      title: 'Nearby Experts',
      description: 'Find local agricultural experts in your region for faster support',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: Leaf,
      title: 'Pesticide Recommendations',
      description: 'Receive eco-friendly and effective pesticide suggestions based on disease analysis',
      color: 'from-emerald-500 to-emerald-600',
    },
    {
      icon: Clock,
      title: 'Fast Response Time',
      description: 'Get expert responses within 2 hours on average',
      color: 'from-red-500 to-red-600',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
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
    <section className="py-20 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Why Choose Farmers Market?</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            We provide comprehensive solutions for modern agricultural challenges with cutting-edge technology and expert support.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <motion.div
                key={index}
                className="group card hover:scale-105 cursor-pointer overflow-hidden"
                variants={itemVariants}
                whileHover={{ y: -10 }}
              >
                {/* Icon Background */}
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <IconComponent className="text-white" size={32} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-heading font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-[#4B5563] leading-relaxed">
                  {feature.description}
                </p>

                {/* Bottom accent */}
                <div className="mt-4 pt-4 border-t border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-primary text-sm font-semibold">Learn more →</span>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
