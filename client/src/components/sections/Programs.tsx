import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Calculator, Globe, Beaker, BookOpen, Users } from "lucide-react";

export default function Programs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const programs = [
    {
      icon: Calculator,
      title: "IPA (Ilmu Pengetahuan Alam)",
      description: "Program unggulan untuk siswa yang tertarik pada bidang sains, matematika, dan teknologi dengan pendekatan Islami.",
      features: ["Matematika Lanjut", "Fisika", "Kimia", "Biologi", "Praktikum Modern"],
      color: "from-emerald-500 to-teal-500",
      bgColor: "from-emerald-50 to-teal-50"
    },
    {
      icon: Globe,
      title: "IPS (Ilmu Pengetahuan Sosial)",
      description: "Mempersiapkan siswa untuk memahami dinamika sosial, ekonomi, dan politik dengan perspektif Islam.",
      features: ["Sejarah Islam", "Geografi", "Ekonomi", "Sosiologi", "Kewarganegaraan"],
      color: "from-blue-500 to-cyan-500",
      bgColor: "from-blue-50 to-cyan-50"
    },
    {
      icon: BookOpen,
      title: "Bahasa (Linguistik)",
      description: "Program khusus untuk mengembangkan kemampuan bahasa Arab, Inggris, dan Indonesia secara maksimal.",
      features: ["Bahasa Arab", "Bahasa Inggris", "Sastra", "Retorika", "Penerjemahan"],
      color: "from-purple-500 to-violet-500",
      bgColor: "from-purple-50 to-violet-50"
    }
  ];

  const extracurricular = [
    { name: "Tahfidz Al-Quran", participants: "150+ Siswa" },
    { name: "Pramuka Islami", participants: "200+ Siswa" },
    { name: "Olimpiade Sains", participants: "80+ Siswa" },
    { name: "Debat Bahasa Arab", participants: "60+ Siswa" },
    { name: "Kaligrafi Islam", participants: "90+ Siswa" },
    { name: "Teater Religi", participants: "70+ Siswa" }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, rotateX: -15 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <div ref={ref} className="min-h-screen py-20 px-4 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50/95 via-blue-50/90 to-indigo-50/95" />
      
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold luxury-text text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-6">
            Program Studi
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto mb-8 rounded-full"></div>
          <p className="text-xl md:text-2xl text-slate-700 max-w-4xl mx-auto leading-relaxed">
            Pilih program studi yang sesuai dengan minat dan bakatmu untuk meraih masa depan yang gemilang
          </p>
        </motion.div>

        {/* Programs Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20"
        >
          {programs.map((program, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ 
                scale: 1.05, 
                y: -10,
                rotateY: 5,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
              }}
              className="relative overflow-hidden rounded-3xl shadow-2xl group cursor-pointer"
            >
              {/* Card Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${program.bgColor} opacity-90`} />
              
              {/* Content */}
              <div className="relative z-10 p-8 h-full flex flex-col">
                {/* Icon */}
                <div className={`w-16 h-16 bg-gradient-to-r ${program.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <program.icon className="w-8 h-8 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold luxury-text text-slate-800 mb-4">
                  {program.title}
                </h3>

                {/* Description */}
                <p className="text-slate-600 mb-6 leading-relaxed flex-grow">
                  {program.description}
                </p>

                {/* Features */}
                <div className="space-y-2">
                  <h4 className="font-semibold text-slate-800 mb-3">Mata Pelajaran Utama:</h4>
                  {program.features.map((feature, featureIndex) => (
                    <motion.div
                      key={featureIndex}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.1 * featureIndex }}
                      className="flex items-center text-sm text-slate-700"
                    >
                      <div className={`w-2 h-2 bg-gradient-to-r ${program.color} rounded-full mr-3`} />
                      {feature}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-white/20 to-transparent rounded-bl-full" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-white/10 to-transparent rounded-tr-full" />
            </motion.div>
          ))}
        </motion.div>

        {/* Extracurricular Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl border border-blue-100"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold luxury-text text-slate-800 mb-4">
              Kegiatan Ekstrakurikuler
            </h3>
            <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-6 rounded-full"></div>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Kembangkan potensi dan bakatmu melalui berbagai kegiatan ekstrakurikuler yang menarik dan bermanfaat
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {extracurricular.map((activity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.1 * index, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-100 hover:border-blue-200 transition-all duration-300 group"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full group-hover:scale-125 transition-transform duration-300" />
                  <Users className="w-5 h-5 text-blue-500" />
                </div>
                <h4 className="font-bold text-slate-800 mb-2">{activity.name}</h4>
                <p className="text-sm text-slate-600">{activity.participants}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('facilities')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 text-lg"
          >
            Lihat Fasilitas Kami
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
