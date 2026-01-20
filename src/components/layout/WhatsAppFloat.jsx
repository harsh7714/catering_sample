import React from 'react';
import { motion } from 'framer-motion';
// Using MessageCircle as WhatsApp icon alternative since Lucide doesn't have brand icons
// Ideally use a proper SVG for WhatsApp
import { MessageCircle } from 'lucide-react';

const WhatsAppFloat = () => {
    return (
        <motion.a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.1 }}
            className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors flex items-center justify-center"
            aria-label="Chat on WhatsApp"
        >
            <MessageCircle size={28} />
        </motion.a>
    );
};

export default WhatsAppFloat;
