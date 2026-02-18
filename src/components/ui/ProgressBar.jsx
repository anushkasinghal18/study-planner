import React from 'react';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';

const ProgressBar = ({ value = 0, max = 100, className, color = 'bg-primary' }) => {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

    return (
        <div className={cn("w-full bg-gray-200 rounded-full h-2.5 overflow-hidden", className)}>
            <motion.div
                className={cn("h-full rounded-full", color)}
                initial={{ width: 0 }}
                animate={{ width: `${percentage}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
            />
        </div>
    );
};

export default ProgressBar;
