import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Award } from "lucide-react";

const education = [
  {
    period: "2025 – 2028",
    title: "BBA + Digital Business & Entrepreneurship",
    institution: "Indian Institute of Management Bangalore (IIMB)",
    score: null,
    icon: GraduationCap,
    highlight: true,
  },
  {
    period: "2025",
    title: "Higher Secondary (12th) — Commerce",
    institution: "City International School, Dhar",
    score: "98.2% · CBSE",
    icon: Award,
    highlight: false,
  },
  {
    period: "2023",
    title: "Secondary (10th)",
    institution: "Dhar Public School",
    score: "91.8% · CBSE",
    icon: Award,
    highlight: false,
  },
];

const EducationSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const lineHeight = useTransform(scrollYProgress, [0.1, 0.6], ["0%", "100%"]);

  return (
    <section id="education" ref={ref} className="relative py-32 md:py-44 overflow-hidden">
      <motion.div style={{ y: bgY }} className="absolute inset-0 pointer-events-none">
        <div className="floating-orb w-[300px] h-[300px] bottom-10 right-0 bg-neon-purple/12" style={{ animationDelay: "1s" }} />
        <div className="floating-orb w-[250px] h-[250px] top-20 left-10 bg-neon-cyan/6" style={{ animationDelay: "3s" }} />
      </motion.div>

      <div className="container max-w-5xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-2 mb-5"
        >
          <span className="h-px w-6 bg-neon-cyan/50" />
          <span className="text-xs font-medium tracking-[0.3em] uppercase text-neon-cyan">Journey</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="font-display text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-16"
        >
          Education & <span className="gradient-text">Milestones</span>
        </motion.h2>

        <div className="relative">
          {/* Animated timeline line */}
          <div className="absolute left-[19px] md:left-[23px] top-0 bottom-0 w-px bg-border/30" />
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-[19px] md:left-[23px] top-0 w-px bg-gradient-to-b from-neon-cyan/60 via-neon-purple/40 to-neon-cyan/20"
          />

          <div className="space-y-8">
            {education.map((edu, i) => (
              <motion.div
                key={edu.title}
                initial={{ opacity: 0, x: -50, filter: "blur(8px)" }}
                animate={inView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
                transition={{
                  delay: 0.3 + i * 0.2,
                  duration: 0.8,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative pl-14 md:pl-16 group"
              >
                {/* Timeline dot with icon */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{ delay: 0.4 + i * 0.2, type: "spring", stiffness: 300, damping: 15 }}
                  className={`absolute left-1.5 md:left-2 top-6 w-8 h-8 rounded-full flex items-center justify-center ${
                    edu.highlight
                      ? "bg-neon-cyan/20 neon-glow"
                      : "bg-secondary"
                  } transition-all duration-500 group-hover:neon-glow`}
                >
                  <edu.icon className="w-3.5 h-3.5 text-neon-cyan" />
                </motion.div>

                <motion.div
                  whileHover={{ x: 6, scale: 1.01 }}
                  className={`glass-card p-7 md:p-8 transition-all duration-500 relative overflow-hidden ${
                    edu.highlight
                      ? "border-neon-cyan/20 hover:border-neon-cyan/40"
                      : "hover:border-neon-cyan/30"
                  }`}
                >
                  {edu.highlight && (
                    <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 to-neon-purple/3 pointer-events-none" />
                  )}
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-neon-cyan/20 via-transparent to-neon-purple/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative">
                    <span className="text-[11px] font-medium tracking-[0.25em] uppercase text-neon-cyan">
                      {edu.period}
                    </span>
                    <h3 className="font-display text-lg md:text-xl font-semibold text-foreground mt-2.5 leading-snug">
                      {edu.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1.5">{edu.institution}</p>
                    {edu.score && (
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={inView ? { opacity: 1 } : {}}
                        transition={{ delay: 0.6 + i * 0.2 }}
                        className="inline-flex items-center gap-2 mt-3 text-xs font-medium text-neon-cyan/80"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan/60" />
                        {edu.score}
                      </motion.p>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
