import React from 'react';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';

const Badge = ({ icon: Icon, label, unlocked = false, className }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
                "flex flex-col items-center justify-center p-4 rounded-2xl glass transition-all duration-300 border",
                unlocked
                    ? "bg-pastel-card/80 dark:bg-neon-card border-pastel-primary dark:border-neon-primary shadow-soft dark:shadow-neon"
                    : "bg-gray-100/50 dark:bg-white/5 border-transparent grayscale opacity-70",
                className
            )}
        >
            <div className={cn(
                "p-3 rounded-full mb-3",
                unlocked ? "bg-pastel-primary/20 dark:bg-neon-primary/20 text-pastel-primary dark:text-neon-primary" : "bg-gray-200 dark:bg-white/10 text-gray-400"
            )}>
                {Icon && <Icon size={24} />}
            </div>
            <span className="text-sm font-semibold text-center text-pastel-text dark:text-neon-text">
                {label}
            </span>
        </motion.div>
    );
};

export default Badge;
