import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

export default function FAQSection() {
  const faqs = [
    {
      question: 'How accurate is the AI disease detection?',
      answer: 'Our AI model has been trained on thousands of crop images and achieves 98% accuracy in disease identification. However, we always recommend expert verification for critical cases.',
    },
    {
      question: 'What crops does Farmers Market support?',
      answer: 'We support detection for major crops including rice, wheat, cotton, corn, sugarcane, vegetables, and fruits. Our library is constantly expanding with new crop varieties.',
    },
    {
      question: 'How long does expert consultation take?',
      answer: 'Most expert consultations are completed within 2-4 hours. During peak hours, it may take up to 8 hours. Farmers can also request urgent consultations for an additional fee.',
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major payment methods including credit cards, debit cards, UPI, net banking, and digital wallets. All transactions are secure and encrypted.',
    },
    {
      question: 'Can I get a refund if I\'m not satisfied?',
      answer: 'Yes, we offer a 100% money-back guarantee if you\'re not satisfied with the expert consultation within 24 hours of booking.',
    },
    {
      question: 'How do I know if an expert is qualified?',
      answer: 'All experts on Farmers Market are thoroughly verified. Their qualifications, experience, certifications, and ratings are displayed on their profiles. You can also check reviews from other farmers.',
    },
  ]

  const [expandedIndex, setExpandedIndex] = useState(0)

  const toggleAccordion = (index) => {
    setExpandedIndex(expandedIndex === index ? -1 : index)
  }

  return (
    <section className="py-20 bg-transparent">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">
            Got questions? We've got answers to help you get started
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <motion.button
                className={`w-full p-6 rounded-lg transition-all ${
                  expandedIndex === index
                    ? 'bg-primary text-white shadow-lg'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}
                onClick={() => toggleAccordion(index)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-heading font-bold text-left text-lg">
                    {faq.question}
                  </h3>
                  <motion.div
                    animate={{ rotate: expandedIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown size={24} />
                  </motion.div>
                </div>
              </motion.button>

              <AnimatePresence>
                {expandedIndex === index && (
                  <motion.div
                    className="bg-gray-50 px-6 py-4 rounded-b-lg border-b-2 border-primary"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="text-gray-700 leading-relaxed">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Still Have Questions */}
        <motion.div
          className="mt-12 text-center bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-8 border border-primary/20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="font-heading font-bold text-xl text-gray-900 mb-2">
            Still have questions?
          </h3>
          <p className="text-gray-600 mb-4">
            Our support team is here to help
          </p>
          <a href="mailto:support@farmersmarket.com" className="btn-primary">
            Contact Support
          </a>
        </motion.div>
      </div>
    </section>
  )
}
