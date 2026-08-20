import { useState } from 'react'
import { Search, X } from 'lucide-react'
import { motion } from 'framer-motion'

export default function SearchBar({ placeholder = 'Search experts, diseases...', onSearch, className = '' }) {
    const [isActive, setIsActive] = useState(false)
    const [searchTerm, setSearchTerm] = useState('')

    const handleChange = (e) => {
        const value = e.target.value
        setSearchTerm(value)
        onSearch?.(value)
    }

    const handleClear = () => {
        setSearchTerm('')
        onSearch?.('')
    }

    return (
        <motion.div
            className={`relative flex-1 max-w-md ${className}`}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
        >
            <div className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all ${isActive
                    ? 'border-primary bg-white shadow-soft'
                    : 'border-gray-200 bg-gray-50 hover:border-gray-300'
                }`}>
                <Search className="text-gray-400" size={20} />
                <input
                    type="text"
                    value={searchTerm}
                    onChange={handleChange}
                    onFocus={() => setIsActive(true)}
                    onBlur={() => setIsActive(false)}
                    placeholder={placeholder}
                    className="flex-1 bg-transparent outline-none text-gray-900 placeholder-gray-500"
                />
                {searchTerm && (
                    <motion.button
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        onClick={handleClear}
                        className="text-gray-400 hover:text-primary transition-colors"
                    >
                        <X size={20} />
                    </motion.button>
                )}
            </div>
        </motion.div>
    )
}
