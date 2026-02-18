import React from 'react';
import { cn } from '../../lib/utils';

const Card = ({ children, className, onClick }) => {
    return (
        <div
            onClick={onClick}
            className={cn(
                "rounded-2xl p-6 transition-all duration-300",
                "bg-pastel-card/50 dark:bg-neon-card", // Adaptive background
                "backdrop-blur-xl border border-white/20 dark:border-white/10", // Glassmorphism
                "shadow-soft dark:shadow-none hover:shadow-lg dark:hover:shadow-neon", // Hover glow
                "text-pastel-text dark:text-neon-text",
                className
            )}
        >
            {children}
        </div>
    );
};

export default Card;
