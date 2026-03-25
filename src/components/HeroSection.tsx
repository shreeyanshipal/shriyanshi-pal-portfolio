import { motion, useScroll, useTransform } from "framer-motion";
import { Mail, ArrowDown } from "lucide-react";
import { useRef } from "react";

const HeroSection = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.6], [1, 0.92]);
  const orbScale = useTransform(scrollYProgress, [0, 1], [1, 1.6]);

  const letterVariants = {
    hidden: { opacity: 0, y: 80, rotateX: -40, filter: "blur(12px)" },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      filter: "blur(0px)",
      transition: {
        duration: 1,
        delay: 0.5 + i * 0.06,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    }),
  };

  const firstName = "Shriyanshi";
  const lastName = "Pal";

  return (
    <section
      ref={containerRef}
      className="relative min-h-[110vh] flex items-center justify-center overflow-hidden hero-gradient-bg"
    >
      {/* Animated orbs with parallax */}
      <motion.div
        style={{ scale: orbScale }}
        className="absolute inset-0 pointer-events-none"
      >
        <div
          className="floating-orb w-[600px] h-[600px] -top-40 -right-40 bg-neon-cyan/15"
          style={{ animationDelay: "0s" }}
        />
        <div
          className="floating-orb w-[500px] h-[500px] bottom-0 -left-28 bg-neon-purple/15"
          style={{ animationDelay: "3s" }}
        />
        <div
          className="floating-orb w-[350px] h-[350px] top-1/2 right-1/4 bg-neon-pink/8"
          style={{ animationDelay: "5s" }}
        />
      </motion.div>

      {/* Animated grid overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.25 }}
        transition={{ duration: 2, delay: 0.5 }}
        className="absolute inset-0 grid-bg"
      />

      {/* Horizontal light sweep */}
      <motion.div
        initial={{ x: "-100%", opacity: 0 }}
        animate={{ x: "200%", opacity: [0, 0.6, 0] }}
        transition={{ duration: 3, delay: 1.5, ease: "easeInOut" }}
        className="absolute top-1/2 -translate-y-1/2 w-[400px] h-[2px] bg-gradient-to-r from-transparent via-neon-cyan/60 to-transparent pointer-events-none"
      />

      {/* Glow overlays */}
      <div className="glow-overlay" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent pointer-events-none" />

      {/* Grain */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          animation: "grain 8s steps(10) infinite",
        }}
      />

      <motion.div
        style={{ y: heroY, opacity: heroOpacity, scale: heroScale }}
        className="container relative z-10 max-w-5xl text-center"
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 mb-8"
        >
          <span className="h-px w-8 bg-neon-cyan/50" />
          <span className="text-xs font-medium tracking-[0.4em] uppercase text-neon-cyan">
            Portfolio
          </span>
          <span className="h-px w-8 bg-neon-cyan/50" />
        </motion.div>

        {/* Name - per-letter animation */}
        <div className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[9rem] font-bold tracking-tighter leading-[0.85] mb-8"
          style={{ perspective: "1000px" }}
        >
          <div className="block text-foreground overflow-hidden">
            {firstName.split("").map((letter, i) => (
              <motion.span
                key={i}
                custom={i}
                variants={letterVariants}
                initial="hidden"
                animate="visible"
                className="inline-block"
              >
                {letter}
              </motion.span>
            ))}
          </div>
          <div className="block overflow-hidden mt-2">
            {lastName.split("").map((letter, i) => (
              <motion.span
                key={i}
                custom={i + firstName.length}
                variants={letterVariants}
                initial="hidden"
                animate="visible"
                className="inline-block gradient-text"
              >
                {letter}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Subtitle with blur reveal */}
        <motion.p
          initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration: 1,
            delay: 1.4,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-14"
        >
          Entrepreneurial-driven individual with a passion for building{" "}
          <span className="text-foreground font-medium">
            innovative solutions
          </span>{" "}
          and creating{" "}
          <span className="text-foreground font-medium">
            scalable businesses
          </span>
          .
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 1.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <motion.a
            href="mailto:shreeyanshipal067@gmail.com"
            className="cta-primary group"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            <Mail className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
            Get in Touch
          </motion.a>
          <motion.a
            href="#about"
            className="cta-secondary group"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            Explore
            <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform duration-300" />
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-3"
        >
          <span className="text-[10px] text-muted-foreground tracking-[0.3em] uppercase">
            Scroll
          </span>
          <div className="w-[1px] h-8 bg-gradient-to-b from-neon-cyan/60 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
