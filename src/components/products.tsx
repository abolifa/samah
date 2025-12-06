"use client";
import { motion } from "framer-motion";

const products = [
  {
    title: "أكواب ورقية",
    desc: "أكواب عالية الجودة مناسبة للمشروبات الساخنة والباردة بتصاميم احترافية.",
    img: "/products/paper-cup.png",
    titled: 0,
  },
  {
    title: "أكياس ورقية",
    desc: "أكياس ورقية صديقة للبيئة بتصنيع قوي ومظهر احترافي يناسب مختلف الاستخدامات.",
    img: "/products/paper-bag.png",
    titled: 0,
  },
  {
    title: "علب بلاستيكية",
    desc: "علب متعددة الاستخدامات مصنوعة من مواد آمنة وبتشطيبات عالية الجودة.",
    img: "/products/container.png",
    titled: 0,
  },
  {
    title: "زجاجات بلاستيكية",
    desc: "زجاجات بلاستيكية متينة ومتوفرة بأحجام وتصاميم مختلفة لتلبية احتياجاتك.",
    img: "/products/water.png",
    titled: 10,
  },
];

export default function Products() {
  return (
    <section
      id="products"
      className="relative w-full py-28 bg-white overflow-hidden"
    >
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1 }}
        className="text-4xl md:text-5xl font-extrabold text-[#2e601b] text-center mb-20"
      >
        منتجاتنا
      </motion.h2>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 space-y-32">
        {products.map((item, i) => {
          const reversed = i % 2 !== 0;

          return (
            <div
              key={i}
              className={`relative grid grid-cols-1 md:grid-cols-2 items-center gap-14 ${
                reversed ? "md:flex-row-reverse" : ""
              }`}
            >
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1 }}
                className="relative"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 0.25, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1 }}
                  className={`absolute -inset-10 ${
                    reversed
                      ? "bg-[#2e601b]/20"
                      : "border-[6px] border-[#2e601b]/30"
                  } rounded-[40px] blur-xl`}
                />

                <motion.img
                  src={item.img}
                  initial={{ opacity: 0, scale: 0.9, y: 30 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2 }}
                  style={{ rotate: `${item.titled}deg` }}
                  className="relative z-10 w-full object-contain drop-shadow-2xl"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1 }}
                className={`flex flex-col space-y-4 text-center md:text-right ${
                  reversed ? "md:order-first" : ""
                }`}
              >
                <h3 className="text-3xl md:text-4xl font-bold text-[#2e601b]">
                  {item.title}
                </h3>

                <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
                  {item.desc}
                </p>

                <a
                  href="#contact"
                  className="inline-block w-max bg-[#2e601b] text-white text-lg md:text-xl font-semibold px-10 py-3 rounded-xl mt-4 mx-auto md:mx-0"
                >
                  اطلب الآن
                </a>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
