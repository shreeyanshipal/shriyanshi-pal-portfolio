import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const PhilosophySection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-28 md:py-40 overflow-hidden">
      <div className="glow-overlay" />

      <div className="container max-w-4xl relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="w-10 h-10 mx-auto mb-10 rounded-full border border-border/50 flex items-center justify-center"
        >
          <span className="text-neon-cyan text-lg font-display">"</span>
        </motion.div>

        <motion.blockquote
          initial={{ opacity: 0, y: 50, filter: "blur(12px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ delay: 0.15, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-2xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-[1.15] mb-8"
        >
          The best way to predict the{" "}
          <span className="gradient-text">future</span> is to{" "}
          <span className="gradient-text">create</span> it.
        </motion.blockquote>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex items-center justify-center gap-3"
        >
          <span className="h-px w-8 bg-border/50" />
          <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground">
            Philosophy
          </span>
          <span className="h-px w-8 bg-border/50" />
        </motion.div>
      </div>
    </section>
  );
};

export default PhilosophySection;
