import { motion } from 'framer-motion'
import { Upload, Zap, Users, Pill, CreditCard, Leaf } from 'lucide-react'

export default function TimelineSection() {
  const steps = [
    { icon: Upload, title: 'Upload Crop Image', description: 'Take a photo of your affected crop' },
    { icon: Zap, title: 'AI Detects Disease', description: 'Advanced AI analyzes the image instantly' },
    { icon: Users, title: 'Experts Review', description: 'Certified experts verify the diagnosis' },
    { icon: Pill, title: 'Recommended Pesticide', description: 'Get specific treatment recommendations' },
    { icon: CreditCard, title: 'Make Payment', description: 'Secure payment for consultation' },
    { icon: Leaf, title: 'Starts Treatment', description: 'Begin treatment and track results' },
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-background to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            A simple, streamlined process from problem identification to successful treatment
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent"></div>

          {/* Steps Grid */}
          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-8 relative z-10">
            {steps.map((step, index) => {
              const IconComponent = step.icon
              return (
                <motion.div
                  key={index}
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  {/* Step Number Circle */}
                  <motion.div
                    className="relative inline-block mb-6"
                    whileHover={{ scale: 1.1 }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-full blur opacity-30"></div>
                    <div className="relative w-20 h-20 bg-white border-4 border-gradient-to-br border-primary rounded-full flex items-center justify-center mx-auto">
                      <IconComponent className="text-primary" size={32} />
                    </div>

                    {/* Step Counter */}
                    <div className="absolute -top-3 -right-3 w-8 h-8 bg-accent text-white rounded-full flex items-center justify-center font-bold text-sm">
                      {index + 1}
                    </div>
                  </motion.div>

                  {/* Content */}
                  <h3 className="font-heading font-bold text-lg text-gray-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {step.description}
                  </p>

                  {/* Arrow */}
                  {index < steps.length - 1 && (
                    <motion.div
                      className="hidden md:block absolute -right-4 top-24 text-primary text-2xl"
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      ↓
                    </motion.div>
                  )}
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Mobile Timeline */}
        <motion.div
          className="md:hidden mt-12 space-y-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {steps.map((step, index) => {
            const IconComponent = step.icon
            return (
              <motion.div
                key={index}
                className="flex gap-4"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-gradient-to-br from-primary to-secondary text-white">
                    <span className="font-bold text-sm">{index + 1}</span>
                  </div>
                </div>
                <div className="flex-grow">
                  <h4 className="font-heading font-bold text-gray-900">{step.title}</h4>
                  <p className="text-gray-600 text-sm">{step.description}</p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
