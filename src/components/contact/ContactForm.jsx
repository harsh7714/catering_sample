import React, { useState } from 'react';
import Button from '../ui/Button';
import { Send } from 'lucide-react';

const ContactForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        date: '',
        guests: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission logic here (e.g., API call)
        console.log('Form submitted:', formData);
        alert('Thank you! We will get back to you shortly.');
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-lg border border-stone-100">
            <h3 className="text-2xl font-bold font-serif text-stone-900 mb-6">Get a Free Quote</h3>
            <div className="space-y-4">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-stone-700 mb-1">Full Name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-stone-700 mb-1">Phone Number</label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={handleChange}
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="date" className="block text-sm font-medium text-stone-700 mb-1">Event Date</label>
                        <input
                            type="date"
                            id="date"
                            name="date"
                            required
                            className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                            value={formData.date}
                            onChange={handleChange}
                        />
                    </div>
                    <div>
                        <label htmlFor="guests" className="block text-sm font-medium text-stone-700 mb-1">No. of Guests</label>
                        <input
                            type="number"
                            id="guests"
                            name="guests"
                            min="10"
                            required
                            className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                            placeholder="e.g. 100"
                            value={formData.guests}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div>
                    <label htmlFor="message" className="block text-sm font-medium text-stone-700 mb-1">Additional Details</label>
                    <textarea
                        id="message"
                        name="message"
                        rows="4"
                        className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                        placeholder="Tell us more about your event..."
                        value={formData.message}
                        onChange={handleChange}
                    ></textarea>
                </div>

                <Button type="submit" variant="primary" className="w-full justify-center" icon={Send}>
                    Send Inquiry
                </Button>
            </div>
        </form>
    );
};

export default ContactForm;
