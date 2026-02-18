import React from 'react';
import { motion } from 'framer-motion';

const Layout = ({ children }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
            className="max-w-[1100px] mx-auto px-6 py-8 md:py-12 w-full"
        >
            {children}
        </motion.div>
    );
};

export default Layout;
