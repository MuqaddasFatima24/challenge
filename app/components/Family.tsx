"use client";

import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";

export default function Family() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });
  const entryControls = useAnimation();

  useEffect(() => {
    if (inView) {
      entryControls.start({ opacity: 1, y: 0, transition: { duration: 0.8 } });
    }
  }, [inView, entryControls]);

  return (
    <section
      ref={ref}
      className="relative w-full overflow-hidden py-28
                 bg-gradient-to-b from-orange-400 via-orange-100 to-white"
    >
      {/* twinkle stars – same subtle vibe */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 40 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute w-1 h-1 rounded-full bg-white/80"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              y: [0, Math.random() * 30 - 15],
              x: [0, Math.random() * 30 - 15],
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              repeatType: "mirror",
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={entryControls}
        className="relative z-10 max-w-4xl mx-auto px-6 text-center"
      >
        <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
          From our family to yours
        </h2>

        <p className="text-lg md:text-xl text-orange-500 leading-relaxed">
          Quick Menu began as a family vision, and that spirit still drives us
          today. We’re on a mission to help local restaurants{" "}
          <span className="text-orange-600 font-semibold">thrive</span>.  
          We understand the long days, tight margins, and constant pressure to
          deliver. That’s why we’re committed to supporting you and your team
          with the tools, tech, and partnership you need to succeed.  
          Your success is what inspires us.
        </p>

        <div className="mt-8 text-orange-600 font-semibold">
          Muqaddas Fatima &nbsp;|&nbsp; Syed Muhammad Huzaifa  
          <span className="block text-orange-500 font-semibold mt-1">
            Co-Founders, Quick Menu
          </span>
        </div>
      </motion.div>

      {/* smooth fade to pure white at bottom */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent pointer-events-none" />
    </section>
  );
}
