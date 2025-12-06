"use client";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative w-full bg-[#0f1a13] text-white pt-24 pb-10 overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.12 }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(46,96,27,0.3),transparent_70%)]"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 0.2, scale: 1 }}
        transition={{ duration: 1.4 }}
        className="absolute top-20 left-10 w-64 h-64 bg-[#2e601b]/30 blur-2xl rounded-3xl"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 0.18, scale: 1 }}
        transition={{ duration: 1.5, delay: 0.2 }}
        className="absolute bottom-10 right-10 w-72 h-72 border-[6px] border-[#2e601b]/30 rounded-[40px]"
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-16">
          <div className="space-y-5 text-center md:text-right">
            <img
              src="/meta/icon.png"
              alt="Logo"
              className="h-22 w-22 mx-auto md:mx-0"
            />
            <p className="text-white/70 leading-relaxed text-lg">
              شركة سماح الجديدة للصناعات البلاستيكية — نقدم منتجات ورقية
              وبلاستيكية عالية الجودة، مع التزام تام بالابتكار والدقة.
            </p>
          </div>

          <div className="space-y-4 text-center md:text-right">
            <h4 className="text-2xl font-bold text-[#2e601b]">روابط مهمة</h4>
            <ul className="space-y-3 text-lg">
              <li>
                <a href="#hero" className="hover:text-[#2e601b] transition">
                  الرئيسية
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#2e601b] transition">
                  من نحن
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-[#2e601b] transition">
                  منتجاتنا
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#2e601b] transition">
                  تواصل معنا
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-6 text-center md:text-right">
            <h4 className="text-2xl font-bold text-[#2e601b]">التواصل</h4>

            <div className="flex items-center gap-3 justify-center md:justify-start">
              <Phone className="w-6 h-6 text-[#2e601b]" />
              <a
                href="tel:+218912186060"
                dir="ltr"
                className="hover:text-[#2e601b] text-lg transition underline"
              >
                +218 91 218 6060
              </a>
            </div>

            <div className="flex items-center gap-3 justify-center md:justify-start">
              <Mail className="w-6 h-6 text-[#2e601b]" />
              <a
                href="mailto:info@samahaljadedah.com"
                className="hover:text-[#2e601b] text-lg transition underline"
              >
                info@samahaljadedah.com
              </a>
            </div>

            <div className="flex items-center gap-3 justify-center md:justify-start">
              <MapPin className="w-6 h-6 text-[#2e601b]" />
              <p className="text-white/80 text-lg">كرزاز - مصراته | ليبيا</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-6 text-center">
          <p className="text-white/60 text-sm">
            © {new Date().getFullYear()} جميع الحقوق محفوظة — شركة سماح الجديدة
            للصناعات البلاستيكية
          </p>
        </div>
      </div>
    </footer>
  );
}
