import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { MessageSquare, TrendingUp, Zap } from 'lucide-react'

export default function CommunityPreview() {
  const discussions = [
    {
      title: 'Best practices for early blight prevention in tomatoes',
      author: 'Vikram Patel',
      replies: 24,
      category: 'Tomato Diseases',
    },
    {
      title: 'Affordable organic pesticide alternatives',
      author: 'Meera Singh',
      replies: 18,
      category: 'Organic Farming',
    },
    {
      title: 'Monsoon crop management strategies',
      author: 'Rajesh Kumar',
      replies: 32,
      category: 'Seasonal Care',
    },
  ]

  const trendingDiseases = [
    { disease: 'Rice Blast', count: 142, color: 'bg-blue-100 text-blue-700' },
    { disease: 'Powdery Mildew', count: 98, color: 'bg-orange-100 text-orange-700' },
    { disease: 'Leaf Spot', count: 87, color: 'bg-red-100 text-red-700' },
  ]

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
          <h2 className="section-title">Community Insights</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Join thousands of farmers sharing knowledge and experiences
          </p>
        </motion.div>

        {/* Three Column Layout */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Latest Discussions */}
          <motion.div
            className="card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2 mb-6">
              <MessageSquare className="text-primary" size={24} />
              <h3 className="font-heading font-bold text-lg">Latest Discussions</h3>
            </div>

            <div className="space-y-4 mb-6">
              {discussions.map((discussion, index) => (
                <motion.div
                  key={index}
                  className="pb-4 border-b last:border-b-0 cursor-pointer group"
                  whileHover={{ x: 4 }}
                >
                  <h4 className="font-semibold text-gray-900 group-hover:text-primary transition-colors text-sm leading-relaxed">
                    {discussion.title}
                  </h4>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-xs text-gray-500">{discussion.author}</span>
                    <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                      {discussion.replies} replies
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            <Link to="/community" className="w-full btn-outline">
              View All Discussions
            </Link>
          </motion.div>

          {/* Ask Expert */}
          <motion.div
            className="card bg-gradient-to-br from-primary/5 to-secondary/5 border border-primary/20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <div className="text-center py-8">
              <div className="text-5xl mb-4">❓</div>
              <h3 className="font-heading font-bold text-xl text-gray-900 mb-3">
                Have a Question?
              </h3>
              <p className="text-gray-600 mb-6">
                Ask our community of experts and experienced farmers for advice and solutions.
              </p>
              <Link to="/community" className="block btn-primary mb-3">
                Ask Expert
              </Link>
              <p className="text-xs text-gray-500">
                Get answers within hours from certified professionals
              </p>
            </div>
          </motion.div>

          {/* Trending */}
          <motion.div
            className="card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="text-accent" size={24} />
              <h3 className="font-heading font-bold text-lg">Trending Diseases</h3>
            </div>

            <div className="space-y-4 mb-6">
              {trendingDiseases.map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-3 cursor-pointer group"
                  whileHover={{ x: 4 }}
                >
                  <div className={`w-12 h-12 rounded-lg ${item.color} flex items-center justify-center font-bold text-sm`}>
                    {index + 1}
                  </div>
                  <div className="flex-grow">
                    <p className="font-semibold text-gray-900 group-hover:text-primary transition-colors">
                      {item.disease}
                    </p>
                    <p className="text-xs text-gray-500">{item.count} discussions</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <Link to="/disease-upload" className="w-full btn-outline">
              Check Your Crop
            </Link>
          </motion.div>
        </div>

        {/* Popular Questions */}
        <motion.div
          className="mt-12 card bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="font-heading font-bold text-xl text-gray-900 mb-6 flex items-center gap-2">
            <Zap size={24} className="text-accent" />
            Popular Questions
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              'How to identify early blight?',
              'Best IPM techniques for cotton?',
              'When to apply fungicide?',
              'Organic alternatives to pesticides?',
            ].map((question, index) => (
              <motion.button
                key={index}
                className="p-4 bg-white rounded-lg text-sm font-medium text-gray-700 hover:bg-primary hover:text-white transition-all border border-gray-200 hover:border-primary text-left"
                whileHover={{ scale: 1.05 }}
              >
                {question}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
