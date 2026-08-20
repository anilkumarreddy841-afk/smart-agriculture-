import { motion } from 'framer-motion'

export default function LoadingSkeletons({ count = 3, type = 'card' }) {
    const skeletons = Array.from({ length: count })

    if (type === 'card') {
        return (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {skeletons.map((_, i) => (
                    <motion.div
                        key={i}
                        className="bg-white rounded-lg shadow-soft overflow-hidden"
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <div className="h-48 bg-gray-200"></div>
                        <div className="p-6 space-y-4">
                            <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                            <div className="h-4 bg-gray-200 rounded w-full"></div>
                            <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                            <div className="h-10 bg-gray-200 rounded mt-4"></div>
                        </div>
                    </motion.div>
                ))}
            </div>
        )
    }

    return (
        <div className="space-y-4">
            {skeletons.map((_, i) => (
                <motion.div
                    key={i}
                    className="bg-white rounded-lg shadow-soft p-6"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                </motion.div>
            ))}
        </div>
    )
}
