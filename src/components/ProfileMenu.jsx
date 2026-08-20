import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { User, Settings, LogOut, ChevronDown } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export default function ProfileMenu() {
    const [isOpen, setIsOpen] = useState(false)
    const menuRef = useRef(null)
    const { user, profile, signOut } = useAuth()

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setIsOpen(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    // Derive display name and email from Firebase user + profile
    const displayName = profile?.fullName || user?.displayName || 'User'
    const displayEmail = user?.email || ''
    const initials = displayName
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)

    const handleLogout = async () => {
        await signOut()
        setIsOpen(false)
    }

    const menuItems = [
        { icon: User, label: 'My Profile', action: () => console.log('Profile') },
        { icon: Settings, label: 'Settings', action: () => console.log('Settings') },
        { icon: LogOut, label: 'Logout', action: handleLogout, variant: 'danger' },
    ]

    return (
        <div className="relative" ref={menuRef}>
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-sm font-bold">
                    {initials}
                </div>
                <ChevronDown size={16} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 overflow-hidden z-50"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                    >
                        {/* Header */}
                        <div className="px-4 py-3 border-b border-gray-100">
                            <p className="text-sm font-semibold text-gray-900">{displayName}</p>
                            <p className="text-xs text-gray-500">{displayEmail}</p>
                        </div>

                        {/* Menu Items */}
                        <div className="py-2">
                            {menuItems.map((item, index) => {
                                const Icon = item.icon
                                return (
                                    <motion.button
                                        key={index}
                                        onClick={() => {
                                            item.action()
                                            setIsOpen(false)
                                        }}
                                        className={`w-full px-4 py-2 flex items-center gap-2 text-sm transition-colors ${item.variant === 'danger'
                                            ? 'text-red-600 hover:bg-red-50'
                                            : 'text-gray-700 hover:bg-gray-50'
                                            }`}
                                        whileHover={{ x: 4 }}
                                    >
                                        <Icon size={16} />
                                        <span>{item.label}</span>
                                    </motion.button>
                                )
                            })}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
