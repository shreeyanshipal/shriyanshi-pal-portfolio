import { motion } from "framer-motion";

const words = [
  "Leadership",
  "Innovation",
  "Strategy",
  "Entrepreneurship",
  "Growth",
  "Vision",
  "Resilience",
  "Impact",
  "Creativity",
  "Excellence",
];

const MarqueeSection = () => {
  const marqueeContent = [...words, ...words];

  return (
    <div className="relative py-12 overflow-hidden border-y border-border/30">
      <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background z-10 pointer-events-none" />
      
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="flex gap-8 whitespace-nowrap"
      >
        {marqueeContent.map((word, i) => (
          <span
            key={i}
            className="font-display text-2xl md:text-4xl font-bold tracking-tight text-foreground/[0.07] select-none flex items-center gap-8"
          >
            {word}
            <span className="w-2 h-2 rounded-full bg-neon-cyan/20" />
          </span>
        ))}
      </motion.div>
    </div>
  );
};

export default MarqueeSection;
