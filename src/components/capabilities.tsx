"use client";
import { motion } from "framer-motion";
import { Factory, Timer, Layers3, TrendingUp } from "lucide-react";

export default function Capabilities() {
  return (
    <section
      id="capabilities"
      className="relative w-full py-28 bg-white overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.15 }}
        transition={{ duration: 1.3 }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(240,240,240,0.6),rgba(255,255,255,1))]"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 0.25, scale: 1, y: 0 }}
        transition={{ duration: 1.4 }}
        className="absolute top-28 left-16 w-72 h-72 bg-[#2e601b]/30 rounded-3xl blur-2xl"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: -40 }}
        animate={{ opacity: 0.25, scale: 1, y: 0 }}
        transition={{ duration: 1.4, delay: 0.1 }}
        className="absolute bottom-20 right-20 w-80 h-80 border-[6px] border-[#2e601b]/25 rounded-[50px]"
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-5xl font-extrabold text-[#2e601b] text-center mb-20"
        >
          قدرات مصنعنا
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {[
            {
              icon: <Factory size={55} className="text-[#2e601b]" />,
              title: "خطوط إنتاج متقدمة",
              desc: "نعتمد أحدث تقنيات التصنيع لضمان جودة وثبات في كل منتج.",
            },
            {
              icon: <Timer size={55} className="text-[#2e601b]" />,
              title: "سرعة في التسليم",
              desc: "نلتزم بأعلى مستويات السرعة والدقة في تسليم الطلبات.",
            },
            {
              icon: <Layers3 size={55} className="text-[#2e601b]" />,
              title: "تنوع في المواد الخام",
              desc: "نستخدم أفضل المواد الورقية والبلاستيكية والمعايير العالمية.",
            },
            {
              icon: <TrendingUp size={55} className="text-[#2e601b]" />,
              title: "إنتاجية عالية",
              desc: "قدرة إنتاج يومية كبيرة تلبي مختلف المشاريع والموردين.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, delay: i * 0.1 }}
              className="relative bg-white rounded-3xl shadow-xl shadow-gray-300/40 p-10 text-center space-y-4"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="flex justify-center"
              >
                {item.icon}
              </motion.div>

              <h3 className="text-2xl md:text-3xl font-bold text-[#2e601b]">
                {item.title}
              </h3>

              <p className="text-gray-700 text-lg leading-relaxed">
                {item.desc}
              </p>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 0.15 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2 }}
                className="absolute -top-6 left-6 w-20 h-20 bg-[#2e601b]/20 blur-xl rounded-2xl"
              />

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 0.15 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2 }}
                className="absolute -bottom-6 right-6 w-24 h-24 border-4 border-[#2e601b]/20 rounded-2xl"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
