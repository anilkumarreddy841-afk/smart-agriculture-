import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Upload, Users, Badge, MapPin, Leaf, Clock, ChevronRight, Star, CheckCircle } from 'lucide-react'
import HeroSection from '../components/HeroSection'
import FeaturesSection from '../components/FeaturesSection'
import TimelineSection from '../components/TimelineSection'
import ExpertsSection from '../components/ExpertsSection'
import DiseasesSection from '../components/DiseasesSection'
import TestimonialsSection from '../components/TestimonialsSection'
import StatisticsSection from '../components/StatisticsSection'
import CommunityPreview from '../components/CommunityPreview'
import FAQSection from '../components/FAQSection'

export default function Home() {
  return (
    <div className="home-page pt-16 text-[#4B5563]">
      {/* Hero Section */}
      <HeroSection />

      {/* Features Section */}
      <FeaturesSection />

      {/* How It Works Timeline */}
      <TimelineSection />

      {/* Experts Preview */}
      <ExpertsSection />

      {/* Popular Diseases */}
      <DiseasesSection />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Statistics */}
      <StatisticsSection />

      {/* Community Preview */}
      <CommunityPreview />

      {/* FAQ Section */}
      <FAQSection />

      {/* CTA Section */}
      <section className="relative py-20 bg-gradient-to-r from-[#1B4332] to-primary overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              Ready to Transform Your Farming?
            </h2>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Join thousands of farmers already using AI-powered disease detection and expert consultations to maximize their crop yield.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/disease-upload" className="btn-primary bg-white text-primary hover:bg-[#E8F5E9]">
                Analyze Your Crop Now
              </Link>
              <Link to="/experts" className="btn-outline border-2 border-white text-white hover:bg-white/10">
                Find an Expert
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
