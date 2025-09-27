"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const services = [
  {
    number: "1",
    title: "All-in-one POS system",
    description:
      "Operate your entire restaurant from a single, powerful POS. Manage dine-in, takeout, and delivery orders while syncing menus, inventory, staff scheduling, and payment processing in real time. Eliminate manual errors and keep every team member on the same page front of house to kitchen without juggling multiple apps.",
    image: "/service1.png",
  },
  {
    number: "2",
    title: "Marketplace management",
    description:
      "Control all your marketplace listings Foodpanda, Careem, Uber Eats, and more from one dashboard. Update menus, pricing, and item availability everywhere instantly. Monitor performance across channels and respond to customer feedback without ever switching tabs.",
    image: "/service2.png",
  },
  {
    number: "3",
    title: "Kitchen display system",
    description:
      "Replace paper tickets with sleek digital screens. Orders appear the moment they’re placed, with color coded statuses and prep timers that help chefs prioritize tasks. Reduce mistakes during rush hours and keep service running at top speed even on your busiest nights.",
    image: "/service3.png",
  },
  {
    number: "4",
    title: "Real-time reporting",
    description:
      "Get live insights into sales, popular dishes, staff performance, and peak traffic hours. Our interactive reports help you spot trends, adjust staffing, and forecast demand so you can make data-driven decisions that increase profit and minimize waste.",
    image: "/service4.png",
  },
  {
    number: "5",
    title: "Marketing tools",
    description:
      "Grow your customer base with built-in marketing. Launch targeted SMS or email campaigns, create loyalty rewards, and send personalized offers to keep guests coming back. Track engagement and ROI right inside the same platform no extra integrations needed.",
    image: "/service5.png",
  },
];

export default function Service() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      className="relative w-full py-24 px-6 md:px-12 bg-cover bg-center"
      style={{ backgroundImage: "url('/bg2.png')" }}
    >
      {/* Light white overlay */}
      <div className="absolute inset-0 bg-white/70 backdrop-blur-[2px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* Main Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold text-center mb-16 text-gray-900"
        >
          Grow your <span className="text-orange-500">orders</span>, Simplify
          your <span className="text-orange-500">operations</span>
        </motion.h2>

        {/* Section Tabs */}
        <div className="flex justify-center flex-wrap gap-6 mb-12">
          {services.map((service, i) => (
            <button
              key={service.number}
              onClick={() => setActiveIndex(i)}
              className={`group relative text-lg md:text-xl font-medium transition-colors duration-300 ${
                activeIndex === i
                  ? "text-orange-500"
                  : "text-gray-900 hover:text-orange-500"
              }`}
            >
              <span className="mr-2">{service.number}</span>
              {service.title}
              {/* underline that appears smoothly on hover or when active */}
              <span
                className={`absolute left-0 -bottom-1 h-[2px] w-0 bg-orange-500 transition-all duration-300 group-hover:w-full ${
                  activeIndex === i ? "w-full" : ""
                }`}
              />
            </button>
          ))}
        </div>

        {/* Active Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <AnimatePresence mode="wait">
            <motion.div
              key={services[activeIndex].title}
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.6 }}
              className="space-y-6 text-gray-800"
            >
              <h3 className="text-2xl md:text-3xl font-semibold">
                {services[activeIndex].title}
              </h3>
              <p className="text-lg leading-relaxed">
                {services[activeIndex].description}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Right: Image */}
          <AnimatePresence mode="wait">
            <motion.div
              key={services[activeIndex].image}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ duration: 0.6 }}
              className="relative w-full h-80 md:h-96 rounded-xl overflow-hidden shadow-xl"
            >
              <Image
                src={services[activeIndex].image}
                alt={services[activeIndex].title}
                fill
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
