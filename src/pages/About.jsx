import React from 'react';
import Section from '../components/ui/Section';
import { Award, Users, ShieldCheck } from 'lucide-react';

const About = () => {
    return (
        <div className="animate-fade-in">
            <div className="bg-stone-900 py-24 text-center text-white">
                <h1 className="text-4xl md:text-6xl font-bold font-serif mb-6">About Us</h1>
                <p className="text-xl text-stone-400 max-w-2xl mx-auto px-4">Passionate about food, dedicated to service.</p>
            </div>

            <Section>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
                    <div>
                        <h2 className="text-3xl font-serif font-bold text-stone-900 mb-6">Our Story</h2>
                        <p className="text-stone-600 mb-4 leading-relaxed">
                            Founded in 2010, GourmetCaters began with a simple mission: to bring restaurant-quality food to special events. What started as a small family kitchen has grown into one of the city's most trusted catering services.
                        </p>
                        <p className="text-stone-600 leading-relaxed">
                            We believe that food is the heart of every celebration. That's why we meticulously source our ingredients, craft our menus with care, and serve with a smile. Our team of experienced chefs and event planners work tirelessly to ensure that your event is not just a meal, but a memory.
                        </p>
                    </div>
                    <div className="relative">
                        <div className="absolute inset-0 bg-orange-600 rounded-2xl rotate-3 transform translate-x-2 translate-y-2"></div>
                        <img
                            src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=2077&auto=format&fit=crop"
                            alt="Chefs cooking"
                            className="relative rounded-2xl shadow-xl w-full"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    <div className="bg-orange-50 p-8 rounded-2xl">
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-orange-600 mx-auto mb-6 shadow-sm">
                            <Award size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-stone-900 mb-2">Excellence</h3>
                        <p className="text-stone-600">Over a decade of culinary expertise and hundreds of successful events.</p>
                    </div>
                    <div className="bg-orange-50 p-8 rounded-2xl">
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-orange-600 mx-auto mb-6 shadow-sm">
                            <ShieldCheck size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-stone-900 mb-2">Hygiene & Safety</h3>
                        <p className="text-stone-600">Strict adherence to food safety standards and top-tier hygiene protocols.</p>
                    </div>
                    <div className="bg-orange-50 p-8 rounded-2xl">
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-orange-600 mx-auto mb-6 shadow-sm">
                            <Users size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-stone-900 mb-2">Dedicated Team</h3>
                        <p className="text-stone-600">A professional staff committed to making your event run seamlessly.</p>
                    </div>
                </div>
            </Section>
        </div>
    );
};

export default About;
