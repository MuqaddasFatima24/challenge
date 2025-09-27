"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section className="relative w-full bg-white py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left: Transparent PNG with subtle orange shadow */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative flex justify-center md:justify-end"
        >
          <Image
            src="/about1.png"
            alt="Quick Menu Orders"
            width={500}
            height={500}
            priority
            className="drop-shadow-[0_15px_35px_rgba(249,115,22,0.45)]" // soft orange glow
          />
        </motion.div>

        {/* Right: Text */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-6 text-gray-800"
        >
          <p className="uppercase tracking-wide text-orange-500 font-semibold">
            Quick Menu – Fast, Simple, Smart
          </p>

          <h2 className="text-3xl md:text-5xl font-bold text-gray-900">
            Enjoy the <span className="text-orange-500">Simplicity</span> of Quick Menu
          </h2>

          <p className="text-lg leading-relaxed">
            No special device required—accept incoming orders right from your own
            smartphone or tablet. With the Quick Menu app, you can manage online
            food orders with a single tap, keep customers updated in real time,
            and streamline your entire workflow without extra hardware.
          </p>
          <p className="text-lg leading-relaxed">
            Simply install our free order-management app for Android or iOS,
            sign in, and start receiving orders instantly. Quick Menu brings
            professional tools to the devices you already use, so your team can
            focus on great food and great service.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
