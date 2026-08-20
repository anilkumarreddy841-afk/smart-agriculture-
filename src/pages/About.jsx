import { motion } from 'framer-motion'

export default function About() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="section-title">About Farmers Market</h1>
          
          <div className="space-y-8 text-gray-700 leading-relaxed">
            <p className="text-lg">
              Farmers Market is a premium agricultural technology platform designed to bridge the gap between farmers and certified agricultural experts. Our mission is to empower farmers with cutting-edge technology and professional guidance to maximize crop yield while minimizing losses.
            </p>

            <div>
              <h2 className="font-heading font-bold text-2xl text-gray-900 mb-4">Our Mission</h2>
              <p>
                To revolutionize agriculture by providing farmers with instant access to AI-powered disease detection and expert consultations, enabling sustainable and profitable farming practices.
              </p>
            </div>

            <div>
              <h2 className="font-heading font-bold text-2xl text-gray-900 mb-4">Our Vision</h2>
              <p>
                A world where every farmer, regardless of location or resources, has access to world-class agricultural expertise and technology to grow healthy, profitable crops.
              </p>
            </div>

            <div>
              <h2 className="font-heading font-bold text-2xl text-gray-900 mb-4">Why Choose Us?</h2>
              <ul className="space-y-3 list-disc list-inside">
                <li>98% accurate AI disease detection</li>
                <li>Network of 250+ certified agricultural experts</li>
                <li>Average response time of 2 hours</li>
                <li>Serving 50+ districts across India</li>
                <li>Secure, transparent, and affordable</li>
                <li>Mobile-friendly platform</li>
              </ul>
            </div>

            <div className="bg-primary/5 border-l-4 border-primary p-6 rounded">
              <p className="font-semibold text-primary mb-2">📊 By The Numbers</p>
              <p>10,000+ farmers helped | 250+ certified experts | 98% satisfaction rate | 50+ districts</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
