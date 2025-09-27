"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "What is an online ordering system & how does it work?",
    answer:
      "Quick Menu lets customers scan a QR code, browse your menu, place orders, and pay directly from their phone. Orders appear instantly on your dashboard.",
  },
  {
    question: "Why is Quick Menu the best online ordering system?",
    answer:
      "Quick Menu reduces staffing costs, speeds up service, and gives restaurants full control with an easy-to-use dashboard.",
  },
  {
    question: "How can I set up online ordering for free with no technical experience?",
    answer:
      "Just sign up, upload your menu, and your QR code is generated automatically—no coding or complex setup required.",
  },
  {
    question: "Can I still accept online orders if I don't have a website?",
    answer:
      "Yes, Quick Menu creates a unique link and QR code that customers can use without any website needed.",
  },
  {
    question: "Can I use Quick Menu for contactless table ordering?",
    answer:
      "Absolutely. Each table can have its own QR code so customers can order and pay without waiting for a server.",
  },
  {
    question: "Does Quick Menu send notifications when orders are ready?",
    answer:
      "Yes, both staff and customers receive instant notifications when an order is prepared.",
  },
  {
    question: "Is Quick Menu compatible with my existing POS system?",
    answer:
      "Quick Menu integrates with most modern POS systems and exports detailed sales reports for easy tracking.",
  },
  {
    question: "Can I customize the menu design and branding?",
    answer:
      "You can fully customize menu images, colors, and layout to match your restaurant’s brand identity.",
  },
  {
    question: "Is Quick Menu free to start?",
    answer:
      "Yes, you can get started on a free plan and upgrade later for advanced analytics and marketing tools.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Heading with orange underline on hover */}
        <h2 className="group text-3xl md:text-4xl font-bold text-center text-black mb-10 inline-block relative cursor-pointer">
          Frequently Asked Questions
          <span className="absolute left-1/2 -bottom-1 h-[2px] w-0 bg-orange-500 transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
        </h2>

        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <div key={i} className="space-y-2">
              {/* Question Box */}
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full text-left border border-orange bg-white rounded-full px-6 py-4
                           text-black font-medium hover:shadow-md transition-all"
              >
                {faq.question}
              </button>

              {/* Answer Box */}
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3 }}
                    className="ml-6 bg-orange-400 text-white rounded-full px-6 py-4 shadow-md"
                  >
                    {faq.answer}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
