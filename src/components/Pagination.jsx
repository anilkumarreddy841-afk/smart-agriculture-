import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'

export default function Pagination({ currentPage = 1, totalPages = 5, onPageChange }) {
    const [page, setPage] = useState(currentPage)

    const handlePrevious = () => {
        if (page > 1) {
            setPage(page - 1)
            onPageChange?.(page - 1)
        }
    }

    const handleNext = () => {
        if (page < totalPages) {
            setPage(page + 1)
            onPageChange?.(page + 1)
        }
    }

    const handlePageClick = (p) => {
        setPage(p)
        onPageChange?.(p)
    }

    const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

    return (
        <motion.div
            className="flex items-center justify-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
        >
            <motion.button
                onClick={handlePrevious}
                disabled={page === 1}
                className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
            >
                <ChevronLeft size={20} />
            </motion.button>

            {pages.map((p) => (
                <motion.button
                    key={p}
                    onClick={() => handlePageClick(p)}
                    className={`w-10 h-10 rounded-lg font-semibold transition-all ${page === p
                            ? 'bg-primary text-white'
                            : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                        }`}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                >
                    {p}
                </motion.button>
            ))}

            <motion.button
                onClick={handleNext}
                disabled={page === totalPages}
                className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
            >
                <ChevronRight size={20} />
            </motion.button>
        </motion.div>
    )
}
