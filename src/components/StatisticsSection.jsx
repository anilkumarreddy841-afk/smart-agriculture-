import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function StatisticsSection() {
  const stats = [
    { label: 'Farmers Helped', end: 10000, suffix: '+' },
    { label: 'Certified Experts', end: 250, suffix: '+' },
    { label: 'Accurate Suggestions', end: 98, suffix: '%' },
    { label: 'Districts Covered', end: 50, suffix: '+' },
  ]

  return (
    <section className="py-20 bg-gradient-to-r from-primary to-secondary relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
            By The Numbers
          </h2>
          <p className="text-xl text-white/90">
            Growing impact in agricultural technology and farmer support
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Counter */}
              <div className="mb-4">
                <motion.div
                  className="text-5xl md:text-6xl font-heading font-bold text-white"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, duration: 0.8 }}
                >
                  <Counter end={stat.end} suffix={stat.suffix} />
                </motion.div>
              </div>

              {/* Label */}
              <p className="text-white/90 text-lg font-semibold">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className="my-12 border-t border-white/20"></div>

        {/* Additional Info */}
        <motion.div
          className="grid md:grid-cols-3 gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <div className="text-center">
            <div className="text-3xl mb-2">⚡</div>
            <h4 className="font-heading font-bold text-white mb-2">Average Response Time</h4>
            <p className="text-white/80">2 hours or less from expert consultation request</p>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">✅</div>
            <h4 className="font-heading font-bold text-white mb-2">High Success Rate</h4>
            <p className="text-white/80">98% of treated crops show significant improvement</p>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">🌍</div>
            <h4 className="font-heading font-bold text-white mb-2">Nationwide Coverage</h4>
            <p className="text-white/80">Serving farmers across multiple states and regions</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function Counter({ end, suffix }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let current = 0
    const increment = Math.ceil(end / 50)
    const timer = setInterval(() => {
      current += increment
      if (current >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(current)
      }
    }, 30)

    return () => clearInterval(timer)
  }, [end])

  return (
    <>
      {count.toLocaleString()}
      {suffix}
    </>
  )
}
