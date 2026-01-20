import React from 'react';
import { motion } from 'framer-motion';

const variants = {
    primary: "bg-orange-600 text-white hover:bg-orange-700 shadow-md",
    secondary: "bg-stone-800 text-white hover:bg-stone-900 shadow-md",
    outline: "border-2 border-orange-600 text-orange-600 hover:bg-orange-50",
    white: "bg-white text-orange-600 hover:bg-gray-100 shadow-md"
};

const Button = ({ children, variant = 'primary', className = '', onClick, type = 'button', icon: Icon }) => {
    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type={type}
            onClick={onClick}
            className={`
        px-6 py-3 rounded-full font-semibold transition-all duration-200 flex items-center justify-center gap-2
        ${variants[variant]}
        ${className}
      `}
        >
            {Icon && <Icon size={20} />}
            {children}
        </motion.button>
    );
};

export default Button;
