import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'

export default function FilterBar({ filters = [], onFilterChange }) {
    const [open, setOpen] = useState({})
    const filterRefs = useRef({})

    useEffect(() => {
        const handleClickOutside = (e) => {
            Object.keys(filterRefs.current).forEach(key => {
                if (filterRefs.current[key] && !filterRefs.current[key].contains(e.target)) {
                    setOpen(prev => ({ ...prev, [key]: false }))
                }
            })
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    return (
        <div className="flex flex-wrap gap-3">
            {filters.map((filter, idx) => (
                <div key={idx} ref={el => filterRefs.current[idx] = el} className="relative">
                    <motion.button
                        onClick={() => setOpen(prev => ({ ...prev, [idx]: !prev[idx] }))}
                        className={`px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-all ${open[idx]
                                ? 'bg-primary text-white'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                        whileHover={{ scale: 1.05 }}
                    >
                        {filter.label}
                        <ChevronDown size={16} className={`transition-transform ${open[idx] ? 'rotate-180' : ''}`} />
                    </motion.button>

                    {open[idx] && (
                        <motion.div
                            className="absolute top-full mt-2 left-0 bg-white border border-gray-200 rounded-lg shadow-lg z-50"
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            {filter.options.map((option, optIdx) => (
                                <button
                                    key={optIdx}
                                    onClick={() => {
                                        onFilterChange?.(filter.key, option.value)
                                        setOpen(prev => ({ ...prev, [idx]: false }))
                                    }}
                                    className="w-full px-4 py-2 text-left hover:bg-gray-50 transition-colors first:rounded-t-lg last:rounded-b-lg text-gray-900 hover:text-primary font-medium text-sm"
                                >
                                    {option.label}
                                </button>
                            ))}
                        </motion.div>
                    )}
                </div>
            ))}
        </div>
    )
}
