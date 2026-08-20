import { Link } from 'react-router-dom'
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    quickLinks: [
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
      { name: 'Experts', path: '/experts' },
      { name: 'Community', path: '/community' },
    ],
    services: [
      { name: 'Disease Detection', path: '/disease-upload' },
      { name: 'Expert Consultation', path: '/experts' },
      { name: 'Pesticide Guide', path: '#' },
      { name: 'Farmer Dashboard', path: '/dashboard/farmer' },
    ],
  }

  const socialLinks = [
    { icon: Facebook, label: 'Facebook', url: '#' },
    { icon: Twitter, label: 'Twitter', url: '#' },
    { icon: Instagram, label: 'Instagram', url: '#' },
    { icon: Linkedin, label: 'LinkedIn', url: '#' },
  ]

  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Footer Content */}
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-3xl">🌱</span>
              <span className="font-heading font-bold text-xl">Farmers Market</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Connecting farmers with certified agricultural experts for smart disease detection and sustainable farming.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-heading font-bold mb-4 text-secondary">Quick Links</h4>
            <ul className="space-y-2">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-gray-400 hover:text-secondary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-heading font-bold mb-4 text-secondary">Services</h4>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-gray-400 hover:text-secondary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact & Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="font-heading font-bold mb-4 text-secondary">Contact</h4>
            <ul className="space-y-3 mb-4">
              <li className="flex items-center space-x-2 text-gray-400">
                <Mail size={18} className="text-secondary" />
                <a href="mailto:support@farmersmarket.com" className="hover:text-secondary transition-colors">
                  support@farmersmarket.com
                </a>
              </li>
              <li className="flex items-center space-x-2 text-gray-400">
                <Phone size={18} className="text-secondary" />
                <a href="tel:+918800000000" className="hover:text-secondary transition-colors">
                  +91 88000 00000
                </a>
              </li>
              <li className="flex items-start space-x-2 text-gray-400">
                <MapPin size={18} className="text-secondary mt-1" />
                <span>New Delhi, India</span>
              </li>
            </ul>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map(({ icon: Icon, label, url }) => (
                <a
                  key={label}
                  href={url}
                  aria-label={label}
                  className="text-gray-400 hover:text-secondary transition-colors"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Newsletter */}
        <motion.div
          className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-8 mb-12 border border-primary/20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="max-w-md mx-auto md:max-w-none md:flex md:justify-between md:items-center">
            <div>
              <h3 className="font-heading font-bold text-xl mb-2">Subscribe to Our Newsletter</h3>
              <p className="text-gray-400">Get the latest agricultural insights and expert tips.</p>
            </div>
            <div className="mt-4 md:mt-0 md:ml-4 flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-grow px-4 py-2 rounded-l-lg bg-white text-gray-900 focus:outline-none"
              />
              <button className="bg-secondary text-white px-6 py-2 rounded-r-lg hover:bg-secondary/90 transition-colors font-semibold">
                Subscribe
              </button>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} Farmers Market. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0 text-gray-400 text-sm">
            <a href="#" className="hover:text-secondary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-secondary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-secondary transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
