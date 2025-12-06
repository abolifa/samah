"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full min-h-screen overflow-hidden bg-white flex items-center"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ duration: 1.2 }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,1)_0%,rgba(230,230,230,0.7)_40%,rgba(210,210,210,0.4)_100%)]"
      />

      {/* TEXTURED NOISE */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.15 }}
        transition={{ duration: 1.4 }}
      >
        <div className="w-full h-full bg-[url('/meta/noise.jpg')] opacity-50 mix-blend-soft-light" />
      </motion.div>

      {/* GEOMETRIC SHAPES — NOW STRONGER + MORE VISIBLE */}

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.9 }}
        animate={{ opacity: 0.3, y: 0, scale: 1 }}
        transition={{ duration: 1.2 }}
        className="absolute top-24 left-16 w-48 h-48 bg-[#2e601b]/40 rounded-2xl blur-md shadow-xl"
      />

      <motion.div
        initial={{ opacity: 0, y: -30, scale: 0.9 }}
        animate={{ opacity: 0.25, y: 0, scale: 1 }}
        transition={{ duration: 1.3, delay: 0.1 }}
        className="absolute bottom-28 right-20 w-56 h-56 border-[6px] border-[#2e601b]/40 rounded-[40px] shadow-xl"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.2, scale: 1 }}
        transition={{ duration: 1.4, delay: 0.15 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] rounded-full border-[3px] border-[#2e601b]/30 shadow-xl"
      />

      {/* MAIN GRID */}
      <div className="relative z-10 max-w-[1500px] mx-auto grid grid-cols-1 md:grid-cols-2 min-h-screen px-10 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="flex flex-col justify-center items-center space-y-6 text-center"
        >
          <motion.img
            src="/meta/icon.png"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1 }}
            className="h-28 w-28"
          />

          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-[#2e601b] tracking-tight">
            شركة سماح الجديدة
          </h1>

          <p className="text-2xl md:text-4xl text-gray-700">
            للصناعات البلاستيكية
          </p>

          <motion.a
            href="#products"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            className="inline-block bg-[#2e601b] text-white px-12 py-4 rounded-2xl text-xl font-semibold shadow-lg shadow-green-900/10"
          >
            استعراض المنتجات
          </motion.a>
        </motion.div>

        {/* PRODUCT SIDE */}
        <div className="relative flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.2 }}
            className="relative w-full max-w-[600px]"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 0.9, scale: 1 }}
              transition={{ duration: 1.2 }}
              className="absolute -inset-10 bg-white/50 blur-2xl rounded-[40px]"
            />

            <motion.img
              src="/images/hero.png"
              initial={{ opacity: 0, y: 60, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.3 }}
              className="relative z-10 w-full h-auto object-contain drop-shadow-2xl"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 0.15, scale: 1 }}
              transition={{ duration: 1.4 }}
              className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[300px] h-[180px] bg-black/60 blur-3xl rounded-full"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
