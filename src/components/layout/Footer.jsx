import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Facebook } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-stone-900 text-stone-300 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand Info */}
                    <div>
                        <Link to="/" className="text-2xl font-bold font-serif text-white mb-6 block">
                            Gourmet<span className="text-orange-500">Caters</span>
                        </Link>
                        <p className="text-stone-400 leading-relaxed mb-6">
                            Premium catering services for weddings, corporate events, and private parties.
                            Creating unforgettable culinary experiences since 2010.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="hover:text-orange-500 transition-colors"><Instagram size={24} /></a>
                            <a href="#" className="hover:text-orange-500 transition-colors"><Facebook size={24} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-6">Quick Links</h3>
                        <ul className="space-y-4">
                            <li><Link to="/about" className="hover:text-orange-500 transition-colors">About Us</Link></li>
                            <li><Link to="/services" className="hover:text-orange-500 transition-colors">Our Services</Link></li>
                            <li><Link to="/menu" className="hover:text-orange-500 transition-colors">Menu</Link></li>
                            <li><Link to="/gallery" className="hover:text-orange-500 transition-colors">Gallery</Link></li>
                            <li><Link to="/contact" className="hover:text-orange-500 transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-6">Services</h3>
                        <ul className="space-y-4">
                            <li className="hover:text-orange-500 transition-colors">Wedding Catering</li>
                            <li className="hover:text-orange-500 transition-colors">Corporate Events</li>
                            <li className="hover:text-orange-500 transition-colors">Private Parties</li>
                            <li className="hover:text-orange-500 transition-colors">Buffet Service</li>
                            <li className="hover:text-orange-500 transition-colors">Live Stations</li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-6">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin size={20} className="text-orange-500 shrink-0 mt-1" />
                                <span>123 Culinary Avenue, Foodie City, FC 45678</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={20} className="text-orange-500 shrink-0" />
                                <span>+91 98765 43210</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={20} className="text-orange-500 shrink-0" />
                                <span>hello@gourmetcaters.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-stone-800 pt-8 text-center text-sm text-stone-500">
                    <p>&copy; {new Date().getFullYear()} GourmetCaters. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
