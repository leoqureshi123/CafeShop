import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronDown, MapPin, Clock, Phone } from "lucide-react";
import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";
import { Button } from "@/components/ui/button";

import heroCafe from "@/assets/hero-cafe.jpg";
import latteArt from "@/assets/latte-art.jpg";
import breakfast from "@/assets/breakfast.jpg";
import coffeeBeans from "@/assets/coffee-beans.jpg";
import cafeInterior from "@/assets/cafe-interior.jpg";

const featuredItems = [
  {
    image: latteArt,
    title: "Signature Latte",
    description: "Expertly crafted with premium beans",
  },
  {
    image: breakfast,
    title: "Morning Delight",
    description: "Fresh pastries & warm coffee",
  },
  {
    image: coffeeBeans,
    title: "Premium Beans",
    description: "Ethically sourced arabica",
  },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-screen">
        <div className="absolute inset-0">
          <img
            src={heroCafe}
            alt="Brewed Coffee House interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-hero" />
        </div>

        <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="stagger-children"
          >
            <p className="font-script text-xl md:text-2xl text-coffee-light mb-4">
              Premium Quality Since 2010
            </p>
            <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold text-cream mb-6 tracking-wide">
              BREWED
            </h1>
            <p className="font-body text-lg md:text-xl text-cream/80 mb-10 max-w-lg mx-auto">
              Where every cup tells a story. Experience the art of perfect coffee in a warm, welcoming atmosphere.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg" asChild>
                <Link to="/menu">View Menu</Link>
              </Button>
              <Button variant="accent" size="lg" asChild>
                <Link to="/contact">Visit Us</Link>
              </Button>
            </div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-10"
          >
            <ChevronDown className="w-8 h-8 text-cream animate-bounce-slow" />
          </motion.div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-20 lg:py-32 bg-background bg-texture">
        <div className="container px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <SectionTitle
                title="Our Story"
                subtitle="A passion for exceptional coffee crafted with love and dedication."
                centered={false}
              />
              <p className="font-body text-muted-foreground leading-relaxed mb-6">
                At Brewed Coffee House, we believe that great coffee is more than just a beverage—it's an experience. 
                Since 2010, we've been serving our community with hand-selected, ethically sourced beans roasted to 
                perfection. Our cozy atmosphere invites you to slow down, connect, and savor every sip.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-8">
                Whether you're a coffee connoisseur or simply seeking a warm escape, our doors are always open. 
                Join us for expertly crafted drinks, fresh pastries, and the kind of genuine hospitality that 
                makes every visit feel like coming home.
              </p>
              <Button variant="outline" asChild>
                <Link to="/about">Learn More</Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="img-hover-zoom rounded-sm overflow-hidden shadow-card">
                  <img src={latteArt} alt="Latte art" className="w-full h-64 object-cover" />
                </div>
                <div className="img-hover-zoom rounded-sm overflow-hidden shadow-card mt-8">
                  <img src={coffeeBeans} alt="Coffee beans" className="w-full h-64 object-cover" />
                </div>
              </div>
              <div className="absolute -bottom-8 -right-4 lg:-right-8 bg-accent text-accent-foreground p-6 rounded-sm shadow-card">
                <p className="font-heading text-3xl font-bold">15+</p>
                <p className="font-body text-sm">Years of Excellence</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Items Section */}
      <section className="py-20 lg:py-32 bg-secondary">
        <div className="container px-6 lg:px-12">
          <SectionTitle
            title="Featured Selections"
            subtitle="Discover our most beloved creations, crafted with passion and precision."
          />

          <div className="grid md:grid-cols-3 gap-8">
            {featuredItems.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="group"
              >
                <div className="img-hover-zoom rounded-sm overflow-hidden shadow-card mb-6">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-72 object-cover"
                  />
                </div>
                <h3 className="font-heading text-2xl font-semibold text-primary mb-2">
                  {item.title}
                </h3>
                <p className="font-body text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="text-center mt-12"
          >
            <Button variant="default" size="lg" asChild>
              <Link to="/menu">Explore Full Menu</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Atmosphere Section */}
      <section className="relative py-20 lg:py-32">
        <div className="absolute inset-0">
          <img
            src={cafeInterior}
            alt="Café atmosphere"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-espresso/75" />
        </div>

        <div className="relative container px-6 lg:px-12 text-center">
          <SectionTitle
            title="A Space to Unwind"
            subtitle="More than just coffee—a sanctuary for connection, creativity, and comfort."
            light
          />

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {[
              { icon: MapPin, title: "Prime Location", desc: "123 Coffee Street, Downtown" },
              { icon: Clock, title: "Open Daily", desc: "Mon-Sat: 7AM-9PM, Sun: 8AM-6PM" },
              { icon: Phone, title: "Get in Touch", desc: "+1 (555) 123-4567" },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="p-6 border border-cream/20 rounded-sm bg-cream/5 backdrop-blur-sm"
              >
                <item.icon className="w-8 h-8 text-accent mx-auto mb-4" />
                <h3 className="font-heading text-xl text-cream mb-2">{item.title}</h3>
                <p className="font-body text-cream/70">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="mt-12"
          >
            <Button variant="hero" size="lg" asChild>
              <Link to="/contact">Plan Your Visit</Link>
            </Button>
          </motion.div>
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

export default Index;
