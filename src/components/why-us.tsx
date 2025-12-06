"use client";
import { motion } from "framer-motion";
import { CheckCircle, Shield, Package, Leaf } from "lucide-react";

export default function WhyUs() {
  return (
    <section
      id="why-us"
      className="relative w-full py-24 md:py-32 overflow-hidden bg-white"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.15 }}
        transition={{ duration: 1.2 }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(240,240,240,0.6),rgba(255,255,255,1))]"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 0.25, scale: 1, y: 0 }}
        transition={{ duration: 1.3 }}
        className="absolute top-24 left-16 w-64 h-64 bg-[#2e601b]/30 rounded-3xl blur-2xl"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: -40 }}
        animate={{ opacity: 0.2, scale: 1, y: 0 }}
        transition={{ duration: 1.4, delay: 0.1 }}
        className="absolute bottom-20 right-16 w-72 h-72 border-[6px] border-[#2e601b]/25 rounded-[40px]"
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-5xl font-extrabold text-center text-[#2e601b] mb-16"
        >
          لماذا نحن؟
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {[
            {
              icon: <Shield size={50} className="text-[#2e601b]" />,
              title: "جودة عالية",
              desc: "نستخدم أفضل المواد وأحدث التقنيات لضمان منتجات موثوقة.",
            },
            {
              icon: <Package size={50} className="text-[#2e601b]" />,
              title: "تنوع في المنتجات",
              desc: "خط متكامل من المنتجات الورقية والبلاستيكية لتلبية كل الاحتياجات.",
            },
            {
              icon: <Leaf size={50} className="text-[#2e601b]" />,
              title: "صديقة للبيئة",
              desc: "منتجات تتمتع بالاستدامة وبدائل آمنة للبيئة.",
            },
            {
              icon: <CheckCircle size={50} className="text-[#2e601b]" />,
              title: "التزام بالمواعيد",
              desc: "نسلّم الطلبات بدقة وسرعة لضمان رضا عملائنا.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, delay: i * 0.1 }}
              className="bg-white rounded-3xl shadow-lg shadow-gray-200/60 p-8 text-center space-y-4"
            >
              <div className="flex justify-center">{item.icon}</div>
              <h3 className="text-2xl md:text-3xl font-bold text-[#2e601b]">
                {item.title}
              </h3>
              <p className="text-gray-700 text-lg leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
