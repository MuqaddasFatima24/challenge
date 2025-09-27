"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

const logos = Array.from({ length: 11 }, (_, i) => `/logo${i + 1}.png`);

export default function LogoSection() {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });
  const marqueeControls = useAnimation();
  const entryControls = useAnimation();
  const started = useRef(false);

  useEffect(() => {
    if (inView) {
      marqueeControls.start({
        x: ["0%", "-50%"],
        transition: {
          x: { repeat: Infinity, repeatType: "loop", duration: 22, ease: "linear" },
        },
      });
      entryControls.start({ opacity: 1, y: 0, transition: { duration: 0.8 } });

      if (!started.current) {
        started.current = true;
        const start = performance.now();
        const end = 5000;
        const duration = 1800;
        const step = (now: number) => {
          const p = Math.min((now - start) / duration, 1);
          setCount(Math.floor(p * end));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    }
  }, [inView, marqueeControls, entryControls]);

  return (
    <section
      id="logos"
      ref={ref}
      className="relative w-full overflow-hidden py-28
                 bg-gradient-to-b from-orange-400 via-orange-100 to-white"
      aria-label="Trusted by brands"
    >
      {/* Twinkle stars for subtle tech vibe */}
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

      {/* Heading + counter */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={entryControls}
        className="relative z-10 max-w-5xl mx-auto px-6 text-center"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-white">
          Join{" "}
          <span className="text-orange-600">
            {count.toLocaleString()}+
          </span>{" "}
          restaurants using our QR-smart menus
        </h2>
        <p className="mt-3 text-gray-700 max-w-2xl mx-auto">
          Upload your menu once, generate unique QR codes, and let guests scan &amp; order instantly.
        </p>
      </motion.div>

      {/* Infinite marquee of logos */}
      <div className="relative z-10 mt-10">
        <div className="mx-auto max-w-6xl overflow-hidden px-6">
          <motion.div
            animate={marqueeControls}
            className="flex items-center gap-10"
            style={{ width: "200%" }}
          >
            {[...logos, ...logos].map((src, idx) => (
              <div key={idx} className="flex items-center justify-center min-w-[96px]">
                <Image
                  src={src}
                  alt={`brand ${idx % logos.length + 1}`}
                  width={90}
                  height={44}
                  className="object-contain transition-transform duration-300 hover:scale-105"
                  priority={idx < logos.length}
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Smooth fade to pure white bottom */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent pointer-events-none" />
    </section>
  );
}
