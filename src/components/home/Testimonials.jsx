import React from 'react';
import Section from '../ui/Section';
import { Star, Quote } from 'lucide-react';

const testimonials = [
    {
        name: "Sarah & James",
        event: "Wedding Reception",
        text: "The food was absolutely spectacular! All our guests couldn't stop talking about the appetizers. The service team was professional and seamless.",
    },
    {
        name: "TechCorp Inc.",
        event: "Annual Gala",
        text: "Professional, punctual, and delicious. GourmetCaters handled our corporate event of 500+ guests with ease. Highly recommended.",
    },
    {
        name: "Priya Sharma",
        event: "50th Birthday",
        text: "From the menu planning to the final cleanup, everything was perfect. The live pasta station was a huge hit!",
    }
];

const Testimonials = () => {
    return (
        <Section className="bg-orange-50">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold font-serif text-stone-900 mb-4">Client Love</h2>
                <p className="text-stone-600">Don't just take our word for it.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {testimonials.map((t, i) => (
                    <div key={i} className="bg-white p-8 rounded-2xl shadow-sm relative">
                        <Quote className="absolute top-6 right-6 text-orange-200" size={40} />
                        <div className="flex gap-1 text-orange-500 mb-4">
                            {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                        </div>
                        <p className="text-stone-700 mb-6 italic">"{t.text}"</p>
                        <div>
                            <p className="font-bold text-stone-900">{t.name}</p>
                            <p className="text-sm text-stone-500">{t.event}</p>
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    );
};

export default Testimonials;
