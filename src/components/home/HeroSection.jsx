import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Button from '../ui/Button';

const HeroSection = () => {
    return (
        <div className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=2070&auto=format&fit=crop"
                    alt="Catering spread"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/50" />
            </div>

            {/* Content */}
            <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-4xl md:text-6xl lg:text-7xl font-bold font-serif text-white mb-6 leading-tight"
                >
                    Exquisite Catering for <br />
                    <span className="text-orange-500">Unforgettable Moments</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-lg md:text-xl text-stone-200 mb-10 max-w-2xl mx-auto"
                >
                    From intimate gatherings to grand weddings, we deliver culinary excellence and impeccable service tailored to your taste.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center"
                >
                    <Button variant="primary" onClick={() => window.location.href = '/contact'}>
                        Get a Quote
                    </Button>
                    <Button variant="white" onClick={() => window.location.href = '/menu'} icon={ArrowRight}>
                        View Menu
                    </Button>
                </motion.div>
            </div>
        </div>
    );
};

export default HeroSection;
