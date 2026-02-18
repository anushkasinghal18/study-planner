import React from 'react';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';

const Button = ({ children, className, variant = 'primary', onClick, ...props }) => {
    const variants = {
        primary: "bg-pastel-primary text-white dark:bg-neon-primary dark:shadow-[0_0_15px_rgba(139,92,246,0.5)] hover:shadow-[0_0_25px_rgba(139,92,246,0.7)]",
        secondary: "bg-pastel-secondary text-pastel-text dark:bg-neon-secondary dark:text-black dark:shadow-[0_0_15px_rgba(34,211,238,0.5)] hover:shadow-[0_0_25px_rgba(34,211,238,0.7)]",
        outline: "border-2 border-pastel-primary text-pastel-primary dark:border-neon-primary dark:text-neon-primary hover:bg-pastel-primary/10 dark:hover:bg-neon-primary/10",
        ghost: "hover:bg-gray-100 dark:hover:bg-white/10 text-pastel-text dark:text-neon-text",
    };

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClick}
            className={cn(
                "px-6 py-3 rounded-xl font-heading font-semibold transition-all duration-300",
                variants[variant],
                className
            )}
            {...props}
        >
            {children}
        </motion.button>
    );
};

export default Button;
