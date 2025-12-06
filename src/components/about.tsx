"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="relative w-full py-24 md:py-32 overflow-hidden bg-white"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.12 }}
        transition={{ duration: 1.2 }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(230,230,230,0.4),rgba(255,255,255,1))]"
      />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 0.25, y: 0 }}
        transition={{ duration: 1.4 }}
        className="absolute top-20 -left-10 w-52 h-52 bg-[#2e601b]/25 rounded-3xl blur-2xl"
      />

      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 0.18, y: 0 }}
        transition={{ duration: 1.4, delay: 0.1 }}
        className="absolute bottom-10 -right-10 w-64 h-64 border-[6px] border-[#2e601b]/25 rounded-[40px]"
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1 }}
          className="flex flex-col justify-center space-y-4 text-center md:text-right"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#2e601b]">
            من نحن؟
          </h2>

          <p className="text-lg md:text-2xl leading-relaxed text-gray-700 text-justify">
            شركة سماح الجديدة للصناعات البلاستيكية هي إحدى الشركات الرائدة في
            مجال تصنيع المنتجات البلاستيكية والورقية عالية الجودة.
          </p>

          <p className="text-lg md:text-2xl leading-relaxed text-gray-700 text-justify">
            نركز على الابتكار، الجودة، واعتماد أحدث التقنيات في التصنيع لضمان
            تقديم منتجات صديقة للبيئة وموثوقة للاستخدام اليومي.
          </p>

          <div className="flex items-center gap-2">
            <a
              className="rounded-lg w-full max-w-64 py-2 bg-[#2e601b] hover:bg-green-700 text-white text-lg md:text-xl font-semibold mt-4 mx-auto md:mx-0 transition-colors duration-200 text-center"
              href="#products"
            >
              تصفح منتجاتنا
            </a>
            <a
              href="#contact"
              className="rounded-lg w-full max-w-64 py-2 border-2 border-[#2e601b] hover:bg-green-700 text-[#2e601b] text-lg md:text-xl font-semibold mt-4 mx-auto md:mx-0 transition-colors duration-200 text-center"
            >
              اتصل بنا
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 0.6, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="absolute -inset-6 bg-white/60 blur-2xl rounded-[40px]"
          />

          <img
            src="/images/about.webp"
            className="relative z-10 rounded-[40px] w-full object-cover shadow-xl"
          />
        </motion.div>
      </div>
    </section>
  );
}
