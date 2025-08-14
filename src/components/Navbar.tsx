"use client"; // <-- add this at the very top

import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
  const links = [
    { href: "/", label: "Home" },
    { href: "/login", label: "Login" },
    { href: "/upload", label: "Upload" },
    { href: "/gallery", label: "Gallery" },
  ];

  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full bg-white/70 backdrop-blur-md shadow-md z-50"
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo / App Name */}
        <Link href="/" className="text-2xl font-extrabold text-sky-600 hover:text-sky-700 transition-colors">
          ☁ CloudApp
        </Link>

        {/* Navigation Links */}
        <ul className="flex gap-6 text-gray-700 font-medium">
          {links.map((link, i) => (
            <motion.li
              key={link.href}
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Link
                href={link.href}
                className="hover:text-sky-500 transition-colors duration-300"
              >
                {link.label}
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.nav>
  );
}
