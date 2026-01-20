import React from 'react';
import Section from '../components/ui/Section';
import ContactForm from '../components/contact/ContactForm';
import MapEmbed from '../components/contact/MapEmbed';
import { Phone, Mail, MapPin } from 'lucide-react';

const Contact = () => {
    return (
        <div className="animate-fade-in">
            <div className="bg-stone-900 py-24 text-center text-white">
                <h1 className="text-4xl md:text-6xl font-bold font-serif mb-6">Contact Us</h1>
                <p className="text-xl text-stone-400 max-w-2xl mx-auto px-4">Let's start planning your perfect menu.</p>
            </div>

            <Section>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Info & Map */}
                    <div className="space-y-12">
                        <div>
                            <h2 className="text-3xl font-serif font-bold text-stone-900 mb-6">Get In Touch</h2>
                            <p className="text-stone-600 mb-8 leading-relaxed">
                                Whether you have a specific date in mind or are just starting to plan, we're here to help. Reach out to us via phone, email, or visit our kitchen.
                            </p>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="bg-orange-100 p-3 rounded-full text-orange-600">
                                        <Phone size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-stone-900">Phone</h3>
                                        <p className="text-stone-600">+91 98765 43210</p>
                                        <p className="text-stone-500 text-sm">Mon-Sun, 9am - 8pm</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="bg-orange-100 p-3 rounded-full text-orange-600">
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-stone-900">Email</h3>
                                        <p className="text-stone-600">hello@gourmetcaters.com</p>
                                        <p className="text-stone-500 text-sm">Online support 24/7</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="bg-orange-100 p-3 rounded-full text-orange-600">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-stone-900">Office</h3>
                                        <p className="text-stone-600">123 Culinary Avenue,<br />Foodie City, FC 45678</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <MapEmbed />
                    </div>

                    {/* Form */}
                    <div>
                        <ContactForm />
                    </div>
                </div>
            </Section>
        </div>
    );
};

export default Contact;
