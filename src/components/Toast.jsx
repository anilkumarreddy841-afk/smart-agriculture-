import { motion } from 'framer-motion'
import { AlertCircle, CheckCircle, Info } from 'lucide-react'

export default function Toast({ message, type = 'info', duration = 3000 }) {
    const icons = {
        success: CheckCircle,
        error: AlertCircle,
        info: Info,
    }

    const colors = {
        success: 'bg-green-50 border-green-200 text-green-800',
        error: 'bg-red-50 border-red-200 text-red-800',
        info: 'bg-blue-50 border-blue-200 text-blue-800',
    }

    const Icon = icons[type]

    return (
        <motion.div
            className={`fixed bottom-4 right-4 p-4 rounded-lg border flex items-center gap-3 ${colors[type]} shadow-lg`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
        >
            <Icon size={20} />
            <span className="font-medium">{message}</span>
        </motion.div>
    )
}
