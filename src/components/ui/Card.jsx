import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ children, className = '', hover = true }) => {
    return (
        <motion.div
            whileHover={hover ? { y: -5 } : {}}
            className={`bg-white rounded-2xl shadow-lg border border-stone-100 overflow-hidden ${className}`}
        >
            {children}
        </motion.div>
    );
};

export default Card;
