// app/page.tsx (or app/home/page.tsx depending on your structure)
"use client";
import Image from "next/image";
import { motion } from "framer-motion";

const cloudImages = [
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1499346030926-9a72daac6c63?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1446822775955-c34f483b410b?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1496483353456-90997957cf99?auto=format&fit=crop&w=800&q=80",
];


export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 via-white to-sky-50 text-gray-800 overflow-hidden">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center py-16"
      >
        <h1 className="text-5xl font-extrabold text-sky-600 drop-shadow-lg">
          ☁ My Cloud Native App
        </h1>
        <p className="mt-4 text-lg text-gray-500">
          Float through the beauty of the clouds ☁
        </p>
      </motion.div>

      {/* Cloud Gallery */}
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 pb-16">
        {cloudImages.map((src, i) => (
          <motion.div
            key={i}
            className="relative overflow-hidden rounded-2xl shadow-lg group"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.5 }}
            whileHover={{ scale: 1.05 }}
          >
            <Image
              src={src}
              alt={`Cloud ${i + 1}`}
              width={400}
              height={300}
              className="object-cover w-full h-64 transition-transform duration-500 group-hover:scale-110"
            />
            <motion.div
              className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 flex items-end p-4 transition-opacity duration-500"
            >
              <p className="text-white text-lg font-semibold">
                Cloud #{i + 1}
              </p>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Floating Clouds Animation (Background) */}
      <motion.div
        className="absolute top-10 left-[-100px] w-64 h-64 bg-white rounded-full opacity-30 blur-3xl"
        animate={{ x: [0, 200, 0], y: [0, 50, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 right-[-100px] w-64 h-64 bg-white rounded-full opacity-30 blur-3xl"
        animate={{ x: [0, -200, 0], y: [0, -50, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
