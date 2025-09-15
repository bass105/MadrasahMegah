import { motion } from "framer-motion";
import { ChevronDown, Star, Award, Users } from "lucide-react";

export default function Hero() {
  const stats = [
    { icon: Star, value: "25+", label: "Tahun Pengalaman" },
    { icon: Award, value: "500+", label: "Alumni Sukses" },
    { icon: Users, value: "300+", label: "Siswa Aktif" },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden px-4">
      {/* Background Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/90 via-blue-100/70 to-cyan-100/90 z-0" />

      <div className="relative z-10 text-center max-w-6xl mx-auto">
        {/* Main Heading */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-8"
        >
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black luxury-text text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 leading-tight">
            MADRASAH
          </h1>
          <motion.h2
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold luxury-text text-slate-800 -mt-4"
          >
            ALIYAH
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="relative"
          >
            <h3 className="text-3xl md:text-5xl lg:text-6xl font-bold luxury-text text-gradient bg-gradient-to-r from-amber-500 to-yellow-500 bg-clip-text text-transparent">
              AL-MANSHURIYAH
            </h3>
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent rounded-full"></div>
          </motion.div>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="text-xl md:text-2xl text-slate-700 mb-12 font-medium max-w-4xl mx-auto leading-relaxed"
        >
          Membangun Generasi Muslim yang Berakhlak Mulia, Berilmu Tinggi, dan Berprestasi Gemilang
          <br />
          <span className="text-lg md:text-xl text-blue-600 italic">
            "Excellence in Islamic Education"
          </span>
        </motion.p>

        {/* Call to Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 text-lg"
          >
            Jelajahi Sekolah
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-white/80 backdrop-blur-sm text-blue-600 font-bold rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-blue-200 hover:border-blue-300 text-lg"
          >
            Hubungi Kami
          </motion.button>
        </motion.div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-blue-100"
            >
              <div className="flex items-center justify-center mb-3">
                <div className="p-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full">
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="text-3xl font-bold luxury-text text-slate-800 mb-1">
                {stat.value}
              </div>
              <div className="text-slate-600 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="flex flex-col items-center"
        >
          <span className="text-slate-600 mb-2 font-medium">Scroll untuk menjelajahi</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="p-2 rounded-full bg-white/80 backdrop-blur-sm shadow-lg"
          >
            <ChevronDown className="w-6 h-6 text-blue-500" />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
