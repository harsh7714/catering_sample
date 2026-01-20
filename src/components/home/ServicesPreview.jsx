import React from 'react';
import Section from '../ui/Section';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { ChefHat, GlassWater, PartyPopper } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
    {
        icon: PartyPopper,
        title: 'Weddings',
        description: 'Make your special day seamless and delicious with our bespoke wedding catering packages.',
        image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop'
    },
    {
        icon: ChefHat,
        title: 'Corporate Events',
        description: 'Impress your clients and team with professional catering for meetings, conferences, and galas.',
        image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2000&auto=format&fit=crop'
    },
    {
        icon: GlassWater,
        title: 'Private Parties',
        description: 'Birthdays, anniversaries, or house parties - we handle the food so you can enjoy the party.',
        image: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=2070&auto=format&fit=crop'
    }
];

const ServicesPreview = () => {
    return (
        <Section className="bg-stone-50">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold font-serif text-stone-900 mb-4">Our Services</h2>
                <p className="text-stone-600 max-w-2xl mx-auto">We offer a wide range of catering services to meet the unique needs of every occasion.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {services.map((service, index) => (
                    <Card key={index} className="flex flex-col h-full">
                        <div className="h-48 overflow-hidden">
                            <img
                                src={service.image}
                                alt={service.title}
                                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                            />
                        </div>
                        <div className="p-6 flex flex-col flex-grow">
                            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 mb-4">
                                <service.icon size={24} />
                            </div>
                            <h3 className="text-xl font-bold text-stone-900 mb-2">{service.title}</h3>
                            <p className="text-stone-600 mb-6 flex-grow">{service.description}</p>
                            <Link to="/services">
                                <Button variant="outline" className="w-full justify-center">Learn More</Button>
                            </Link>
                        </div>
                    </Card>
                ))}
            </div>
        </Section>
    );
};

export default ServicesPreview;
