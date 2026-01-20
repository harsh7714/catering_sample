import React from 'react';
import Section from '../components/ui/Section';
import Button from '../components/ui/Button';
import { Check } from 'lucide-react';

const ServiceSection = ({ title, description, benefits, image, reversed, id }) => (
    <div id={id} className={`flex flex-col ${reversed ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 items-center py-12`}>
        <div className="flex-1 w-full">
            <img src={image} alt={title} className="w-full h-[400px] object-cover rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300" />
        </div>
        <div className="flex-1 w-full">
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-stone-900 mb-6">{title}</h2>
            <p className="text-stone-600 text-lg mb-8 leading-relaxed">{description}</p>
            <ul className="space-y-4 mb-8">
                {benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-stone-700">
                        <div className="bg-orange-100 p-1 rounded-full text-orange-600">
                            <Check size={16} strokeWidth={3} />
                        </div>
                        {benefit}
                    </li>
                ))}
            </ul>
            <Button variant="primary" onClick={() => window.location.href = '/contact'}>Request Quote</Button>
        </div>
    </div>
);

const Services = () => {
    return (
        <div className="animate-fade-in">
            <div className="bg-stone-900 py-24 text-center text-white">
                <h1 className="text-4xl md:text-6xl font-bold font-serif mb-6">Our Services</h1>
                <p className="text-xl text-stone-400 max-w-2xl mx-auto px-4">Exceptional catering for every occasion, tailored to your unique needs.</p>
            </div>

            <Section>
                <div className="space-y-12">
                    <ServiceSection
                        id="weddings"
                        title="Wedding Catering"
                        description="Your wedding day deserves nothing but the best. We create bespoke menus that reflect your personal style and delight your guests."
                        image="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop"
                        benefits={[
                            "Customized menu design",
                            "Professional waitstaff & service",
                            "Buffet or plated service options",
                            "Cake cutting & champagne service"
                        ]}
                    />

                    <ServiceSection
                        id="corporate"
                        title="Corporate Events"
                        description="From board meetings to company galas, we provide professional catering services that impress clients and boost team morale."
                        image="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070&auto=format&fit=crop"
                        reversed
                        benefits={[
                            "Breakfast, lunch & dinner packages",
                            "Coffee breaks & snacks",
                            "Dietary requirement accommodations",
                            "On-time delivery & setup"
                        ]}
                    />

                    <ServiceSection
                        id="private"
                        title="Private Parties"
                        description="Host the perfect party without the stress. Whether it's a birthday, anniversary, or family reunion, we handle the food so you can enjoy the celebration."
                        image="https://images.unsplash.com/photo-1516788875874-c5912cae7971?q=80&w=2073&auto=format&fit=crop"
                        benefits={[
                            "Interactive food stations",
                            "Bar service available",
                            "Themed menus",
                            "Cleanup included"
                        ]}
                    />
                </div>
            </Section>
        </div>
    );
};

export default Services;
