import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, ArrowUpRight } from "lucide-react";

const ContactSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" ref={ref} className="relative py-32 md:py-44 overflow-hidden">
      <div className="floating-orb w-[500px] h-[500px] -bottom-28 left-1/4 bg-neon-cyan/8" style={{ animationDelay: "3s" }} />
      <div className="floating-orb w-[300px] h-[300px] top-20 right-10 bg-neon-purple/8" style={{ animationDelay: "1s" }} />
      <div className="glow-overlay" />

      <div className="container max-w-4xl relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
            animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 mb-5"
          >
            <span className="h-px w-8 bg-neon-cyan/50" />
            <span className="text-xs font-medium tracking-[0.4em] uppercase text-neon-cyan">Connect</span>
            <span className="h-px w-8 bg-neon-cyan/50" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
            animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ delay: 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-6 leading-[1.05]"
          >
            Let's Build{" "}
            <span className="gradient-text">Something</span>
            <br />
            Together
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="text-muted-foreground text-lg max-w-xl mx-auto"
          >
            Feel free to reach out for collaborations, opportunities, or just a friendly chat.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50, filter: "blur(8px)", scale: 0.95 }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)", scale: 1 } : {}}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center"
        >
          <motion.a
            href="mailto:shreeyanshipal067@gmail.com"
            whileHover={{ scale: 1.03, y: -4 }}
            whileTap={{ scale: 0.98 }}
            className="glass-card p-7 flex items-center gap-5 group hover:border-neon-cyan/40 transition-all duration-500 max-w-lg w-full relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-neon-cyan/5 to-neon-purple/3 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative w-13 h-13 rounded-xl bg-secondary flex items-center justify-center group-hover:neon-glow transition-all duration-500">
              <Mail className="w-5 h-5 text-neon-cyan group-hover:rotate-12 transition-transform duration-300" />
            </div>
            <span className="relative text-sm md:text-base font-medium text-foreground flex-1 truncate">
              shreeyanshipal067@gmail.com
            </span>
            <ArrowUpRight className="relative w-5 h-5 text-muted-foreground group-hover:text-neon-cyan group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 opacity-0 group-hover:opacity-100" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
