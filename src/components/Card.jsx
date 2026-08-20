import { motion } from 'framer-motion'
import { forwardRef } from 'react'

const Card = forwardRef(({
    children,
    className = '',
    hover = true,
    glass = false,
    onClick,
    ...props
}, ref) => {
    const baseClasses = 'rounded-lg p-6 transition-all duration-300'
    const hoverClasses = hover ? 'hover:shadow-card' : ''
    const glassClasses = glass ? 'backdrop-blur-md bg-white/30 border border-white/20' : 'bg-white shadow-soft'

    return (
        <motion.div
            ref={ref}
            className={`${baseClasses} ${glassClasses} ${hoverClasses} ${className}`}
            whileHover={hover ? { y: -5 } : {}}
            onClick={onClick}
            {...props}
        >
            {children}
        </motion.div>
    )
})

Card.displayName = 'Card'

export default Card
