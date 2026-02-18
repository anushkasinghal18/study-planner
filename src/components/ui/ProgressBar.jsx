import React from 'react';
import { cn } from '../../lib/utils';

const ProgressBar = ({ value = 0, max = 100, className, label }) => {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

    return (
        <div className={cn("w-full", className)}>
            {label && (
                <div className="flex justify-between mb-1 text-xs font-semibold uppercase tracking-wider text-pastel-text dark:text-gray-400">
                    <span>{label}</span>
                    <span>{value} / {max} XP</span>
                </div>
            )}
            <div className="h-3 w-full bg-gray-200 dark:bg-white/10 rounded-full overflow-hidden backdrop-blur-sm">
                <div
                    className="h-full bg-gradient-to-r from-pastel-primary to-pastel-secondary dark:from-neon-primary dark:to-neon-secondary shadow-[0_0_10px_rgba(139,92,246,0.5)] transition-all duration-1000 ease-out"
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    );
};

export default ProgressBar;
