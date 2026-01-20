import React from 'react';
import HeroSection from '../components/home/HeroSection';
import ServicesPreview from '../components/home/ServicesPreview';
import Testimonials from '../components/home/Testimonials';
import Section from '../components/ui/Section';
import Button from '../components/ui/Button';

const Home = () => {
    return (
        <div className="animate-fade-in">
            <HeroSection />
            <ServicesPreview />

            {/* Why Choose Us / Quality indicators */}
            <Section className="bg-white">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div>
                        <img
                            src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?q=80&w=2070&auto=format&fit=crop"
                            alt="Plating food"
                            className="rounded-2xl shadow-xl w-full h-full object-cover"
                        />
                    </div>
                    <div>
                        <h2 className="text-3xl md:text-5xl font-bold font-serif text-stone-900 mb-6">Experience the Art of Catering</h2>
                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 shrink-0 font-bold text-xl">1</div>
                                <div>
                                    <h3 className="text-xl font-bold text-stone-900 mb-1">Premium Ingredients</h3>
                                    <p className="text-stone-600">We source only the freshest, high-quality ingredients for our dishes.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 shrink-0 font-bold text-xl">2</div>
                                <div>
                                    <h3 className="text-xl font-bold text-stone-900 mb-1">Expert Chefs</h3>
                                    <p className="text-stone-600">Our culinary team brings years of experience and passion to every plate.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 shrink-0 font-bold text-xl">3</div>
                                <div>
                                    <h3 className="text-xl font-bold text-stone-900 mb-1">Customized Menus</h3>
                                    <p className="text-stone-600">We work with you to create a menu that perfectly fits your event and taste.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Section>

            <Testimonials />

            <Section className="bg-stone-900 text-center py-24">
                <h2 className="text-3xl md:text-5xl font-bold font-serif text-white mb-6">Ready to Plan Your Event?</h2>
                <p className="text-stone-400 max-w-2xl mx-auto mb-10 text-lg">Contact us today to get a custom quote for your upcoming celebration.</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button variant="primary" onClick={() => window.location.href = '/contact'}>Get a Free Quote</Button>
                    <Button variant="outline" className="border-white text-white hover:bg-white hover:text-stone-900" onClick={() => window.location.href = '/menu'}>Browse Menu</Button>
                </div>
            </Section>
        </div>
    );
};

export default Home;
