import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { CheckCircle } from 'lucide-react'

export default function HeroSection() {
  const floatingCards = [
    { icon: '✔', title: 'Disease Detected', color: 'from-secondary to-primary' },
    { icon: '✔', title: 'Expert Online', color: 'from-accent to-primary' },
    { icon: '✔', title: 'Trusted Farmers', color: 'from-secondary to-accent' },
  ]

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-70"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1500382017468-f049863aae12?w=1200&h=600&fit=crop)',
        }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-br from-[#1B4332]/85 via-[#1B4332]/60 to-primary/45"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="rounded-3xl border border-white/60 bg-white/90 p-6 shadow-2xl backdrop-blur-md sm:p-8"
          >
            <motion.h1
              className="text-5xl md:text-6xl font-heading font-bold text-[#1B4332] mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Empowering Farmers with{' '}
              <span className="text-primary">Smart Agriculture</span>
            </motion.h1>

            <motion.div
              className="text-xl text-[#34495E] mb-8 leading-relaxed space-y-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <div>📤 Upload your crop image</div>
              <div>🤖 Connect with certified experts</div>
              <div>💊 Get accurate pesticide recommendations</div>
              <div>📈 Increase crop yield & profitability</div>
            </motion.div>

            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <Link to="/disease-upload" className="btn-primary">
                Upload Crop
              </Link>
              <Link to="/experts" className="btn-secondary">
                Find Expert
              </Link>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              className="mt-12 flex gap-6 text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              <div className="flex items-center gap-2">
                <CheckCircle className="text-secondary" size={20} />
                <span className="text-[#4B5563]">10,000+ Farmers</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="text-secondary" size={20} />
                <span className="text-[#4B5563]">250+ Experts</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="text-secondary" size={20} />
                <span className="text-[#4B5563]">98% Accurate</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side - Floating Cards & Illustration */}
          <motion.div
            className="relative h-96 md:h-full"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Illustration Placeholder */}
            <div className="absolute inset-0 bg-white/90 border border-white/70 shadow-2xl rounded-2xl flex items-center justify-center backdrop-blur-md">
              <div className="text-center">
                <div className="text-9xl mb-4">🌾</div>
                <p className="text-primary font-semibold">Smart Farming Innovation</p>
              </div>
            </div>

            {/* Floating Cards */}
            {floatingCards.map((card, index) => (
              <motion.div
                key={index}
                className={`absolute bg-gradient-to-br ${card.color} text-white rounded-lg p-4 shadow-lg backdrop-blur-md bg-opacity-90`}
                animate={{
                  y: [0, -20, 0],
                  x: index === 0 ? [-20, 0, -20] : index === 1 ? [0, 20, 0] : [20, 0, 20],
                }}
                transition={{
                  duration: 4 + index,
                  repeat: Infinity,
                  delay: index * 0.5,
                }}
                style={{
                  top: index === 0 ? '10%' : index === 1 ? '50%' : '70%',
                  left: index === 0 ? '5%' : index === 1 ? '60%' : '10%',
                }}
              >
                <div className="flex items-center gap-2 min-w-max">
                  <span className="text-2xl">{card.icon}</span>
                  <span className="font-semibold text-sm">{card.title}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="text-center">
          <p className="text-white text-sm mb-2 drop-shadow-md">Scroll to explore</p>
          <svg
            className="w-6 h-6 text-primary mx-auto"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </motion.div>
    </section>
  )
}
