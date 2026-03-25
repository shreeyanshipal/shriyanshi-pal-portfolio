import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Sparkles, Target, Lightbulb } from "lucide-react";

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  const traits = [
    { icon: Target, label: "Strategic Thinker", desc: "Identifying patterns and opportunities others miss" },
    { icon: Lightbulb, label: "Problem Solver", desc: "Turning complex challenges into elegant solutions" },
    { icon: Sparkles, label: "Growth Mindset", desc: "Continuously evolving through learning and iteration" },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.15, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -40, filter: "blur(8px)" },
    visible: {
      opacity: 1,
      x: 0,
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section id="about" ref={ref} className="relative py-32 md:py-44 overflow-hidden">
      {/* Parallax orb */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 pointer-events-none">
        <div className="floating-orb w-[400px] h-[400px] -top-20 -right-20 bg-neon-purple/12" style={{ animationDelay: "2s" }} />
        <div className="floating-orb w-[250px] h-[250px] bottom-20 left-10 bg-neon-cyan/8" style={{ animationDelay: "4s" }} />
      </motion.div>

      <div className="container max-w-6xl relative z-10">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: visual cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="relative"
          >
            <div className="space-y-5">
              {traits.map((trait, i) => (
                <motion.div
                  key={trait.label}
                  variants={itemVariants}
                  whileHover={{ x: 8, scale: 1.02 }}
                  className="glass-card p-6 flex items-center gap-5 group hover:border-neon-cyan/30 transition-all duration-500 relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-neon-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative w-13 h-13 rounded-xl bg-secondary flex items-center justify-center group-hover:neon-glow transition-all duration-500">
                    <trait.icon className="w-5 h-5 text-neon-cyan" />
                  </div>
                  <div className="relative">
                    <span className="text-foreground font-display font-semibold text-base block">{trait.label}</span>
                    <span className="text-muted-foreground text-xs mt-0.5 block">{trait.desc}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Decorative accent line */}
            <motion.div
              initial={{ scaleY: 0 }}
              animate={inView ? { scaleY: 1 } : {}}
              transition={{ duration: 1, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -left-4 top-4 bottom-4 w-px bg-gradient-to-b from-transparent via-neon-cyan/40 to-transparent origin-top hidden md:block"
            />
          </motion.div>

          {/* Right: text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
              animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ delay: 0.1, duration: 0.7 }}
              className="inline-flex items-center gap-2 mb-5"
            >
              <span className="h-px w-6 bg-neon-cyan/50" />
              <span className="text-xs font-medium tracking-[0.3em] uppercase text-neon-cyan">About Me</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-8 leading-[1.05]"
            >
              Building the{" "}
              <span className="gradient-text">future</span>,<br />
              one venture at a time
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
              animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="space-y-5"
            >
              <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                Actively pursuing startup opportunities, with a focus on problem-solving,
                strategic thinking, and execution. Skilled in identifying market gaps,
                developing ideas into viable products, and adapting quickly in dynamic environments.
              </p>
              <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                Committed to continuous learning, leadership, and delivering value through
                creativity, resilience, and a growth mindset.
              </p>
            </motion.div>

            {/* Decorative bottom line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="h-px w-full bg-gradient-to-r from-neon-cyan/30 via-neon-purple/20 to-transparent mt-10 origin-left"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
