import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";
import { Heart, Leaf, Users, Award } from "lucide-react";

import cafeInterior from "@/assets/cafe-interior.jpg";
import coffeeBeans from "@/assets/coffee-beans.jpg";
import espressoPour from "@/assets/espresso-pour.jpg";

const values = [
  {
    icon: Heart,
    title: "Passion",
    description: "Every cup we serve is crafted with love and dedication to the art of coffee making.",
  },
  {
    icon: Leaf,
    title: "Sustainability",
    description: "We source our beans ethically and prioritize environmentally responsible practices.",
  },
  {
    icon: Users,
    title: "Community",
    description: "Our café is a gathering place where connections are made and stories are shared.",
  },
  {
    icon: Award,
    title: "Quality",
    description: "We never compromise on quality, from our beans to our pastries to our service.",
  },
];

const team = [
  { name: "Maria Santos", role: "Founder & Head Barista", desc: "15 years of coffee expertise" },
  { name: "James Chen", role: "Master Roaster", desc: "Crafting the perfect roast" },
  { name: "Sophie Williams", role: "Pastry Chef", desc: "Creating daily delights" },
];

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px]">
        <div className="absolute inset-0">
          <img
            src={cafeInterior}
            alt="Our café"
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
              About Us
            </h1>
            <p className="font-script text-xl text-cream/80">
              Our story, our passion, our promise
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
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
                title="Our Journey"
                subtitle="From a small dream to a beloved community hub."
                centered={false}
              />
              <div className="space-y-6 font-body text-muted-foreground leading-relaxed">
                <p>
                  Brewed Coffee House began in 2010 with a simple vision: to create a space where 
                  exceptional coffee meets genuine hospitality. What started as a small corner café 
                  has grown into a cherished gathering place for coffee lovers, students, professionals, 
                  and families alike.
                </p>
                <p>
                  Our founder, Maria Santos, spent years traveling the world, studying coffee cultures 
                  from Ethiopia to Colombia to Vietnam. She brought back not just knowledge, but a deep 
                  respect for the craft and the farmers who make it possible.
                </p>
                <p>
                  Today, every cup we serve carries that same spirit of discovery and care. We roast our 
                  own beans, bake our pastries fresh each morning, and greet every guest like a friend 
                  coming home.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative">
                <div className="img-hover-zoom rounded-sm overflow-hidden shadow-card">
                  <img src={coffeeBeans} alt="Our coffee beans" className="w-full h-96 object-cover" />
                </div>
                <div className="absolute -bottom-6 -left-6 p-6 bg-accent text-accent-foreground rounded-sm shadow-card">
                  <p className="font-heading text-3xl font-bold">2010</p>
                  <p className="font-body text-sm">Established</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 lg:py-32 bg-secondary">
        <div className="container px-6 lg:px-12">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 lg:p-12 bg-card rounded-sm shadow-card"
            >
              <h3 className="font-heading text-3xl font-semibold text-primary mb-4">
                Our Mission
              </h3>
              <p className="font-body text-muted-foreground leading-relaxed">
                To craft exceptional coffee experiences that bring people together, while supporting 
                sustainable practices and the communities that grow our beans. Every cup should be 
                a moment of joy, connection, and discovery.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-8 lg:p-12 bg-card rounded-sm shadow-card"
            >
              <h3 className="font-heading text-3xl font-semibold text-primary mb-4">
                Our Vision
              </h3>
              <p className="font-body text-muted-foreground leading-relaxed">
                To be more than just a coffee shop—to be a cornerstone of our community where 
                everyone feels welcome. We envision a world where great coffee is accessible, 
                sustainable, and always served with a smile.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 lg:py-32 bg-background bg-texture">
        <div className="container px-6 lg:px-12">
          <SectionTitle
            title="What We Believe"
            subtitle="The values that guide everything we do."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-secondary flex items-center justify-center">
                  <value.icon className="w-8 h-8 text-accent" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-primary mb-3">
                  {value.title}
                </h3>
                <p className="font-body text-muted-foreground text-sm">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="relative py-20 lg:py-32">
        <div className="absolute inset-0">
          <img
            src={espressoPour}
            alt="Making espresso"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-espresso/85" />
        </div>

        <div className="relative container px-6 lg:px-12">
          <SectionTitle
            title="Meet Our Team"
            subtitle="The passionate people behind every perfect cup."
            light
          />

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="text-center p-8 border border-cream/20 rounded-sm bg-cream/5 backdrop-blur-sm"
              >
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-accent/20 flex items-center justify-center">
                  <span className="font-heading text-2xl text-cream">
                    {member.name.split(" ").map(n => n[0]).join("")}
                  </span>
                </div>
                <h3 className="font-heading text-xl text-cream mb-1">{member.name}</h3>
                <p className="font-body text-accent text-sm mb-2">{member.role}</p>
                <p className="font-body text-cream/60 text-sm">{member.desc}</p>
              </motion.div>
            ))}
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

export default About;
