"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="hero"
      className="
        relative overflow-hidden
        flex flex-col md:flex-row items-center justify-between
        px-6 md:px-16 py-24
        bg-cover bg-center
      "
      style={{
        backgroundImage: "url('/bg1.png')",
      }}
    >
      {/* translucent overlay to blend bg image with gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/70 via-orange-50/60 to-white/70 pointer-events-none"></div>

      {/* Left: text */}
      <div className="relative max-w-xl space-y-6 text-black md:pr-10 z-10">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
          <span className="text-orange-600">QR-Smart</span> Menus for
          Modern Restaurants
        </h1>

        <p className="text-lg md:text-xl text-gray-800">
          Guests scan, browse, and order—<strong className="text-orange-600">
          instantly</strong>. Upload your menu once and our platform creates a
          unique QR code for every table. No paper. No hassle.
        </p>

        <button className="
          px-8 py-3 bg-orange-600 text-white rounded-xl
          hover:bg-orange-700 hover:scale-105 transition
        ">
          Get Your Demo
        </button>
      </div>

      {/* Right: hero image */}
      <div className="relative w-[340px] h-[340px] md:w-[520px] md:h-[520px] mt-12 md:mt-0 z-10">
        <Image
          src="/hero.png"
          alt="QR menu scanning illustration"
          fill
          className="object-contain drop-shadow-2xl"
          priority
        />
      </div>

      {/* Floating spark dots for tech vibe */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={i}
            className="absolute w-1.5 h-1.5 bg-orange-400 rounded-full animate-bounce"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>
    </section>
  );
}
