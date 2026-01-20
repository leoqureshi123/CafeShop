import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";

import latteArt from "@/assets/latte-art.jpg";
import espressoPour from "@/assets/espresso-pour.jpg";
import breakfast from "@/assets/breakfast.jpg";
import dessert from "@/assets/dessert.jpg";
import sandwich from "@/assets/sandwich.jpg";

const categories = ["Coffee", "Tea", "Snacks", "Meals", "Desserts"];

const menuItems = {
  Coffee: [
    { name: "Espresso", price: "$3.50", desc: "Rich, bold single shot" },
    { name: "Americano", price: "$4.00", desc: "Espresso with hot water" },
    { name: "Cappuccino", price: "$4.50", desc: "Espresso, steamed milk, foam" },
    { name: "Latte", price: "$5.00", desc: "Smooth espresso with creamy milk" },
    { name: "Mocha", price: "$5.50", desc: "Chocolate espresso bliss" },
    { name: "Cold Brew", price: "$5.00", desc: "24-hour steeped perfection" },
    { name: "Affogato", price: "$6.00", desc: "Espresso over vanilla gelato" },
    { name: "Macchiato", price: "$4.25", desc: "Espresso marked with foam" },
  ],
  Tea: [
    { name: "Earl Grey", price: "$3.50", desc: "Classic bergamot blend" },
    { name: "Green Tea", price: "$3.50", desc: "Light and refreshing" },
    { name: "Chai Latte", price: "$4.50", desc: "Spiced tea with steamed milk" },
    { name: "Matcha Latte", price: "$5.50", desc: "Premium Japanese matcha" },
    { name: "Herbal Infusion", price: "$3.75", desc: "Caffeine-free botanicals" },
    { name: "Iced Tea", price: "$4.00", desc: "Chilled and sweetened" },
  ],
  Snacks: [
    { name: "Butter Croissant", price: "$4.00", desc: "Flaky French pastry" },
    { name: "Almond Croissant", price: "$4.50", desc: "Filled with almond cream" },
    { name: "Blueberry Muffin", price: "$3.75", desc: "Fresh-baked daily" },
    { name: "Banana Bread", price: "$3.50", desc: "Moist and delicious" },
    { name: "Scone", price: "$3.50", desc: "Choice of flavors" },
    { name: "Cookie", price: "$2.50", desc: "Chocolate chip or oatmeal" },
  ],
  Meals: [
    { name: "Avocado Toast", price: "$9.50", desc: "Sourdough, avocado, poached egg" },
    { name: "Breakfast Sandwich", price: "$8.50", desc: "Egg, cheese, bacon on brioche" },
    { name: "Grilled Panini", price: "$10.00", desc: "Turkey, pesto, mozzarella" },
    { name: "Caprese Salad", price: "$9.00", desc: "Fresh tomato, mozzarella, basil" },
    { name: "Quiche of the Day", price: "$8.00", desc: "Ask about today's selection" },
    { name: "Soup & Bread", price: "$7.50", desc: "Seasonal soup with crusty bread" },
  ],
  Desserts: [
    { name: "Chocolate Cake", price: "$6.50", desc: "Rich and decadent" },
    { name: "Cheesecake", price: "$6.50", desc: "New York style" },
    { name: "Tiramisu", price: "$7.00", desc: "Coffee-soaked perfection" },
    { name: "Apple Tart", price: "$5.50", desc: "Warm with vanilla ice cream" },
    { name: "Brownie", price: "$4.50", desc: "Fudgy and chocolatey" },
    { name: "Crème Brûlée", price: "$7.50", desc: "Classic French custard" },
  ],
};

const categoryImages: Record<string, string> = {
  Coffee: espressoPour,
  Tea: latteArt,
  Snacks: breakfast,
  Meals: sandwich,
  Desserts: dessert,
};

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState("Coffee");

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[350px]">
        <div className="absolute inset-0">
          <img
            src={latteArt}
            alt="Our menu"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-hero" />
        </div>

        <div className="relative h-full flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center px-6"
          >
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-cream mb-4">
              Our Menu
            </h1>
            <p className="font-script text-xl text-cream/80">
              Crafted with care, served with love
            </p>
          </motion.div>
        </div>
      </section>

      {/* Menu Section */}
      <section className="py-20 lg:py-32 bg-background bg-texture">
        <div className="container px-6 lg:px-12">
          <SectionTitle
            title="What We Offer"
            subtitle="From artisan coffees to delectable treats, discover our full selection."
          />

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 font-body text-sm tracking-wider uppercase transition-all duration-300 rounded-sm
                  ${activeCategory === category
                    ? "bg-accent text-accent-foreground shadow-card"
                    : "bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground"
                  }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Menu Items */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                {menuItems[activeCategory as keyof typeof menuItems].map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-baseline gap-4 p-4 bg-card rounded-sm hover:shadow-card transition-shadow duration-300"
                  >
                    <div className="flex-1">
                      <h3 className="font-heading text-lg font-semibold text-primary">
                        {item.name}
                      </h3>
                      <p className="font-body text-sm text-muted-foreground">
                        {item.desc}
                      </p>
                    </div>
                    <span className="menu-line hidden sm:block" />
                    <span className="font-heading text-lg font-semibold text-accent">
                      {item.price}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>

            {/* Category Image */}
            <motion.div
              key={`image-${activeCategory}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="sticky top-8"
            >
              <div className="img-hover-zoom rounded-sm overflow-hidden shadow-card">
                <img
                  src={categoryImages[activeCategory]}
                  alt={activeCategory}
                  className="w-full h-[500px] object-cover"
                />
              </div>
              <div className="mt-6 p-6 bg-secondary rounded-sm">
                <h3 className="font-heading text-xl font-semibold text-primary mb-2">
                  {activeCategory}
                </h3>
                <p className="font-body text-muted-foreground text-sm">
                  All items are prepared fresh daily using premium ingredients.
                  Please inform our staff of any dietary requirements or allergies.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-primary text-primary-foreground">
        <div className="container px-6 lg:px-12">
          <div className="text-center">
            <h2 className="font-heading text-2xl mb-2">BREWED</h2>
            <p className="font-script text-sm text-primary-foreground/70 mb-6">Coffee House</p>
            <p className="font-body text-sm text-primary-foreground/60">
              © 2024 Brewed Coffee House. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </Layout>
  );
};

export default Menu;
