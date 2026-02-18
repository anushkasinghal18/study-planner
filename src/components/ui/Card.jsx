import React from 'react';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';

const Card = React.forwardRef(({ className, children, hoverEffect = true, ...props }, ref) => {
    return (
        <motion.div
            ref={ref}
            className={cn(
                'bg-card rounded-xl p-4 shadow-soft border border-gray-100',
                className
            )}
            whileHover={hoverEffect ? { y: -5, boxShadow: '0 12px 24px rgba(0, 0, 0, 0.1)' } : {}}
            transition={{ duration: 0.2 }}
            {...props}
        >
            {children}
        </motion.div>
    );
});

Card.displayName = 'Card';

export default Card;
