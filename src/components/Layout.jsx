import React from 'react';
import ThemeToggle from './ui/ThemeToggle';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen transition-colors duration-300 relative overflow-x-hidden">
            {/* Background Gradients/Glows */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-pastel-primary/20 dark:bg-neon-primary/20 rounded-full blur-[100px] animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-pastel-secondary/20 dark:bg-neon-secondary/10 rounded-full blur-[100px] animate-pulse delay-1000" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <header className="flex justify-end mb-6">
                    <ThemeToggle />
                </header>
                <main>
                    {children}
                </main>
            </div>
        </div>
    );
};

export default Layout;
