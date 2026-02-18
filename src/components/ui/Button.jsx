import React from 'react';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';

const Button = React.forwardRef(({ className, variant = 'primary', size = 'default', children, ...props }, ref) => {
    const variants = {
        primary: 'bg-primary text-white hover:bg-primary/90 shadow-soft',
        secondary: 'bg-secondary text-white hover:bg-secondary/90 shadow-soft',
        outline: 'border border-border bg-white text-textDark hover:bg-gray-50',
        ghost: 'hover:bg-gray-100 text-textDark',
    };

    const sizes = {
        default: 'h-12 px-5 py-3 rounded-lg text-base font-medium',
        sm: 'h-9 px-3 rounded-md text-sm',
        lg: 'h-14 px-8 rounded-xl text-lg',
        icon: 'h-10 w-10 p-0 rounded-lg flex items-center justify-center',
    };

    return (
        <motion.button
            ref={ref}
            className={cn(
                'inline-flex items-center justify-center transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none active:scale-95',
                variants[variant],
                sizes[size],
                className
            )}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            {...props}
        >
            {children}
        </motion.button>
    );
});

Button.displayName = 'Button';

export default Button;
