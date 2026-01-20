import { motion } from "framer-motion";
import { Coffee } from "lucide-react";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

const SectionTitle = ({ title, subtitle, centered = true, light = false }: SectionTitleProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`mb-12 ${centered ? "text-center" : ""}`}
    >
      <div className={`separator-line mb-4 ${centered ? "max-w-xs mx-auto" : "max-w-xs"}`}>
        <Coffee className={`w-6 h-6 ${light ? "text-accent" : "text-accent"}`} />
      </div>
      <h2 className={`font-heading text-4xl md:text-5xl font-semibold mb-4 ${light ? "text-cream" : "text-primary"}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`font-body text-lg max-w-2xl ${centered ? "mx-auto" : ""} ${light ? "text-cream/80" : "text-muted-foreground"}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

export default SectionTitle;
