import { motion, AnimatePresence } from 'framer-motion'
import { Bell, X } from 'lucide-react'
import { useState } from 'react'

export default function Notifications() {
    const [notifications, setNotifications] = useState([
        { id: 1, title: 'Consultation Scheduled', message: 'Your consultation with Dr. Rajesh is tomorrow at 2 PM', type: 'info', read: false },
        { id: 2, title: 'Disease Detected', message: 'AI has identified Early Blight in your crop upload', type: 'alert', read: false },
        { id: 3, title: 'Expert Response', message: 'Ms. Priya has responded to your consultation request', type: 'success', read: true },
    ])
    const [isOpen, setIsOpen] = useState(false)

    const unreadCount = notifications.filter(n => !n.read).length

    const dismissNotification = (id) => {
        setNotifications(notifications.filter(n => n.id !== id))
    }

    const markAsRead = (id) => {
        setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n))
    }

    const getColor = (type) => {
        const colors = {
            info: 'bg-blue-50 border-blue-200',
            alert: 'bg-orange-50 border-orange-200',
            success: 'bg-green-50 border-green-200',
        }
        return colors[type] || colors.info
    }

    return (
        <div className="relative">
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors"
                whileHover={{ scale: 1.1 }}
            >
                <Bell size={20} className="text-gray-700" />
                {unreadCount > 0 && (
                    <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                        {unreadCount}
                    </span>
                )}
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="absolute right-0 mt-2 w-96 bg-white rounded-lg shadow-2xl border border-gray-100 z-50 overflow-hidden"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                    >
                        {/* Header */}
                        <div className="p-4 border-b flex items-center justify-between bg-gradient-to-r from-primary/5 to-secondary/5">
                            <h3 className="font-heading font-bold text-gray-900">Notifications</h3>
                            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-600">
                                <X size={20} />
                            </button>
                        </div>

                        {/* Notifications List */}
                        <div className="max-h-96 overflow-y-auto">
                            {notifications.length > 0 ? (
                                notifications.map((notif) => (
                                    <motion.div
                                        key={notif.id}
                                        className={`p-4 border-b hover:bg-gray-50 cursor-pointer transition-colors ${getColor(notif.type)} ${!notif.read ? 'border-l-4 border-l-primary' : ''}`}
                                        onClick={() => markAsRead(notif.id)}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                    >
                                        <div className="flex justify-between items-start gap-3">
                                            <div className="flex-1">
                                                <p className="font-semibold text-gray-900 text-sm">{notif.title}</p>
                                                <p className="text-gray-600 text-xs mt-1">{notif.message}</p>
                                            </div>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation()
                                                    dismissNotification(notif.id)
                                                }}
                                                className="text-gray-400 hover:text-gray-600 flex-shrink-0"
                                            >
                                                <X size={16} />
                                            </button>
                                        </div>
                                    </motion.div>
                                ))
                            ) : (
                                <div className="p-8 text-center text-gray-600">
                                    <p>No notifications</p>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
