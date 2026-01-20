import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";
import { X } from "lucide-react";

import heroCafe from "@/assets/hero-cafe.jpg";
import latteArt from "@/assets/latte-art.jpg";
import breakfast from "@/assets/breakfast.jpg";
import coffeeBeans from "@/assets/coffee-beans.jpg";
import cafeInterior from "@/assets/cafe-interior.jpg";
import espressoPour from "@/assets/espresso-pour.jpg";
import dessert from "@/assets/dessert.jpg";
import sandwich from "@/assets/sandwich.jpg";

const galleryImages = [
  { src: heroCafe, alt: "Our cozy café interior", category: "Interior" },
  { src: latteArt, alt: "Beautiful latte art", category: "Drinks" },
  { src: breakfast, alt: "Fresh breakfast pastries", category: "Food" },
  { src: coffeeBeans, alt: "Premium coffee beans", category: "Behind the Scenes" },
  { src: cafeInterior, alt: "Customers enjoying coffee", category: "Interior" },
  { src: espressoPour, alt: "Espresso being poured", category: "Drinks" },
  { src: dessert, alt: "Delicious chocolate cake", category: "Food" },
  { src: sandwich, alt: "Fresh gourmet sandwich", category: "Food" },
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[350px]">
        <div className="absolute inset-0">
          <img
            src={cafeInterior}
            alt="Gallery"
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
              Gallery
            </h1>
            <p className="font-script text-xl text-cream/80">
              A glimpse into our world
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 lg:py-32 bg-background bg-texture">
        <div className="container px-6 lg:px-12">
          <SectionTitle
            title="Moments Captured"
            subtitle="From the perfect pour to the warmest smiles, explore our café through these snapshots."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`gallery-item relative cursor-pointer group ${
                  index === 0 || index === 5 ? "md:col-span-2 md:row-span-2" : ""
                }`}
                onClick={() => setSelectedImage(index)}
              >
                <div className="img-hover-zoom rounded-sm overflow-hidden shadow-card h-full">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className={`w-full object-cover ${
                      index === 0 || index === 5 ? "h-[400px] md:h-[500px]" : "h-72"
                    }`}
                  />
                </div>
                <div className="gallery-overlay rounded-sm">
                  <div className="text-center">
                    <span className="inline-block px-4 py-2 bg-accent text-accent-foreground text-sm font-body uppercase tracking-wider rounded-sm">
                      {image.category}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-espresso/95 z-50 flex items-center justify-center p-6"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-6 right-6 p-3 bg-cream/10 rounded-full text-cream hover:bg-cream/20 transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-6 h-6" />
            </button>

            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={galleryImages[selectedImage].src}
              alt={galleryImages[selectedImage].alt}
              className="max-w-full max-h-[80vh] object-contain rounded-sm shadow-card"
              onClick={(e) => e.stopPropagation()}
            />

            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
              <p className="font-body text-cream/80">{galleryImages[selectedImage].alt}</p>
              <p className="font-script text-accent">{galleryImages[selectedImage].category}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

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

export default Gallery;
