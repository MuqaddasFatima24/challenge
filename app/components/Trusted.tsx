"use client";

import { motion } from "framer-motion";
import Image from "next/image";

// Demo data – replace country codes/dates as you like
const testimonials = [
  {
    name: "Luna Café",
    country: "USA",
    date: "July 2025",
    img: "/client1.png",
    quote:
      "Quick Menu transformed our service. Guests scan a QR code, order, and get live updates—cutting staff costs and boosting satisfaction.",
  },
  {
    name: "Urban Dine",
    country: "UK",
    date: "June 2025",
    img: "/client2.png",
    quote:
      "The live dashboard shows every step from kitchen to pickup. Customers love the speed; we love the control.",
  },
  {
    name: "Harvest Bistro",
    country: "Canada",
    date: "May 2025",
    img: "/client3.png",
    quote:
      "Take-away and dine-in guests order right from their phones. Notifications tell them when food is ready—no waiting around.",
  },
  {
    name: "The Corner Grill",
    country: "Australia",
    date: "April 2025",
    img: "/client4.png",
    quote:
      "No more printed menus. Quick Menu’s QR system slashed printing costs and reduced staff hours while keeping service top-notch.",
  },
];

export default function Trusted() {
  return (
    <section className="relative w-full bg-gradient-to-br from-orange-50 via-white to-orange-100 py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900">
            Why we’re <span className="text-orange-500">rated #1</span> in{" "}
            <span className="text-orange-600">restaurant tech</span>
          </h2>
          <p className="mt-4 text-lg text-gray-700 max-w-2xl mx-auto">
            20,000+ restaurants trust Quick Menu to cut costs, streamline staff,
            and deliver seamless QR-code ordering.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/80 backdrop-blur-md shadow-lg rounded-xl p-8 border border-orange-100 hover:shadow-orange-200 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center mb-4">
                {/* Client photo */}
                <Image
                  src={t.img}
                  alt={t.name}
                  width={60}
                  height={60}
                  className="rounded-full border border-orange-200 mr-4"
                />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {t.name}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    {/* country icon placeholder—replace with real flag images or a flag-icon lib */}
                    <span className="inline-block w-4 h-4 bg-orange-300 rounded-full"></span>
                    <span>{t.country}</span>•<span>{t.date}</span>
                  </div>
                </div>
              </div>
              <p className="text-gray-800 leading-relaxed">“{t.quote}”</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
