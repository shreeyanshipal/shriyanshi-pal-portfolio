import { motion } from "framer-motion";

const Footer = () => (
  <footer className="relative py-12 border-t border-border/30">
    <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    <div className="container relative z-10 flex flex-col md:flex-row items-center justify-between gap-4">
      <motion.a
        href="#"
        className="font-display text-lg font-bold tracking-tight"
        whileHover={{ scale: 1.05 }}
      >
        <span className="gradient-text">SP</span>
      </motion.a>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-xs text-muted-foreground"
      >
        © 2026 Shriyanshi Pal · All rights reserved
      </motion.p>
    </div>
  </footer>
);

export default Footer;
