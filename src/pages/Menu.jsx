import React, { useState } from 'react';
import Section from '../components/ui/Section';
import Button from '../components/ui/Button';
import { Download } from 'lucide-react';
import { motion } from 'framer-motion';

const menuData = {
    "Starters": [
        { name: "Truffle Arancini", description: "Crispy risotto balls with truffle oil and mozzarella" },
        { name: "Smoked Salmon Crostini", description: "With dill cream cheese and capers" },
        { name: "Mini Caprese Skewers", description: "Cherry tomatoes, bocconcini, fresh basil, balsamic glaze" },
        { name: "Spicy Chicken Satay", description: "Grilled chicken skewers with peanut dipping sauce" }
    ],
    "Main Course": [
        { name: "Herb Roasted Chicken", description: "With roasted seasonal vegetables and jus" },
        { name: "Pan Seared Salmon", description: "Lemon butter sauce, asparagus, and wild rice" },
        { name: "Vegetable Lasagna", description: "Layers of fresh pasta, grilled vegetables, and béchamel" },
        { name: "Slow Cooked Lamb Shank", description: "Red wine reduction, mashed potatoes" }
    ],
    "Desserts": [
        { name: "Classic Tiramisu", description: "Espresso soaked ladyfingers, mascarpone cream" },
        { name: "Molten Chocolate Cake", description: "Warm chocolate center, vanilla bean ice cream" },
        { name: "Seasonal Fruit Tart", description: "Custard filled pastry with fresh fruit topping" }
    ],
    "Beverages": [
        { name: "Fresh Juices", description: "Orange, Watermelon, Pineapple" },
        { name: "Premium Coffee & Tea", description: "Selection of herbal teas and artisanal coffee" },
        { name: "Mocktail Bar", description: "Assorted non-alcoholic cocktails" }
    ]
};

const MenuItem = ({ name, description }) => (
    <div className="border-b border-stone-200 py-4 last:border-0 hover:bg-stone-50 transition-colors rounded-lg px-4 -mx-4">
        <h4 className="text-xl font-bold text-stone-900 mb-1">{name}</h4>
        <p className="text-stone-600 italic">{description}</p>
    </div>
);

const Menu = () => {
    const [activeCategory, setActiveCategory] = useState("Starters");

    return (
        <div className="animate-fade-in">
            <div className="bg-stone-900 py-24 text-center text-white">
                <h1 className="text-4xl md:text-6xl font-bold font-serif mb-6">Our Menu</h1>
                <p className="text-xl text-stone-400 max-w-2xl mx-auto px-4">A culinary journey designed to delight your senses.</p>
            </div>

            <Section>
                {/* Category Navigation */}
                <div className="flex flex-wrap justify-center gap-4 mb-16">
                    {Object.keys(menuData).map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${activeCategory === category
                                    ? 'bg-orange-600 text-white shadow-lg scale-105'
                                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Menu Items */}
                <motion.div
                    key={activeCategory}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-lg border border-stone-100"
                >
                    <h2 className="text-3xl font-serif font-bold text-stone-900 mb-8 border-b-2 border-orange-100 pb-4 inline-block">{activeCategory}</h2>
                    <div className="space-y-2">
                        {menuData[activeCategory].map((item, idx) => (
                            <MenuItem key={idx} {...item} />
                        ))}
                    </div>
                </motion.div>

                <div className="text-center mt-16">
                    <p className="text-stone-600 mb-6">Want to see our full catalogue or customize your menu?</p>
                    <Button variant="outline" icon={Download}>Download Full Menu PDF</Button>
                </div>
            </Section>
        </div>
    );
};

export default Menu;
