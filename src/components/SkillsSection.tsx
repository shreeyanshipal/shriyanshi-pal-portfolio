import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    title: "Talents",
    skills: ["Good Leadership", "Anchoring", "Dancing", "Event Management"],
    accent: "from-neon-cyan/10 to-neon-purple/5",
  },
  {
    title: "Soft Skills",
    skills: ["Project Management", "Team Leadership", "Business Presentation", "Communication"],
    accent: "from-neon-purple/10 to-neon-pink/5",
  },
  {
    title: "Languages",
    skills: ["English", "Hindi"],
    accent: "from-neon-pink/10 to-neon-cyan/5",
  },
];

const SkillsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.12, delayChildren: 0.2 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 60, filter: "blur(10px)", scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      scale: 1,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  const tagVariants = {
    hidden: { opacity: 0, scale: 0.6, filter: "blur(4px)" },
    visible: (i: number) => ({
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      transition: { duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] as const },
    }),
  };

  return (
    <section id="skills" ref={ref} className="relative py-32 md:py-44 overflow-hidden">
      <motion.div style={{ y: bgY }} className="absolute inset-0 pointer-events-none">
        <div className="floating-orb w-[400px] h-[400px] top-1/3 -left-32 bg-neon-cyan/8" style={{ animationDelay: "4s" }} />
        <div className="floating-orb w-[300px] h-[300px] bottom-20 right-0 bg-neon-purple/8" style={{ animationDelay: "1s" }} />
      </motion.div>

      <div className="container max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-2 mb-5"
        >
          <span className="h-px w-6 bg-neon-cyan/50" />
          <span className="text-xs font-medium tracking-[0.3em] uppercase text-neon-cyan">Expertise</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="font-display text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6"
        >
          Skills & <span className="gradient-text">Abilities</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-muted-foreground text-base md:text-lg max-w-xl mb-16"
        >
          A blend of creativity, leadership, and communication that drives impactful results.
        </motion.p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-3 gap-6"
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              variants={cardVariants}
              whileHover={{ y: -6, scale: 1.02 }}
              className="glass-card p-8 group hover:border-neon-cyan/30 transition-all duration-500 relative overflow-hidden"
            >
              {/* Hover gradient */}
              <div className={`absolute inset-0 bg-gradient-to-b ${category.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
              
              {/* Top accent line */}
              <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-neon-cyan/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative">
                <h3 className="font-display text-lg font-semibold text-foreground mb-6 flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-neon-cyan group-hover:neon-glow transition-all duration-500" />
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill, skillIdx) => (
                    <motion.span
                      key={skill}
                      custom={skillIdx}
                      variants={tagVariants}
                      initial="hidden"
                      animate={inView ? "visible" : "hidden"}
                      whileHover={{ scale: 1.08, y: -2 }}
                      className="skill-tag cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
