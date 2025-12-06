"use client";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setSent(false);
    setError("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    formData.append("to", "info@samahaljadedah.com.ly");

    try {
      const response = await fetch("https://relay.eratech.com.ly/send", {
        method: "POST",
        body: formData,
      });

      const text = await response.text();

      if (text.includes("OK")) {
        setSent(true);
        form.reset();
      } else {
        setError("⚠ حدث خطأ أثناء الإرسال");
      }
    } catch {
      setError("⚠ فشل الاتصال بالخادم");
    }

    setLoading(false);
  };

  return (
    <section
      id="contact"
      className="relative w-full py-32 bg-white overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.18 }}
        transition={{ duration: 1.2 }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(230,250,240,0.7),white)]"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 0.25, scale: 1 }}
        transition={{ duration: 1.3 }}
        className="absolute top-24 left-10 w-72 h-72 bg-[#2e601b]/25 blur-2xl rounded-3xl"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 0.2, scale: 1 }}
        transition={{ duration: 1.4, delay: 0.2 }}
        className="absolute bottom-20 right-10 w-80 h-80 border-[6px] border-[#2e601b]/25 rounded-[40px]"
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#2e601b] drop-shadow">
            تواصل معنا
          </h2>
          <p className="text-gray-700 text-xl mt-4 max-w-2xl mx-auto leading-relaxed">
            شركة سماح الجديدة للصناعات البلاستيكية — جاهزون للتوريد والتعاون،
            تواصل معنا للطلبات أو شراكات التوريد.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="bg-white border border-gray-200 rounded-3xl p-10 shadow-xl space-y-10 relative"
          >
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.15 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
              className="absolute -top-8 left-8 w-32 h-32 bg-[#2e601b]/20 blur-2xl rounded-2xl"
            />

            <div className="flex gap-5 items-start">
              <Phone className="w-8 h-8 text-[#2e601b]" />
              <div>
                <h4 className="text-xl font-bold text-[#2e601b]">الهاتف</h4>
                <a
                  href="tel:+218912186060"
                  dir="ltr"
                  className="text-gray-800 hover:text-[#2e601b] transition underline"
                >
                  +218 91 218 6060
                </a>
              </div>
            </div>

            <div className="flex gap-5 items-start">
              <Mail className="w-8 h-8 text-[#2e601b]" />
              <div>
                <h4 className="text-xl font-bold text-[#2e601b]">
                  البريد الإلكتروني
                </h4>
                <a
                  href="mailto:info@samahaljadedah.com.ly"
                  className="text-gray-800 hover:text-[#2e601b] transition underline"
                >
                  info@samahaljadedah.com.ly
                </a>
              </div>
            </div>

            <div className="flex gap-5 items-start">
              <MapPin className="w-8 h-8 text-[#2e601b]" />
              <div>
                <h4 className="text-xl font-bold text-[#2e601b]">العنوان</h4>
                <p className="text-gray-700">كرزاز - مصراته | ليبيا</p>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden h-[300px] border border-gray-300 shadow-inner">
              <iframe
                src="https://maps.google.com/maps?q=32.34065861238693,15.094341084654713&z=15&output=embed"
                className="w-full h-full"
                loading="lazy"
              ></iframe>
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="bg-white border border-gray-200 rounded-3xl p-10 flex flex-col gap-6 shadow-xl relative"
          >
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.15 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
              className="absolute -top-8 right-8 w-32 h-32 border-4 border-[#2e601b]/25 rounded-2xl"
            />

            <input
              name="name"
              placeholder="الاسم بالكامل"
              required
              className="p-4 rounded-xl bg-gray-100 border border-gray-300 focus:ring-2 focus:ring-[#2e601b] outline-none"
            />

            <input
              name="email"
              type="email"
              placeholder="البريد الإلكتروني"
              required
              className="p-4 rounded-xl bg-gray-100 border border-gray-300 focus:ring-2 focus:ring-[#2e601b] outline-none"
            />

            <input
              name="phone"
              placeholder="رقم الهاتف"
              className="p-4 rounded-xl bg-gray-100 border border-gray-300 focus:ring-2 focus:ring-[#2e601b] outline-none"
            />

            <input
              name="subject"
              placeholder="الموضوع"
              className="p-4 rounded-xl bg-gray-100 border border-gray-300 focus:ring-2 focus:ring-[#2e601b] outline-none"
            />

            <textarea
              name="message"
              rows={6}
              placeholder="اكتب رسالتك..."
              required
              className="p-4 rounded-xl bg-gray-100 border border-gray-300 focus:ring-2 focus:ring-[#2e601b] outline-none"
            />

            {sent && (
              <p className="text-green-600 text-sm text-center">
                ✓ تم إرسال الرسالة بنجاح
              </p>
            )}

            {error && (
              <p className="text-red-600 text-sm text-center">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="py-4 rounded-xl bg-[#2e601b] hover:bg-green-700 transition text-white font-bold text-lg disabled:opacity-50"
            >
              {loading ? "جارٍ الإرسال..." : "إرسال الرسالة"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
