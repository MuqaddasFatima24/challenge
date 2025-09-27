"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  Mail,
  MessageSquare,
  Instagram,
  Twitter,
  Linkedin,
} from "lucide-react";

export default function Footer() {
  const products = [
    "POS system",
    "Online ordering",
    "Websites",
    "Mobile apps",
    "Self-service kiosks",
    "Restaurant marketing",
  ];

  const features = [
    "Kitchen display system",
    "Order management",
    "POS hardware",
    "Payments",
    "Reporting",
    "Health and food safety",
    "Integrations",
    "Delivery",
    "Explore all features",
  ];

  const company = [
    "About us",
    "Careers",
    "Consumer information",
    "Partner program",
    "Flipdish Labs",
    "The Side Dish",
    "EU Digital Services Act",
    "EU Accessibility Act",
    "Flipdish Branding",
  ];

  const legal = [
    "Terms",
    "Privacy policy",
    "Cookie policy",
    "System status",
    "Cookie settings",
  ];

  const hoverClass =
    "relative inline-block after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[1.5px] after:bg-orange-500 after:transition-all after:duration-300 hover:text-orange-500 hover:after:w-full";

  return (
    <footer className="bg-black text-white px-6 md:px-12 lg:px-20 pt-16">
      {/* Align all four columns to top with items-start */}
      <div className="max-w-7xl mx-auto grid gap-12 md:grid-cols-4 items-start">
        {/* Logo & Contact */}
        <div className="space-y-4 -mt-9">
          <Image src="/logo.png" alt="Quick Menu" width={150} height={150} />

          <p className="text-sm leading-relaxed">
            First Floor Heron House<br />
            Corrig Road<br />
            Sandyford Business Park<br />
            Dublin 18, Ireland<br />
            D18 Y2X6
          </p>

          <div className="flex items-center gap-2 text-sm mt-2">
            <Phone className="w-4 h-4 text-orange-500" />
            +353 1 697 2801
          </div>

          <div className="flex gap-4 mt-4">
            <Link href="mailto:info@quickmenu.com" className={hoverClass}>
              <Mail className="w-5 h-5" />
            </Link>
            <Link href="#" className={hoverClass}>
              <MessageSquare className="w-5 h-5" />
            </Link>
            <Link href="#" className={hoverClass}>
              <Instagram className="w-5 h-5" />
            </Link>
            <Link href="#" className={hoverClass}>
              <Twitter className="w-5 h-5" />
            </Link>
            <Link href="#" className={hoverClass}>
              <Linkedin className="w-5 h-5" />
            </Link>
          </div>
        </div>

        {/* Products */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Products</h3>
          <ul className="space-y-2">
            {products.map((p) => (
              <li key={p}>
                <Link href="#" className={hoverClass}>
                  {p}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Features */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Features</h3>
          <ul className="space-y-2">
            {features.map((f) => (
              <li key={f}>
                <Link href="#" className={hoverClass}>
                  {f}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Company</h3>
          <ul className="space-y-2">
            {company.map((c) => (
              <li key={c}>
                <Link href="#" className={hoverClass}>
                  {c}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Legal */}
      <div className="border-t border-gray-700 mt-12 pt-6 flex flex-col items-center gap-3">
        <div className="flex flex-wrap justify-center gap-6 text-sm">
          {legal.map((l) => (
            <Link key={l} href="#" className={hoverClass}>
              {l}
            </Link>
          ))}
        </div>
        <p className="text-sm">© 2025 Quick Menu. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
